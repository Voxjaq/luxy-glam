// Supabase Edge Function: submit-enquiry
// Every public form submission goes through here. The browser has no permission
// to write to the enquiries table directly.

import { createClient } from 'npm:@supabase/supabase-js@2';
import { z } from 'npm:zod@4';

const MAX_PER_HOUR = 5;

const enquirySchema = z.object({
  full_name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().min(7).max(20),
  service_interest: z.string().max(100).nullish(),
  event_date: z.iso.date().nullish(),
  message: z.string().trim().min(10).max(2000),
  turnstile_token: z.string().min(1).max(2048),
  idempotency_key: z.string().uuid(),
  // Hidden field. People never see it, so only bots fill it in.
  website: z.string().max(200).optional(),
});

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

function reply(status: number, body: Record<string, unknown>) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });
}

// Keyed hash, so the stored value cannot be turned back into an IP address.
async function hashIp(ip: string, secret: string) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'],
  );
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(ip));
  return Array.from(new Uint8Array(sig), (b) => b.toString(16).padStart(2, '0')).join('');
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') return reply(405, { success: false, error: 'method' });

  try {
    const parsed = enquirySchema.safeParse(await req.json().catch(() => null));
    if (!parsed.success) return reply(400, { success: false, error: 'invalid' });
    const data = parsed.data;

    if (data.website) return reply(200, { success: true });

    const turnstileSecret = Deno.env.get('TURNSTILE_SECRET_KEY');
    if (!turnstileSecret) {
      // Refuse rather than quietly run without spam protection.
      console.error('TURNSTILE_SECRET_KEY is not set');
      return reply(500, { success: false, error: 'server' });
    }

    const verifyRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: new URLSearchParams({ secret: turnstileSecret, response: data.turnstile_token }),
    });
    const verification = await verifyRes.json();
    if (!verification.success) return reply(403, { success: false, error: 'verification' });

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
    );

    const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
    const ipHash = ip ? await hashIp(ip, turnstileSecret) : null;

    if (ipHash) {
      const { count, error } = await supabase
        .from('enquiries')
        .select('id', { count: 'exact', head: true })
        .eq('ip_hash', ipHash)
        .gte('created_at', new Date(Date.now() - 60 * 60 * 1000).toISOString());
      if (error) throw error;
      if ((count ?? 0) >= MAX_PER_HOUR) return reply(429, { success: false, error: 'rate_limit' });
    }

    const { error } = await supabase.from('enquiries').insert({
      full_name: data.full_name,
      email: data.email,
      phone: data.phone,
      service_interest: data.service_interest || null,
      event_date: data.event_date || null,
      message: data.message,
      ip_hash: ipHash,
      idempotency_key: data.idempotency_key,
    });

    // 23505 = this exact submission is already saved (a retry on a slow network).
    if (error && error.code !== '23505') throw error;

    return reply(200, { success: true });
  } catch (err) {
    console.error(err);
    return reply(500, { success: false, error: 'server' });
  }
});

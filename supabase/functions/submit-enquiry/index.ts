// Supabase Edge Function: submit-enquiry
// Public form submissions go through here — never direct anon INSERT.

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { z } from 'https://deno.land/x/zod@v3.23.8/mod.ts';

const enquirySchema = z.object({
  full_name: z.string().min(2).max(100),
  email: z.string().email().max(255),
  phone: z.string().min(7).max(20),
  service_interest: z.string().max(100).optional().nullable(),
  event_date: z.string().optional().nullable(),
  message: z.string().min(10).max(2000),
  turnstile_token: z.string().min(1),
  idempotency_key: z.string().uuid().optional(),
});

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const body = await req.json();
    const parsed = enquirySchema.safeParse(body);

    if (!parsed.success) {
      return new Response(
        JSON.stringify({ success: false, error: 'Invalid input' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const data = parsed.data;

    // Verify Cloudflare Turnstile
    const turnstileSecret = Deno.env.get('TURNSTILE_SECRET_KEY');
    if (turnstileSecret) {
      const verifyRes = await fetch(
        'https://challenges.cloudflare.com/turnstile/v0/siteverify',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams({
            secret: turnstileSecret,
            response: data.turnstile_token,
          }),
        }
      );
      const verifyJson = await verifyRes.json();
      if (!verifyJson.success) {
        return new Response(
          JSON.stringify({ success: false, error: 'Bot verification failed' }),
          { status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
    }

    // Insert with service role (bypasses RLS)
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    const { data: enquiry, error } = await supabase
      .from('enquiries')
      .insert({
        full_name: data.full_name,
        email: data.email,
        phone: data.phone,
        service_interest: data.service_interest ?? null,
        event_date: data.event_date || null,
        message: data.message,
        status: 'new',
      })
      .select('id')
      .single();

    if (error) {
      console.error('Insert error:', error);
      return new Response(
        JSON.stringify({ success: false, error: 'Unable to save enquiry' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    return new Response(
      JSON.stringify({ success: true, enquiry_id: enquiry.id }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (err) {
    console.error(err);
    return new Response(
      JSON.stringify({ success: false, error: 'Unexpected error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});

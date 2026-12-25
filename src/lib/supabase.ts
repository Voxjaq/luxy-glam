/** Full Supabase client. Import this from admin code only (see publicApi.ts). */
import { createClient } from '@supabase/supabase-js';
import { PORTFOLIO_BUCKET, SUPABASE_KEY, SUPABASE_URL, smallImagePath } from './publicApi';

export const supabase =
  SUPABASE_URL && SUPABASE_KEY ? createClient(SUPABASE_URL, SUPABASE_KEY) : null;

/** For pages behind AdminLayout, which only shows them when Supabase is set up. */
export function db() {
  if (!supabase) throw new Error('Supabase is not set up');
  return supabase;
}

/** Row Level Security is the real protection. This only decides what to show. */
export async function isAdmin(userId: string): Promise<boolean> {
  const { data, error } = await db().from('profiles').select('role').eq('id', userId).maybeSingle();
  if (error) throw error;
  return data?.role === 'admin';
}

export async function removeImage(path: string) {
  const { error } = await db().storage.from(PORTFOLIO_BUCKET).remove([path, smallImagePath(path)]);
  // The photo is already off the site; a leftover file is not worth stopping for.
  if (error) console.error('Could not delete the old photo file', error);
}

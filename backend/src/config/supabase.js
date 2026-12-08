// ==============================================================================
// Supabase Client – Uses Service Role Key for server-side operations
// Never expose the service role key on the frontend!
// ==============================================================================

import { createClient } from '@supabase/supabase-js';
import 'dotenv/config';

const supabaseUrl = process.env.SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceRoleKey) {
  console.warn(
    '[Supabase] SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY not set.\n' +
    'Copy backend/.env.example to backend/.env and fill in your credentials.'
  );
}

// Server-side client using service role key — bypasses RLS for server operations
export const supabase = supabaseUrl && serviceRoleKey
  ? createClient(supabaseUrl, serviceRoleKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    })
  : null;

// Anon client — uses same RLS as the frontend (for user-scoped requests)
export const supabaseAnon = supabaseUrl && process.env.SUPABASE_ANON_KEY
  ? createClient(supabaseUrl, process.env.SUPABASE_ANON_KEY, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    })
  : null;

export const isConfigured = Boolean(supabaseUrl && serviceRoleKey);

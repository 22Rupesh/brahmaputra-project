import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    'Missing Supabase configuration. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in a local .env file (see .env.example).',
  );
}

// The anonymous key is public by design; access control must be enforced with
// Supabase Row Level Security. Never put a service-role key in this file.
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

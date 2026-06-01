import { createClient } from '@supabase/supabase-js';

console.log(import.meta.env.VITE_PUBLIC_SUPABASE_URL);
console.log(import.meta.env.VITE_PUBLIC_SUPABASE_PUBLISHABLE_KEY);

export const supabase = createClient(
  import.meta.env.VITE_PUBLIC_SUPABASE_URL,
  import.meta.env.VITE_PUBLIC_SUPABASE_PUBLISHABLE_KEY
);
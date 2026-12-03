import { createClient } from '@supabase/supabase-js'

// This publishable key is designed for browser clients. Database access is
// still controlled by Supabase Row Level Security policies.
const supabaseUrl = 'https://pkfptwnlgzimocemzdmb.supabase.co'
const supabasePublishableKey = 'sb_publishable_I7pFKkzNSQZVSh0qbuqb6g_aANUIZZi'

export const supabase = createClient(supabaseUrl, supabasePublishableKey, {
  auth: { autoRefreshToken: true, persistSession: true, detectSessionInUrl: true }
})

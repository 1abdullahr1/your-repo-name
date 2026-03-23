import { createClient } from '@supabase/supabase-js'

const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? ''
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? ''

// Client is only functional when env vars are set (i.e. in production with Supabase configured)
export const supabase = url && key ? createClient(url, key) : null

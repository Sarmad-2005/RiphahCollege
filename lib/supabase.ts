import { createClient, type SupabaseClient } from "@supabase/supabase-js"

// Lazily create the client on first use so that merely importing this module
// (e.g. during the Vercel build's "collecting page data" step) never throws
// when the Supabase env vars aren't present yet.
let _client: SupabaseClient | null = null

function getClient(): SupabaseClient {
  if (_client) return _client

  const supabaseUrl = process.env.SUPABASE_URL
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY

  if (!supabaseUrl || !supabaseServiceKey) {
    throw new Error(
      "Supabase storage is not configured. Set SUPABASE_URL and SUPABASE_SERVICE_KEY in your environment."
    )
  }

  _client = createClient(supabaseUrl, supabaseServiceKey)
  return _client
}

// Proxy that defers client creation until a property is actually accessed
// at request time (e.g. supabaseAdmin.storage), keeping the build import-safe.
export const supabaseAdmin: SupabaseClient = new Proxy({} as SupabaseClient, {
  get(_target, prop, receiver) {
    const client = getClient()
    const value = Reflect.get(client, prop, receiver)
    return typeof value === "function" ? value.bind(client) : value
  },
})

export const BUCKETS = {
  cv: "cv-uploads",
  faculty: "faculty-images",
  taskDocs: "task-docs",
  submissions: "task-submissions",
} as const

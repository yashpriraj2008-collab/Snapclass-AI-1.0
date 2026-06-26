"use client";

import { createBrowserClient } from "@supabase/ssr";
import { env } from "@/lib/env";

/**
 * Browser-side Supabase client.
 * Uses the anon key — safe to expose to the client.
 * RLS policies protect data even with the anon key.
 */
export const supabase = createBrowserClient(
  env.NEXT_PUBLIC_SUPABASE_URL ?? "https://placeholder.supabase.co",
  env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "placeholder-anon-key"
);

"use client";

import { createBrowserClient } from "@supabase/ssr";
import { isSupabaseConfigured } from "@/lib/env";

/**
 * Browser-side Supabase client. Only call this when `isSupabaseConfigured()`
 * is true — in demo mode there is no Supabase project to talk to, and the
 * repository layer (`lib/repo/*`) never reaches this far in that case.
 *
 * Deliberately untyped (no `Database` generic): `lib/supabase/types.ts` is a
 * hand-written approximation of the schema for reference, not a full
 * supabase-gen-types output, and forcing it through the generic here does
 * more harm (spurious `never` types on every `.from()` call) than good. Run
 * `npx supabase gen types typescript` in a real project and wire the result
 * back in for full query type-safety.
 */
export function createSupabaseBrowserClient() {
  if (!isSupabaseConfigured()) {
    throw new Error(
      "Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY, or stay in demo mode."
    );
  }
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}

/**
 * Central place to decide which "mode" each subsystem runs in.
 *
 * The product spec requires the app to run — fully, with no fake screens —
 * even when nobody has configured Supabase or an AI provider yet. Every
 * repository/provider factory checks these flags instead of assuming
 * credentials exist.
 */

export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

export function isSupabaseServiceRoleConfigured(): boolean {
  return Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY);
}

export function isOpenAIConfigured(): boolean {
  return Boolean(process.env.OPENAI_API_KEY);
}

export function isAnthropicConfigured(): boolean {
  return Boolean(process.env.ANTHROPIC_API_KEY);
}

export function isAnyAIProviderConfigured(): boolean {
  return isOpenAIConfigured() || isAnthropicConfigured();
}

/** The provider the app should default to when a specific one isn't requested. */
export function defaultAIProviderName(): "openai" | "anthropic" | "mock" {
  const preferred = process.env.AI_DEFAULT_PROVIDER as "openai" | "anthropic" | undefined;
  if (preferred === "anthropic" && isAnthropicConfigured()) return "anthropic";
  if (preferred === "openai" && isOpenAIConfigured()) return "openai";
  if (isAnthropicConfigured()) return "anthropic";
  if (isOpenAIConfigured()) return "openai";
  return "mock";
}

export function appMode(): "live" | "demo" {
  return isSupabaseConfigured() ? "live" : "demo";
}

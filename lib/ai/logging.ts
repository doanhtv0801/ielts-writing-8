import { isSupabaseConfigured } from "@/lib/env";
import type { AIRequestLogEntry } from "@/lib/ai/types";

/**
 * Every AI provider call is logged here — request/response payloads are NOT
 * stored (they may contain a learner's essay), only usage metadata: which
 * task, which provider/model, latency, token counts, and success/failure.
 * This is the data `ai_requests` (schema) and a future admin cost dashboard
 * would read from.
 */
export async function logAIRequest(entry: AIRequestLogEntry, userId?: string): Promise<void> {
  if (!isSupabaseConfigured()) {
    // Demo mode: keep the last N entries in memory so a future "usage" panel
    // has something real to show without needing a database.
    const { demoStore } = await import("@/lib/demo/store");
    demoStore.aiRequests.unshift({ ...entry, userId, createdAt: new Date().toISOString() });
    demoStore.aiRequests = demoStore.aiRequests.slice(0, 200);
    return;
  }

  try {
    const { createSupabaseServerClient } = await import("@/lib/supabase/server");
    const supabase = await createSupabaseServerClient();
    await supabase.from("ai_requests").insert({
      user_id: userId ?? null,
      task: entry.task,
      provider: entry.provider,
      model: entry.model,
      prompt_tokens: entry.promptTokens ?? null,
      completion_tokens: entry.completionTokens ?? null,
      latency_ms: entry.latencyMs,
      status: entry.status,
      error_message: entry.errorMessage ?? null,
    });
  } catch {
    // Logging must never break the user-facing request.
  }
}

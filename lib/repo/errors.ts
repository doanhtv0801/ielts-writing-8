import { isSupabaseConfigured } from "@/lib/env";
import { demoStore } from "@/lib/demo/store";
import type { EssayEvaluation, ErrorCategoryKey, UserErrorRecord } from "@/types/domain";

export async function getErrorBank(): Promise<UserErrorRecord[]> {
  if (!isSupabaseConfigured()) {
    return [...demoStore.errorBank.values()].sort((a, b) => b.occurrences - a.occurrences);
  }

  const { createSupabaseServerClient } = await import("@/lib/supabase/server");
  const supabase = await createSupabaseServerClient();
  const { data: authData } = await supabase.auth.getUser();
  if (!authData.user) return [];

  const { data } = await supabase
    .from("user_errors")
    .select("category, occurrences, last_seen_at")
    .eq("user_id", authData.user.id)
    .order("occurrences", { ascending: false });

  return (data ?? []).map((row) => ({
    category: row.category as ErrorCategoryKey,
    occurrences: row.occurrences,
    lastSeenAt: row.last_seen_at,
    recentAttemptsAffected: 0,
    recentAttemptsTotal: 0,
    examples: [],
  }));
}

export async function getRecentErrorCategories(limit = 5): Promise<ErrorCategoryKey[]> {
  const bank = await getErrorBank();
  return bank.slice(0, limit).map((e) => e.category);
}

export async function recordErrorsFromEvaluation(evaluation: EssayEvaluation): Promise<void> {
  const errors = evaluation.sentenceFeedback.map((s) => ({
    category: s.errorCategory,
    original: s.original,
    correction: s.suggestion,
    explanation: s.explanation,
  }));

  if (!isSupabaseConfigured()) {
    demoStore.recordErrorOccurrences(errors);
    return;
  }

  const { createSupabaseServerClient } = await import("@/lib/supabase/server");
  const supabase = await createSupabaseServerClient();
  const { data: authData } = await supabase.auth.getUser();
  if (!authData.user) return;
  const userId = authData.user.id;

  for (const err of errors) {
    await supabase.from("error_occurrences").insert({
      user_id: userId,
      category: err.category,
      original_text: err.original,
      corrected_text: err.correction,
      explanation: err.explanation,
    });

    const { data: existing } = await supabase
      .from("user_errors")
      .select("occurrences")
      .eq("user_id", userId)
      .eq("category", err.category)
      .maybeSingle();

    await supabase.from("user_errors").upsert(
      {
        user_id: userId,
        category: err.category,
        occurrences: (existing?.occurrences ?? 0) + 1,
        last_seen_at: new Date().toISOString(),
      },
      { onConflict: "user_id,category" }
    );
  }
}

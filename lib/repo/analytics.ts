import { isSupabaseConfigured } from "@/lib/env";
import { DEMO_BAND_HISTORY } from "@/lib/demo/seed";
import type { BandHistoryPoint, CriterionSnapshot } from "@/types/domain";

export async function getBandHistory(): Promise<BandHistoryPoint[]> {
  if (!isSupabaseConfigured()) {
    return DEMO_BAND_HISTORY;
  }

  const { createSupabaseServerClient } = await import("@/lib/supabase/server");
  const supabase = await createSupabaseServerClient();
  const { data: authData } = await supabase.auth.getUser();
  if (!authData.user) return [];

  const { data } = await supabase
    .from("band_history")
    .select("*")
    .eq("user_id", authData.user.id)
    .order("recorded_at", { ascending: true });

  return (data ?? []).map((row) => ({
    label: new Date(row.recorded_at).toLocaleDateString("en-US", { month: "short" }),
    date: row.recorded_at,
    overall: Number(row.overall),
    task_response: row.task_response ? Number(row.task_response) : undefined,
    coherence_cohesion: row.coherence_cohesion ? Number(row.coherence_cohesion) : undefined,
    lexical_resource: row.lexical_resource ? Number(row.lexical_resource) : undefined,
    grammatical_range: row.grammatical_range ? Number(row.grammatical_range) : undefined,
  }));
}

export async function getCriterionTrends(): Promise<CriterionSnapshot[]> {
  const history = await getBandHistory();
  if (history.length < 2) {
    return [
      { criterion: "task_response", band: history[0]?.task_response ?? 0, trend: "flat" },
      { criterion: "coherence_cohesion", band: history[0]?.coherence_cohesion ?? 0, trend: "flat" },
      { criterion: "lexical_resource", band: history[0]?.lexical_resource ?? 0, trend: "flat" },
      { criterion: "grammatical_range", band: history[0]?.grammatical_range ?? 0, trend: "flat" },
    ];
  }

  const latest = history[history.length - 1];
  const previous = history[history.length - 2];

  const criteria: CriterionSnapshot["criterion"][] = [
    "task_response",
    "coherence_cohesion",
    "lexical_resource",
    "grammatical_range",
  ];

  return criteria.map((criterion) => {
    const latestValue = latest[criterion] ?? 0;
    const previousValue = previous[criterion] ?? latestValue;
    const trend = latestValue > previousValue ? "up" : latestValue < previousValue ? "down" : "flat";
    return { criterion, band: latestValue, trend };
  });
}

export function generateAIInsight(trends: CriterionSnapshot[]): string {
  const worsening = trends.find((t) => t.trend === "down");
  if (worsening) {
    const label = humanCriterion(worsening.criterion);
    return `${label} is currently the main factor preventing you from reaching your next band consistently — it's the only criterion trending downward.`;
  }
  const lowest = [...trends].sort((a, b) => a.band - b.band)[0];
  return `${humanCriterion(lowest.criterion)} is your lowest-scoring criterion right now, so focused practice there will likely raise your overall band fastest.`;
}

function humanCriterion(criterion: string): string {
  const map: Record<string, string> = {
    task_response: "Task Response",
    task_achievement: "Task Achievement",
    coherence_cohesion: "Coherence & Cohesion",
    lexical_resource: "Lexical Resource",
    grammatical_range: "Grammatical Range & Accuracy",
  };
  return map[criterion] ?? criterion;
}

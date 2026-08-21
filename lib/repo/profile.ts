import { isSupabaseConfigured } from "@/lib/env";
import { demoStore } from "@/lib/demo/store";
import { DEMO_CRITERIA, DEMO_PRIMARY_WEAKNESSES } from "@/lib/demo/seed";
import { getTotalMissionCount } from "@/data/missions";
import { ERROR_CATEGORY_META, type CriterionSnapshot, type DashboardData, type ErrorCategoryKey, type OnboardingAnswers, type Profile } from "@/types/domain";

export async function getCurrentProfile(): Promise<Profile> {
  if (!isSupabaseConfigured()) {
    return demoStore.profile;
  }

  const { createSupabaseServerClient } = await import("@/lib/supabase/server");
  const supabase = await createSupabaseServerClient();
  const { data: authData } = await supabase.auth.getUser();
  if (!authData.user) throw new Error("Not authenticated.");

  const { data, error } = await supabase.from("profiles").select("*").eq("id", authData.user.id).single();
  if (error || !data) throw new Error("Profile not found.");

  return {
    id: data.id,
    fullName: data.full_name ?? "",
    email: data.email,
    targetBand: Number(data.target_band),
    currentEstimatedBand: Number(data.current_estimated_band),
    onboarded: data.onboarded,
    createdAt: data.created_at,
  };
}

export async function updateTargetBand(targetBand: number): Promise<void> {
  if (!isSupabaseConfigured()) {
    demoStore.profile.targetBand = targetBand;
    return;
  }

  const { createSupabaseServerClient } = await import("@/lib/supabase/server");
  const supabase = await createSupabaseServerClient();
  const { data: authData } = await supabase.auth.getUser();
  if (!authData.user) throw new Error("Not authenticated.");

  await supabase.from("profiles").update({ target_band: targetBand }).eq("id", authData.user.id);
}

export async function updateFullName(fullName: string): Promise<void> {
  if (!isSupabaseConfigured()) {
    demoStore.profile.fullName = fullName;
    return;
  }

  const { createSupabaseServerClient } = await import("@/lib/supabase/server");
  const supabase = await createSupabaseServerClient();
  const { data: authData } = await supabase.auth.getUser();
  if (!authData.user) throw new Error("Not authenticated.");

  await supabase.from("profiles").update({ full_name: fullName }).eq("id", authData.user.id);
}

export async function completeOnboarding(answers: OnboardingAnswers): Promise<void> {
  if (!isSupabaseConfigured()) {
    demoStore.profile.targetBand = answers.targetBand;
    demoStore.profile.onboarded = true;
    return;
  }

  const { createSupabaseServerClient } = await import("@/lib/supabase/server");
  const supabase = await createSupabaseServerClient();
  const { data: authData } = await supabase.auth.getUser();
  if (!authData.user) throw new Error("Not authenticated.");

  const minutesMap: Record<OnboardingAnswers["minutesPerDay"], number> = { 15: 15, 30: 30, 45: 45, 60: 60 };

  await supabase
    .from("profiles")
    .update({
      target_band: answers.targetBand,
      minutes_per_day: minutesMap[answers.minutesPerDay],
      exam_date: answers.examDate ?? null,
      onboarded: true,
    })
    .eq("id", authData.user.id);
}

export async function getDashboardData(): Promise<DashboardData> {
  const totalMissions = getTotalMissionCount();

  if (!isSupabaseConfigured()) {
    const criteria: CriterionSnapshot[] = [
      { criterion: "task_response", band: DEMO_CRITERIA.task_response, trend: "up" },
      { criterion: "coherence_cohesion", band: DEMO_CRITERIA.coherence_cohesion, trend: "flat" },
      { criterion: "lexical_resource", band: DEMO_CRITERIA.lexical_resource, trend: "up" },
      { criterion: "grammatical_range", band: DEMO_CRITERIA.grammatical_range, trend: "down" },
    ];

    const focusCategories = DEMO_PRIMARY_WEAKNESSES as unknown as ErrorCategoryKey[];

    return {
      currentBand: demoStore.profile.currentEstimatedBand,
      targetBand: demoStore.profile.targetBand,
      missionsCompleted: demoStore.completedMissions.size,
      totalMissions,
      currentStreak: demoStore.streak.current,
      bestStreak: demoStore.streak.best,
      criteria,
      nextMissionNumber: Math.max(...demoStore.completedMissions, 0) + 1,
      todaysFocus: {
        title: "Grammar Accuracy",
        description: `Your recent essays show recurring problems with: ${focusCategories
          .map((c) => ERROR_CATEGORY_META[c]?.label.toLowerCase() ?? c)
          .join(", ")}.`,
        categories: focusCategories,
      },
    };
  }

  const { createSupabaseServerClient } = await import("@/lib/supabase/server");
  const supabase = await createSupabaseServerClient();
  const { data: authData } = await supabase.auth.getUser();
  if (!authData.user) throw new Error("Not authenticated.");
  const userId = authData.user.id;

  const [{ data: profile }, { data: progress }, { data: streak }, { data: latestScores }] = await Promise.all([
    supabase.from("profiles").select("*").eq("id", userId).single(),
    supabase.from("user_progress").select("*").eq("user_id", userId).single(),
    supabase.from("user_streaks").select("*").eq("user_id", userId).single(),
    supabase
      .from("criterion_scores")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .limit(4),
  ]);

  const criteria: CriterionSnapshot[] = (latestScores ?? []).map((row) => ({
    criterion: row.criterion,
    band: Number(row.band),
    trend: "flat",
  }));

  return {
    currentBand: profile ? Number(profile.current_estimated_band) : 5.5,
    targetBand: profile ? Number(profile.target_band) : 7.0,
    missionsCompleted: progress?.missions_completed ?? 0,
    totalMissions,
    currentStreak: streak?.current_streak ?? 0,
    bestStreak: streak?.best_streak ?? 0,
    criteria,
    nextMissionNumber: (progress?.missions_completed ?? 0) + 1,
    todaysFocus: {
      title: "Keep practising",
      description: "Complete a few more missions so the app can identify your recurring weaknesses.",
      categories: [],
    },
  };
}

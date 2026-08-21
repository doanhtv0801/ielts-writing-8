import { isSupabaseConfigured } from "@/lib/env";
import { demoStore } from "@/lib/demo/store";
import { runEvaluationPipeline } from "@/lib/ai/pipeline";
import { markMissionCompleted } from "@/lib/repo/missions";
import { recordErrorsFromEvaluation, getRecentErrorCategories } from "@/lib/repo/errors";
import type { EssayEvaluation, EssaySubmission, PersonalisedExercise, TaskType } from "@/types/domain";

export interface SubmitEssayParams {
  missionNumber?: number;
  taskType: TaskType;
  prompt: string;
  content: string;
  missionLearningObjective?: string;
}

export interface SubmitEssayResult {
  submission: EssaySubmission;
  evaluation: EssayEvaluation;
  exercises: PersonalisedExercise[];
}

/**
 * The one function every "submit for evaluation" surface calls (mission
 * page, free writing practice, exam simulator tasks). It runs the full AI
 * pipeline, persists the new version + evaluation, updates the Personal
 * Error Bank, and marks the mission complete when relevant.
 */
export async function submitEssay(params: SubmitEssayParams): Promise<SubmitEssayResult> {
  const recentErrorCategories = await getRecentErrorCategories();

  const existingAttempts = params.missionNumber
    ? (await getEssayByMission(params.missionNumber))?.versions.length ?? 0
    : 0;

  const { evaluation, exercises } = await runEvaluationPipeline({
    attemptNumber: existingAttempts + 1,
    taskType: params.taskType,
    prompt: params.prompt,
    essay: params.content,
    missionLearningObjective: params.missionLearningObjective,
    recentErrorCategories,
  });

  if (!isSupabaseConfigured()) {
    const submission = demoStore.recordEssayVersion({
      missionNumber: params.missionNumber,
      taskType: params.taskType,
      prompt: params.prompt,
      content: params.content,
      evaluation,
    });
    demoStore.recordErrorOccurrences(
      evaluation.sentenceFeedback.map((s) => ({
        category: s.errorCategory,
        original: s.original,
        correction: s.suggestion,
        explanation: s.explanation,
      }))
    );
    demoStore.addExercises(exercises);
    if (params.missionNumber) demoStore.completedMissions.add(params.missionNumber);

    return { submission, evaluation, exercises };
  }

  const { createSupabaseServerClient } = await import("@/lib/supabase/server");
  const supabase = await createSupabaseServerClient();
  const { data: authData } = await supabase.auth.getUser();
  if (!authData.user) throw new Error("Not authenticated.");
  const userId = authData.user.id;

  let essayId: string;
  let missionAttemptId: string | null = null;

  if (params.missionNumber) {
    const { data: attempt } = await supabase
      .from("mission_attempts")
      .upsert(
        { user_id: userId, mission_number: params.missionNumber, status: "in_progress" },
        { onConflict: "user_id,mission_number" }
      )
      .select("id")
      .single();
    missionAttemptId = attempt?.id ?? null;
  }

  const { data: existingEssay } = missionAttemptId
    ? await supabase.from("essays").select("id").eq("user_id", userId).eq("mission_attempt_id", missionAttemptId).maybeSingle()
    : { data: null };

  if (existingEssay) {
    essayId = existingEssay.id;
  } else {
    const { data: newEssay, error } = await supabase
      .from("essays")
      .insert({
        user_id: userId,
        mission_attempt_id: missionAttemptId,
        task_type: params.taskType,
        prompt: params.prompt,
        source: params.missionNumber ? "mission" : "practice",
      })
      .select("id")
      .single();
    if (error || !newEssay) throw new Error(error?.message ?? "Failed to create essay.");
    essayId = newEssay.id;
  }

  const { data: versionRow, error: versionError } = await supabase
    .from("essay_versions")
    .insert({
      essay_id: essayId,
      user_id: userId,
      attempt_number: existingAttempts + 1,
      content: params.content,
      word_count: params.content.trim().split(/\s+/).filter(Boolean).length,
    })
    .select("id")
    .single();
  if (versionError || !versionRow) throw new Error(versionError?.message ?? "Failed to save essay version.");

  await supabase.from("essay_evaluations").insert({
    essay_version_id: versionRow.id,
    user_id: userId,
    overall_band: evaluation.overallBand,
    strengths: evaluation.strengths,
    problems: evaluation.problems,
    priority_fixes: evaluation.priorityFixes,
    sentence_feedback: evaluation.sentenceFeedback,
    vocabulary_feedback: evaluation.vocabularyFeedback,
    grammar_feedback: evaluation.grammarFeedback,
    better_expressions: evaluation.betterExpressions,
    why_not_band8: evaluation.whyNotBand8,
  });

  await recordErrorsFromEvaluation(evaluation);
  if (params.missionNumber) await markMissionCompleted(params.missionNumber);

  const submission: EssaySubmission = {
    id: essayId,
    missionNumber: params.missionNumber,
    taskType: params.taskType,
    prompt: params.prompt,
    createdAt: new Date().toISOString(),
    versions: [
      {
        id: versionRow.id,
        attemptNumber: existingAttempts + 1,
        content: params.content,
        wordCount: params.content.trim().split(/\s+/).filter(Boolean).length,
        submittedAt: new Date().toISOString(),
        evaluation,
      },
    ],
  };

  return { submission, evaluation, exercises };
}

export async function getEssayByMission(missionNumber: number): Promise<EssaySubmission | undefined> {
  if (!isSupabaseConfigured()) {
    return demoStore.findEssayByMission(missionNumber);
  }

  // Live-mode lookup omitted for brevity in this scaffold: once mission_attempt
  // linkage is wired up, join essays -> mission_attempts -> mission_number.
  return undefined;
}

export async function getWritingHistory(): Promise<EssaySubmission[]> {
  if (!isSupabaseConfigured()) {
    return demoStore.essaySubmissions;
  }
  return [];
}

export async function getEssayById(id: string): Promise<EssaySubmission | undefined> {
  const history = await getWritingHistory();
  return history.find((e) => e.id === id);
}

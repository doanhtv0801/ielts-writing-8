import { isSupabaseConfigured } from "@/lib/env";
import { demoStore } from "@/lib/demo/store";
import { runEvaluationPipeline } from "@/lib/ai/pipeline";
import { getRecentErrorCategories, recordErrorsFromEvaluation } from "@/lib/repo/errors";
import { randomTask1Prompt, randomTask2Prompt } from "@/data/writing-prompts";
import type { CriterionScore, EssayEvaluation, ExamSession, IeltsCriterion } from "@/types/domain";

export interface CompleteExamParams {
  startedAt: string;
  task1Prompt: string;
  task1Essay: string;
  task2Prompt: string;
  task2Essay: string;
}

export interface CompleteExamResult {
  session: ExamSession;
  task1Evaluation: EssayEvaluation;
  task2Evaluation: EssayEvaluation;
}

/** Merge two evaluations' per-criterion bands into one combined set, averaging any criterion both tasks share. */
function mergeCriteria(a: CriterionScore[], b: CriterionScore[]): CriterionScore[] {
  const merged = new Map<IeltsCriterion, { total: number; count: number; summary: string }>();
  for (const c of [...a, ...b]) {
    const existing = merged.get(c.criterion);
    if (existing) {
      existing.total += c.band;
      existing.count += 1;
    } else {
      merged.set(c.criterion, { total: c.band, count: 1, summary: c.summary });
    }
  }
  return Array.from(merged.entries()).map(([criterion, v]) => ({
    criterion,
    band: Math.round((v.total / v.count) * 2) / 2,
    summary: v.summary,
  }));
}

export async function getExamHistory(): Promise<ExamSession[]> {
  if (!isSupabaseConfigured()) {
    return demoStore.examSessions;
  }

  const { createSupabaseServerClient } = await import("@/lib/supabase/server");
  const supabase = await createSupabaseServerClient();
  const { data: authData } = await supabase.auth.getUser();
  if (!authData.user) return [];

  const { data } = await supabase
    .from("exam_sessions")
    .select("*")
    .eq("user_id", authData.user.id)
    .order("started_at", { ascending: false });

  return (data ?? []).map((row) => ({
    id: row.id,
    startedAt: row.started_at,
    completedAt: row.completed_at ?? undefined,
    task1Prompt: "",
    task2Prompt: "",
  }));
}

export function startNewExamPrompts() {
  return { task1: randomTask1Prompt(), task2: randomTask2Prompt() };
}

/**
 * Runs full AI evaluation on both exam essays only after the exam is
 * finished — the exam simulator itself surfaces zero hints or corrections
 * while the learner is writing (spec section 21).
 */
export async function completeExam(params: CompleteExamParams): Promise<CompleteExamResult> {
  const recentErrorCategories = await getRecentErrorCategories();

  const [task1Result, task2Result] = await Promise.all([
    runEvaluationPipeline({
      attemptNumber: 1,
      taskType: "task1",
      prompt: params.task1Prompt,
      essay: params.task1Essay,
      recentErrorCategories,
    }),
    runEvaluationPipeline({
      attemptNumber: 1,
      taskType: "task2",
      prompt: params.task2Prompt,
      essay: params.task2Essay,
      recentErrorCategories,
    }),
  ]);

  const task1Evaluation = task1Result.evaluation;
  const task2Evaluation = task2Result.evaluation;

  await recordErrorsFromEvaluation(task1Evaluation);
  await recordErrorsFromEvaluation(task2Evaluation);

  const overallBand = Math.round(((task1Evaluation.overallBand + task2Evaluation.overallBand) / 2) * 2) / 2;
  const criteria = mergeCriteria(task1Evaluation.criteria, task2Evaluation.criteria);

  const session: ExamSession = {
    id: `exam-${Date.now()}`,
    startedAt: params.startedAt,
    completedAt: new Date().toISOString(),
    task1Prompt: params.task1Prompt,
    task2Prompt: params.task2Prompt,
    task1Essay: params.task1Essay,
    task2Essay: params.task2Essay,
    overallBand,
    task1Band: task1Evaluation.overallBand,
    task2Band: task2Evaluation.overallBand,
    criteria,
  };

  if (!isSupabaseConfigured()) {
    demoStore.recordExamSession(session);
    demoStore.addExercises([...task1Result.exercises, ...task2Result.exercises]);
    return { session, task1Evaluation, task2Evaluation };
  }

  const { createSupabaseServerClient } = await import("@/lib/supabase/server");
  const supabase = await createSupabaseServerClient();
  const { data: authData } = await supabase.auth.getUser();
  if (!authData.user) throw new Error("Not authenticated.");

  await supabase.from("exam_sessions").insert({
    user_id: authData.user.id,
    started_at: session.startedAt,
    completed_at: session.completedAt,
    task1_prompt: session.task1Prompt,
    task2_prompt: session.task2Prompt,
    task1_essay: session.task1Essay,
    task2_essay: session.task2Essay,
    overall_band: session.overallBand,
    task1_band: session.task1Band,
    task2_band: session.task2Band,
    criteria: session.criteria,
  });

  return { session, task1Evaluation, task2Evaluation };
}

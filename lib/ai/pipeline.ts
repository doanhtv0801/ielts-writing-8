import { getAIProvider } from "@/lib/ai";
import { aggregateOverallBand } from "@/lib/ai/prompts/overall-evaluation";
import { definedEntries, type CriterionResultMap, type EssayEvaluationInput } from "@/lib/ai/types";
import type {
  CriterionScore,
  ErrorCategoryKey,
  EssayEvaluation,
  FeedbackItem,
  IeltsCriterion,
  PersonalisedExercise,
  SentenceFeedback,
  TaskType,
  WeaknessInsight,
} from "@/types/domain";

/**
 * The full "AI IELTS Examiner" pipeline described in the product spec
 * (section 10):
 *
 *   Essay Submission
 *     -> Task Response/Achievement Evaluator   \
 *     -> Coherence & Cohesion Evaluator          |  run in parallel
 *     -> Lexical Resource Evaluator              |  (independent criteria)
 *     -> Grammar Evaluator                       /
 *     -> Score Aggregator      (pure arithmetic, not an AI call)
 *     -> Feedback Generator    (one more AI call, sees all 4 results)
 *     -> Weakness Detector     ("Why Isn't This Band 8?")
 *     -> Exercise Generator    (from the errors just found)
 *
 * This module is the only caller of AIProvider — routes/actions call
 * `runEvaluationPipeline`, never the provider directly.
 */
export async function runEvaluationPipeline(params: {
  attemptNumber: number;
  taskType: TaskType;
  prompt: string;
  essay: string;
  missionLearningObjective?: string;
  recentErrorCategories: ErrorCategoryKey[];
}): Promise<{ evaluation: EssayEvaluation; exercises: PersonalisedExercise[] }> {
  const provider = await getAIProvider();
  const wordCount = params.essay.trim().split(/\s+/).filter(Boolean).length;

  const evalInput: EssayEvaluationInput = {
    taskType: params.taskType,
    prompt: params.prompt,
    essay: params.essay,
    wordCount,
    missionLearningObjective: params.missionLearningObjective,
  };

  const taskResponseCriterion: IeltsCriterion = params.taskType === "task1" ? "task_achievement" : "task_response";

  const [taskResponseResult, coherenceResult, lexicalResult, grammarResult] = await Promise.all([
    provider.evaluateTaskResponse(evalInput),
    provider.evaluateCoherence(evalInput),
    provider.evaluateLexicalResource(evalInput),
    provider.evaluateGrammar(evalInput),
  ]);

  const evaluatorResults: CriterionResultMap = {
    [taskResponseCriterion]: taskResponseResult,
    coherence_cohesion: coherenceResult,
    lexical_resource: lexicalResult,
    grammatical_range: grammarResult,
  };

  const overallBand = aggregateOverallBand(evaluatorResults);

  const criteria: CriterionScore[] = definedEntries(evaluatorResults).map(([criterion, result]) => ({
    criterion,
    band: result.band,
    summary: result.strengths[0] ?? result.problems[0] ?? "",
  }));

  const feedbackBundle = await provider.generateFeedback({
    ...evalInput,
    evaluatorResults,
  });

  const weaknessInsights = await provider.analyseUserWeaknesses({
    taskType: params.taskType,
    evaluatorResults,
    recentErrorCategories: params.recentErrorCategories,
  });

  const now = new Date().toISOString();
  const toFeedbackItem = (category: "strength" | "problem" | "priority_fix") => (
    item: (typeof feedbackBundle.strengths)[number],
    index: number
  ): FeedbackItem => ({
    id: `${category}-${params.attemptNumber}-${index}`,
    category,
    criterion: item.criterion as IeltsCriterion,
    title: item.title,
    detail: item.detail,
    evidenceQuote: item.evidenceQuote,
    impact: item.impact,
  });

  const sentenceFeedback: SentenceFeedback[] = feedbackBundle.sentenceFeedback.map((s, i) => ({
    id: `sentence-${params.attemptNumber}-${i}`,
    ...s,
  }));

  const whyNotBand8: WeaknessInsight[] = weaknessInsights.map((w, i) => ({
    id: `weakness-${params.attemptNumber}-${i}`,
    title: w.title,
    explanation: w.explanation,
    criterion: w.criterion as IeltsCriterion,
    examples: w.examples,
    rank: i + 1,
  }));

  const evaluation: EssayEvaluation = {
    id: `evaluation-${params.attemptNumber}-${Date.now()}`,
    attemptNumber: params.attemptNumber,
    overallBand,
    criteria,
    strengths: feedbackBundle.strengths.map(toFeedbackItem("strength")),
    problems: feedbackBundle.problems.map(toFeedbackItem("problem")),
    priorityFixes: feedbackBundle.priorityFixes.map(toFeedbackItem("priority_fix")),
    sentenceFeedback,
    vocabularyFeedback: feedbackBundle.vocabularyFeedback,
    grammarFeedback: feedbackBundle.grammarFeedback,
    betterExpressions: feedbackBundle.betterExpressions,
    whyNotBand8,
    createdAt: now,
  };

  const exerciseSources = sentenceFeedback.slice(0, 6).map((s) => ({
    category: s.errorCategory,
    original: s.original,
    correction: s.suggestion,
    explanation: s.explanation,
  }));

  const generatedExercises = exerciseSources.length
    ? await provider.generateExercises({ errors: exerciseSources })
    : [];

  const exercises: PersonalisedExercise[] = generatedExercises.map((ex, i) => ({
    id: `exercise-${params.attemptNumber}-${i}`,
    category: ex.category,
    sourceOriginal: exerciseSources[i]?.original ?? "",
    sourceCorrection: exerciseSources[i]?.correction ?? "",
    explanation: exerciseSources[i]?.explanation ?? "",
    prompt: ex.prompt,
    choices: ex.choices,
    correctIndex: ex.correctIndex,
    timesAttempted: 0,
    timesCorrect: 0,
  }));

  return { evaluation, exercises };
}

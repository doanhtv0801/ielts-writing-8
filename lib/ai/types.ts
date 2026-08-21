import type {
  EvaluatorResult,
  ExerciseResult,
  FeedbackBundle,
  MissionGenerationResult,
  WeaknessInsightResult,
} from "@/lib/ai/schemas";
import type { ErrorCategoryKey, IeltsCriterion, TaskType } from "@/types/domain";

export interface EssayEvaluationInput {
  taskType: TaskType;
  prompt: string;
  essay: string;
  wordCount: number;
  /** Missions can carry a specific skill focus (e.g. "introduction only"). */
  missionLearningObjective?: string;
}

/**
 * Only 4 of the 5 possible IeltsCriterion keys are ever populated for a
 * single essay (task_response XOR task_achievement, plus the other 3) —
 * `Partial` models that honestly instead of forcing a 5th, unused key.
 * Use `definedEntries()` below to iterate it with both keys and values
 * narrowed to defined.
 */
export type CriterionResultMap = Partial<Record<IeltsCriterion, EvaluatorResult>>;

export function definedEntries<K extends string, V>(record: Partial<Record<K, V>>): [K, V][] {
  return (Object.entries(record) as [K, V | undefined][]).filter(
    (entry): entry is [K, V] => entry[1] !== undefined
  );
}

export interface FeedbackGenerationInput extends EssayEvaluationInput {
  evaluatorResults: CriterionResultMap;
}

export interface WeaknessAnalysisInput {
  taskType: TaskType;
  evaluatorResults: CriterionResultMap;
  recentErrorCategories: ErrorCategoryKey[];
}

export interface ExerciseGenerationInput {
  errors: { category: ErrorCategoryKey; original: string; correction: string; explanation: string }[];
}

export interface MissionGenerationInput {
  phase: number;
  taskType: TaskType | "general";
  learnerWeaknesses: ErrorCategoryKey[];
  targetBand: number;
}

/**
 * The provider-agnostic contract every AI backend (mock, OpenAI, Anthropic)
 * implements. `lib/ai/pipeline.ts` is the only caller — it never talks to an
 * SDK directly, so swapping/adding providers never touches app code.
 */
export interface AIProvider {
  readonly name: "mock" | "openai" | "anthropic";

  evaluateTaskResponse(input: EssayEvaluationInput): Promise<EvaluatorResult>;
  evaluateCoherence(input: EssayEvaluationInput): Promise<EvaluatorResult>;
  evaluateLexicalResource(input: EssayEvaluationInput): Promise<EvaluatorResult>;
  evaluateGrammar(input: EssayEvaluationInput): Promise<EvaluatorResult>;

  generateFeedback(input: FeedbackGenerationInput): Promise<FeedbackBundle>;
  analyseUserWeaknesses(input: WeaknessAnalysisInput): Promise<WeaknessInsightResult[]>;
  generateExercises(input: ExerciseGenerationInput): Promise<ExerciseResult[]>;
  generateMission(input: MissionGenerationInput): Promise<MissionGenerationResult>;
}

export interface AIRequestLogEntry {
  task: string;
  provider: string;
  model: string;
  latencyMs: number;
  status: "ok" | "error";
  errorMessage?: string;
  promptTokens?: number;
  completionTokens?: number;
}

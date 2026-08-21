/**
 * Cost-control: not every AI call deserves the most expensive model. Cheap,
 * mostly-classification tasks use a small/fast model; the four IELTS
 * evaluators and feedback synthesis — the calls a learner is actually
 * judged by — use the strongest configured model. See product spec
 * section 30 (AI cost control).
 */
export type ModelTier = "cheap" | "strong";

export type AITaskName =
  | "evaluate_task_response"
  | "evaluate_coherence"
  | "evaluate_lexical_resource"
  | "evaluate_grammar"
  | "generate_feedback"
  | "analyse_weaknesses"
  | "generate_exercises"
  | "generate_mission";

export const TASK_TIER: Record<AITaskName, ModelTier> = {
  evaluate_task_response: "strong",
  evaluate_coherence: "strong",
  evaluate_lexical_resource: "strong",
  evaluate_grammar: "strong",
  generate_feedback: "strong",
  analyse_weaknesses: "strong",
  generate_exercises: "cheap",
  generate_mission: "cheap",
};

export const OPENAI_MODELS: Record<ModelTier, string> = {
  cheap: process.env.OPENAI_MODEL_CHEAP || "gpt-4o-mini",
  strong: process.env.OPENAI_MODEL_STRONG || "gpt-4o",
};

export const ANTHROPIC_MODELS: Record<ModelTier, string> = {
  cheap: process.env.ANTHROPIC_MODEL_CHEAP || "claude-3-5-haiku-latest",
  strong: process.env.ANTHROPIC_MODEL_STRONG || "claude-sonnet-4-5",
};

export function modelFor(provider: "openai" | "anthropic", task: AITaskName): string {
  const tier = TASK_TIER[task];
  return provider === "openai" ? OPENAI_MODELS[tier] : ANTHROPIC_MODELS[tier];
}

import { z } from "zod";

/**
 * Structured-output contracts for every AI call in the app. Every provider
 * (mock, OpenAI, Anthropic) must return data that satisfies these schemas —
 * `lib/ai/pipeline.ts` calls `.parse()` on whatever comes back before it is
 * ever shown to a learner or written to the database.
 */

export const evidenceExampleSchema = z.object({
  quote: z.string().describe("A short quotation from the learner's own essay."),
  comment: z.string().describe("Why this quote matters for the score."),
});

export const evaluatorResultSchema = z.object({
  band: z
    .number()
    .min(0)
    .max(9)
    .describe("Estimated band for this criterion only, in 0.5 increments."),
  strengths: z.array(z.string()).max(4),
  problems: z.array(z.string()).max(6),
  examples: z.array(evidenceExampleSchema).max(6),
  recommendations: z.array(z.string()).max(4),
});
export type EvaluatorResult = z.infer<typeof evaluatorResultSchema>;

export const errorCategorySchema = z.enum([
  "articles",
  "subject_verb_agreement",
  "verb_tense",
  "prepositions",
  "countable_uncountable",
  "sentence_fragments",
  "run_on_sentences",
  "relative_clauses",
  "conditionals",
  "complex_sentence_errors",
  "word_choice",
  "collocation",
  "repetition",
  "informal_language",
  "unnatural_expression",
  "wrong_word_form",
  "linking_words",
  "paragraph_structure",
  "logical_progression",
  "referencing",
  "unclear_position",
  "insufficient_development",
  "irrelevant_example",
  "incomplete_answer",
]);

export const sentenceFeedbackSchema = z.object({
  original: z.string(),
  issue: z.string(),
  suggestion: z.string(),
  explanation: z.string(),
  errorCategory: errorCategorySchema,
});
export type SentenceFeedbackResult = z.infer<typeof sentenceFeedbackSchema>;

export const feedbackItemSchema = z.object({
  criterion: z.enum([
    "task_response",
    "task_achievement",
    "coherence_cohesion",
    "lexical_resource",
    "grammatical_range",
  ]),
  title: z.string(),
  detail: z.string(),
  evidenceQuote: z.string().optional(),
  impact: z.enum(["high", "medium", "low"]),
});
export type FeedbackItemResult = z.infer<typeof feedbackItemSchema>;

export const betterExpressionSchema = z.object({
  original: z.string(),
  improved: z.string(),
  reason: z.string(),
});

export const feedbackBundleSchema = z.object({
  strengths: z.array(feedbackItemSchema).max(5),
  problems: z.array(feedbackItemSchema).max(6),
  priorityFixes: z.array(feedbackItemSchema).min(1).max(3),
  sentenceFeedback: z.array(sentenceFeedbackSchema).max(8),
  vocabularyFeedback: z.array(z.string()).max(6),
  grammarFeedback: z.array(z.string()).max(6),
  betterExpressions: z.array(betterExpressionSchema).max(5),
});
export type FeedbackBundle = z.infer<typeof feedbackBundleSchema>;

export const weaknessInsightSchema = z.object({
  title: z.string(),
  explanation: z.string(),
  criterion: z.enum([
    "task_response",
    "task_achievement",
    "coherence_cohesion",
    "lexical_resource",
    "grammatical_range",
  ]),
  examples: z.array(z.string()).max(4),
});
export type WeaknessInsightResult = z.infer<typeof weaknessInsightSchema>;

export const weaknessAnalysisSchema = z.object({
  insights: z.array(weaknessInsightSchema).min(1).max(3),
});

export const exerciseSchema = z.object({
  category: errorCategorySchema,
  prompt: z.string(),
  choices: z.array(z.string()).min(2).max(5),
  correctIndex: z.number().int().min(0),
});
export type ExerciseResult = z.infer<typeof exerciseSchema>;

export const exerciseGenerationSchema = z.object({
  exercises: z.array(exerciseSchema).max(10),
});

export const missionGenerationSchema = z.object({
  title: z.string(),
  learningObjective: z.string(),
  question: z.string(),
  instructions: z.string(),
  minWords: z.number().int().positive(),
  maxWords: z.number().int().positive(),
});
export type MissionGenerationResult = z.infer<typeof missionGenerationSchema>;

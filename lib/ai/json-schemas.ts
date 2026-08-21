/**
 * Plain JSON Schema mirrors of lib/ai/schemas.ts, used to constrain real
 * model output (OpenAI Structured Outputs / Anthropic tool-use). Kept as
 * hand-written objects rather than a zod->JSON-Schema conversion so the
 * providers have zero extra runtime dependencies; lib/ai/schemas.ts is still
 * the source of truth that every response is validated against after parsing.
 */

export const EVALUATOR_RESULT_JSON_SCHEMA = {
  name: "evaluator_result",
  schema: {
    type: "object",
    additionalProperties: false,
    properties: {
      band: { type: "number" },
      strengths: { type: "array", items: { type: "string" }, maxItems: 4 },
      problems: { type: "array", items: { type: "string" }, maxItems: 6 },
      examples: {
        type: "array",
        maxItems: 6,
        items: {
          type: "object",
          additionalProperties: false,
          properties: { quote: { type: "string" }, comment: { type: "string" } },
          required: ["quote", "comment"],
        },
      },
      recommendations: { type: "array", items: { type: "string" }, maxItems: 4 },
    },
    required: ["band", "strengths", "problems", "examples", "recommendations"],
  },
} as const;

const ERROR_CATEGORY_ENUM = [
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
];

const CRITERION_ENUM = [
  "task_response",
  "task_achievement",
  "coherence_cohesion",
  "lexical_resource",
  "grammatical_range",
];

export const FEEDBACK_BUNDLE_JSON_SCHEMA = {
  name: "feedback_bundle",
  schema: {
    type: "object",
    additionalProperties: false,
    properties: {
      strengths: { type: "array", maxItems: 5, items: feedbackItemJsonSchema() },
      problems: { type: "array", maxItems: 6, items: feedbackItemJsonSchema() },
      priorityFixes: { type: "array", minItems: 1, maxItems: 3, items: feedbackItemJsonSchema() },
      sentenceFeedback: {
        type: "array",
        maxItems: 8,
        items: {
          type: "object",
          additionalProperties: false,
          properties: {
            original: { type: "string" },
            issue: { type: "string" },
            suggestion: { type: "string" },
            explanation: { type: "string" },
            errorCategory: { type: "string", enum: ERROR_CATEGORY_ENUM },
          },
          required: ["original", "issue", "suggestion", "explanation", "errorCategory"],
        },
      },
      vocabularyFeedback: { type: "array", items: { type: "string" }, maxItems: 6 },
      grammarFeedback: { type: "array", items: { type: "string" }, maxItems: 6 },
      betterExpressions: {
        type: "array",
        maxItems: 5,
        items: {
          type: "object",
          additionalProperties: false,
          properties: {
            original: { type: "string" },
            improved: { type: "string" },
            reason: { type: "string" },
          },
          required: ["original", "improved", "reason"],
        },
      },
    },
    required: [
      "strengths",
      "problems",
      "priorityFixes",
      "sentenceFeedback",
      "vocabularyFeedback",
      "grammarFeedback",
      "betterExpressions",
    ],
  },
} as const;

function feedbackItemJsonSchema() {
  return {
    type: "object",
    additionalProperties: false,
    properties: {
      criterion: { type: "string", enum: CRITERION_ENUM },
      title: { type: "string" },
      detail: { type: "string" },
      evidenceQuote: { type: "string" },
      impact: { type: "string", enum: ["high", "medium", "low"] },
    },
    required: ["criterion", "title", "detail", "impact"],
  };
}

export const WEAKNESS_ANALYSIS_JSON_SCHEMA = {
  name: "weakness_analysis",
  schema: {
    type: "object",
    additionalProperties: false,
    properties: {
      insights: {
        type: "array",
        minItems: 1,
        maxItems: 3,
        items: {
          type: "object",
          additionalProperties: false,
          properties: {
            title: { type: "string" },
            explanation: { type: "string" },
            criterion: { type: "string", enum: CRITERION_ENUM },
            examples: { type: "array", items: { type: "string" }, maxItems: 4 },
          },
          required: ["title", "explanation", "criterion", "examples"],
        },
      },
    },
    required: ["insights"],
  },
} as const;

export const EXERCISE_GENERATION_JSON_SCHEMA = {
  name: "exercise_generation",
  schema: {
    type: "object",
    additionalProperties: false,
    properties: {
      exercises: {
        type: "array",
        maxItems: 10,
        items: {
          type: "object",
          additionalProperties: false,
          properties: {
            category: { type: "string", enum: ERROR_CATEGORY_ENUM },
            prompt: { type: "string" },
            choices: { type: "array", items: { type: "string" }, minItems: 2, maxItems: 5 },
            correctIndex: { type: "integer" },
          },
          required: ["category", "prompt", "choices", "correctIndex"],
        },
      },
    },
    required: ["exercises"],
  },
} as const;

export const MISSION_GENERATION_JSON_SCHEMA = {
  name: "mission_generation",
  schema: {
    type: "object",
    additionalProperties: false,
    properties: {
      title: { type: "string" },
      learningObjective: { type: "string" },
      question: { type: "string" },
      instructions: { type: "string" },
      minWords: { type: "integer" },
      maxWords: { type: "integer" },
    },
    required: ["title", "learningObjective", "question", "instructions", "minWords", "maxWords"],
  },
} as const;

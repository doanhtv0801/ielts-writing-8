import { SYSTEM_PREAMBLE, essayContextBlock } from "@/lib/ai/prompts/shared";
import { definedEntries, type FeedbackGenerationInput } from "@/lib/ai/types";

/**
 * Used inside generateFeedback(): asks the model to point at specific
 * sentences and classify each problem into one of the app's fixed error
 * categories (types/domain.ts#ErrorCategoryKey), so it can be stored in the
 * Personal Error Bank and turned into exercises later.
 */
export function buildErrorExtractionSection(input: FeedbackGenerationInput): string {
  return `${SYSTEM_PREAMBLE}

You previously scored this essay on four criteria (summaries below). Now produce learner-facing
feedback: what they did well, what's holding them back, sentence-level corrections, vocabulary and
grammar notes, and 2-5 "better ways to express this idea" rewrites of short fragments (never the
whole essay).

For every sentence-level item, classify it into exactly one error category from this fixed list:
articles, subject_verb_agreement, verb_tense, prepositions, countable_uncountable, sentence_fragments,
run_on_sentences, relative_clauses, conditionals, complex_sentence_errors, word_choice, collocation,
repetition, informal_language, unnatural_expression, wrong_word_form, linking_words,
paragraph_structure, logical_progression, referencing, unclear_position, insufficient_development,
irrelevant_example, incomplete_answer.

Criterion summaries from the specialised evaluators:
${definedEntries(input.evaluatorResults)
  .map(
    ([criterion, result]) =>
      `- ${criterion}: band ${result.band}. Problems noted: ${result.problems.join("; ") || "none"}`
  )
  .join("\n")}

${essayContextBlock(input)}

Return the feedback bundle JSON object now. Limit to the 1-3 priority fixes that would raise the band
fastest — do not list every possible correction.`;
}

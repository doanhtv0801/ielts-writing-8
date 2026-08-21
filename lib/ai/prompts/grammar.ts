import { SYSTEM_PREAMBLE, essayContextBlock } from "@/lib/ai/prompts/shared";
import type { EssayEvaluationInput } from "@/lib/ai/types";

export function buildGrammarPrompt(input: EssayEvaluationInput) {
  return `${SYSTEM_PREAMBLE}

You are evaluating ONLY Grammatical Range and Accuracy.

Assess:
- Range: does the learner attempt a mix of simple, compound, and complex sentences, or write only
  simple sentences (or only long, uncontrolled ones)?
- Accuracy: how frequent and how serious are grammar errors (articles, tense, subject-verb agreement,
  prepositions, relative clauses, conditionals)? Distinguish frequent minor slips from errors that
  actually obscure meaning.
- Punctuation: are sentences correctly bounded (no run-ons, no fragments punctuated as full sentences)?

${essayContextBlock(input)}

Return the evaluator JSON object now.`;
}

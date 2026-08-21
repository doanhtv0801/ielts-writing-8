import { SYSTEM_PREAMBLE, essayContextBlock } from "@/lib/ai/prompts/shared";
import type { EssayEvaluationInput } from "@/lib/ai/types";

export function buildLexicalResourcePrompt(input: EssayEvaluationInput) {
  return `${SYSTEM_PREAMBLE}

You are evaluating ONLY Lexical Resource. Ignore grammar structure; focus on word choice.

Assess:
- Range: does the learner use varied, topic-appropriate vocabulary, or rely on a narrow set of
  generic words ("good", "bad", "very important", "many things")?
- Precision: are words used with their exact correct meaning?
- Collocation: do word combinations sound natural to a native speaker (e.g. "play a role", not
  "make a role")?
- Spelling: are there spelling errors that would be noticed by an examiner?
- Do NOT reward difficult vocabulary used incorrectly or unnaturally over simpler, precise vocabulary
  used well — natural precision beats forced sophistication.

${essayContextBlock(input)}

Return the evaluator JSON object now.`;
}

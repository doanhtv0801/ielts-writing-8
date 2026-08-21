import { SYSTEM_PREAMBLE, essayContextBlock } from "@/lib/ai/prompts/shared";
import type { EssayEvaluationInput } from "@/lib/ai/types";

export function buildCoherencePrompt(input: EssayEvaluationInput) {
  return `${SYSTEM_PREAMBLE}

You are evaluating ONLY Coherence and Cohesion. Ignore whether the ideas themselves are good; focus on
whether they are organised and connected clearly.

Assess:
- Is there a logical, easy-to-follow progression of ideas across paragraphs?
- Is each paragraph built around one central idea (unity)?
- Are cohesive devices (linking words, referencing, substitution) used naturally, not mechanically
  overused ("Firstly, ... Secondly, ... Moreover, ... Furthermore, ...")?
- Are pronoun/reference words ("this", "it", "these") always clear in what they refer to?

${essayContextBlock(input)}

Return the evaluator JSON object now.`;
}

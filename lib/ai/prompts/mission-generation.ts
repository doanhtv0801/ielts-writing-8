import type { MissionGenerationInput } from "@/lib/ai/types";
import { ERROR_CATEGORY_META } from "@/types/domain";

/**
 * Generates a mission for phases/slots that only have metadata seeded (see
 * data/missions/generated.ts) and no hand-authored lesson yet. Keeps the
 * architecture honest about supporting all 365 missions without requiring
 * 365 hand-written lessons before launch (spec section 28).
 */
export function buildMissionGenerationPrompt(input: MissionGenerationInput): string {
  const weaknessLabels = input.learnerWeaknesses.map((w) => ERROR_CATEGORY_META[w]?.label ?? w);

  return `Design one IELTS Writing practice mission for a learner targeting Band ${input.targetBand}.

Curriculum phase: ${input.phase}
Task focus: ${input.taskType}
This learner's recurring weaknesses: ${weaknessLabels.join(", ") || "none recorded yet"}

Write a mission with a specific, narrow learning objective (not "improve writing" — something like
"write a topic sentence that states one clear controlling idea"), a realistic IELTS-style question or
prompt, clear instructions for what to submit, and a sensible word count range for that specific task
(a whole essay is 250-290 words; a single paragraph or introduction is much shorter).

Return the mission generation JSON object now.`;
}

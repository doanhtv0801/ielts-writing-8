import type { ExerciseGenerationInput } from "@/lib/ai/types";

/**
 * Turns a learner's own recorded errors into multiple-choice micro-exercises.
 * This is what makes the Error Bank "adaptive" rather than a static log —
 * see product spec section 16 (Personalised Practice).
 */
export function buildExerciseGenerationPrompt(input: ExerciseGenerationInput): string {
  return `Create short multiple-choice exercises from a learner's own writing errors, so they practise
fixing the exact pattern they got wrong — not a generic grammar drill.

For each error below, write ONE exercise: a fill-in-the-blank or "choose the correct version" question
built from a sentence similar to (but not identical to) their original mistake, with 2-4 answer
choices and exactly one correct index. Keep each question short and unambiguous.

Learner's errors:
${input.errors
  .map(
    (e, i) =>
      `${i + 1}. [${e.category}] Original: "${e.original}" → Correction: "${e.correction}" (${e.explanation})`
  )
  .join("\n")}

Return the exercise generation JSON object now.`;
}

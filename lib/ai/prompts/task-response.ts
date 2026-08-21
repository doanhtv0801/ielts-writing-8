import { SYSTEM_PREAMBLE, essayContextBlock } from "@/lib/ai/prompts/shared";
import type { EssayEvaluationInput } from "@/lib/ai/types";

export function buildTaskResponsePrompt(input: EssayEvaluationInput) {
  const criterionName = input.taskType === "task1" ? "Task Achievement" : "Task Response";

  return `${SYSTEM_PREAMBLE}

You are evaluating ONLY ${criterionName} (one of the four IELTS Writing criteria). Ignore grammar and
vocabulary except where they actively prevent an idea from being understood.

Assess:
${
  input.taskType === "task1"
    ? "- Does the overview correctly identify the main trends/features?\n- Are key figures and comparisons selected and reported accurately?\n- Is irrelevant detail (e.g. listing every data point) avoided?\n- Is the report the right length and format (no opinions, no story)?"
    : "- Does the essay fully address every part of the prompt?\n- Is a clear, consistent position given (for opinion/discussion prompts)?\n- Are ideas extended with explanation, evidence, or examples — not just stated?\n- Is there a relevant, well-developed conclusion?"
}

${essayContextBlock(input)}

Return the evaluator JSON object now.`;
}

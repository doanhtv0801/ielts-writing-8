import { definedEntries, type WeaknessAnalysisInput } from "@/lib/ai/types";

/**
 * Powers the "Why Isn't This Band 8?" signature feature. Deliberately
 * constrained to the 1-3 most impactful issues — the point is focus, not
 * an exhaustive audit (that's what the full feedback page is for).
 */
export function buildWeaknessAnalysisPrompt(input: WeaknessAnalysisInput): string {
  return `You are analysing why a learner's IELTS Writing ${
    input.taskType === "task1" ? "Task 1 report" : "Task 2 essay"
  } is not yet Band 8, using four specialist evaluations plus their recent recurring error history.

Per-criterion results:
${definedEntries(input.evaluatorResults)
  .map(([criterion, r]) => `- ${criterion}: band ${r.band}. ${r.problems.join(" ")}`)
  .join("\n")}

Error categories that have recurred across this learner's recent attempts: ${
    input.recentErrorCategories.join(", ") || "none recorded yet"
  }

Identify the 1-3 things most responsible for keeping this piece of writing below Band 8. Each one
needs a plain-language title, a one or two sentence explanation of the mechanism (not just "grammar is
weak"), the criterion it maps to, and 1-3 short examples pulled from the evaluator problems/errors
above. Order them by impact, most important first.

Return the weakness analysis JSON object now.`;
}

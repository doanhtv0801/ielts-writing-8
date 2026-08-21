import type { EssayEvaluation } from "@/types/domain";

/**
 * Not a separate AI call today — attempt comparisons are computed
 * deterministically in lib/repo/essays.ts from two EssayEvaluation records
 * (band deltas per criterion). This prompt is kept here, ready to wire in,
 * for a future "explain what changed between attempts in words" feature
 * described in product spec section 14.
 */
export function buildRewriteComparisonPrompt(previous: EssayEvaluation, current: EssayEvaluation): string {
  return `Compare two attempts at the same IELTS writing task and explain, in 2-4 sentences, what
specifically improved or regressed between them. Reference the actual band changes per criterion.

Attempt ${previous.attemptNumber}: overall band ${previous.overallBand}.
${previous.criteria.map((c) => `- ${c.criterion}: ${c.band}`).join("\n")}

Attempt ${current.attemptNumber}: overall band ${current.overallBand}.
${current.criteria.map((c) => `- ${c.criterion}: ${c.band}`).join("\n")}

Focus on the criteria that changed the most. Be specific and encouraging, but honest about anything
that got worse.`;
}

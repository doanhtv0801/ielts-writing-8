import type { CriterionResultMap } from "@/lib/ai/types";

/**
 * The four per-criterion evaluators run independently (see task-response.ts,
 * coherence.ts, lexical-resource.ts, grammar.ts). This module aggregates their
 * bands into one overall estimate — it is arithmetic, not a fifth AI call,
 * which keeps the number auditable and consistent with how IELTS itself
 * defines the overall Writing band (average of the four criteria, rounded).
 */
export function aggregateOverallBand(results: CriterionResultMap): number {
  const bands = Object.values(results)
    .filter((r): r is NonNullable<typeof r> => r !== undefined)
    .map((r) => r.band);
  const mean = bands.reduce((sum, b) => sum + b, 0) / bands.length;
  return roundToNearestHalfBand(mean);
}

/** IELTS rounds the overall band to the nearest whole or half band. */
function roundToNearestHalfBand(value: number): number {
  return Math.round(value * 2) / 2;
}

import type { ChartSpec } from "@/types/domain";
import { PHASE8_CHARTS } from "@/data/missions/task1-charts/phase8";
import { PHASE9_CHARTS } from "@/data/missions/task1-charts/phase9";
import { PHASE10_CHARTS } from "@/data/missions/task1-charts/phase10";

/**
 * All Task 1 chart visuals, keyed by mission number, merged from every
 * phase's chart-spec file. Looked up by
 * components/features/missions/mission-workspace.tsx and rendered by
 * components/features/missions/task1-chart.tsx. A missing entry for a
 * given Task 1 mission number means that mission was judged to have no
 * fixed, visualisable dataset (e.g. a grammar drill that says "invent your
 * own figures") and intentionally has no chart.
 */
export const TASK1_CHART_SPECS: Record<number, ChartSpec> = {
  ...PHASE8_CHARTS,
  ...PHASE9_CHARTS,
  ...PHASE10_CHARTS,
};

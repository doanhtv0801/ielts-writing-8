import type { ChartSpec } from "@/types/domain";

/**
 * Chart visuals for the scattered Task 1 missions in Phase 10 "Band 8
 * Mastery" (311, 317, 321, 324, 336-339, 343, 353, 361). Missions 311, 336,
 * 337, and 338 describe only invented/abstract data with no fixed figures
 * and are intentionally omitted.
 */
export const PHASE10_CHARTS: Record<number, ChartSpec> = {
  317: {
    kind: "pie",
    charts: [
      {
        title: "2010",
        data: [
          { name: "Coal", value: 48 },
          { name: "Gas", value: 22 },
          { name: "Nuclear", value: 18 },
          { name: "Renewables", value: 8 },
          { name: "Other", value: 4 },
        ],
      },
      {
        title: "2024",
        data: [
          { name: "Coal", value: 12 },
          { name: "Gas", value: 28 },
          { name: "Nuclear", value: 15 },
          { name: "Renewables", value: 40 },
          { name: "Other", value: 5 },
        ],
      },
    ],
  },
  321: {
    kind: "process",
    stages: [
      "Seawater drawn in through an intake pipe",
      "Passed through a filter to remove debris and sediment",
      "Pumped through a reverse osmosis membrane under high pressure to remove salt",
      "Minerals added back for taste and health",
      "Stored in a reservoir before distribution to homes",
    ],
  },
  324: {
    kind: "bar",
    unit: " hrs",
    categories: ["18-30", "31-45", "46-60", "61+"],
    series: [{ name: "Weekly leisure hours, 2023", values: [22, 14, 17, 28] }],
  },
  339: {
    kind: "table",
    columns: ["City", "Car ownership, 2023"],
    rows: [
      ["City A", "62%"],
      ["City B", "34%"],
      ["City C", "33%"],
      ["City D", "35%"],
      ["City E", "61%"],
    ],
  },
  343: {
    kind: "line",
    unit: "%",
    categories: ["2015", "2023"],
    series: [
      { name: "Region A", values: [12, 4] },
      { name: "Region B", values: [7, 7] },
      { name: "Region C", values: [8, 6] },
      { name: "Region D", values: [6, 8] },
    ],
  },
  353: {
    kind: "bar",
    unit: "%",
    categories: ["A", "B", "C", "D", "E", "F"],
    series: [{ name: "Renewables' share of electricity, 2023", values: [68, 55, 40, 38, 22, 18] }],
  },
  361: {
    kind: "pie",
    charts: [
      {
        title: "2000",
        data: [
          { name: "Bathing/showering", value: 35 },
          { name: "Laundry", value: 20 },
          { name: "Toilet flushing", value: 25 },
          { name: "Garden/outdoor", value: 15 },
          { name: "Other", value: 5 },
        ],
      },
      {
        title: "2023",
        data: [
          { name: "Bathing/showering", value: 30 },
          { name: "Laundry", value: 18 },
          { name: "Toilet flushing", value: 15 },
          { name: "Garden/outdoor", value: 12 },
          { name: "Other", value: 25 },
        ],
      },
    ],
  },
};

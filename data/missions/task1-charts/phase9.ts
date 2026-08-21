import type { ChartSpec } from "@/types/domain";

/**
 * Chart visuals for Phase 9 "Process & Maps" (missions 276-305). Process
 * missions use the "process" kind with the exact stage list given in that
 * block's full-report mission; map missions use the "map" kind with the
 * exact before/after items given in the question text. Purely abstract
 * drills that ask the learner to invent their own process/features (277,
 * 280, 284, 285, 287, 289, 292, 293, 301, 302, 303) have no fixed dataset
 * and are intentionally omitted.
 */

const COCOA_PROCESS: ChartSpec = {
  kind: "process",
  stages: [
    "Cocoa pods harvested from trees",
    "Beans removed and left to ferment for several days",
    "Fermented beans dried and roasted",
    "Roasted beans ground into a paste",
    "Paste mixed with sugar and milk, moulded into bars",
    "Bars cooled, wrapped, and packaged",
  ],
};

const COASTAL_VILLAGE_MAP_SIMPLE: ChartSpec = {
  kind: "map",
  beforeLabel: "1980",
  afterLabel: "2020",
  beforeItems: ["Farmland covering most of the village", "Small fishing harbour"],
  afterItems: ["Hotel resort and housing estate replacing the farmland", "Fishing harbour largely unchanged"],
};

const COASTAL_VILLAGE_MAP_FULL: ChartSpec = {
  kind: "map",
  beforeLabel: "1980",
  afterLabel: "2020",
  beforeItems: [
    "Most of the land used as farmland",
    "Fishing harbour on the eastern side",
    "A single road running north to south",
  ],
  afterItems: [
    "Farmland replaced by a hotel resort and housing estate",
    "A second road built connecting the village to the highway",
    "A marina added beside the otherwise unchanged harbour",
  ],
};

export const PHASE9_CHARTS: Record<number, ChartSpec> = {
  279: COCOA_PROCESS,
  281: COCOA_PROCESS,
  282: COCOA_PROCESS,
  283: COCOA_PROCESS,
  286: COCOA_PROCESS,
  288: {
    kind: "process",
    stages: [
      "Oranges harvested from orchards",
      "Transported to processing plant and washed",
      "Squeezed by machine to extract the juice",
      "Juice filtered to remove pulp and seeds",
      "Juice pasteurised by brief heating",
      "Juice bottled and labelled for distribution",
    ],
  },
  290: {
    kind: "process",
    stages: [
      "Glass bottles collected",
      "Collected glass sorted by colour",
      "Sorted glass crushed",
      "Crushed glass melted",
      "Molten glass remoulded into new bottles",
    ],
  },
  294: COASTAL_VILLAGE_MAP_SIMPLE,
  295: COASTAL_VILLAGE_MAP_SIMPLE,
  296: COASTAL_VILLAGE_MAP_SIMPLE,
  297: COASTAL_VILLAGE_MAP_FULL,
  299: COASTAL_VILLAGE_MAP_FULL,
  300: {
    kind: "map",
    beforeLabel: "2000",
    afterLabel: "2023",
    beforeItems: ["One main library", "Two lecture halls", "Large area of parkland to the south"],
    afterItems: [
      "Second library built beside the first",
      "Parkland reduced by half for new student housing",
      "Sports centre built on the eastern edge (former car park)",
    ],
  },
  304: {
    kind: "process",
    stages: [
      "Flour, water, yeast, and salt mixed into a dough",
      "Dough kneaded by hand or machine",
      "Dough left to rise for one to two hours",
      "Dough shaped into loaves",
      "Loaves left to rise a second time",
      "Loaves baked in a hot oven",
    ],
  },
  305: {
    kind: "process",
    stages: [
      "Sunlight strikes photovoltaic panels",
      "Panels convert sunlight into direct current (DC) electricity",
      "An inverter converts the DC electricity into alternating current (AC)",
      "AC electricity passes through a transformer to adjust voltage",
      "Electricity is fed into the grid",
      "Electricity is distributed to homes and businesses",
    ],
  },
};

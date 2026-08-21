import type { ChartSpec } from "@/types/domain";

/**
 * Chart visuals for Phase 8 "Task 1 Charts" (missions 216-275). Values are taken
 * directly from each mission's question text where it gives concrete figures;
 * where the mission says "invent plausible data" or only describes a shape/
 * pattern, the numbers here are a representative illustration consistent with
 * that description. A handful of purely conceptual/language missions with no
 * describable chart (216, 222, 224, 235, 237, 242, 246, 249, 257, 258, 259) are
 * intentionally omitted.
 */
export const PHASE8_CHARTS: Record<number, ChartSpec> = {
  217: {
    kind: "bar",
    unit: " GBP",
    categories: ["16-24", "25-40", "41-60", "61+"],
    series: [{ name: "Monthly entertainment spend", values: [85, 120, 95, 60] }],
  },
  218: {
    kind: "line",
    unit: "%",
    categories: ["2010", "2015", "2020"],
    series: [
      { name: "UK", values: [10, 35, 68] },
      { name: "Germany", values: [8, 20, 32] },
      { name: "France", values: [7, 18, 28] },
    ],
  },
  219: {
    kind: "bar",
    unit: " kg",
    categories: ["A", "B", "C", "D", "E", "F"],
    series: [{ name: "Coffee consumption (kg/capita)", values: [8.2, 7.9, 7.1, 4.5, 3.8, 1.2] }],
  },
  220: {
    kind: "line",
    unit: "%",
    categories: ["2005", "2012", "2020"],
    series: [
      { name: "Car", values: [60, 48, 35] },
      { name: "Cycling", values: [5, 15, 25] },
      { name: "Public transport", values: [32, 33, 32] },
    ],
  },
  221: {
    kind: "line",
    unit: "%",
    categories: ["Year 1", "Year 2", "Year 3"],
    series: [
      { name: "Group A", values: [50, 40, 30] },
      { name: "Group B", values: [55, 45, 35] },
      { name: "Group C", values: [20, 35, 55] },
      { name: "Group D", values: [18, 32, 50] },
    ],
  },
  223: {
    kind: "pie",
    charts: [
      {
        title: "Market share by company",
        data: [
          { name: "Company A", value: 35 },
          { name: "Company B", value: 25 },
          { name: "Company C", value: 20 },
          { name: "Company D", value: 12 },
          { name: "Company E", value: 8 },
        ],
      },
    ],
  },
  225: {
    kind: "bar",
    unit: "%",
    categories: ["Japan", "Brazil", "Germany", "Canada"],
    series: [
      { name: "2010", values: [28, 22, 35, 40] },
      { name: "2020", values: [41, 30, 37, 36] },
    ],
  },
  226: {
    kind: "line",
    categories: ["2015", "2019", "2023"],
    series: [
      { name: "Museum A", values: [20, 45, 75] },
      { name: "Museum B", values: [70, 45, 25] },
      { name: "Museum C", values: [40, 41, 40] },
    ],
  },
  227: {
    kind: "line",
    categories: ["2018", "2019", "2020", "2021", "2022"],
    series: [
      { name: "Upward", values: [10, 20, 35, 55, 80] },
      { name: "Downward", values: [80, 60, 45, 25, 10] },
      { name: "Fluctuating", values: [40, 55, 35, 60, 38] },
      { name: "Flat", values: [50, 51, 49, 50, 50] },
    ],
  },
  228: {
    kind: "line",
    categories: ["Year 1", "Year 2", "Year 3", "Year 4"],
    series: [{ name: "Value", values: [20, 55, 62, 68] }],
  },
  229: {
    kind: "line",
    unit: "%",
    categories: ["2010", "2016", "2022"],
    series: [
      { name: "Country A", values: [15, 55, 92] },
      { name: "Country B", values: [18, 58, 90] },
      { name: "Country C", values: [20, 40, 60] },
      { name: "Country D", values: [35, 42, 38] },
    ],
  },
  230: {
    kind: "line",
    unit: "%",
    categories: ["2010", "2016", "2022"],
    series: [
      { name: "Country A", values: [15, 55, 92] },
      { name: "Country B", values: [18, 58, 90] },
      { name: "Country C", values: [20, 40, 60] },
      { name: "Country D", values: [35, 42, 38] },
    ],
  },
  231: {
    kind: "line",
    unit: "%",
    categories: ["2010", "2016", "2022"],
    series: [
      { name: "Country A", values: [15, 55, 92] },
      { name: "Country B", values: [18, 58, 90] },
    ],
  },
  232: {
    kind: "line",
    unit: "%",
    categories: ["2010", "2016", "2022"],
    series: [
      { name: "Country A", values: [18, 55, 93] },
      { name: "Country B", values: [16, 52, 92] },
      { name: "Country C", values: [22, 40, 60] },
      { name: "Country D", values: [35, 45, 38] },
    ],
  },
  233: {
    kind: "line",
    categories: ["2000", "2010", "2020"],
    series: [
      { name: "Line X", values: [80, 55, 40] },
      { name: "Line Y", values: [10, 25, 38] },
    ],
  },
  234: {
    kind: "line",
    categories: ["2018", "2019", "2020"],
    series: [{ name: "Sales", values: [50, 68, 84] }],
  },
  236: {
    kind: "line",
    unit: "k",
    categories: ["2000", "2005", "2010", "2015", "2020"],
    series: [
      { name: "City X", values: [200, 240, 280, 310, 350] },
      { name: "City Y", values: [150, 200, 260, 320, 400] },
    ],
  },
  238: {
    kind: "line",
    categories: ["1990", "2005", "2020"],
    series: [
      { name: "Residential", values: [20, 45, 75] },
      { name: "Commercial", values: [15, 25, 35] },
      { name: "Industrial", values: [65, 45, 25] },
    ],
  },
  239: {
    kind: "line",
    categories: ["1990", "2005", "2020"],
    series: [
      { name: "Residential", values: [15, 45, 80] },
      { name: "Commercial", values: [10, 14, 18] },
      { name: "Industrial", values: [70, 50, 28] },
    ],
  },
  240: {
    kind: "line",
    unit: "%",
    categories: ["2000", "2005", "2010", "2015", "2020"],
    series: [
      { name: "Country A", values: [5, 8, 12, 45, 78] },
      { name: "Country B", values: [10, 22, 35, 50, 65] },
      { name: "Country C", values: [8, 20, 35, 48, 50] },
    ],
  },
  241: {
    kind: "bar",
    unit: " kg",
    categories: ["A", "B", "C", "D", "E"],
    series: [{ name: "Coffee consumption (kg/capita), 2022", values: [8.5, 7.2, 6.8, 4.1, 2.3] }],
  },
  243: {
    kind: "bar",
    unit: " hrs",
    categories: ["A", "B", "C", "D", "E"],
    series: [
      { name: "Women", values: [45, 38, 30, 26, 24] },
      { name: "Men", values: [16, 18, 20, 22, 23] },
    ],
  },
  244: {
    kind: "bar",
    unit: " hrs",
    categories: ["A", "B", "C", "D", "E"],
    series: [
      { name: "Women", values: [45, 38, 30, 26, 24] },
      { name: "Men", values: [16, 18, 20, 22, 23] },
    ],
  },
  245: {
    kind: "bar",
    unit: " hrs",
    categories: ["A", "B", "C", "D", "E"],
    series: [
      { name: "Women", values: [45, 38, 30, 26, 24] },
      { name: "Men", values: [16, 18, 20, 22, 23] },
    ],
  },
  247: {
    kind: "bar",
    unit: " hrs",
    categories: ["A", "B", "C", "D", "E"],
    series: [
      { name: "Women", values: [45, 38, 30, 26, 24] },
      { name: "Men", values: [16, 18, 20, 22, 23] },
    ],
  },
  248: {
    kind: "bar",
    unit: "%",
    categories: ["A", "B", "C", "D"],
    series: [{ name: "Smartphone ownership, 2022", values: [58, 64, 71, 79] }],
  },
  250: {
    kind: "bar",
    unit: "%",
    categories: ["V", "W", "X", "Y", "Z"],
    series: [{ name: "Market share, 2023", values: [38, 27, 18, 11, 6] }],
  },
  251: {
    kind: "pie",
    charts: [
      {
        title: "Household energy usage by source",
        data: [
          { name: "Heating", value: 42 },
          { name: "Electricity", value: 31 },
          { name: "Hot water", value: 15 },
          { name: "Cooking", value: 8 },
          { name: "Other", value: 4 },
        ],
      },
    ],
  },
  252: {
    kind: "pie",
    charts: [
      {
        title: "Household energy usage by source",
        data: [
          { name: "Heating", value: 42 },
          { name: "Electricity", value: 31 },
          { name: "Hot water", value: 15 },
          { name: "Cooking", value: 8 },
          { name: "Other", value: 4 },
        ],
      },
    ],
  },
  253: {
    kind: "pie",
    charts: [
      {
        title: "Household energy usage by source",
        data: [
          { name: "Heating", value: 42 },
          { name: "Electricity", value: 31 },
          { name: "Hot water", value: 15 },
          { name: "Cooking", value: 8 },
          { name: "Other", value: 4 },
        ],
      },
    ],
  },
  254: {
    kind: "pie",
    charts: [
      {
        title: "Household energy usage by source",
        data: [
          { name: "Heating", value: 42 },
          { name: "Electricity", value: 31 },
          { name: "Hot water", value: 15 },
          { name: "Cooking", value: 8 },
          { name: "Other", value: 4 },
        ],
      },
    ],
  },
  255: {
    kind: "pie",
    charts: [
      {
        title: "Household spending, 2000",
        data: [
          { name: "Food", value: 30 },
          { name: "Housing", value: 25 },
          { name: "Transport", value: 15 },
          { name: "Technology", value: 5 },
          { name: "Other", value: 25 },
        ],
      },
      {
        title: "Household spending, 2020",
        data: [
          { name: "Food", value: 20 },
          { name: "Housing", value: 28 },
          { name: "Transport", value: 14 },
          { name: "Technology", value: 18 },
          { name: "Other", value: 20 },
        ],
      },
    ],
  },
  256: {
    kind: "pie",
    charts: [
      {
        title: "Household spending, 2000",
        data: [
          { name: "Food", value: 30 },
          { name: "Housing", value: 25 },
          { name: "Transport", value: 15 },
          { name: "Technology", value: 5 },
          { name: "Other", value: 25 },
        ],
      },
      {
        title: "Household spending, 2020",
        data: [
          { name: "Food", value: 20 },
          { name: "Housing", value: 28 },
          { name: "Transport", value: 14 },
          { name: "Technology", value: 18 },
          { name: "Other", value: 20 },
        ],
      },
    ],
  },
  260: {
    kind: "pie",
    charts: [
      {
        title: "Electricity generation sources, 2005",
        data: [
          { name: "Coal", value: 55 },
          { name: "Gas", value: 25 },
          { name: "Nuclear", value: 12 },
          { name: "Renewables", value: 5 },
          { name: "Other", value: 3 },
        ],
      },
      {
        title: "Electricity generation sources, 2023",
        data: [
          { name: "Coal", value: 15 },
          { name: "Gas", value: 30 },
          { name: "Nuclear", value: 15 },
          { name: "Renewables", value: 35 },
          { name: "Other", value: 5 },
        ],
      },
    ],
  },
  261: {
    kind: "table",
    columns: ["City", "2020", "2021", "2022", "2023"],
    rows: [
      ["City A", 850, 910, 875, 930],
      ["City B", 620, 590, 640, 610],
      ["City C", 1200, 1150, 1280, 1240],
      ["City D", 430, 410, 455, 440],
    ],
  },
  262: {
    kind: "table",
    columns: ["City", "2020", "2021", "2022", "2023"],
    rows: [
      ["City A", 850, 910, 875, 930],
      ["City B", 620, 590, 640, 610],
      ["City C", 1200, 1150, 1280, 1240],
      ["City D", 430, 410, 455, 440],
    ],
  },
  263: {
    kind: "table",
    columns: ["Department", "2015", "2023"],
    rows: [
      ["Engineering", 400, 850],
      ["Business", 350, 720],
      ["Arts", 300, 260],
      ["Sciences", 280, 290],
    ],
  },
  264: {
    kind: "mixed",
    items: [
      {
        label: "Total energy production (units)",
        chart: { kind: "bar", categories: ["2000", "2020"], series: [{ name: "Production", values: [100, 180] }] },
      },
      {
        label: "Renewables' share of production",
        chart: {
          kind: "pie",
          charts: [
            { title: "2000", data: [{ name: "Renewables", value: 5 }, { name: "Other sources", value: 95 }] },
            { title: "2020", data: [{ name: "Renewables", value: 35 }, { name: "Other sources", value: 65 }] },
          ],
        },
      },
    ],
  },
  265: {
    kind: "mixed",
    items: [
      {
        label: "Total energy production (units)",
        chart: { kind: "bar", categories: ["2000", "2020"], series: [{ name: "Production", values: [100, 180] }] },
      },
      {
        label: "Renewables' share of production",
        chart: {
          kind: "pie",
          charts: [
            { title: "2000", data: [{ name: "Renewables", value: 5 }, { name: "Other sources", value: 95 }] },
            { title: "2020", data: [{ name: "Renewables", value: 35 }, { name: "Other sources", value: 65 }] },
          ],
        },
      },
    ],
  },
  266: {
    kind: "mixed",
    items: [
      {
        label: "Total energy production (units)",
        chart: { kind: "bar", categories: ["2000", "2020"], series: [{ name: "Production", values: [100, 180] }] },
      },
      {
        label: "Energy sources",
        chart: {
          kind: "pie",
          charts: [
            {
              title: "2000",
              data: [
                { name: "Coal", value: 60 },
                { name: "Renewables", value: 5 },
                { name: "Other", value: 35 },
              ],
            },
            {
              title: "2020",
              data: [
                { name: "Coal", value: 25 },
                { name: "Renewables", value: 35 },
                { name: "Other", value: 40 },
              ],
            },
          ],
        },
      },
    ],
  },
  270: {
    kind: "table",
    columns: ["Department", "2015", "2023"],
    rows: [
      ["Engineering", 400, 850],
      ["Business", 350, 720],
      ["Arts", 300, 260],
      ["Sciences", 280, 290],
    ],
  },
  271: {
    kind: "line",
    unit: "%",
    categories: ["2000", "2010", "2020"],
    series: [
      { name: "Renewables", values: [5, 18, 35] },
      { name: "Coal", values: [60, 42, 25] },
    ],
  },
  272: {
    kind: "line",
    unit: "%",
    categories: ["2000", "2010", "2020"],
    series: [{ name: "Internet usage", values: [12, 55, 88] }],
  },
  273: {
    kind: "table",
    columns: ["City", "2010", "2023"],
    rows: [
      ["P", "15%", "62%"],
      ["Q", "40%", "55%"],
      ["R", "20%", "25%"],
      ["S", "10%", "70%"],
      ["T", "50%", "52%"],
    ],
  },
  274: {
    kind: "table",
    columns: ["City", "2010", "2023"],
    rows: [
      ["P", "15%", "62%"],
      ["Q", "40%", "55%"],
      ["R", "20%", "25%"],
      ["S", "10%", "70%"],
      ["T", "50%", "52%"],
    ],
  },
  275: {
    kind: "mixed",
    items: [
      {
        label: "Total annual passenger journeys (millions)",
        chart: { kind: "bar", categories: ["2005", "2023"], series: [{ name: "Journeys", values: [200, 340] }] },
      },
      {
        label: "Journeys by mode",
        chart: {
          kind: "pie",
          charts: [
            {
              title: "2005",
              data: [
                { name: "Bus", value: 70 },
                { name: "Subway", value: 20 },
                { name: "Tram", value: 8 },
                { name: "Ferry", value: 2 },
              ],
            },
            {
              title: "2023",
              data: [
                { name: "Bus", value: 45 },
                { name: "Subway", value: 35 },
                { name: "Tram", value: 15 },
                { name: "Ferry", value: 5 },
              ],
            },
          ],
        },
      },
    ],
  },
};

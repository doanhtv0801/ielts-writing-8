import type { Mission } from "@/types/domain";

/** Missions 251-260 — Pie Charts: recognition, proportion vocabulary, comparing two pie charts, and the third full Task 1 report. */
export const PHASE8_PART4: Mission[] = [
  {
    number: 251,
    title: "Pie Charts — Chart Recognition & Structure",
    phase: 8,
    difficulty: "proficient",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement"],
    missionType: "lesson",
    learningObjective: "Recognise that pie charts describe proportions of a whole, and plan a report around the largest, smallest, and any notable segments.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Pie charts show how a whole is divided into parts, so every figure should be understood as a share of 100%, not an absolute quantity. The overview should identify the largest and smallest segments and any segments that together dominate the chart (e.g., \"the top three categories accounted for over 80% of the total\").",
      },
    ],
    question:
      "A pie chart shows household energy usage by source: heating 42%, electricity 31%, hot water 15%, cooking 8%, other 4%. Identify which single fact you would prioritise for the overview.",
    instructions: "Write one sentence.",
    minWords: 15,
    maxWords: 45,
  },
  {
    number: 252,
    title: "Pie Chart Vocabulary: Proportion Language",
    phase: 8,
    difficulty: "proficient",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["lexical_resource"],
    missionType: "vocabulary",
    learningObjective: "Use varied proportion vocabulary (fraction, percentage, and descriptive phrasing) instead of repeating \"percent\" for every figure.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "list",
        content: "Proportion vocabulary:",
        items: [
          "accounted for / made up / represented [X]% of the total",
          "just under/over a third / a quarter / half",
          "the majority/minority of",
          "a negligible/tiny proportion",
          "the remaining [X]% was divided between...",
        ],
      },
    ],
    question:
      "Using the Mission 251 energy-usage data, write two sentences describing different segments, each using a different phrase from the list above.",
    instructions: "Write two separate sentences.",
    minWords: 25,
    maxWords: 70,
  },
  {
    number: 253,
    title: "Pie Chart: Writing the Overview",
    phase: 8,
    difficulty: "proficient",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Write an overview for a pie chart naming the largest and smallest segments without listing every figure.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "Apply Mission 251's principle: name the dominant segment(s) and the smallest, without listing all five categories in the overview.",
      },
    ],
    question:
      "Write an overview (2 sentences) for the Mission 251 energy-usage pie chart data (heating 42%, electricity 31%, hot water 15%, cooking 8%, other 4%).",
    instructions: "Write the overview only.",
    minWords: 30,
    maxWords: 65,
  },
  {
    number: 254,
    title: "Pie Chart: Body Paragraph Practice",
    phase: 8,
    difficulty: "proficient",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement", "coherence_cohesion", "lexical_resource"],
    missionType: "paragraph",
    learningObjective: "Write a complete body paragraph for a pie chart, grouping smaller segments together rather than giving each its own sentence.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "For five or more segments, the three smallest can often be grouped into one sentence (\"the remaining three categories together accounted for just 27% of usage\") rather than each getting equal individual treatment.",
      },
    ],
    question:
      "Using the Mission 251 energy-usage data, write a body paragraph covering hot water, cooking, and other, grouping the smaller categories appropriately.",
    instructions: "Aim for 50-90 words.",
    minWords: 50,
    maxWords: 100,
  },
  {
    number: 255,
    title: "Multiple Pie Charts: Describing Change Between Two Charts",
    phase: 8,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement", "coherence_cohesion"],
    missionType: "lesson",
    learningObjective: "Describe how proportions changed between two pie charts representing different years, rather than describing each chart separately.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "A common Task 1 format shows two pie charts for the same categories at two different times. The strongest reports directly compare the same category across both charts (\"the share of X grew from Y% to Z%\") rather than fully describing chart 1, then separately and disconnectedly describing chart 2.",
      },
      {
        type: "comparison",
        content: "Two separate descriptions vs one integrated comparison",
        before: "Separate: \"In 2000, transport accounted for 20% of emissions. [new paragraph] In 2020, transport accounted for 35% of emissions.\"",
        after: "Integrated: \"Transport's share of emissions rose considerably, from 20% in 2000 to 35% in 2020, making it the largest single contributor by the end of the period.\"",
      },
    ],
    question:
      "Two pie charts show household spending categories in 2000 and 2020. In 2000, food was 30% and technology was 5%; in 2020, food was 20% and technology was 18%. Write one integrated sentence comparing food's share across both years, and one for technology's.",
    instructions: "Write two sentences.",
    minWords: 30,
    maxWords: 75,
  },
  {
    number: 256,
    title: "Pie Chart: Full Report Practice",
    phase: 8,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "task1_report",
    learningObjective: "Write a complete two-pie-chart report that integrates comparisons across both charts rather than describing them separately.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "This report applies Mission 255's integrated-comparison approach to the household spending dataset.",
      },
    ],
    question:
      "The two pie charts below show the breakdown of household spending in a country in 2000 and 2020. In 2000: food 30%, housing 25%, transport 15%, technology 5%, other 25%. In 2020: food 20%, housing 28%, transport 14%, technology 18%, other 20%. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    instructions: "Write a complete report of at least 150 words.",
    minWords: 150,
    maxWords: 200,
  },
  {
    number: 257,
    title: "Accurate Percentage & Fraction Language",
    phase: 8,
    difficulty: "proficient",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["grammatical_range", "lexical_resource"],
    missionType: "grammar",
    learningObjective: "Use percentage and fraction language grammatically, including \"percentage point\" vs \"percent\" and correct fraction agreement.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "\"Percentage point\" (an absolute difference between two percentages) is often confused with \"percent\" (a relative change) — this distinction affects accuracy under Grammatical Range and Task Achievement. Fractions also require correct agreement: \"a quarter of households were...\", \"two-thirds of respondents said...\".",
      },
      {
        type: "example",
        content:
          "\"The share of spending on technology rose by 13 percentage points (from 5% to 18%)\" — not \"rose by 13%\", which would incorrectly imply a relative increase of 13% from the original 5%.",
      },
    ],
    question:
      "Write one sentence correctly using \"percentage point(s)\" to describe a change from 20% to 35%.",
    instructions: "Write one sentence.",
    minWords: 15,
    maxWords: 40,
  },
  {
    number: 258,
    title: "Avoiding Over-Precision: Rounding Appropriately",
    phase: 8,
    difficulty: "proficient",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement"],
    missionType: "lesson",
    learningObjective: "Round figures to a level of precision that matches the source data, avoiding both false precision and excessive vagueness.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "If a chart clearly labels a segment as 42%, report it as 42% — inventing \"approximately 40%\" when an exact figure is given loses accuracy. Conversely, if reading an unlabelled point on a graph, use approximation language (Mission 235) rather than guessing a suspiciously precise number like \"43.7%\".",
      },
    ],
    question:
      "State which is more appropriate and why: reporting a clearly labelled 27% segment as (a) \"27%\" or (b) \"approximately a quarter.\"",
    instructions: "Write 2 sentences.",
    minWords: 25,
    maxWords: 60,
  },
  {
    number: 259,
    title: "Self-Editing a Pie Chart Report",
    phase: 8,
    difficulty: "proficient",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement", "coherence_cohesion", "lexical_resource"],
    missionType: "lesson",
    learningObjective: "Apply a targeted checklist to catch the most common Task Achievement weaknesses in pie chart reports.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "list",
        content: "Self-editing checklist:",
        items: [
          "Does the overview name the largest/smallest segments without listing every category?",
          "Are smaller segments grouped together in body paragraphs rather than each given equal separate treatment?",
          "If two charts are compared, is each category compared directly across both charts, rather than described chart-by-chart?",
          "Are percentages reported at the source's precision, with percentage-point language used correctly for changes?",
        ],
      },
    ],
    question:
      "Apply this checklist to your report from Mission 256 and list which items pass and which need revision.",
    instructions: "Write a short checklist review, 40-80 words.",
    minWords: 40,
    maxWords: 90,
  },
  {
    number: 260,
    title: "Third Full Task 1 Report: Pie Charts",
    phase: 8,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "task1_report",
    learningObjective: "Write a complete pie chart report that demonstrates full command of the Pie Charts block: proportion language, category grouping, and integrated two-chart comparison.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "This is your third full Task 1 report and the Pie Charts block capstone. Every skill from Missions 251-259 applies: identifying the dominant and smallest segments, grouping minor categories, integrating comparisons across two charts, and using precise percentage-point language.",
      },
      {
        type: "callout",
        content: "Compare this attempt's feedback with Missions 225 and 250 in Progress Analytics.",
      },
    ],
    question:
      "The two pie charts below show the sources of electricity generation in a country in 2005 and 2023. In 2005: coal 55%, gas 25%, nuclear 12%, renewables 5%, other 3%. In 2023: coal 15%, gas 30%, nuclear 15%, renewables 35%, other 5%. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    instructions: "Write a complete report of at least 150 words.",
    minWords: 150,
    maxWords: 200,
  },
];

import type { Mission } from "@/types/domain";

/** Missions 241-250 — Bar Charts: recognition, comparison vocabulary, category grouping, and the second full Task 1 report. */
export const PHASE8_PART3: Mission[] = [
  {
    number: 241,
    title: "Bar Charts — Chart Recognition & Structure",
    phase: 8,
    difficulty: "proficient",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement"],
    missionType: "lesson",
    learningObjective: "Recognise whether a bar chart shows change over time or a static comparison, and plan accordingly.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Bar charts can show either a static snapshot (comparing categories at one point in time) or change over time (comparing categories across multiple periods). Reading the axes correctly at the planning stage determines whether you need comparison language, trend language, or both.",
      },
      {
        type: "example",
        content:
          "A bar chart with one bar per country for 2020 needs only static comparison language. A bar chart with grouped bars per country for 2000, 2010, and 2020 needs trend language within each country plus comparison language across countries.",
      },
    ],
    question:
      "A bar chart shows coffee consumption per capita in five countries for a single year (2022). State whether this needs trend or comparison language, and why.",
    instructions: "Write 2 sentences.",
    minWords: 25,
    maxWords: 60,
  },
  {
    number: 242,
    title: "Bar Chart Vocabulary: Comparison Language",
    phase: 8,
    difficulty: "proficient",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["lexical_resource"],
    missionType: "vocabulary",
    learningObjective: "Use graded comparison vocabulary that reflects the actual size of a difference, from marginal to enormous.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "list",
        content: "Graded comparison vocabulary (largest to smallest difference):",
        items: [
          "vastly/overwhelmingly higher than",
          "considerably/significantly higher than",
          "moderately higher than",
          "slightly/marginally higher than",
          "virtually identical to / on a par with",
        ],
      },
      {
        type: "callout",
        content: "Using \"significantly\" for every comparison regardless of actual size is a Lexical Resource weakness examiners notice — match the word to the real gap in the data.",
      },
    ],
    question:
      "Write three sentences comparing bar-chart categories with three different-sized gaps (large, moderate, tiny), using appropriately graded vocabulary for each.",
    instructions: "Write three separate sentences.",
    minWords: 30,
    maxWords: 80,
  },
  {
    number: 243,
    title: "Bar Chart: Writing the Overview",
    phase: 8,
    difficulty: "proficient",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Write an overview for a bar chart naming the highest, lowest, and any striking contrast without specific numbers.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "For a static bar chart, the overview centres on the extremes and any notable grouping — not a trend, since there's only one time point.",
      },
    ],
    question:
      "Write an overview (2-3 sentences) for this data: a bar chart shows average weekly hours spent on housework by gender across five countries. In every country, women reported considerably more hours than men, with the gap being largest in Country A and smallest in Country E.",
    instructions: "Write the overview only.",
    minWords: 35,
    maxWords: 75,
  },
  {
    number: 244,
    title: "Bar Chart: Grouping by Category",
    phase: 8,
    difficulty: "proficient",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["coherence_cohesion"],
    missionType: "lesson",
    learningObjective: "Group bar chart categories that share a similar value or behaviour into the same body paragraph.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "As with line graphs, group by similarity rather than by the order categories are listed. For the housework dataset in Mission 243, countries with a large gender gap could form one paragraph, and countries with a smaller gap the other.",
      },
    ],
    question:
      "Using the Mission 243 dataset, write one sentence stating how you would split the five countries into two body paragraphs.",
    instructions: "Write one or two sentences.",
    minWords: 20,
    maxWords: 55,
  },
  {
    number: 245,
    title: "Bar Chart: Body Paragraph Practice",
    phase: 8,
    difficulty: "proficient",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement", "coherence_cohesion", "lexical_resource"],
    missionType: "paragraph",
    learningObjective: "Write a complete body paragraph for a bar chart with specific figures and graded comparison vocabulary.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "Write the body paragraph covering the countries with the largest gender gap from the Mission 243 dataset (invent plausible specific figures).",
      },
    ],
    question:
      "Using the Mission 243 housework dataset, write the body paragraph covering the two or three countries with the largest gender gap, with invented specific figures consistent with the overview.",
    instructions: "Aim for 60-100 words.",
    minWords: 60,
    maxWords: 110,
  },
  {
    number: 246,
    title: "Comparative Bar Charts: Describing Differences Precisely",
    phase: 8,
    difficulty: "proficient",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["lexical_resource", "grammatical_range"],
    missionType: "grammar",
    learningObjective: "Use comparative and superlative grammar precisely, including multiplier structures (twice as many, three times higher).",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Precise comparative grammar strengthens both Lexical Resource and Grammatical Range: comparatives (higher than), superlatives (the highest), and multiplier structures (twice as many as, three times the figure for).",
      },
      {
        type: "example",
        content: "\"At 45 hours per week, women in Country A spent almost three times as long on housework as men, who averaged just 16 hours.\"",
      },
    ],
    question:
      "Write one sentence using a multiplier structure (e.g. \"twice as many\", \"three times higher\") to compare two invented figures.",
    instructions: "Write one sentence.",
    minWords: 15,
    maxWords: 45,
  },
  {
    number: 247,
    title: "Bar Chart: Full Report Practice",
    phase: 8,
    difficulty: "proficient",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "task1_report",
    learningObjective: "Write a complete bar chart report combining introduction, overview, and two body paragraphs.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "This report combines Missions 241-246 using the housework dataset.",
      },
    ],
    question:
      "The bar chart below shows average weekly hours spent on housework by gender across five countries (A, B, C, D, E). In Country A, women averaged 45 hours and men 16 hours. In Country B, women averaged 38 hours and men 18 hours. In Country C, women averaged 30 hours and men 20 hours. In Country D, women averaged 26 hours and men 22 hours. In Country E, women averaged 24 hours and men 23 hours. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    instructions: "Write a complete report of at least 150 words.",
    minWords: 150,
    maxWords: 200,
  },
  {
    number: 248,
    title: "Bar Chart vs Line Graph: When Static vs Trend Language Applies",
    phase: 8,
    difficulty: "proficient",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement", "lexical_resource"],
    missionType: "rewrite",
    learningObjective: "Correctly switch between static comparison language and trend language depending on what the chart actually shows.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "A common error is applying trend language (\"rose\", \"increased\") to a single-year snapshot that has no time dimension, or applying only static comparison language to a chart that spans several years and therefore needs trend verbs too.",
      },
      {
        type: "comparison",
        content: "Trend language misapplied to a snapshot vs corrected",
        before: "Incorrect (single-year snapshot): \"Coffee consumption increased from Brazil to Finland.\" (there's no time axis — this isn't a trend)",
        after: "Correct: \"Coffee consumption was considerably higher in Finland than in Brazil.\"",
      },
    ],
    question:
      "This sentence misapplies trend language to a single-year snapshot chart — rewrite it correctly: \"Smartphone ownership rose from Country A to Country D.\" (all four countries measured in the same year, 2022)",
    instructions: "Write one corrected sentence.",
    minWords: 15,
    maxWords: 45,
  },
  {
    number: 249,
    title: "Self-Editing a Bar Chart Report",
    phase: 8,
    difficulty: "proficient",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement", "coherence_cohesion", "lexical_resource"],
    missionType: "lesson",
    learningObjective: "Apply a targeted checklist to catch the most common Task Achievement and Lexical Resource weaknesses in bar chart reports.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "list",
        content: "Self-editing checklist:",
        items: [
          "Did I correctly identify whether the chart is a snapshot, a time series, or both (Mission 241)?",
          "Is my comparison vocabulary graded to match the actual size of each gap (Mission 242)?",
          "Are categories grouped by similarity rather than listed in chart order (Mission 244)?",
          "Did I avoid applying trend verbs to a single-year snapshot (Mission 248)?",
        ],
      },
    ],
    question:
      "Apply this checklist to your report from Mission 247 and list which items pass and which need revision.",
    instructions: "Write a short checklist review, 40-80 words.",
    minWords: 40,
    maxWords: 90,
  },
  {
    number: 250,
    title: "Second Full Task 1 Report: Bar Chart",
    phase: 8,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "task1_report",
    learningObjective: "Write a complete bar chart report that demonstrates full command of the Bar Charts block: correct chart-type reading, graded comparison language, and logical grouping.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "This is your second full Task 1 report and the Bar Charts block capstone. Every skill from Missions 241-249 applies: correctly distinguishing snapshot from time-series data, grading your comparison vocabulary to the actual gap size, and grouping categories logically.",
      },
      {
        type: "callout",
        content: "Compare this attempt's feedback with Mission 225 in Progress Analytics — Lexical Resource's handling of graded comparison vocabulary should be the clearest gain from this block.",
      },
    ],
    question:
      "The bar chart below shows the market share of five smartphone brands (V, W, X, Y, Z) in a single country in 2023. Brand V held 38% of the market, Brand W held 27%, Brand X held 18%, Brand Y held 11%, and Brand Z held 6%. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    instructions: "Write a complete report of at least 150 words.",
    minWords: 150,
    maxWords: 200,
  },
];

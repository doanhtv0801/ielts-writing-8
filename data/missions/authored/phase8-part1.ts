import type { Mission } from "@/types/domain";

/** Missions 216-225 — Phase 8 fundamentals: Task 1 report structure, overview writing, data selection, and the first full Task 1 report. */
export const PHASE8_PART1: Mission[] = [
  {
    number: 216,
    title: "Task 1 Report Writing: Structure Overview",
    phase: 8,
    difficulty: "proficient",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement", "coherence_cohesion"],
    missionType: "lesson",
    learningObjective: "Understand the fundamental structural difference between a Task 1 report and a Task 2 essay: description and objectivity, not argument and opinion.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Task 1 asks you to describe visual data (a chart, graph, table, or diagram) objectively — you are a reporter of facts, not an essayist arguing a position. This is the biggest mindset shift coming from Task 2: there is no thesis, no personal opinion, and no persuasion. The standard four-part structure is: introduction (paraphrase the prompt), overview (the 2-3 most significant overall features), body paragraph 1, body paragraph 2 (grouping the remaining specific data).",
      },
      {
        type: "list",
        content: "The four parts of a Task 1 report:",
        items: [
          "Introduction: one sentence paraphrasing what the chart shows.",
          "Overview: 2-3 sentences naming the most significant overall trends or features — no specific numbers required here.",
          "Body paragraph 1: specific data supporting or detailing part of the overview.",
          "Body paragraph 2: specific data covering the remaining features.",
        ],
      },
      {
        type: "callout",
        content: "Task 1 reports are shorter than Task 2 essays (150+ words vs 250+ words) and require only 20 minutes, not 40 — but the overview is graded specifically, so skipping it is one of the most heavily penalised Task Achievement errors.",
      },
    ],
    question:
      "In your own words, explain in 2-3 sentences why a Task 1 report should never include your personal opinion about the data.",
    instructions: "Write 2-3 sentences.",
    minWords: 30,
    maxWords: 70,
  },
  {
    number: 217,
    title: "Paraphrasing the Task 1 Prompt",
    phase: 8,
    difficulty: "proficient",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement", "lexical_resource"],
    missionType: "paraphrase",
    learningObjective: "Paraphrase a Task 1 prompt accurately, preserving the exact data scope without adding or omitting information.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Unlike Task 2's flexible paraphrasing, Task 1 introductions must precisely preserve every detail of the prompt: what is measured, which categories or countries, and the time period. Losing any of these is a Task Achievement penalty.",
      },
      {
        type: "example",
        content:
          "Prompt: \"The chart below shows the percentage of households with internet access in three countries between 2000 and 2020.\" Paraphrase: \"The chart illustrates the proportion of households with internet access across three countries over a twenty-year period from 2000 to 2020.\"",
      },
    ],
    question:
      "Paraphrase this Task 1 prompt, preserving all data (what, where, when): \"The bar chart shows average monthly spending on entertainment by age group in the UK in 2019.\"",
    instructions: "Write one paraphrased sentence.",
    minWords: 15,
    maxWords: 45,
  },
  {
    number: 218,
    title: "Writing an Effective Overview Statement",
    phase: 8,
    difficulty: "proficient",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement", "coherence_cohesion"],
    missionType: "lesson",
    learningObjective: "Write an overview that names only the most significant overall features, without specific numbers or minor details.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "The overview is the single most important part of a Task 1 report for Task Achievement. It should stand alone as a summary someone could read without seeing the chart and still understand the big picture: the highest, the lowest, the clearest trend, or the most notable contrast.",
      },
      {
        type: "comparison",
        content: "Data-dump vs genuine overview",
        before: "Data-dump: \"In 2000, Country A had 10% internet access, rising to 45% in 2010 and 78% in 2020. Country B started at 15%...\"",
        after: "Genuine overview: \"Overall, internet access rose substantially in all three countries over the period, with Country A overtaking Country B by 2020 despite starting from the lowest base.\"",
      },
    ],
    question:
      "Write a 2-sentence overview for a chart in which online shopping spending rose steadily in the UK, Germany, and France between 2010 and 2020, with the UK ending far ahead of the other two.",
    instructions: "Write the overview only — no specific numbers.",
    minWords: 30,
    maxWords: 70,
  },
  {
    number: 219,
    title: "Selecting Key Features vs Data-Dumping",
    phase: 8,
    difficulty: "proficient",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement"],
    missionType: "lesson",
    learningObjective: "Select the most significant data points to report rather than attempting to describe every number in the chart.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "A common low-band error is trying to mention every single data point, which produces a long list with no analysis. A high-scoring report instead selects the extremes (highest, lowest), the clearest trends, and any notable exceptions — and groups similar data together rather than listing chronologically or category-by-category with no synthesis.",
      },
      {
        type: "callout",
        content: "If a chart has 5 categories across 4 time periods (20 data points), you do not need to mention all 20 — select roughly 6-10 of the most significant ones and group the rest by pattern.",
      },
    ],
    question:
      "A bar chart shows coffee consumption in 6 countries. List which 3 features you would prioritise reporting (e.g., highest, lowest, closest pair) rather than describing all 6 in isolation.",
    instructions: "Write 3 bullet-style sentences.",
    minWords: 30,
    maxWords: 80,
  },
  {
    number: 220,
    title: "Overview Paragraph Practice",
    phase: 8,
    difficulty: "proficient",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Write a complete overview paragraph that would stand alone as a fair summary of the data.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "Apply Missions 218-219: name the 2-3 most significant features only, with no specific numbers.",
      },
    ],
    question:
      "Write an overview paragraph (2-3 sentences) for this data: a survey of transport methods used for commuting in a city showed car use falling from 60% to 35% between 2005 and 2020, while cycling rose from 5% to 25%, and public transport remained relatively stable around 30-35% throughout.",
    instructions: "Write the overview only.",
    minWords: 40,
    maxWords: 80,
  },
  {
    number: 221,
    title: "Grouping Data Logically",
    phase: 8,
    difficulty: "proficient",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["coherence_cohesion", "task_achievement"],
    missionType: "lesson",
    learningObjective: "Group body paragraph data by similarity (categories that behave alike) rather than by the order data appears in the source.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Body paragraphs score higher on Coherence when data is grouped by similar pattern, not chronological or alphabetical order. If two countries follow the same trend, describe them together in one paragraph; put the countries with a different, contrasting pattern in the other.",
      },
      {
        type: "example",
        content:
          "For 5 countries' internet usage: Paragraph 1 could group the 3 countries that rose steadily throughout; Paragraph 2 could cover the 2 countries that plateaued after an initial rise — rather than simply working through all 5 in the order listed.",
      },
    ],
    question:
      "Given 4 age groups' spending on entertainment, where groups A and B both decreased steadily and groups C and D both increased sharply, describe how you would split this into two body paragraphs.",
    instructions: "Write 2-3 sentences describing your grouping plan.",
    minWords: 25,
    maxWords: 70,
  },
  {
    number: 222,
    title: "Task 1 Vocabulary: Describing Change",
    phase: 8,
    difficulty: "proficient",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["lexical_resource"],
    missionType: "vocabulary",
    learningObjective: "Use a varied range of verbs and adverbs to describe upward and downward change with appropriate intensity.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "list",
        content: "Change vocabulary by direction and intensity:",
        items: [
          "Sharp increase: soared, surged, rocketed, jumped sharply",
          "Gradual increase: rose steadily, climbed gradually, edged up",
          "Sharp decrease: plummeted, plunged, collapsed, fell sharply",
          "Gradual decrease: declined gradually, dropped slightly, tailed off",
          "No change: remained stable/constant, stayed the same, levelled off",
        ],
      },
    ],
    question:
      "Write three sentences describing changes of different intensity (one sharp increase, one gradual decrease, one period of stability), using vocabulary from the list above.",
    instructions: "Write three separate sentences.",
    minWords: 30,
    maxWords: 80,
  },
  {
    number: 223,
    title: "Task 1 Vocabulary: Describing Static Comparisons",
    phase: 8,
    difficulty: "proficient",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["lexical_resource"],
    missionType: "vocabulary",
    learningObjective: "Use precise comparative vocabulary for charts that show a single point in time rather than change over time.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Not every Task 1 chart shows change over time — pie charts and some bar/table charts show a single snapshot. These need comparative, not trend, vocabulary.",
      },
      {
        type: "list",
        content: "Static comparison vocabulary:",
        items: [
          "significantly/considerably higher than",
          "marginally/slightly higher than",
          "roughly equivalent to / on a par with",
          "by far the highest/lowest",
          "accounted for the largest/smallest proportion of",
        ],
      },
    ],
    question:
      "Write two sentences comparing categories in a snapshot chart (e.g., market share of five companies), each using a phrase from the list above.",
    instructions: "Write two separate sentences.",
    minWords: 20,
    maxWords: 60,
  },
  {
    number: 224,
    title: "Accurate Use of Numbers and Data",
    phase: 8,
    difficulty: "proficient",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement", "grammatical_range"],
    missionType: "grammar",
    learningObjective: "Reference specific figures accurately and naturally, using appropriate rounding and comparison structures.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Specific figures in body paragraphs should support the overview, be rounded sensibly (\"approximately 45%\" rather than a false-precision \"44.7%\" unless the source gives a clean number), and use natural comparison grammar: \"nearly double\", \"more than three times as high as\", \"a difference of 15 percentage points\".",
      },
      {
        type: "example",
        content: "\"At 62%, car ownership in Country A was nearly double the rate recorded in Country B, where just 34% of households owned a vehicle.\"",
      },
    ],
    question:
      "Write one sentence comparing two figures (invent plausible data) using a natural comparison structure such as \"nearly double\" or \"a difference of X percentage points.\"",
    instructions: "Write one sentence.",
    minWords: 15,
    maxWords: 45,
  },
  {
    number: 225,
    title: "First Full Task 1 Report",
    phase: 8,
    difficulty: "proficient",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "task1_report",
    learningObjective: "Write a complete Task 1 report with a paraphrased introduction, a genuine overview, and two logically grouped body paragraphs.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "This report combines Missions 216-224: paraphrase, overview-first thinking, selective data, logical grouping, and varied vocabulary.",
      },
      {
        type: "callout",
        content: "As with every Task 1 mission in this app, no image is displayed — the data is described in the question text. Focus your evaluation on structure, vocabulary, and grammar rather than data accuracy.",
      },
    ],
    question:
      "The bar chart below shows the percentage of adults who engaged in regular physical exercise in four countries (Japan, Brazil, Germany, and Canada) in 2010 and 2020. In 2010, the figures were: Japan 28%, Brazil 22%, Germany 35%, Canada 40%. By 2020, Japan had risen to 41%, Brazil to 30%, Germany had remained almost unchanged at 37%, and Canada had fallen slightly to 36%. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    instructions: "Write a complete report of at least 150 words: introduction, overview, and two body paragraphs.",
    minWords: 150,
    maxWords: 200,
  },
];

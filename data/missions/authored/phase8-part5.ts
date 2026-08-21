import type { Mission } from "@/types/domain";

/** Missions 261-270 — Tables and Mixed/Combination Charts: recognition, selective highlighting, combining chart types in one report, and the fourth full Task 1 report. */
export const PHASE8_PART5: Mission[] = [
  {
    number: 261,
    title: "Tables — Chart Recognition & Structure",
    phase: 8,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement"],
    missionType: "lesson",
    learningObjective: "Recognise that tables require the most active selection of any Task 1 chart type, since they present raw, unvisualised data.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Tables give you rows and columns of raw numbers with no visual pattern already drawn for you — you must find the pattern yourself before writing. Scan for the same features as any chart: the highest/lowest values, the clearest trend, and any row or column that stands out, then treat the rest exactly like a bar chart or line graph report.",
      },
      {
        type: "callout",
        content: "Because tables provide no visual shortcut, students under time pressure often revert to describing cell-by-cell in order — this produces a low Task Achievement score because no genuine pattern has been identified.",
      },
    ],
    question:
      "A table shows annual rainfall (mm) for four cities across four years. State the first two things you would scan for before writing.",
    instructions: "Write 2 sentences.",
    minWords: 20,
    maxWords: 55,
  },
  {
    number: 262,
    title: "Table Vocabulary: Highlighting Key Figures",
    phase: 8,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["lexical_resource", "task_achievement"],
    missionType: "vocabulary",
    learningObjective: "Use vocabulary that signals which figures in a table are being highlighted as significant, rather than presenting all numbers with equal emphasis.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "list",
        content: "Highlighting vocabulary:",
        items: [
          "notably / strikingly / most significantly",
          "stood out as / was particularly high/low",
          "in contrast to the other [categories], [X] ...",
          "worth noting is that...",
        ],
      },
    ],
    question:
      "Using invented table data (rainfall in four cities), write two sentences that highlight the most and least significant figures using vocabulary from the list above.",
    instructions: "Write two separate sentences.",
    minWords: 25,
    maxWords: 70,
  },
  {
    number: 263,
    title: "Table: Writing the Overview",
    phase: 8,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Write an overview for a table that identifies the genuine pattern within the raw numbers.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "Apply Mission 261's scanning approach before writing: find the pattern, then state it — do not simply restate the table's rows.",
      },
    ],
    question:
      "Write an overview (2-3 sentences) for this data: a table shows the number of international students enrolled in four university departments (Engineering, Business, Arts, Sciences) in 2015 and 2023. Engineering and Business both roughly doubled their enrolment; Arts declined slightly; Sciences remained almost unchanged.",
    instructions: "Write the overview only.",
    minWords: 35,
    maxWords: 75,
  },
  {
    number: 264,
    title: "Mixed Charts: Combining Two Chart Types in One Report",
    phase: 8,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement", "coherence_cohesion"],
    missionType: "lesson",
    learningObjective: "Plan a single coherent report that covers two different chart types presenting related data, without treating them as two unconnected mini-reports.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Some Task 1 prompts present two different chart types together — for instance, a bar chart of total energy production alongside a pie chart of its sources. A strong overview draws a connection between them (\"while overall production nearly doubled, the pie chart reveals that this growth was driven almost entirely by renewables, whose share rose from 5% to 35%\") rather than summarising each chart in isolation with no link between them.",
      },
    ],
    question:
      "A bar chart shows total energy production rising from 100 to 180 units between 2000 and 2020; a pie chart shows renewables' share of that production rising from 5% to 35% over the same period. Write one overview sentence that connects both charts.",
    instructions: "Write one or two sentences.",
    minWords: 25,
    maxWords: 65,
  },
  {
    number: 265,
    title: "Mixed Chart: Body Paragraph Practice",
    phase: 8,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement", "coherence_cohesion", "lexical_resource"],
    missionType: "paragraph",
    learningObjective: "Write a body paragraph that draws on both charts in a mixed-chart prompt within a single, connected discussion.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "Use the Mission 264 dataset (bar chart: total production; pie chart: renewables' share) to write one body paragraph focused on the renewables trend specifically.",
      },
    ],
    question:
      "Using the Mission 264 dataset, write a body paragraph focused on renewables — how its share and its absolute contribution to total production both changed (invent plausible absolute figures consistent with the percentages given).",
    instructions: "Aim for 60-100 words.",
    minWords: 60,
    maxWords: 110,
  },
  {
    number: 266,
    title: "Mixed Chart: Full Report Practice",
    phase: 8,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "task1_report",
    learningObjective: "Write a complete mixed-chart report that integrates both charts into one coherent description.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "This report combines Missions 264-265 into a full four-part structure.",
      },
    ],
    question:
      "The bar chart below shows a country's total energy production rising from 100 units in 2000 to 180 units in 2020. The pie chart shows that renewables' share of this production rose from 5% in 2000 to 35% in 2020, while coal's share fell from 60% to 25% over the same period. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    instructions: "Write a complete report of at least 150 words.",
    minWords: 150,
    maxWords: 200,
  },
  {
    number: 267,
    title: "Choosing What NOT to Describe: Selectivity Under Time Pressure",
    phase: 8,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement"],
    missionType: "lesson",
    learningObjective: "Deliberately omit minor data points that don't serve the overview, especially under the pressure of a dense table or mixed-chart prompt.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "With a dense table or a mixed chart with many data points, trying to mention everything guarantees running out of time and losing coherence. Deliberately choose to omit minor categories that don't affect the main pattern — a report that clearly covers the 3-4 most significant features in well-developed sentences scores higher than one that rushes through 10 features superficially.",
      },
    ],
    question:
      "A table has 6 categories across 5 years (30 data points). State how many features you would select to report, and what criteria you would use to choose them.",
    instructions: "Write 2-3 sentences.",
    minWords: 25,
    maxWords: 65,
  },
  {
    number: 268,
    title: "Coherence: Linking Body Paragraphs to the Overview",
    phase: 8,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["coherence_cohesion"],
    missionType: "rewrite",
    learningObjective: "Ensure every body paragraph explicitly supports a claim already made in the overview, rather than introducing disconnected new information.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "A Task 1 report scores well on Coherence when body paragraphs clearly develop the overview's claims with specific data — not when they introduce entirely new observations the overview never mentioned. If a body paragraph covers a feature significant enough to include, that feature should already be foreshadowed in the overview.",
      },
    ],
    question:
      "This overview and body paragraph opening are disconnected — revise the overview so it foreshadows the body paragraph's content: Overview: \"Overall, energy production increased over the period.\" Body paragraph: \"Notably, the pie chart reveals a dramatic shift in energy sources, with renewables replacing coal as the dominant contributor.\"",
    instructions: "Write one revised overview sentence.",
    minWords: 15,
    maxWords: 45,
  },
  {
    number: 269,
    title: "Self-Editing a Table or Mixed-Chart Report",
    phase: 8,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement", "coherence_cohesion", "lexical_resource"],
    missionType: "lesson",
    learningObjective: "Apply a targeted checklist to catch the most common Task Achievement and Coherence weaknesses in table or mixed-chart reports.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "list",
        content: "Self-editing checklist:",
        items: [
          "Did I identify a genuine pattern in the raw data rather than restating rows/columns (Mission 261)?",
          "If two chart types are involved, does my overview connect them rather than summarising each in isolation (Mission 264)?",
          "Did I deliberately select only the most significant features rather than attempting full coverage (Mission 267)?",
          "Does every body paragraph develop a claim already foreshadowed in the overview (Mission 268)?",
        ],
      },
    ],
    question:
      "Apply this checklist to your report from Mission 266 and list which items pass and which need revision.",
    instructions: "Write a short checklist review, 40-80 words.",
    minWords: 40,
    maxWords: 90,
  },
  {
    number: 270,
    title: "Fourth Full Task 1 Report: Table",
    phase: 8,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "task1_report",
    learningObjective: "Write a complete table-based report that demonstrates full command of the Tables & Mixed Charts block: pattern identification, selective reporting, and coherent linking.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "This is your fourth full Task 1 report and the Tables & Mixed Charts block capstone. Every skill from Missions 261-269 applies: finding the genuine pattern in raw numbers, selecting only the most significant features, and keeping body paragraphs tightly linked to the overview.",
      },
      {
        type: "callout",
        content: "Compare this attempt's feedback with Missions 225, 250, and 260 in Progress Analytics.",
      },
    ],
    question:
      "The table below shows the number of international students enrolled in four university departments in 2015 and 2023. Engineering: 400 in 2015, 850 in 2023. Business: 350 in 2015, 720 in 2023. Arts: 300 in 2015, 260 in 2023. Sciences: 280 in 2015, 290 in 2023. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    instructions: "Write a complete report of at least 150 words.",
    minWords: 150,
    maxWords: 200,
  },
];

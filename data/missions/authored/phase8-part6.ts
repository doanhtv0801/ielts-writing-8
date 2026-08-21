import type { Mission } from "@/types/domain";

/** Missions 271-275 — Common Task 1 errors, timed practice, and the Phase 8 capstone (fifth full Task 1 report). */
export const PHASE8_PART6: Mission[] = [
  {
    number: 271,
    title: "Common Task 1 Errors: Giving Opinions",
    phase: 8,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement"],
    missionType: "rewrite",
    learningObjective: "Remove opinion, speculation about causes, and predictions from a Task 1 report, which should describe data objectively only.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Unlike Task 2, Task 1 penalises opinions, speculation about why a trend occurred (unless the chart itself states a cause), and predictions about the future. Stick to describing what the data shows.",
      },
      {
        type: "comparison",
        content: "Opinion/speculation vs objective description",
        before: "Opinion: \"This is a worrying trend that governments should address immediately.\" Speculation: \"This is probably because people became more environmentally conscious.\"",
        after: "Objective: \"Renewables' share of energy production rose from 5% to 35% over the period, while coal's share fell correspondingly.\"",
      },
    ],
    question:
      "Rewrite this sentence to remove the opinion and speculation, keeping only the objective description: \"Worryingly, coal use remained far too high, probably because governments were too slow to invest in alternatives.\"",
    instructions: "Write one corrected sentence.",
    minWords: 15,
    maxWords: 45,
  },
  {
    number: 272,
    title: "Common Task 1 Errors: Wrong Tense for Historical Data",
    phase: 8,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["grammatical_range"],
    missionType: "grammar",
    learningObjective: "Use past tense consistently for historical data, and correctly switch to present tense only for a chart explicitly labelled as current/general.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Data covering past years (\"from 2000 to 2020\") must be described in past tense throughout — a common error is drifting into present tense partway through a report. A chart with no time reference at all (a general process or an undated \"typical\" comparison) may use present tense, but this is the exception, not the default.",
      },
      {
        type: "example",
        content: "Incorrect (tense drift): \"Sales rose steadily until 2015. Since then, sales remain relatively stable.\" Correct: \"Sales rose steadily until 2015, after which they remained relatively stable.\"",
      },
    ],
    question:
      "Correct the tense drift in this sentence: \"Between 2000 and 2020, internet usage increased sharply, and by 2020 it reaches nearly 90%.\"",
    instructions: "Write one corrected sentence.",
    minWords: 15,
    maxWords: 40,
  },
  {
    number: 273,
    title: "Timed Full Task 1 Planning",
    phase: 8,
    difficulty: "advanced",
    estimatedMinutes: 10,
    taskType: "task1",
    ieltsCriterion: ["task_achievement"],
    missionType: "lesson",
    learningObjective: "Produce a complete Task 1 plan — chart type identification, overview content, and paragraph grouping — within 3-4 minutes, for any chart type.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "list",
        content: "A universal Task 1 plan template, regardless of chart type:",
        items: [
          "Identify the chart type(s) and whether trend or static comparison language is needed (Missions 226, 241, 248).",
          "Overview: name 2-3 standout features (extremes, clearest pattern, or notable link between two charts).",
          "Paragraph 1 / Paragraph 2: group remaining categories by similarity, not by listed order.",
          "Flag which specific figures to include — enough to support the overview, not an exhaustive list (Mission 267).",
        ],
      },
    ],
    question:
      "In 4 minutes or less, write a plan (not the report) for this prompt: \"The table shows the percentage of households recycling waste in five cities in 2010 and 2023.\" (invent plausible plausible data patterns across the five cities)",
    instructions: "Write only the plan.",
    minWords: 30,
    maxWords: 80,
  },
  {
    number: 274,
    title: "Task 1 Report Under Time Pressure",
    phase: 8,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "task1_report",
    learningObjective: "Plan and write a complete Task 1 report within the real exam's 20-minute budget, applying the universal plan template.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "This mission applies exam-pacing discipline: roughly 3-4 minutes planning (Mission 273's template), 12-13 minutes writing, and 3 minutes checking for opinion/speculation (Mission 271) and tense consistency (Mission 272).",
      },
      {
        type: "callout",
        content: "Set a 20-minute timer before you start.",
      },
    ],
    question:
      "The table shows the percentage of households recycling household waste in five cities (P, Q, R, S, T) in 2010 and 2023. City P: 15% in 2010, 62% in 2023. City Q: 40% in 2010, 55% in 2023. City R: 20% in 2010, 25% in 2023. City S: 10% in 2010, 70% in 2023. City T: 50% in 2010, 52% in 2023. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    instructions: "Write a complete report of at least 150 words within 20 minutes.",
    minWords: 150,
    maxWords: 200,
  },
  {
    number: 275,
    title: "Fifth Full Task 1 Report",
    phase: 8,
    difficulty: "mastery",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "task1_report",
    learningObjective: "Write a complete Task 1 report that demonstrates full command of Phase 8: correct chart-type reading, a genuine overview, logical grouping, varied and graded vocabulary, objective description, and consistent tense.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "This is the Phase 8 capstone and your fifth full Task 1 report. Every skill from Missions 216-274 applies across chart types: line graphs, bar charts, pie charts, tables, and mixed charts all reward the same underlying discipline — genuine overview first, selective and logically grouped detail, graded and varied vocabulary, and strictly objective, tense-consistent description.",
      },
      {
        type: "list",
        content: "Before submitting, verify:",
        items: [
          "Your overview names the standout features and appears before any specific figures.",
          "Data is grouped by pattern, not by the order it appears in the source.",
          "No sentence contains an opinion, a speculated cause, or a prediction (Mission 271).",
          "Tense is consistent throughout for historical data (Mission 272).",
        ],
      },
      {
        type: "callout",
        content: "Compare this attempt's feedback with Missions 225, 250, 260, and 270 in Progress Analytics — Task Achievement's handling of overview quality and selectivity should be the clearest gain from this phase.",
      },
    ],
    question:
      "The bar chart and pie chart below relate to a country's public transport system. The bar chart shows total annual passenger journeys rising from 200 million in 2005 to 340 million in 2023. The pie chart shows the breakdown of journeys by mode in 2023: bus 45%, subway 35%, tram 15%, ferry 5% — compared with 2005, when bus accounted for 70%, subway 20%, tram 8%, and ferry 2%. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    instructions: "Write a complete report of at least 150 words.",
    minWords: 150,
    maxWords: 200,
  },
];

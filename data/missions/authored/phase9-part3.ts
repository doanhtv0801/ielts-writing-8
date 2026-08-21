import type { Mission } from "@/types/domain";

/** Missions 301-305 — Recognising process vs map prompts, present-tense consistency, timed practice, and the Phase 9 capstone (sixth full Task 1 report). */
export const PHASE9_PART3: Mission[] = [
  {
    number: 301,
    title: "Process or Map? Reading the Prompt Correctly",
    phase: 9,
    difficulty: "advanced",
    estimatedMinutes: 15,
    taskType: "task1",
    ieltsCriterion: ["task_achievement"],
    missionType: "lesson",
    learningObjective: "Correctly identify whether a Task 1 prompt requires a process report (sequencing + passive voice, present tense) or a map report (spatial + change vocabulary, past tense for the earlier map) before planning.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "comparison",
        content: "Process diagram vs map task — how to tell them apart",
        before: "Process diagram: labelled arrows or numbered steps showing a sequence with no fixed geographic layout; instructions typically say \"the process of...\"",
        after: "Map: a bird's-eye view of a physical area, often shown twice (two dates) or with a key; instructions typically say \"the two maps show...\"",
      },
      {
        type: "callout",
        content: "Misreading a map as a process (or vice versa) leads to using the wrong core vocabulary and tense for the entire report — this is a Task Achievement risk unique to this phase.",
      },
    ],
    question:
      "For each prompt, state \"process\" or \"map\": (1) \"The diagram shows how solar panels generate electricity.\" (2) \"The diagrams show the town centre in 1995 and 2015.\"",
    instructions: "Write one label per prompt with a one-sentence justification each.",
    minWords: 25,
    maxWords: 65,
  },
  {
    number: 302,
    title: "Common Errors: Tense Consistency Across Chart Types",
    phase: 9,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["grammatical_range"],
    missionType: "grammar",
    learningObjective: "Apply the correct tense for each Task 1 chart type learned so far: past tense for historical data (Phase 8), present simple for processes, and past tense for a map's earlier date with present or past for the later one depending on framing.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "list",
        content: "Tense by chart type, as a quick reference:",
        items: [
          "Line/bar/pie/table with dated data (Phase 8): past tense throughout.",
          "Process diagram (no dates, general procedure): present simple passive throughout.",
          "Map, two dates given: past tense for the earlier map's features and for completed changes; present tense is also acceptable for describing the later map's current layout, as long as it is used consistently.",
        ],
      },
    ],
    question:
      "Identify the tense error in this sentence and correct it: \"In 1990, the area is farmland, but by 2020 it was replaced with housing.\"",
    instructions: "Write one corrected sentence.",
    minWords: 15,
    maxWords: 40,
  },
  {
    number: 303,
    title: "Timed Planning: Process or Map",
    phase: 9,
    difficulty: "advanced",
    estimatedMinutes: 10,
    taskType: "task1",
    ieltsCriterion: ["task_achievement"],
    missionType: "lesson",
    learningObjective: "Produce a complete plan for either a process or a map prompt within 3-4 minutes, starting by correctly classifying the prompt type.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "list",
        content: "A universal process/map plan template:",
        items: [
          "Classify: process (Mission 301) or map?",
          "Overview: stage count + start/end (process) or the 2-3 biggest overall changes (map).",
          "Paragraph 1 / Paragraph 2: split by roughly half the stages, or by area/type of change.",
          "Flag the core vocabulary set needed: sequencing + passive (process) or spatial + change-of-use (map).",
        ],
      },
    ],
    question:
      "In 4 minutes or less, write a plan (not the report) for this prompt: \"The diagram shows the process of how bread is made, from mixing ingredients to baking.\" (invent 5-6 plausible stages)",
    instructions: "Write only the plan.",
    minWords: 25,
    maxWords: 75,
  },
  {
    number: 304,
    title: "Process or Map Report Under Time Pressure",
    phase: 9,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "task1_report",
    learningObjective: "Plan and write a complete process report within the real exam's 20-minute budget, applying correct classification and tense from the start.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "This mission applies exam-pacing discipline: roughly 3-4 minutes planning (Mission 303's template), 12-13 minutes writing, and 3 minutes checking tense consistency (Mission 302).",
      },
      {
        type: "callout",
        content: "Set a 20-minute timer before you start.",
      },
    ],
    question:
      "The diagram shows the process of how bread is made, from mixing ingredients to baking. The stages are: (1) flour, water, yeast, and salt are mixed into a dough, (2) the dough is kneaded by hand or machine, (3) it is left to rise for one to two hours, (4) it is shaped into loaves, (5) the loaves are left to rise a second time, (6) they are baked in an oven at high temperature. Summarise the information by describing the main stages of the process.",
    instructions: "Write a complete report of at least 150 words within 20 minutes.",
    minWords: 150,
    maxWords: 200,
  },
  {
    number: 305,
    title: "Sixth Full Task 1 Report",
    phase: 9,
    difficulty: "mastery",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "task1_report",
    learningObjective: "Write a complete process or map report that demonstrates full command of Phase 9: correct prompt classification, appropriate tense and voice, logical grouping, and varied vocabulary.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "This is the Phase 9 capstone and your sixth full Task 1 report. Every skill from Missions 276-304 applies: correctly classifying the prompt as a process or a map before writing a single word, using present-simple passive for processes or past tense plus spatial/change-of-use vocabulary for maps, grouping content logically, and varying your connectors and vocabulary.",
      },
      {
        type: "list",
        content: "Before submitting, verify:",
        items: [
          "You correctly classified the prompt type and used the matching tense and vocabulary set.",
          "The overview matches the chart type: stage count and start/end for a process, or the biggest overall changes for a map.",
          "Sequencing connectors or spatial/change-of-use phrases are varied, not repetitive.",
          "The passive voice is used naturally wherever the agent performing an action is unimportant.",
        ],
      },
      {
        type: "callout",
        content: "Compare this attempt's feedback with Missions 225, 250, 260, 270, and 275 in Progress Analytics — this closes out the entire Task 1 skill set built across Phases 8 and 9.",
      },
    ],
    question:
      "The diagram shows the process of generating electricity in a solar power plant, from sunlight reaching the panels to electricity being distributed to homes. The stages are: (1) sunlight strikes photovoltaic panels, (2) the panels convert sunlight into direct current (DC) electricity, (3) an inverter converts the DC electricity into alternating current (AC), (4) the AC electricity passes through a transformer to adjust its voltage, (5) it is fed into the electrical grid, (6) it is distributed to homes and businesses. Summarise the information by describing the main stages of the process.",
    instructions: "Write a complete report of at least 150 words.",
    minWords: 150,
    maxWords: 200,
  },
];

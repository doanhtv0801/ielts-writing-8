import type { Mission } from "@/types/domain";

/** Missions 276-290 — Process Diagrams: sequencing language, passive voice, cyclical processes, and two full-report capstones (290 relocated from the former samples.ts entry). */
export const PHASE9_PART1: Mission[] = [
  {
    number: 276,
    title: "Process Diagrams — Chart Recognition & Structure",
    phase: 9,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement", "coherence_cohesion"],
    missionType: "lesson",
    learningObjective: "Recognise that process diagrams describe a sequence of stages, not data trends, and require a fundamentally different structure and tense.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Process diagrams show how something is made, done, or occurs naturally, as a series of ordered stages. Unlike every chart type in Phase 8, there are no numbers to compare — the report structure becomes: introduction (paraphrase what the diagram shows), overview (how many stages, where it starts and ends), then body paragraphs describing each stage in order.",
      },
      {
        type: "callout",
        content: "Process diagrams are almost always written in the present simple passive, since they describe a general procedure rather than historical data at specific points in time — this is a major tense shift from every Phase 8 mission.",
      },
    ],
    question:
      "A diagram shows the stages of how paper is recycled, from collection to the production of new paper. In 2 sentences, describe how the report structure here differs from a bar chart report.",
    instructions: "Write 2 sentences.",
    minWords: 25,
    maxWords: 65,
  },
  {
    number: 277,
    title: "Sequencing Vocabulary: Stage-Marking Language",
    phase: 9,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["coherence_cohesion", "lexical_resource"],
    missionType: "vocabulary",
    learningObjective: "Use varied stage-marking connectors to sequence a process clearly instead of repeating \"then\" for every step.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "list",
        content: "Sequencing language by position in the process:",
        items: [
          "Opening: First / At the initial/first stage / The process begins with / Initially,",
          "Middle: Next / Following this / Once X has occurred / After this stage / Subsequently,",
          "Middle (simultaneous): At the same time / Meanwhile / While this is happening,",
          "Closing: Finally / At the final/last stage / The process ends with / Once this is complete,",
        ],
      },
    ],
    question:
      "Write four short sentences describing an invented four-stage process, one for each position category above (opening, middle, simultaneous, closing).",
    instructions: "Write four separate sentences.",
    minWords: 40,
    maxWords: 100,
  },
  {
    number: 278,
    title: "Passive Voice for Process Description",
    phase: 9,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["grammatical_range"],
    missionType: "grammar",
    learningObjective: "Use the passive voice correctly and consistently for process stages where the agent performing the action is unimportant or unknown.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Most manufacturing and natural processes describe what happens to a material, not who does it — this is exactly what the passive voice is for. Overusing the active voice (\"Workers sort the bottles, then workers crush them...\") both sounds repetitive and shifts focus away from the material itself.",
      },
      {
        type: "comparison",
        content: "Active vs passive process description",
        before: "Active, repetitive: \"Workers collect the bottles. Then workers sort the bottles. Then a machine crushes the bottles.\"",
        after: "Passive, natural: \"The bottles are collected and sorted before being crushed by a specialised machine.\"",
      },
    ],
    question:
      "Rewrite this active-voice process description in the passive voice: \"Farmers harvest the wheat. Then a machine grinds the wheat into flour.\"",
    instructions: "Write one or two rewritten sentences.",
    minWords: 15,
    maxWords: 45,
  },
  {
    number: 279,
    title: "Process Diagram: Writing the Overview",
    phase: 9,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Write an overview for a process diagram naming the total number of stages and the starting and ending points, without describing every stage in detail.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "A process overview typically states how many main stages there are and identifies the starting material/action and the final product/outcome — the same \"zoom out\" principle as a chart overview, just applied to stages instead of data trends.",
      },
      {
        type: "example",
        content: "\"Overall, the diagram illustrates a five-stage process that begins with the collection of raw glass and ends with the production of new glass bottles.\"",
      },
    ],
    question:
      "Write an overview (2 sentences) for a six-stage process that begins with harvesting cocoa beans and ends with packaged chocolate bars ready for sale.",
    instructions: "Write the overview only.",
    minWords: 25,
    maxWords: 60,
  },
  {
    number: 280,
    title: "Natural vs Man-Made Processes: Tense and Framing",
    phase: 9,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement", "grammatical_range"],
    missionType: "lesson",
    learningObjective: "Recognise that both natural (e.g., water cycle) and man-made (e.g., manufacturing) processes are typically described in the present simple, but natural cycles need cyclical framing rather than a fixed start and end.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Man-made processes (manufacturing, recycling) usually have a clear start and end and can be described start-to-finish. Natural processes that are cyclical (the water cycle, a volcanic eruption cycle) have no true \"first\" stage — you must choose a reasonable entry point and use language that signals the cycle repeats, rather than implying a one-off sequence.",
      },
      {
        type: "example",
        content: "\"The cycle can be considered to begin with the evaporation of water from the ocean surface... Eventually, precipitation returns the water to the earth's surface, and the cycle begins again.\"",
      },
    ],
    question:
      "Write one sentence that would appropriately open a description of the water cycle, signalling that this is a repeating cycle rather than a one-off process with a true first step.",
    instructions: "Write one sentence.",
    minWords: 15,
    maxWords: 45,
  },
  {
    number: 281,
    title: "Process Diagram: Body Paragraph 1",
    phase: 9,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement", "coherence_cohesion", "grammatical_range"],
    missionType: "paragraph",
    learningObjective: "Write the first body paragraph of a process report, covering the opening stages with sequencing language and the passive voice.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "Cover the first half of the process (roughly the first 3 stages) using Missions 277-278's sequencing and passive-voice tools.",
      },
    ],
    question:
      "Using the Mission 279 cocoa-to-chocolate process (harvesting, fermenting, roasting, grinding, mixing, moulding/packaging — invent reasonable detail for each), write the body paragraph covering the first three stages.",
    instructions: "Aim for 60-100 words.",
    minWords: 60,
    maxWords: 110,
  },
  {
    number: 282,
    title: "Process Diagram: Body Paragraph 2",
    phase: 9,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement", "coherence_cohesion", "grammatical_range"],
    missionType: "paragraph",
    learningObjective: "Write the second body paragraph of a process report, covering the remaining stages through to the final product.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "Cover the remaining stages of the Mission 279/281 process, ending with the final product clearly identified.",
      },
    ],
    question:
      "Using the same cocoa-to-chocolate process from Mission 281, write the body paragraph covering the remaining stages through to packaged chocolate bars.",
    instructions: "Aim for 60-100 words.",
    minWords: 60,
    maxWords: 110,
  },
  {
    number: 283,
    title: "Process Diagram: Full Report Practice",
    phase: 9,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "task1_report",
    learningObjective: "Write a complete process diagram report combining introduction, overview, and two body paragraphs.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "This report combines Missions 276-282 using the cocoa-to-chocolate process.",
      },
    ],
    question:
      "The diagram below shows the six stages involved in producing chocolate bars, from harvesting cocoa beans to packaging the finished product. The stages are: (1) cocoa pods are harvested from trees, (2) the beans are removed and left to ferment for several days, (3) the fermented beans are dried and roasted, (4) the roasted beans are ground into a paste, (5) the paste is mixed with sugar and milk and moulded into bars, (6) the bars are cooled, wrapped, and packaged for sale. Summarise the information by describing the main stages of the process.",
    instructions: "Write a complete report of at least 150 words.",
    minWords: 150,
    maxWords: 200,
  },
  {
    number: 284,
    title: "Circular/Cyclical Processes: Describing a Process With No Clear End",
    phase: 9,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement", "coherence_cohesion"],
    missionType: "lesson",
    learningObjective: "Structure a full report for a cyclical natural process, choosing a sensible entry point and explicitly closing the loop.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "For a cyclical process like the water cycle or the rock cycle, the overview should state that the process is continuous/cyclical, and the final body paragraph should explicitly note that the last stage leads back into the first — otherwise the report reads as if the cycle simply stops.",
      },
      {
        type: "example",
        content: "\"...Finally, the water that has fallen as precipitation collects in rivers and oceans, from where the cycle of evaporation begins once again.\"",
      },
    ],
    question:
      "Write one closing sentence for a report on the water cycle that explicitly signals the cycle restarts.",
    instructions: "Write one sentence.",
    minWords: 15,
    maxWords: 45,
  },
  {
    number: 285,
    title: "Avoiding Repetition: Varying Sequencing Connectors",
    phase: 9,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["lexical_resource", "coherence_cohesion"],
    missionType: "vocabulary",
    learningObjective: "Vary sequencing connectors across a report instead of starting every sentence with \"then\" or \"next.\"",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "A six-stage process described with \"Then... Then... Then...\" for every transition reads mechanically and limits Lexical Resource. Mix connector types: time clauses (\"once the beans have fermented,\"), participle clauses (\"having been roasted, the beans are then ground\"), and varied adverbials (subsequently, at this point, following this).",
      },
    ],
    question:
      "Rewrite this repetitive process description to vary the connectors: \"Then the beans are dried. Then the beans are roasted. Then the beans are ground into a paste.\"",
    instructions: "Write one improved passage of 2-3 sentences.",
    minWords: 25,
    maxWords: 70,
  },
  {
    number: 286,
    title: "Self-Editing a Process Diagram Report",
    phase: 9,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement", "coherence_cohesion", "grammatical_range"],
    missionType: "lesson",
    learningObjective: "Apply a targeted checklist to catch the most common weaknesses in process diagram reports.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "list",
        content: "Self-editing checklist:",
        items: [
          "Does the overview state the number of stages and the start/end points, without describing every stage?",
          "Is the passive voice used consistently where the agent is unimportant (Mission 278)?",
          "Are sequencing connectors varied rather than repeating \"then\" (Mission 285)?",
          "If the process is cyclical, does the final sentence explicitly close the loop (Mission 284)?",
          "Is tense consistent throughout — present simple, not a drift into past tense?",
        ],
      },
    ],
    question:
      "Apply this checklist to your report from Mission 283 and list which items pass and which need revision.",
    instructions: "Write a short checklist review, 40-80 words.",
    minWords: 40,
    maxWords: 90,
  },
  {
    number: 287,
    title: "Timed Process Diagram Planning",
    phase: 9,
    difficulty: "advanced",
    estimatedMinutes: 10,
    taskType: "task1",
    ieltsCriterion: ["task_achievement"],
    missionType: "lesson",
    learningObjective: "Produce a complete process diagram plan — stage count, grouping, and key vocabulary — within 3-4 minutes.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "list",
        content: "A process diagram plan template:",
        items: [
          "Overview: total stage count, starting material/action, final product/outcome.",
          "Paragraph 1: roughly the first half of the stages.",
          "Paragraph 2: the remaining stages.",
          "Flag 2-3 sequencing connectors to use, and any passive-voice verbs needed for each stage.",
        ],
      },
    ],
    question:
      "In 4 minutes or less, write a plan (not the report) for this prompt: \"The diagram shows the process of making orange juice from harvesting to bottling.\" (invent 5-6 plausible stages)",
    instructions: "Write only the plan.",
    minWords: 25,
    maxWords: 75,
  },
  {
    number: 288,
    title: "Process Diagram Report Under Time Pressure",
    phase: 9,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "task1_report",
    learningObjective: "Plan and write a complete process diagram report within the real exam's 20-minute budget.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "This mission applies exam-pacing discipline: roughly 3-4 minutes planning (Mission 287's template), 12-13 minutes writing, and 3 minutes checking passive voice and connector variety.",
      },
      {
        type: "callout",
        content: "Set a 20-minute timer before you start.",
      },
    ],
    question:
      "The diagram shows the process of making orange juice, from harvesting to bottling. The stages are: (1) oranges are harvested from orchards, (2) they are transported to a processing plant and washed, (3) the oranges are squeezed by machine to extract the juice, (4) the juice is filtered to remove pulp and seeds, (5) it is pasteurised by brief heating, (6) the juice is bottled and labelled for distribution. Summarise the information by describing the main stages of the process.",
    instructions: "Write a complete report of at least 150 words within 20 minutes.",
    minWords: 150,
    maxWords: 200,
  },
  {
    number: 289,
    title: "Complex Multi-Stage Processes: Grouping Stages",
    phase: 9,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement", "coherence_cohesion"],
    missionType: "lesson",
    learningObjective: "Group a process with many stages (7 or more) into logical phases rather than giving each stage an isolated, equal-length sentence.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "A process diagram with 8-10 individual stages should not become a list of 8-10 short, disconnected sentences. Group adjacent stages that form a natural phase (e.g., \"preparation\", \"processing\", \"packaging\") into single, well-connected sentences using participle clauses and sequencing connectors, the same selectivity principle as Mission 267's chart guidance applied to processes.",
      },
      {
        type: "example",
        content:
          "Instead of: \"The beans are picked. Then they are sorted. Then they are washed.\" — write: \"After being picked, the beans are sorted and washed in preparation for roasting.\"",
      },
    ],
    question:
      "Given eight individual stages of a manufacturing process, describe in 2 sentences how you would group them into 2-3 natural phases rather than describing each in isolation.",
    instructions: "Write 2 sentences.",
    minWords: 25,
    maxWords: 65,
  },
  {
    number: 290,
    title: "Process Diagram: Sequencing Language",
    phase: 9,
    difficulty: "proficient",
    estimatedMinutes: 25,
    taskType: "task1",
    ieltsCriterion: ["task_achievement", "coherence_cohesion"],
    missionType: "task1_report",
    learningObjective: "Sequence process steps clearly using stage-marking language, and correctly use the passive voice where the agent is unimportant.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "This report closes the Process Diagrams block, combining Missions 276-289. Process descriptions are graded on clear sequencing and on using the passive voice appropriately — most manufacturing/natural processes describe what happens to a material, not who does it.",
      },
      {
        type: "list",
        content: "Sequencing language:",
        items: [
          "First / At the initial stage / The process begins with...",
          "Next / Following this / Once X has occurred...",
          "Subsequently / After this stage...",
          "Finally / At the final stage / The process ends with...",
        ],
      },
      {
        type: "example",
        content: "\"Once the raw material has been sorted, it is transported to the processing plant, where it is cleaned and separated into three grades.\"",
      },
    ],
    question:
      "The diagram below shows the stages of recycling glass bottles, from collection through to sorting, crushing, melting, and remoulding into new bottles. Write a description of this process using appropriate sequencing language and the passive voice.",
    instructions: "Describe all stages in order. Aim for 150-180 words.",
    minWords: 150,
    maxWords: 190,
  },
];

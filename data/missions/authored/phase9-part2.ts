import type { Mission } from "@/types/domain";

/** Missions 291-300 — Maps: spatial language, describing before/after development, and the second full Task 1 report of this phase. */
export const PHASE9_PART2: Mission[] = [
  {
    number: 291,
    title: "Maps — Chart Recognition & Structure",
    phase: 9,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement", "coherence_cohesion"],
    missionType: "lesson",
    learningObjective: "Recognise that map tasks describe spatial change between two time points (or a single layout), requiring location and change-of-use language rather than data or sequencing.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Map tasks usually show the same area at two points in time (e.g., a town in 1990 and 2020) and ask what changed. The report structure is: introduction (paraphrase what the maps show), overview (the 2-3 biggest overall changes), body paragraphs grouping the remaining specific changes by area or type of change.",
      },
      {
        type: "callout",
        content: "Occasionally a map task shows only one time point and asks you to describe the layout — this needs pure spatial/location language with no change vocabulary at all.",
      },
    ],
    question:
      "Two maps show a small town in 1990 and 2020. In 2 sentences, describe what kind of overview a map report needs, compared with a process diagram's overview.",
    instructions: "Write 2 sentences.",
    minWords: 25,
    maxWords: 65,
  },
  {
    number: 292,
    title: "Map Vocabulary: Spatial Location Language",
    phase: 9,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["lexical_resource"],
    missionType: "vocabulary",
    learningObjective: "Use precise spatial vocabulary to locate features on a map relative to each other.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "list",
        content: "Spatial location vocabulary:",
        items: [
          "to the north/south/east/west of",
          "adjacent to / next to / bordering",
          "opposite / facing",
          "in the centre of / on the outskirts of",
          "along the coast/riverbank / running parallel to",
        ],
      },
    ],
    question:
      "Write two sentences locating invented features on a town map (e.g., a school, a river, a shopping centre), each using a phrase from the list above.",
    instructions: "Write two separate sentences.",
    minWords: 20,
    maxWords: 60,
  },
  {
    number: 293,
    title: "Map Vocabulary: Describing Development and Change",
    phase: 9,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["lexical_resource", "grammatical_range"],
    missionType: "vocabulary",
    learningObjective: "Use precise vocabulary for how a location changed between two time points: construction, demolition, conversion, and expansion.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "list",
        content: "Change-of-use vocabulary:",
        items: [
          "was constructed/built / a new [X] was built where...",
          "was demolished / was replaced by",
          "was converted into / was transformed into",
          "was expanded/extended",
          "remained unchanged / stayed the same",
        ],
      },
    ],
    question:
      "Write two sentences describing changes to a town between 1990 and 2020 (e.g., a farm becoming a housing estate), each using a phrase from the list above.",
    instructions: "Write two separate sentences.",
    minWords: 20,
    maxWords: 60,
  },
  {
    number: 294,
    title: "Map: Writing the Overview",
    phase: 9,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Write an overview for a map task naming the most significant overall changes without listing every individual feature.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "As with every Task 1 overview, name only the 2-3 biggest changes — typically the overall direction of development (e.g., a rural area becoming urbanised) rather than every building that appeared or disappeared.",
      },
      {
        type: "example",
        content: "\"Overall, the town underwent substantial residential and commercial development between 1990 and 2020, largely replacing what had previously been agricultural land.\"",
      },
    ],
    question:
      "Write an overview (2 sentences) for this data: two maps show a coastal village in 1980 and 2020. In 1980, most of the land was farmland with a small fishing harbour; by 2020, the farmland had been replaced by a hotel resort and housing, though the harbour remained largely unchanged.",
    instructions: "Write the overview only.",
    minWords: 30,
    maxWords: 70,
  },
  {
    number: 295,
    title: "Map: Grouping Changes by Area or Type",
    phase: 9,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["coherence_cohesion"],
    missionType: "lesson",
    learningObjective: "Group map changes either by geographic area or by type of change, rather than describing features in a random or exhaustive order.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Two common, equally valid grouping strategies: by area (\"changes in the north of the town... changes in the south...\") or by type (\"new residential buildings... new commercial buildings...\"). Pick whichever produces the clearer two-paragraph split for the specific map.",
      },
    ],
    question:
      "Using the Mission 294 coastal-village dataset, state which grouping strategy (by area or by type of change) you would use, and why.",
    instructions: "Write 2 sentences.",
    minWords: 20,
    maxWords: 55,
  },
  {
    number: 296,
    title: "Map: Body Paragraph Practice",
    phase: 9,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement", "coherence_cohesion", "lexical_resource"],
    missionType: "paragraph",
    learningObjective: "Write a complete body paragraph for a map task with specific spatial and change vocabulary.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "Write the body paragraph covering the farmland-to-resort change from the Mission 294 dataset, using spatial and change vocabulary from Missions 292-293.",
      },
    ],
    question:
      "Using the Mission 294 coastal-village dataset, write the body paragraph describing what happened to the farmland areas between 1980 and 2020.",
    instructions: "Aim for 60-100 words.",
    minWords: 60,
    maxWords: 110,
  },
  {
    number: 297,
    title: "Map: Full Report Practice",
    phase: 9,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "task1_report",
    learningObjective: "Write a complete map report combining introduction, overview, and two body paragraphs.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "This report combines Missions 291-296 using the coastal-village dataset.",
      },
    ],
    question:
      "The two maps below show a coastal village in 1980 and 2020. In 1980, most of the land was farmland, with a small fishing harbour on the eastern side and a single road running north to south through the village. By 2020, the farmland had been replaced by a large hotel resort and a new housing estate, a second road had been built connecting the village to the highway, and the fishing harbour remained largely unchanged, though a small marina had been added beside it. Summarise the information by describing the main changes.",
    instructions: "Write a complete report of at least 150 words.",
    minWords: 150,
    maxWords: 200,
  },
  {
    number: 298,
    title: "Passive Voice for Map Changes",
    phase: 9,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["grammatical_range"],
    missionType: "grammar",
    learningObjective: "Use the passive voice naturally to describe construction, demolition, and conversion, since the builder/developer is rarely relevant.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "As with process diagrams, map-change vocabulary is naturally passive: \"a shopping centre was built\", \"the old factory was demolished\", \"the farmland was converted into housing\" — not \"someone built a shopping centre\", which introduces an irrelevant, unspecified agent.",
      },
      {
        type: "example",
        content: "\"A new marina was constructed beside the harbour, while the road connecting the village to the highway was widened to accommodate increased traffic.\"",
      },
    ],
    question:
      "Rewrite this sentence in the passive voice, removing the unnecessary agent: \"Someone knocked down the old cinema and built a supermarket in its place.\"",
    instructions: "Write one rewritten sentence.",
    minWords: 15,
    maxWords: 40,
  },
  {
    number: 299,
    title: "Self-Editing a Map Report",
    phase: 9,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement", "coherence_cohesion", "lexical_resource"],
    missionType: "lesson",
    learningObjective: "Apply a targeted checklist to catch the most common weaknesses in map reports.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "list",
        content: "Self-editing checklist:",
        items: [
          "Does the overview name the biggest overall changes without listing every individual feature?",
          "Are changes grouped by area or by type, consistently, rather than in a random order (Mission 295)?",
          "Is the passive voice used for construction/demolition/conversion where the agent is irrelevant (Mission 298)?",
          "Is past tense used consistently for the earlier map and, where relevant, for changes completed by the later map's date?",
        ],
      },
    ],
    question:
      "Apply this checklist to your report from Mission 297 and list which items pass and which need revision.",
    instructions: "Write a short checklist review, 40-80 words.",
    minWords: 40,
    maxWords: 90,
  },
  {
    number: 300,
    title: "Second Full Task 1 Report of This Phase: Map",
    phase: 9,
    difficulty: "mastery",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "task1_report",
    learningObjective: "Write a complete map report that demonstrates full command of the Maps block: spatial language, change-of-use vocabulary, logical grouping, and natural passive voice.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "This is the Maps block capstone. Every skill from Missions 291-299 applies: precise spatial location, accurate change-of-use vocabulary, a grouping strategy applied consistently, and natural passive voice for construction and demolition.",
      },
      {
        type: "callout",
        content: "Compare this attempt's feedback with Mission 290 in Progress Analytics — this is your first opportunity to compare a process report and a map report side by side.",
      },
    ],
    question:
      "The two maps below show a university campus in 2000 and 2023. In 2000, the campus had a single main library, two lecture halls, and a large area of open parkland to the south. By 2023, a second library had been built beside the first, the parkland had been reduced by half to make way for a new student housing complex, and a sports centre had been constructed on the eastern edge of the campus where a car park had previously stood. Summarise the information by describing the main changes.",
    instructions: "Write a complete report of at least 150 words.",
    minWords: 150,
    maxWords: 200,
  },
];

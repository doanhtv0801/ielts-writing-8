import type { Mission } from "@/types/domain";

/** Missions 336-345 — Advanced Task 1 diagnostics (tricky prompts, near-identical values), the first full mock exam (340, relocated from the former samples.ts entry), and refined self-editing. */
export const PHASE10_PART4: Mission[] = [
  {
    number: 336,
    title: "Task 1 Tricky Prompts: No Clear Standout Feature",
    phase: 10,
    difficulty: "mastery",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement"],
    missionType: "lesson",
    learningObjective: "Construct a genuine overview even when a chart has no single dramatic feature, by identifying a subtler pattern such as overall stability or a shared trend.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Some charts are deliberately \"flat\" — no category is dramatically higher, no trend is dramatically sharp. The temptation is to invent a false extreme. Instead, the overview can legitimately state that the data shows relative stability, or that all categories follow a broadly similar, moderate pattern — this is still a genuine, reportable feature.",
      },
      {
        type: "example",
        content: "\"Overall, spending across all five categories remained relatively close throughout the period, with no category showing a distinctly dominant or negligible share.\"",
      },
    ],
    question:
      "Given a chart where four categories all sit within a narrow 18-24% range with no clear leader, write one honest overview sentence.",
    instructions: "Write one sentence.",
    minWords: 20,
    maxWords: 55,
  },
  {
    number: 337,
    title: "Task 1: Combining Data with Minimal Change",
    phase: 10,
    difficulty: "mastery",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["lexical_resource"],
    missionType: "vocabulary",
    learningObjective: "Use vocabulary that precisely conveys near-flat trends without exaggerating them into false \"increase/decrease\" language.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "list",
        content: "Precise near-flat/minimal-change vocabulary:",
        items: [
          "remained broadly stable / showed little overall change",
          "fluctuated marginally around [X]%",
          "a negligible/barely perceptible increase/decrease",
          "held steady at approximately [X]%",
        ],
      },
    ],
    question:
      "Write one sentence describing a value that moved from 41% to 43% over ten years, using appropriately restrained (not exaggerated) vocabulary.",
    instructions: "Write one sentence.",
    minWords: 15,
    maxWords: 40,
  },
  {
    number: 338,
    title: "When Categories Have Almost Identical Values",
    phase: 10,
    difficulty: "mastery",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["lexical_resource", "grammatical_range"],
    missionType: "grammar",
    learningObjective: "Correctly use \"virtually identical\", \"negligible difference\", and similar structures for categories whose values are too close to meaningfully rank.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Forcing a comparison between two nearly-equal values (\"Country A was slightly higher than Country B\" for a 0.3 percentage-point gap) sounds unnaturally precise. Use structures that reflect genuine equivalence instead.",
      },
      {
        type: "example",
        content: "\"At 34.2% and 34.5% respectively, Country A and Country B recorded virtually identical figures, with the negligible gap between them of little practical significance.\"",
      },
    ],
    question:
      "Write one sentence describing two categories with values of 27.1% and 27.4%, using appropriate \"virtually identical\" language.",
    instructions: "Write one sentence.",
    minWords: 15,
    maxWords: 40,
  },
  {
    number: 339,
    title: "Task 1 Diagnostic: Complex Multi-Chart Practice",
    phase: 10,
    difficulty: "mastery",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "task1_report",
    learningObjective: "Write a complete report for a chart with a mix of dramatic and near-flat features, correctly prioritising which to report as the overview.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "This report combines Missions 336-338: distinguishing genuinely significant features from near-flat ones, and describing each with matching, restrained or emphatic vocabulary as appropriate.",
      },
    ],
    question:
      "The table shows the percentage of adults who owned a car in five cities in 2023. City A: 62%. City B: 34%. City C: 33%. City D: 35%. City E: 61%. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    instructions: "Write a complete report of at least 150 words.",
    minWords: 150,
    maxWords: 200,
  },
  {
    number: 340,
    title: "Full Mock Exam: Task 1 + Task 2",
    phase: 10,
    difficulty: "mastery",
    estimatedMinutes: 60,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "exam",
    learningObjective: "Complete a full, timed IELTS Writing exam simulation under real time pressure.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "This mission mirrors the real exam: 20 minutes recommended for Task 1 (150+ words), 40 minutes for Task 2 (250+ words), 60 minutes total. Use the Exam Simulator for the authentic timed, hint-free experience — this mission page links directly to it.",
      },
      {
        type: "callout",
        content: "No AI hints, grammar checking, or vocabulary suggestions are available during the timed session — full evaluation appears only after you submit both tasks, exactly as in the real exam.",
      },
    ],
    question:
      "Open this mission's linked Exam Simulator session to receive your randomly-selected Task 1 and Task 2 prompts under real timed conditions.",
    instructions: "Complete both tasks within the 60-minute limit for a full four-criterion evaluation of each.",
    minWords: 400,
    maxWords: 600,
  },
  {
    number: 341,
    title: "Refining Body Paragraphs for Precision",
    phase: 10,
    difficulty: "mastery",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "lexical_resource"],
    missionType: "rewrite",
    learningObjective: "Revise a competent but generic body paragraph into one with specific, concrete detail that could not apply equally to any other topic.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "A test for precision: could this sentence be dropped into an essay on a completely different topic without anyone noticing? If so, it's too generic. Band 8 body paragraphs contain detail specific enough that it clearly belongs to this exact topic.",
      },
      {
        type: "comparison",
        content: "Generic vs topic-specific detail",
        before: "Generic (could fit almost any technology topic): \"This technology has changed the way people live and work, bringing both benefits and challenges to society.\"",
        after: "Topic-specific (clearly about a named technology): \"The rise of generative AI tools has already reshaped entry-level white-collar work, automating tasks — first-draft writing, basic code generation — that once formed the bulk of junior employees' early training.\"",
      },
    ],
    question:
      "Rewrite this generic sentence into one with specific, topic-locked detail, for the topic of electric vehicles: \"This technology has many advantages that benefit both individuals and society.\"",
    instructions: "Write one rewritten sentence.",
    minWords: 20,
    maxWords: 60,
  },
  {
    number: 342,
    title: "Avoiding Vague Reference Words at Band 8",
    phase: 10,
    difficulty: "mastery",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["coherence_cohesion", "grammatical_range"],
    missionType: "grammar",
    learningObjective: "Replace ambiguous \"this/it/these\" references with a specific noun phrase whenever the referent could be unclear.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "\"This\" and \"it\" are efficient cohesive devices, but when a sentence contains multiple possible referents, ambiguous reference becomes a Coherence penalty at the advanced level, where examiners expect precise referencing.",
      },
      {
        type: "example",
        content:
          "Ambiguous: \"Governments have increased funding for renewable energy and reduced subsidies for fossil fuels, which has been controversial.\" (What was controversial — the increase, the reduction, or both?) Clear: \"Governments have increased funding for renewable energy and reduced subsidies for fossil fuels; this second measure, in particular, has proven controversial.\"",
      },
    ],
    question:
      "Rewrite this sentence to remove the ambiguous reference: \"The company raised prices and cut staff, which upset customers.\"",
    instructions: "Write one clarified sentence.",
    minWords: 15,
    maxWords: 45,
  },
  {
    number: 343,
    title: "Task 1 Diagnostic: Complex Multi-Chart Practice 2",
    phase: 10,
    difficulty: "mastery",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "task1_report",
    learningObjective: "Write a second complex Task 1 report combining a dramatic feature with near-flat ones, reinforcing Missions 336-339's diagnostic skill.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "Apply the same prioritisation skill as Mission 339 to a new dataset.",
      },
    ],
    question:
      "The line graph shows the unemployment rate in four regions from 2015 to 2023. Region A fell sharply from 12% to 4%. Region B, C, and D all remained within a narrow band of 6-8% throughout the period with no clear trend. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    instructions: "Write a complete report of at least 150 words.",
    minWords: 150,
    maxWords: 200,
  },
  {
    number: 344,
    title: "Task 2 Diagnostic: Complex Hybrid Practice",
    phase: 10,
    difficulty: "mastery",
    estimatedMinutes: 40,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "full_essay",
    learningObjective: "Write a complete essay for a second hybrid or abstract prompt, reinforcing the classification and grounding skills from Missions 326-329.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "Classify this prompt's structure before planning, and ground any abstract elements in a concrete example.",
      },
    ],
    question:
      "Some people think that competition, whether at school, at work, or in sport, brings out the best in people, while others believe that it does more harm than good. Discuss both views and give your own opinion.",
    instructions: "Write a complete four-paragraph essay of at least 250 words.",
    minWords: 250,
    maxWords: 320,
  },
  {
    number: 345,
    title: "Timed Full Mock Session 2",
    phase: 10,
    difficulty: "mastery",
    estimatedMinutes: 60,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "exam",
    learningObjective: "Complete a second full, timed IELTS Writing exam simulation, applying every Band 8 refinement from Missions 306-344.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "This is your second full mock exam of Phase 10. Use the Exam Simulator for the authentic timed, hint-free experience — this mission page links directly to it.",
      },
      {
        type: "callout",
        content: "Compare this attempt's overall band with Mission 340's — by this point, pacing and structure should feel routine, freeing more attention for precision and depth.",
      },
    ],
    question:
      "Open this mission's linked Exam Simulator session to receive your randomly-selected Task 1 and Task 2 prompts under real timed conditions.",
    instructions: "Complete both tasks within the 60-minute limit for a full four-criterion evaluation of each.",
    minWords: 400,
    maxWords: 600,
  },
];

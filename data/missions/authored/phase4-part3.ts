import type { Mission } from "@/types/domain";

/** Missions 101-110 — Common Topics: Environment and Government/Policy, each building to a full opinion essay. */
export const PHASE4_PART3: Mission[] = [
  {
    number: 101,
    title: "Common Topics: Environment — Position Statements",
    phase: 4,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response"],
    missionType: "introduction",
    learningObjective: "Write clear position statements for environment-topic opinion prompts, covering climate policy, consumption, and conservation.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Environment prompts often invite a vague \"we should all do more to protect the planet\" response. A strong position names a specific mechanism or trade-off — who should act, and at what cost.",
      },
      {
        type: "example",
        content:
          "\"I believe that placing the primary responsibility on individual consumers to reduce their carbon footprint distracts from the far larger role that industrial regulation should play.\"",
      },
    ],
    question:
      "Write a clear position statement for this prompt: \"Some people believe that individuals bear the main responsibility for reducing environmental damage, while others believe governments and corporations should bear most of the responsibility. To what extent do you agree that individuals bear the main responsibility?\"",
    instructions: "Write one position statement.",
    minWords: 15,
    maxWords: 55,
  },
  {
    number: 102,
    title: "Common Topics: Environment — Vocabulary",
    phase: 4,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["lexical_resource"],
    missionType: "vocabulary",
    learningObjective: "Use precise environment-topic vocabulary and collocations instead of generic phrases like \"bad for the planet.\"",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "list",
        content: "High-value environment vocabulary (word + natural collocation):",
        items: [
          "carbon footprint — \"significantly reduce their carbon footprint\"",
          "renewable energy — \"a rapid shift toward renewable energy\"",
          "biodiversity — \"a sharp decline in biodiversity\"",
          "single-use plastics — \"phase out single-use plastics\"",
          "sustainable practices — \"adopt more sustainable practices\"",
        ],
      },
    ],
    question:
      "Write two sentences about corporate environmental responsibility, each naturally using at least one phrase from the list above.",
    instructions: "Write two separate sentences.",
    minWords: 20,
    maxWords: 60,
  },
  {
    number: 103,
    title: "Common Topics: Environment — Body Paragraph Practice",
    phase: 4,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Write a fully-developed body paragraph on an environment topic, applying topic vocabulary naturally.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "As before, the vocabulary should support a genuine chained explanation, not replace one.",
      },
    ],
    question:
      "Write a complete body paragraph arguing that governments should ban single-use plastics, using at least one phrase from Mission 102's vocabulary list.",
    instructions: "Aim for 100-140 words.",
    minWords: 100,
    maxWords: 150,
  },
  {
    number: 104,
    title: "Individual vs Government Responsibility",
    phase: 4,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Write a paragraph that weighs individual responsibility against systemic/government responsibility — a recurring environment-essay pattern.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "\"Who is really responsible?\" (individuals, corporations, or governments) is one of the most common underlying structures in environment essays, and it reappears in health, crime, and inequality topics too — worth mastering here.",
      },
      {
        type: "example",
        content:
          "\"While individual choices such as recycling do matter, an individual consumer has little influence over how a product is manufactured in the first place — a decision that rests almost entirely with the corporations that design it.\"",
      },
    ],
    question:
      "Write one paragraph weighing individual responsibility against government/corporate responsibility for reducing plastic waste, reaching a clear judgement about which matters more.",
    instructions: "Aim for 100-140 words.",
    minWords: 100,
    maxWords: 150,
  },
  {
    number: 105,
    title: "Full Essay: Environment Opinion",
    phase: 4,
    difficulty: "mastery",
    estimatedMinutes: 40,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "full_essay",
    learningObjective: "Write a full opinion essay on an environment topic, combining precise vocabulary with a clear individual-vs-systemic judgement.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "This essay closes the Environment block, combining Missions 101-104: a specific position, natural topic vocabulary, and — ideally in one paragraph — the individual-vs-systemic weighing pattern from Mission 104.",
      },
    ],
    question:
      "Some people believe that individuals bear the main responsibility for reducing environmental damage, while others believe governments and corporations should bear most of the responsibility. To what extent do you agree that individuals bear the main responsibility?",
    instructions: "Write a complete four-paragraph opinion essay: introduction, two body paragraphs, conclusion.",
    minWords: 250,
    maxWords: 320,
  },
  {
    number: 106,
    title: "Common Topics: Government/Policy — Position Statements",
    phase: 4,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response"],
    missionType: "introduction",
    learningObjective: "Write clear position statements for government-policy opinion prompts, covering public spending, regulation, and civic obligations.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Government-policy prompts ask you to judge trade-offs between competing public goods (freedom vs safety, spending vs taxation, national vs local control). A strong position names which value you're prioritising and why.",
      },
      {
        type: "example",
        content:
          "\"I believe that requiring national identification cards is a reasonable trade-off: the modest reduction in personal privacy is outweighed by clear gains in public security and administrative efficiency.\"",
      },
    ],
    question:
      "Write a clear position statement for this prompt: \"Some people think governments should increase surveillance in public spaces to reduce crime, while others believe this is an unacceptable invasion of privacy. To what extent do you agree that increased surveillance is justified?\"",
    instructions: "Write one position statement.",
    minWords: 15,
    maxWords: 55,
  },
  {
    number: 107,
    title: "Common Topics: Government/Policy — Vocabulary",
    phase: 4,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["lexical_resource"],
    missionType: "vocabulary",
    learningObjective: "Use precise government-policy vocabulary and collocations instead of generic phrases like \"the government should help people.\"",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "list",
        content: "High-value government/policy vocabulary (word + natural collocation):",
        items: [
          "public spending — \"justify increased public spending\"",
          "civil liberties — \"at the expense of civil liberties\"",
          "regulatory oversight — \"stricter regulatory oversight\"",
          "taxpayer-funded — \"a taxpayer-funded programme\"",
          "socioeconomic disparity — \"widening socioeconomic disparity\"",
        ],
      },
    ],
    question:
      "Write two sentences about public healthcare funding, each naturally using at least one phrase from the list above.",
    instructions: "Write two separate sentences.",
    minWords: 20,
    maxWords: 60,
  },
  {
    number: 108,
    title: "Common Topics: Government/Policy — Body Paragraph Practice",
    phase: 4,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Write a fully-developed body paragraph on a government-policy topic, applying topic vocabulary naturally.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "Policy paragraphs benefit especially from hedging language (Mission 035) — few policy claims are absolutely true in every case.",
      },
    ],
    question:
      "Write a complete body paragraph arguing that governments should increase regulatory oversight of the tech industry, using at least one phrase from Mission 107's vocabulary list.",
    instructions: "Aim for 100-140 words.",
    minWords: 100,
    maxWords: 150,
  },
  {
    number: 109,
    title: "Realistic vs Idealistic Positions",
    phase: 4,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response"],
    missionType: "paragraph",
    learningObjective: "Distinguish an idealistic claim (\"in principle, this would be best\") from a realistic one (\"in practice, given real constraints\") and argue the realistic version.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Government-policy essays are especially vulnerable to idealistic claims that ignore practical constraints (budget, enforcement, political feasibility). Examiners give more credit to a realistic, grounded argument than an idealistic one that ignores obvious objections.",
      },
      {
        type: "comparison",
        content: "Idealistic vs realistic argument",
        before: "Idealistic: Governments should simply make university free for everyone, which would solve educational inequality.",
        after: "Realistic: While making university entirely free is unlikely given current budget constraints, targeted subsidies for low-income students would address much of the same inequality at a fraction of the cost.",
      },
    ],
    question:
      "Rewrite this idealistic claim into a more realistic, constraint-aware position: \"Governments should simply ban all private cars to solve traffic congestion completely.\"",
    instructions: "Write one or two rewritten sentences.",
    minWords: 20,
    maxWords: 70,
  },
  {
    number: 110,
    title: "Full Essay: Government Policy Opinion",
    phase: 4,
    difficulty: "mastery",
    estimatedMinutes: 40,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "full_essay",
    learningObjective: "Write a full opinion essay on a government-policy topic, combining precise vocabulary with a realistic, constraint-aware argument.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "This essay closes the Government/Policy block, combining Missions 106-109: a specific, value-explicit position, natural topic vocabulary, and an argument grounded in realistic constraints rather than idealism.",
      },
    ],
    question:
      "Some people think governments should increase surveillance in public spaces to reduce crime, while others believe this is an unacceptable invasion of privacy. To what extent do you agree that increased surveillance is justified?",
    instructions: "Write a complete four-paragraph opinion essay: introduction, two body paragraphs, conclusion.",
    minWords: 250,
    maxWords: 320,
  },
];

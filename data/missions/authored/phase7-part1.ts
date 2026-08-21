import type { Mission } from "@/types/domain";

/** Missions 186-195 — Phase 7 fundamentals: advantages/disadvantages essay structure, genuine impact analysis, and the first Phase 7 full essay. */
export const PHASE7_PART1: Mission[] = [
  {
    number: 186,
    title: "Advantages/Disadvantages Essay Structure Overview",
    phase: 7,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "lesson",
    learningObjective: "Recognise the two advantages/disadvantages prompt types and the paragraph structure each one requires.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Advantages/disadvantages prompts come in two forms that require different structures. The first simply asks you to discuss both sides (\"Discuss the advantages and disadvantages...\"). The second asks for a judgement (\"Do the advantages outweigh the disadvantages?\"). Both still use a four-paragraph structure, but the second demands a clear final position.",
      },
      {
        type: "comparison",
        content: "Balanced discussion vs opinion-based (outweigh) structure",
        before: "Balanced discussion: intro → advantages paragraph → disadvantages paragraph → conclusion that briefly summarises, without necessarily picking a winner.",
        after: "Opinion-based (outweigh): intro with your judgement stated → advantages paragraph → disadvantages paragraph (or vice versa, ending with the stronger side) → conclusion that restates and justifies which side wins.",
      },
    ],
    question:
      "For this prompt, state which of the two structures above applies and why: \"Some people think social media has more disadvantages than advantages for young people. To what extent do you agree?\"",
    instructions: "Write 2-3 sentences identifying the structure and justifying your choice.",
    minWords: 30,
    maxWords: 80,
  },
  {
    number: 187,
    title: "Choosing Your Structure: Discuss vs Outweigh",
    phase: 7,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response"],
    missionType: "lesson",
    learningObjective: "Correctly identify whether a prompt requires a balanced discussion or a weighed judgement, based on its exact wording.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "The exact wording of the prompt tells you which structure to use. Phrases like \"discuss the advantages and disadvantages\" or \"what are the advantages and disadvantages\" call for a balanced discussion. Phrases like \"do the advantages outweigh the disadvantages\" or \"to what extent do you agree that X has more benefits than drawbacks\" call for a weighed judgement.",
      },
      {
        type: "callout",
        content: "Misreading this distinction is a common Task Response penalty: a balanced-discussion prompt answered with a one-sided opinion (or vice versa) does not fully address the task.",
      },
    ],
    question:
      "For each prompt, state \"balanced discussion\" or \"weighed judgement\": (1) \"What are the advantages and disadvantages of studying abroad?\" (2) \"Do you think the benefits of remote work outweigh its drawbacks?\"",
    instructions: "Write one label per prompt, with a one-sentence justification each.",
    minWords: 25,
    maxWords: 70,
  },
  {
    number: 188,
    title: "Identifying Genuine Advantages",
    phase: 7,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response"],
    missionType: "lesson",
    learningObjective: "Distinguish a genuine, well-explained advantage from a vague, unsupported claim.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "A genuine advantage names a specific benefit and explains the mechanism by which it occurs — not just a positive-sounding label.",
      },
      {
        type: "comparison",
        content: "Vague vs genuine advantage",
        before: "Vague: \"Studying abroad is good because it broadens your horizons.\"",
        after: "Genuine: \"Studying abroad exposes students to unfamiliar social norms and problem-solving approaches on a daily basis, building an adaptability that is difficult to develop within a single cultural environment.\"",
      },
    ],
    question:
      "Rewrite this vague advantage into a genuine, explained one: \"Remote work is good because it gives people more freedom.\"",
    instructions: "Write one improved sentence.",
    minWords: 20,
    maxWords: 60,
  },
  {
    number: 189,
    title: "Identifying Genuine Disadvantages",
    phase: 7,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response"],
    missionType: "lesson",
    learningObjective: "Distinguish a genuine, well-explained disadvantage from a vague, unsupported claim.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "The same standard applies to disadvantages: name a specific negative consequence and explain why it happens, rather than a vague complaint.",
      },
      {
        type: "comparison",
        content: "Vague vs genuine disadvantage",
        before: "Vague: \"Remote work is bad because people feel isolated.\"",
        after: "Genuine: \"Remote work removes the incidental daily interactions — hallway conversations, shared lunches — that build the informal trust colleagues rely on to collaborate effectively, leaving many remote workers feeling professionally disconnected.\"",
      },
    ],
    question:
      "Rewrite this vague disadvantage into a genuine, explained one: \"Studying abroad is bad because it's expensive.\"",
    instructions: "Write one improved sentence.",
    minWords: 20,
    maxWords: 60,
  },
  {
    number: 190,
    title: "Advantages Paragraph",
    phase: 7,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Write a fully-developed advantages paragraph with two genuine, explained benefits.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "Structure: topic sentence stating there are notable advantages, then two explained advantages, each with a brief example or consequence.",
      },
    ],
    question:
      "Write a complete advantages paragraph for this prompt: \"What are the advantages and disadvantages of studying abroad?\"",
    instructions: "Aim for 100-140 words, covering advantages only.",
    minWords: 100,
    maxWords: 150,
  },
  {
    number: 191,
    title: "Disadvantages Paragraph",
    phase: 7,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Write a fully-developed disadvantages paragraph with two genuine, explained drawbacks.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "Structure: topic sentence acknowledging real drawbacks, then two explained disadvantages, each with a brief example or consequence.",
      },
    ],
    question:
      "Write a complete disadvantages paragraph for this prompt: \"What are the advantages and disadvantages of studying abroad?\"",
    instructions: "Aim for 100-140 words, covering disadvantages only.",
    minWords: 100,
    maxWords: 150,
  },
  {
    number: 192,
    title: "Explaining Impact, Not Just Listing",
    phase: 7,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "rewrite",
    learningObjective: "Convert a list of unexplained advantages/disadvantages into a paragraph with genuine development of each point.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "A common Band 6 pattern is a string of advantages with no explanation: \"There are many advantages. First, it saves money. Second, it saves time. Third, it is convenient.\" Each point needs at least one sentence of development to reach Band 7+.",
      },
    ],
    question:
      "Rewrite this list-style paragraph with genuine development: \"Online shopping has several advantages. First, it is convenient. Second, it is often cheaper. Third, it saves time.\"",
    instructions: "Write a rewritten paragraph of 80-120 words.",
    minWords: 80,
    maxWords: 130,
  },
  {
    number: 193,
    title: "One-Sided vs Balanced Weighing",
    phase: 7,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response"],
    missionType: "lesson",
    learningObjective: "Understand that a weighed judgement must still present the losing side fairly before dismissing it.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "When a prompt asks whether advantages outweigh disadvantages, a strong response still explains both sides in genuine depth — it does not dismiss the losing side in one throwaway sentence. The judgement comes from the comparison, not from ignoring one side.",
      },
      {
        type: "example",
        content:
          "Weak: \"There are some disadvantages, but the advantages are clearly bigger.\" Strong: \"While the health risks associated with fast-food consumption are genuinely serious, the economic argument — job creation and affordable nutrition for low-income families — is, on balance, more significant for the societies most reliant on this industry.\"",
      },
    ],
    question:
      "Write one sentence that reaches a judgement (advantages outweigh disadvantages, or vice versa) on the topic of fast food, without dismissing the losing side unfairly.",
    instructions: "Write one or two sentences.",
    minWords: 25,
    maxWords: 70,
  },
  {
    number: 194,
    title: "Self-Editing an Advantages/Disadvantages Essay",
    phase: 7,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "lesson",
    learningObjective: "Apply a targeted checklist to catch the most common Task Response weaknesses in advantages/disadvantages essays before submitting.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "list",
        content: "Self-editing checklist:",
        items: [
          "Did I correctly identify whether this is a balanced-discussion or weighed-judgement prompt?",
          "Does each advantage/disadvantage have at least one sentence of genuine explanation, not just a label?",
          "If weighing, did I present the losing side fairly before reaching my judgement?",
          "Does my conclusion match the structure I chose (summary vs justified judgement)?",
        ],
      },
    ],
    question:
      "Apply this checklist to your own essay from Mission 190/191 (or a past attempt) and list which items pass and which need revision.",
    instructions: "Write a short checklist review, 40-80 words.",
    minWords: 40,
    maxWords: 90,
  },
  {
    number: 195,
    title: "First Phase 7 Full Essay",
    phase: 7,
    difficulty: "advanced",
    estimatedMinutes: 40,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "full_essay",
    learningObjective: "Write a complete balanced-discussion advantages/disadvantages essay, applying genuine explanation to every point.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "This essay combines Missions 186-194: correct structure identification, genuine advantages and disadvantages, and careful self-editing.",
      },
    ],
    question:
      "More and more people are choosing to work from home rather than in a traditional office. What are the advantages and disadvantages of this way of working?",
    instructions: "Write a complete four-paragraph essay: introduction, advantages paragraph, disadvantages paragraph, conclusion.",
    minWords: 250,
    maxWords: 320,
  },
];

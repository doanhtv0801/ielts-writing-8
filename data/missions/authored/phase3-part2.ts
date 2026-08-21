import type { Mission } from "@/types/domain";

/** Missions 061-070 — two-part topic sentences, explanation chains, cohesion, intros/conclusions, timed drill. */
export const PHASE3_PART2: Mission[] = [
  {
    number: 61,
    title: "Two-Part Topic Sentences",
    phase: 3,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Write a topic sentence that names both a cause and its effect, setting up a paragraph that must develop both parts.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Some of the strongest topic sentences make two connected claims in one sentence — a cause and its effect, or an action and its consequence — which naturally sets up a fuller paragraph than a single flat claim.",
      },
      {
        type: "example",
        content:
          "\"Because urban land is scarce and expensive, cities that fail to invest in public housing inevitably see homelessness rise among lower-income residents.\" — this promises both a cause (scarce, expensive land) and an effect (rising homelessness) for the paragraph to develop.",
      },
    ],
    question:
      "Write a two-part topic sentence (cause and effect, both named) for a paragraph about why traffic congestion is worsening in major cities.",
    instructions: "Write one sentence containing both a cause and an effect.",
    minWords: 12,
    maxWords: 45,
  },
  {
    number: 62,
    title: "Explanation Chains",
    phase: 3,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["coherence_cohesion", "grammatical_range"],
    missionType: "paragraph",
    learningObjective: "Extend an explanation across two linked steps (\"because... which means...\") instead of stopping after one shallow reason.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Band 6 explanations often stop after one step: \"X happens because Y.\" Band 7-8 explanations frequently chain a second step, tracing the reasoning one level deeper — this is what \"well-developed\" usually means in practice.",
      },
      {
        type: "comparison",
        content: "One step vs a chained explanation",
        before: "One step: Remote work increases productivity because employees have fewer distractions.",
        after: "Chained: Remote work increases productivity because employees have fewer distractions, which allows them to enter longer periods of focused, uninterrupted work — precisely the conditions research links to higher-quality output.",
      },
    ],
    question:
      "Extend this one-step explanation into a chained, two-step explanation: \"Access to affordable childcare helps parents return to work sooner, because it removes a major financial barrier.\"",
    instructions: "Write the extended explanation as one or two sentences.",
    minWords: 20,
    maxWords: 65,
  },
  {
    number: 63,
    title: "Extended Examples",
    phase: 3,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "lexical_resource"],
    missionType: "paragraph",
    learningObjective: "Develop an example across two sentences — the scenario, then its specific result — instead of a single compressed sentence.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "A one-sentence example often feels thin because it has to introduce the scenario and state its significance at once. Splitting it across two sentences gives each job room to be specific.",
      },
      {
        type: "example",
        content:
          "\"For example, Seoul introduced a dedicated bus-lane network in the early 2000s. Within a decade, average bus speeds in the city centre had roughly doubled, and ridership rose sharply as commuters shifted away from private cars.\"",
      },
    ],
    question:
      "Write a two-sentence extended example (scenario, then specific result) supporting this claim: \"Investing in early childhood education produces long-term economic benefits.\"",
    instructions: "Write exactly two sentences.",
    minWords: 25,
    maxWords: 70,
  },
  {
    number: 64,
    title: "Avoiding the \"Example Dump\"",
    phase: 3,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Choose one strong, well-developed example instead of listing several shallow ones in the same paragraph.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Listing three or four brief examples in one paragraph (\"for example, healthier eating, more exercise, and better sleep\") feels thorough but actually signals shallow development — none of them get explained. One well-developed example outscores three undeveloped ones.",
      },
      {
        type: "callout",
        content: "If you're tempted to list multiple examples, pick the single strongest one and spend the words you'd have used on the others explaining it more fully instead.",
      },
    ],
    question:
      "This sentence dumps three shallow examples — rewrite the paragraph using only the single strongest one, developed fully: \"Exercise improves mental health, for example through running, swimming, and team sports, which all help people feel better.\"",
    instructions: "Write a rewritten paragraph (2-3 sentences) using one developed example.",
    minWords: 30,
    maxWords: 80,
  },
  {
    number: 65,
    title: "Paragraph-Internal Cohesion",
    phase: 3,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["coherence_cohesion", "lexical_resource"],
    missionType: "paragraph",
    learningObjective: "Use referencing (this, such, these) within a single paragraph to connect its sentences instead of repeating full noun phrases.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Mission 048 introduced referencing across sentences; inside a single paragraph it matters even more, since a paragraph with no internal referencing reads as a list of separate claims rather than one connected argument.",
      },
      {
        type: "example",
        content:
          "\"Congestion pricing discourages unnecessary car trips into city centres. This reduction in traffic, in turn, lowers both air pollution and commute times for those who still need to drive.\"",
      },
    ],
    question:
      "Rewrite this paragraph so the second sentence uses referencing language instead of repeating the full noun phrase: \"Reducing single-use plastic packaging cuts landfill waste significantly. Cutting landfill waste significantly also reduces the environmental cost of waste management for city governments.\"",
    instructions: "Write the rewritten two-sentence paragraph.",
    minWords: 20,
    maxWords: 60,
  },
  {
    number: 66,
    title: "Thesis Statements With Two Controlling Ideas",
    phase: 3,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "introduction",
    learningObjective: "Write a thesis statement that previews both body paragraphs' main ideas, so the essay's structure is clear from the introduction.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "A thesis statement that only states your opinion (\"I believe remote work is beneficial\") is complete but thin. A thesis that also previews your two supporting ideas gives the examiner a map of the whole essay in one sentence.",
      },
      {
        type: "comparison",
        content: "Opinion-only vs opinion-plus-preview",
        before: "Opinion-only: I believe remote work is largely beneficial for employees.",
        after: "Opinion-plus-preview: I believe remote work is largely beneficial for employees, both because it grants greater flexibility over daily schedules and because it removes the financial and time costs of commuting.",
      },
    ],
    question:
      "Write a thesis statement (with your opinion and a preview of two supporting ideas) for the topic: whether university education should be free for all students.",
    instructions: "Write one thesis sentence.",
    minWords: 15,
    maxWords: 55,
  },
  {
    number: 67,
    title: "Rewriting a Vague Introduction",
    phase: 3,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "introduction",
    learningObjective: "Diagnose and fix an introduction that paraphrases the question vaguely and states an unclear position.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "A vague introduction usually has two problems at once: the paraphrase barely changes the original wording, and the position statement hedges so much it isn't actually a position (\"there are many things to consider on both sides\").",
      },
      {
        type: "callout",
        content: "A reader should be able to state your opinion after reading only your introduction. If they can't, the introduction hasn't done its job yet.",
      },
    ],
    question:
      "This introduction is vague — rewrite it with a genuine paraphrase and a clear position: \"Nowadays, many people have different opinions about whether social media is good or bad. This essay will discuss both sides of this issue.\"",
    instructions: "Write a rewritten introduction (2-3 sentences) with a clear, stated position.",
    minWords: 30,
    maxWords: 80,
  },
  {
    number: 68,
    title: "Conclusions That Synthesise",
    phase: 3,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Write a conclusion that connects the two body paragraphs' ideas together, rather than just repeating the thesis sentence.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "A weak conclusion just restates the thesis in near-identical words. A strong conclusion briefly shows how the two body paragraphs' ideas connect or reinforce each other, then restates the position — a genuine synthesis, not a repeat.",
      },
      {
        type: "example",
        content:
          "\"Taken together, the flexibility remote work offers and the elimination of commuting costs mean that, for most employees, the benefits substantially outweigh the drawbacks of reduced in-person collaboration.\"",
      },
    ],
    question:
      "Write a synthesising conclusion (not a repeated thesis) for an essay whose two body paragraphs argued: (1) public transport investment reduces congestion, and (2) it also lowers carbon emissions.",
    instructions: "Write one or two conclusion sentences that connect both ideas.",
    minWords: 20,
    maxWords: 60,
  },
  {
    number: 69,
    title: "Balancing Body Paragraph Length",
    phase: 3,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Recognise when one body paragraph is significantly thinner than the other and develop it to match.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "One of the most common gaps between Band 6.5 and Band 7 is an essay with one strong, fully-developed paragraph and a second, noticeably thinner one — often because the writer ran low on time or ideas for the second point.",
      },
      {
        type: "callout",
        content: "If your two body paragraphs differ by more than about 20-30 words, treat that as a signal to develop the shorter one further before moving on.",
      },
    ],
    question:
      "This second body paragraph is noticeably thinner than a typical developed paragraph — expand it to match a fuller 100+ word paragraph: \"Fast food is also bad because it is unhealthy. Many people eat it too often.\"",
    instructions: "Write the expanded paragraph (aim for 100-130 words), with proper explanation and a specific example.",
    minWords: 100,
    maxWords: 140,
  },
  {
    number: 70,
    title: "Full Paragraph Timed Drill",
    phase: 3,
    difficulty: "advanced",
    estimatedMinutes: 25,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "lexical_resource"],
    missionType: "paragraph",
    learningObjective: "Plan and write one complete, well-developed body paragraph from scratch within a tight time limit.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "This mission consolidates Missions 051-069: topic sentence, explanation chain, one well-developed example, and internal cohesion — all under realistic time pressure (aim for about 8 minutes of planning and writing).",
      },
      {
        type: "list",
        content: "Quick self-check before submitting:",
        items: [
          "Topic sentence: specific and controlling?",
          "Explanation: at least one chained step, not just a restatement?",
          "Example: one, specific, fully developed — not a list?",
          "Cohesion: any repeated noun that could become \"this/such\"?",
        ],
      },
    ],
    question:
      "Plan and write one complete body paragraph for the claim: \"Governments should invest more heavily in renewable energy research.\"",
    instructions: "Aim for 110-150 words, written within about 8 minutes.",
    minWords: 100,
    maxWords: 160,
  },
];

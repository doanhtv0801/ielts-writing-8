import type { Mission } from "@/types/domain";

/** Missions 326-335 — Hybrid and abstract Task 2 prompts: two-part questions, combined essay types, unfamiliar topics, and refined openings/closings. */
export const PHASE10_PART3: Mission[] = [
  {
    number: 326,
    title: "Hybrid Prompts: Two-Part Questions",
    phase: 10,
    difficulty: "mastery",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response"],
    missionType: "lesson",
    learningObjective: "Correctly plan a two-part prompt that asks a cause/reason question and a separate, distinct second question, ensuring both are fully addressed.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Some prompts combine two genuinely distinct questions that aren't simply cause+solution or advantage+disadvantage — for example, \"why has this happened, and is this a positive or negative development?\" Each part needs its own dedicated body paragraph; answering only the more interesting-seeming part is a Task Response penalty even if that paragraph is excellent.",
      },
      {
        type: "example",
        content: "\"Why do you think this is happening, and do you think this is a positive or negative trend?\" — this requires one paragraph of genuine causes AND one paragraph reaching and justifying a judgement, not just one or the other.",
      },
    ],
    question:
      "For this prompt, name the two distinct questions being asked and confirm they require two separate paragraphs: \"More people are choosing to live alone than ever before. Why do you think this is happening, and is this a positive or negative development?\"",
    instructions: "Write 2 sentences.",
    minWords: 25,
    maxWords: 65,
  },
  {
    number: 327,
    title: "Hybrid Prompts: Advantages/Disadvantages + Opinion",
    phase: 10,
    difficulty: "mastery",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response"],
    missionType: "lesson",
    learningObjective: "Plan a prompt that asks for both a balanced advantages/disadvantages discussion and a separate personal opinion, rather than collapsing the opinion into an implicit weighing.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Distinguish this from Mission 187/211's \"do advantages outweigh disadvantages\" (a single judgement question) — some prompts explicitly ask for the discussion AND your opinion on a related but separate question, such as whether the trend should be encouraged.",
      },
      {
        type: "example",
        content:
          "\"What are the advantages and disadvantages of children using tablets and smartphones for education? Should schools encourage this practice?\" — the second sentence is a distinct opinion question requiring its own clear answer, not just a natural extension of the weighing.",
      },
    ],
    question:
      "For this prompt, state what the advantages/disadvantages paragraphs should cover, and separately, what the opinion paragraph must answer: \"What are the advantages and disadvantages of remote work? Should more companies adopt fully remote policies?\"",
    instructions: "Write 2-3 sentences.",
    minWords: 30,
    maxWords: 75,
  },
  {
    number: 328,
    title: "Handling Unfamiliar or Abstract Topics",
    phase: 10,
    difficulty: "mastery",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response"],
    missionType: "lesson",
    learningObjective: "Generate genuine, developed ideas for abstract or philosophical topics (happiness, success, ambition) using the same idea-generation discipline applied to concrete topics.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Abstract prompts (\"Is happiness the most important goal in life?\", \"Does true success require sacrifice?\") panic some test-takers because there's no concrete data or policy to discuss. The same technique applies: ground the abstract concept in a specific, observable scenario before generalising.",
      },
      {
        type: "example",
        content:
          "Rather than staying abstract (\"Happiness is subjective and means different things to different people\"), ground it: \"Consider two people: one who values financial security above all else, and one who prioritises time with family. Neither would agree on what 'success' looks like, yet both could reasonably be called successful by their own standards.\"",
      },
    ],
    question:
      "For this abstract prompt, write one grounding example (a specific, concrete scenario) that you would use to develop your argument: \"To what extent do you agree that ambition is essential for a fulfilling life?\"",
    instructions: "Write 2-3 sentences.",
    minWords: 30,
    maxWords: 80,
  },
  {
    number: 329,
    title: "Advanced Idea Generation Under Pressure",
    phase: 10,
    difficulty: "mastery",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response"],
    missionType: "lesson",
    learningObjective: "Apply a rapid brainstorming technique (perspective-shifting across stakeholders) to generate two genuinely distinct ideas within 90 seconds for any topic.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "list",
        content: "A perspective-shift brainstorm for any prompt, in under 90 seconds:",
        items: [
          "Individual perspective: how does this affect one person directly?",
          "Institutional perspective: how does this affect a business, school, or government?",
          "Societal perspective: how does this affect a community or society as a whole over time?",
          "Pick the two most distinct, well-developed perspectives — not the two that occurred to you first.",
        ],
      },
    ],
    question:
      "Using this technique, generate two genuinely distinct ideas (from different perspectives) for this topic in under 90 seconds: \"Should university education be free for all students?\"",
    instructions: "Write two brief idea statements, one per perspective chosen.",
    minWords: 30,
    maxWords: 75,
  },
  {
    number: 330,
    title: "Hybrid Essay Practice 1",
    phase: 10,
    difficulty: "mastery",
    estimatedMinutes: 40,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "full_essay",
    learningObjective: "Write a complete essay for a two-part hybrid prompt, addressing both distinct questions in full.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "Apply Mission 326's two-question planning discipline.",
      },
    ],
    question:
      "More people are choosing to live alone than ever before, particularly in large cities. Why do you think this is happening, and is this a positive or negative development for society?",
    instructions: "Write a complete four-paragraph essay of at least 250 words, with one paragraph per question.",
    minWords: 250,
    maxWords: 320,
  },
  {
    number: 331,
    title: "Hybrid Essay Practice 2",
    phase: 10,
    difficulty: "mastery",
    estimatedMinutes: 40,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "full_essay",
    learningObjective: "Write a complete essay for an advantages/disadvantages-plus-opinion hybrid prompt, answering both the discussion and the separate opinion question.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "Apply Mission 327's planning discipline: a discussion section, plus a clearly separate opinion answer.",
      },
    ],
    question:
      "What are the advantages and disadvantages of children using tablets and smartphones for education? Should schools encourage this practice?",
    instructions: "Write a complete four-paragraph essay of at least 250 words.",
    minWords: 250,
    maxWords: 320,
  },
  {
    number: 332,
    title: "Refining Introductions for Band 8",
    phase: 10,
    difficulty: "mastery",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "lexical_resource"],
    missionType: "rewrite",
    learningObjective: "Write an introduction that paraphrases precisely, states a clear position or preview, and avoids both vagueness and template phrasing.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "A Band 8 introduction is typically two sentences: an accurate, non-mechanical paraphrase of the prompt, and a clear statement of position or a preview of the essay's structure — with no filler sentence like \"There are many opinions about this topic.\"",
      },
    ],
    question:
      "Rewrite this weak introduction into a Band 8-level one: \"Nowadays, many people have different opinions about whether working from home is good or bad. This essay will discuss both sides of this issue.\"",
    instructions: "Write one improved two-sentence introduction, for the topic of remote work's advantages and disadvantages.",
    minWords: 30,
    maxWords: 70,
  },
  {
    number: 333,
    title: "Refining Conclusions for Band 8: Beyond Restating",
    phase: 10,
    difficulty: "mastery",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "rewrite",
    learningObjective: "Write a conclusion that synthesises the essay's argument rather than simply repeating the introduction's sentences with minor word changes.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "A weak conclusion just restates the introduction almost verbatim. A Band 8 conclusion synthesises: it shows how the body paragraphs' points connect to justify the final position, sometimes adding a brief, well-earned final observation — without introducing a completely new argument at the last moment.",
      },
      {
        type: "example",
        content:
          "Weak: \"In conclusion, there are advantages and disadvantages of remote work, but I believe the advantages outweigh the disadvantages.\" Strong: \"Ultimately, while remote work undeniably weakens spontaneous collaboration, the flexibility and autonomy it offers employees represent a more fundamental shift in how meaningful work can be structured — one that, on balance, benefits both individuals and the organisations that adapt to it.\"",
      },
    ],
    question:
      "Rewrite this weak conclusion into a synthesising Band 8-level one for an essay on studying abroad's benefits: \"In conclusion, studying abroad has many advantages such as cultural exposure and language skills, so I think it is a good idea.\"",
    instructions: "Write one improved conclusion (1-2 sentences).",
    minWords: 25,
    maxWords: 65,
  },
  {
    number: 334,
    title: "Vocabulary for Abstract and Philosophical Topics",
    phase: 10,
    difficulty: "mastery",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["lexical_resource"],
    missionType: "vocabulary",
    learningObjective: "Use precise vocabulary for discussing abstract concepts like fulfilment, ambition, and identity, avoiding vague filler phrases.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "list",
        content: "High-value abstract-topic vocabulary:",
        items: [
          "a sense of fulfilment / personal fulfilment",
          "intrinsic vs extrinsic motivation",
          "a trade-off between [X] and [Y]",
          "subjective, and varies from person to person",
          "at the cost of / not without sacrifice",
        ],
      },
    ],
    question:
      "Write two sentences on the topic of ambition and personal fulfilment, each naturally using at least one phrase from the list above.",
    instructions: "Write two separate sentences.",
    minWords: 25,
    maxWords: 70,
  },
  {
    number: 335,
    title: "Hybrid Essay Practice 3 — Full Essay",
    phase: 10,
    difficulty: "mastery",
    estimatedMinutes: 40,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "full_essay",
    learningObjective: "Write a complete essay on an abstract topic, applying grounded idea development, refined introduction/conclusion craft, and precise abstract vocabulary.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "This is the block capstone, combining Missions 326-334: correctly reading a hybrid or abstract prompt, grounding abstract ideas in concrete scenarios, and applying refined introduction and conclusion craft.",
      },
      {
        type: "callout",
        content: "Compare this attempt's feedback with Mission 315 in Progress Analytics.",
      },
    ],
    question:
      "To what extent do you agree that true success in life requires personal sacrifice? Use specific reasons and examples to support your position.",
    instructions: "Write a complete four-paragraph essay of at least 250 words.",
    minWords: 250,
    maxWords: 320,
  },
];

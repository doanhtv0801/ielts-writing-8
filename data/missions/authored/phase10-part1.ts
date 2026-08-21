import type { Mission } from "@/types/domain";

/** Missions 306-315 — Phase 10 fundamentals: what separates Band 7 from Band 8, sophisticated grammar/vocabulary/cohesion, and the first Band 8 diagnostic essay. */
export const PHASE10_PART1: Mission[] = [
  {
    number: 306,
    title: "Band 8 Mastery: What Separates Band 7 from Band 8",
    phase: 10,
    difficulty: "mastery",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "lesson",
    learningObjective: "Understand the specific, criterion-by-criterion differences between Band 7 and Band 8 performance, as a diagnostic lens for this final phase.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "By this stage, you can reliably produce a Band 7 essay or report: clear position, logical structure, a decent range of vocabulary and grammar, with occasional errors. Band 8 is not simply \"fewer errors\" — it is a qualitative shift in sophistication and control across all four criteria.",
      },
      {
        type: "comparison",
        content: "Band 7 vs Band 8, by criterion",
        before: "Band 7: Addresses all parts, though some ideas could be more fully extended. Sequences information logically with adequate cohesion, sometimes mechanical. Sufficient range of vocabulary, some inappropriate word choice. A mix of complex structures, with frequent minor errors.",
        after: "Band 8: Sufficiently addresses all parts with well-extended, well-supported ideas throughout. Sequences information logically with a wide range of cohesive devices used flexibly. Wide vocabulary used fluently, with only occasional inaccuracies. Wide range of structures used flexibly and accurately, with only very occasional, non-systematic errors.",
      },
      {
        type: "callout",
        content: "This phase targets exactly these gaps: idea development depth, cohesion that doesn't feel mechanical, precise (not just \"sufficient\") vocabulary, and structural variety without sacrificing accuracy.",
      },
    ],
    question:
      "In your own words, summarise in 2-3 sentences which of the four criteria you personally find hardest to push from Band 7 to Band 8, and why.",
    instructions: "Write 2-3 sentences.",
    minWords: 30,
    maxWords: 80,
  },
  {
    number: 307,
    title: "Sophisticated Sentence Variety: Mixing Complexity Levels",
    phase: 10,
    difficulty: "mastery",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["grammatical_range"],
    missionType: "grammar",
    learningObjective: "Deliberately mix short simple sentences with longer complex ones for rhythm and emphasis, rather than writing every sentence at maximum complexity.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "A common plateau at Band 7 is writing every single sentence as a long complex sentence, which paradoxically reads as monotonous rather than sophisticated. Band 8 writing varies sentence length and structure deliberately — a short, punchy simple sentence after several complex ones creates emphasis.",
      },
      {
        type: "example",
        content:
          "\"Governments have invested heavily in renewable infrastructure, subsidised electric vehicle adoption, and tightened emissions regulations across nearly every major industry. Yet emissions continue to rise. This apparent contradiction reveals something important about how economic growth and environmental policy currently interact.\"",
      },
    ],
    question:
      "Write a short passage (3-4 sentences) on a topic of your choice that deliberately alternates between complex and short simple sentences for emphasis.",
    instructions: "Write 3-4 sentences.",
    minWords: 40,
    maxWords: 90,
  },
  {
    number: 308,
    title: "Precision Vocabulary: Replacing \"Good/Bad/Important\"",
    phase: 10,
    difficulty: "mastery",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["lexical_resource"],
    missionType: "vocabulary",
    learningObjective: "Replace generic evaluative adjectives (good, bad, important, big) with precise, context-specific alternatives.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "\"Good\", \"bad\", \"important\", and \"big\" are Band 6 words — not because they're wrong, but because they're imprecise. Band 8 vocabulary names the specific quality being praised, criticised, or emphasised.",
      },
      {
        type: "comparison",
        content: "Generic vs precise evaluative vocabulary",
        before: "Generic: \"This is a good policy because it has a big impact on an important problem.\"",
        after: "Precise: \"This is an effective policy because it has a substantial impact on a pressing problem.\"",
      },
    ],
    question:
      "Rewrite this sentence, replacing every generic evaluative word with a more precise alternative: \"This is a good idea that could have a big effect on an important issue.\"",
    instructions: "Write one rewritten sentence.",
    minWords: 15,
    maxWords: 45,
  },
  {
    number: 309,
    title: "Advanced Cohesion: Reducing Reliance on Obvious Linkers",
    phase: 10,
    difficulty: "mastery",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["coherence_cohesion"],
    missionType: "lesson",
    learningObjective: "Achieve cohesion through vocabulary choice, sentence structure, and logical ordering, rather than relying solely on \"Firstly/Moreover/In conclusion\"-style linkers.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Explicit linkers (firstly, moreover, in addition) are useful but overusing them makes writing feel mechanical — the exact criticism Band 7 descriptors mention. Band 8 cohesion often comes from substitution, ellipsis, and logical sentence ordering instead: ideas connect because the writing is well-organised, not because every sentence announces its relationship to the last.",
      },
      {
        type: "example",
        content:
          "\"Remote work has clear benefits for employees, who gain flexibility over their schedules. Employers, meanwhile, often report productivity gains that offset the loss of in-person oversight.\" — the connection here comes from parallel structure and vocabulary (employees/employers), not an explicit linker.",
      },
    ],
    question:
      "Rewrite this passage to reduce explicit linkers while keeping the logical connection clear: \"Firstly, remote work saves commuting time. Secondly, it also allows for more flexible schedules. In addition, it can improve work-life balance.\"",
    instructions: "Write one rewritten passage of 2-3 sentences.",
    minWords: 25,
    maxWords: 70,
  },
  {
    number: 310,
    title: "Task 2: Sophisticated Idea Development Beyond the Obvious",
    phase: 10,
    difficulty: "mastery",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response"],
    missionType: "lesson",
    learningObjective: "Develop a supporting point past its first, most obvious layer of explanation to a second, less predictable layer.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Band 7 development typically stops at the first \"because\" — a claim, one reason, one example. Band 8 development pushes to a second layer: why does that reason matter, what follows from it, or what makes it non-obvious.",
      },
      {
        type: "comparison",
        content: "First-layer vs second-layer development",
        before: "First layer only: \"Remote work increases productivity because employees have fewer distractions.\"",
        after: "Second layer added: \"Remote work increases productivity because employees have fewer distractions — but this benefit is not universal: for junior employees who rely on ambient office learning (overhearing how experienced colleagues solve problems), the same isolation can actually slow skill development.\"",
      },
    ],
    question:
      "Take this first-layer claim and push it to a second layer of development: \"Studying abroad broadens students' perspectives because they encounter unfamiliar cultures.\"",
    instructions: "Write 2-3 sentences.",
    minWords: 30,
    maxWords: 80,
  },
  {
    number: 311,
    title: "Task 1: Band 8 Overview Precision",
    phase: 10,
    difficulty: "mastery",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement", "coherence_cohesion"],
    missionType: "lesson",
    learningObjective: "Write a Task 1 overview that captures a genuinely non-obvious relationship in the data, not just the two most visually extreme points.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "A Band 6-7 overview names the highest and lowest values. A Band 8 overview often captures a relationship the data reveals on closer inspection — a crossing point, a change in which category leads, or a pattern that only becomes clear once you compare rates of change rather than just endpoints.",
      },
      {
        type: "example",
        content:
          "Band 7: \"Country A had the highest figure and Country C had the lowest.\" Band 8: \"Although Country A started with the lowest figure, its markedly faster growth meant it had overtaken both other countries by the final year — a reversal not evident from the endpoints alone.\"",
      },
    ],
    question:
      "Given data where Country X starts highest but grows slowly while Country Y starts lowest but grows fastest and ends up ahead, write a Band 8-level overview sentence capturing this reversal.",
    instructions: "Write one or two sentences.",
    minWords: 25,
    maxWords: 65,
  },
  {
    number: 312,
    title: "Common Band 7 Ceiling Patterns: Formulaic Templates",
    phase: 10,
    difficulty: "mastery",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "lexical_resource"],
    missionType: "rewrite",
    learningObjective: "Identify and revise memorised, formulaic phrasing that examiners recognise as template language, which caps Lexical Resource and Task Response scores.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Certain phrases appear so frequently in memorised templates that examiners specifically watch for them: \"Nowadays, it is a hotly debated topic that...\", \"There are several reasons for this, which I will explain in the following paragraphs...\", \"Last but not least...\". These phrases are not grammatically wrong, but they signal formulaic, unoriginal writing and cap how high Task Response and Lexical Resource can be scored.",
      },
      {
        type: "comparison",
        content: "Template opening vs genuine opening",
        before: "Template: \"Nowadays, it is a hotly debated topic that technology affects education. There are several reasons for this, which I will explain in the following paragraphs.\"",
        after: "Genuine: \"As classrooms increasingly rely on digital tools, questions about whether this shift genuinely improves learning outcomes have become more pressing than ever.\"",
      },
    ],
    question:
      "Rewrite this templated introduction into a more genuine, specific one: \"Nowadays, it is a hotly debated topic that social media affects mental health. There are several reasons for this, which I will explain in the following paragraphs.\"",
    instructions: "Write one rewritten introduction (1-2 sentences).",
    minWords: 20,
    maxWords: 60,
  },
  {
    number: 313,
    title: "Natural Hedging and Qualification Language",
    phase: 10,
    difficulty: "mastery",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["lexical_resource", "grammatical_range"],
    missionType: "grammar",
    learningObjective: "Use hedging language (arguably, to some extent, it could be argued that) to express nuanced positions rather than only absolute claims.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Band 8 writing often expresses more nuanced positions than a flat \"X is true\" or \"X is false\" — using hedging language to acknowledge degree, likelihood, or partial validity without becoming vague or losing your overall position.",
      },
      {
        type: "list",
        content: "Hedging language:",
        items: [
          "arguably / it could be argued that",
          "to some/a considerable extent",
          "not entirely without merit, but...",
          "while this is broadly true, it does not hold in every case",
        ],
      },
    ],
    question:
      "Rewrite this overly absolute claim using appropriate hedging language while keeping your overall position clear: \"Social media is completely destroying real friendships.\"",
    instructions: "Write one rewritten sentence.",
    minWords: 15,
    maxWords: 45,
  },
  {
    number: 314,
    title: "Advanced Punctuation for Complex Sentences",
    phase: 10,
    difficulty: "mastery",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["grammatical_range"],
    missionType: "grammar",
    learningObjective: "Use semicolons and colons correctly to join related independent clauses and introduce explanations, expanding structural range beyond commas and full stops.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "A semicolon joins two closely related independent clauses without a conjunction; a colon introduces an explanation, a list, or an elaboration of the preceding clause. Using these correctly (not just commas and \"and/but\") signals a wider grammatical range.",
      },
      {
        type: "example",
        content:
          "Semicolon: \"Remote work suits some roles well; others depend heavily on in-person collaboration.\" Colon: \"The evidence points to one clear conclusion: remote work's success depends entirely on the nature of the role.\"",
      },
    ],
    question:
      "Write one sentence using a semicolon to join two related independent clauses, and one sentence using a colon to introduce an explanation.",
    instructions: "Write two separate sentences.",
    minWords: 25,
    maxWords: 65,
  },
  {
    number: 315,
    title: "Band 8 Diagnostic Full Essay",
    phase: 10,
    difficulty: "mastery",
    estimatedMinutes: 40,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "full_essay",
    learningObjective: "Write a complete Task 2 essay applying every Band 8 refinement from this block: second-layer idea development, varied sentence rhythm, precise vocabulary, reduced reliance on obvious linkers, and hedged nuance where appropriate.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "This is your first diagnostic essay held to the Band 8 standard from Missions 306-314, not just a Band 7 checklist.",
      },
      {
        type: "callout",
        content: "Compare this attempt's feedback with Mission 215 (your last Phase 7 full essay) — Task Response and Coherence should show the clearest gain from this block's focus on depth and cohesion.",
      },
    ],
    question:
      "Some people believe that the increasing automation of jobs through artificial intelligence will ultimately benefit society, while others believe it will cause more harm than good. Discuss both views and give your own opinion.",
    instructions: "Write a complete four-paragraph essay of at least 250 words.",
    minWords: 250,
    maxWords: 320,
  },
];

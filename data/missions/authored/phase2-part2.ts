import type { Mission } from "@/types/domain";

/** Missions 041-050 — high-frequency error categories, sentence variety, and the Phase 2 capstone essay. */
export const PHASE2_PART2: Mission[] = [
  {
    number: 41,
    title: "Articles: A, An, The",
    phase: 2,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["grammatical_range"],
    missionType: "grammar",
    learningObjective: "Apply the core rules for a/an/the accurately — the single most frequent error category in ESL academic writing.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Article errors are extremely common and, in isolation, rarely block meaning — but frequent errors across an essay noticeably cap Grammatical Range. This mission targets your Error Bank's most common category directly.",
      },
      {
        type: "list",
        content: "Core rules:",
        items: [
          "\"a/an\" — first mention of a countable singular noun, not specific to speaker and listener (\"a solution\").",
          "\"the\" — when the noun has already been mentioned, or is uniquely identifiable (\"the solution I mentioned above\").",
          "No article — plural general nouns and most abstract/uncountable nouns used generally (\"Pollution is a serious problem,\" not \"The pollution\").",
          "\"the\" is also used before superlatives and specific institutions (\"the government,\" \"the environment\" as a general system).",
        ],
      },
      {
        type: "example",
        content:
          "Error: \"Government should invest more in a public transport to solve a congestion.\" Corrected: \"The government should invest more in public transport to solve congestion.\"",
      },
    ],
    question:
      "Correct all article errors in this sentence: \"A technology has changed a way people communicate, but it has also created the new problems for a society.\"",
    instructions: "Write the fully corrected sentence.",
    minWords: 10,
    maxWords: 40,
  },
  {
    number: 42,
    title: "Subject-Verb Agreement Under Complexity",
    phase: 2,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["grammatical_range"],
    missionType: "grammar",
    learningObjective: "Keep subject-verb agreement correct even when the subject is long, is a collective noun, or is separated from its verb.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Simple sentences rarely have agreement errors — the problem appears once the subject gets longer or more abstract, exactly the kind of sentence Band 7-8 writing uses constantly.",
      },
      {
        type: "list",
        content: "Watch for these specific traps:",
        items: [
          "A long noun phrase between subject and verb: \"The number of students [who apply to study abroad each year] is rising\" (verb agrees with \"number,\" not \"students\").",
          "\"The number of\" takes a singular verb; \"a number of\" takes a plural verb.",
          "Collective nouns (government, population, society) are usually singular in British/IELTS English: \"The government has announced...\"",
          "Two subjects joined by \"and\" are usually plural; joined by \"or\"/\"either...or,\" the verb agrees with the nearer subject.",
        ],
      },
    ],
    question:
      "Correct the subject-verb agreement error: \"The number of people who choose to work remotely instead of commuting to an office are increasing every year.\"",
    instructions: "Write the corrected sentence.",
    minWords: 10,
    maxWords: 40,
  },
  {
    number: 43,
    title: "Verb Tense Consistency",
    phase: 2,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["grammatical_range"],
    missionType: "grammar",
    learningObjective: "Keep verb tense consistent across a paragraph unless the meaning genuinely requires a shift.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Most Task 2 essays argue about general, present-day truths — so present simple should dominate. Random shifts between present and past within the same general argument read as a control problem, not a deliberate choice.",
      },
      {
        type: "list",
        content: "When a shift is actually correct:",
        items: [
          "Present simple for general truths and habitual facts: \"Cities struggle to manage traffic congestion.\"",
          "Present perfect for a trend that started in the past and continues: \"Housing costs have risen sharply over the past decade.\"",
          "Past simple only for a specific, completed historical example: \"In the 1990s, several European cities introduced congestion charges.\"",
        ],
      },
    ],
    question:
      "This sentence shifts tense without reason — rewrite it with consistent tense: \"Many young people struggled to afford housing, and they often lived with their parents for longer than previous generations did.\"",
    instructions: "Write one corrected sentence using consistent present-tense reasoning (you may keep a past example if it is genuinely historical).",
    minWords: 10,
    maxWords: 45,
  },
  {
    number: 44,
    title: "Prepositions After Fixed Expressions",
    phase: 2,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["grammatical_range", "lexical_resource"],
    missionType: "grammar",
    learningObjective: "Pair common academic verbs and adjectives with their correct preposition instead of guessing.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Prepositions after fixed verb/adjective expressions can't be worked out from logic — they simply have to be learned as fixed pairs. Getting them wrong is one of the most common Error Bank categories for otherwise strong writers.",
      },
      {
        type: "list",
        content: "High-frequency pairs worth memorising exactly:",
        items: [
          "depend on / rely on (not \"depend of\")",
          "contribute to / lead to (not \"contribute for\")",
          "responsible for / result in (not \"responsible of\")",
          "invest in / benefit from (not \"invest on\")",
        ],
      },
    ],
    question:
      "Correct the preposition errors in this sentence: \"Economic growth is depend of consumer spending, and government policy is responsible of encouraging it.\"",
    instructions: "Write the fully corrected sentence.",
    minWords: 10,
    maxWords: 40,
  },
  {
    number: 45,
    title: "Sentence Variety Under Pressure",
    phase: 2,
    difficulty: "mastery",
    estimatedMinutes: 25,
    taskType: "task2",
    ieltsCriterion: ["grammatical_range", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Deliberately mix simple, compound, and complex sentences within a short paragraph, matching real Band 8 rhythm.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Band 8 writing doesn't use complex sentences everywhere — it varies length and structure deliberately, often opening with something short and direct before building complexity. Monotonous sentence length (all short, or all long) is itself a Grammatical Range ceiling.",
      },
      {
        type: "list",
        content: "A reliable pattern for one paragraph:",
        items: [
          "Start with a short, direct topic sentence (simple or compound).",
          "Develop with one or two complex sentences (relative clause, conditional, or cause-effect).",
          "Close with a shorter sentence that lands the point clearly.",
        ],
      },
    ],
    question:
      "Write a short paragraph (4-5 sentences) about the impact of remote work on city centres, deliberately mixing at least one simple, one compound, and one complex sentence.",
    instructions: "Write 4-5 sentences, using clearly varied sentence structures.",
    minWords: 60,
    maxWords: 120,
  },
  {
    number: 46,
    title: "Emphasis and Inversion",
    phase: 2,
    difficulty: "mastery",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["grammatical_range", "lexical_resource"],
    missionType: "grammar",
    learningObjective: "Use inversion and emphatic structures sparingly for a genuine Band 8 flourish, without sounding forced.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "These structures are optional flourishes, not requirements — used once or twice in an essay, they signal real command of the language; used in every sentence, they sound unnatural and mechanical.",
      },
      {
        type: "list",
        content: "Two safe patterns to try:",
        items: [
          "Negative inversion: \"Not only does remote work reduce commuting time, but it also improves work-life balance.\"",
          "Fronted conditional (formal, no \"if\"): \"Were governments to subsidise public transport more heavily, congestion would fall significantly.\"",
        ],
      },
      {
        type: "callout",
        content: "Only use one of these per essay at most. Overuse reads as showing off rather than genuine fluency, and examiners notice the difference.",
      },
    ],
    question:
      "Rewrite this sentence using negative inversion (\"Not only ... but ...\"): \"Public transport reduces congestion, and it also lowers carbon emissions.\"",
    instructions: "Write one rewritten sentence.",
    minWords: 8,
    maxWords: 35,
  },
  {
    number: 47,
    title: "Beyond Firstly/Secondly",
    phase: 2,
    difficulty: "mastery",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["coherence_cohesion"],
    missionType: "sentence",
    learningObjective: "Replace mechanical listing language (\"Firstly,\" \"Secondly,\" \"In conclusion\") with more natural, flexible cohesion.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "\"Firstly / Secondly / In conclusion\" is taught everywhere, which is exactly the problem — it caps Coherence & Cohesion at a mechanical, formulaic level. Band 7.5-8 writing signals structure through logical ordering and referencing instead of a fixed list of adverbs.",
      },
      {
        type: "comparison",
        content: "Mechanical vs natural cohesion",
        before: "Firstly, remote work saves commuting time. Secondly, it improves flexibility. In conclusion, remote work has many benefits.",
        after: "Remote work saves commuting time and, in doing so, frees up hours for family or rest. This flexibility also lets employees structure their day around when they work best — a benefit that a fixed office schedule cannot offer.",
      },
    ],
    question:
      "Rewrite this mechanically-linked pair of sentences without using \"Firstly\" or \"Secondly\": \"Firstly, online shopping is convenient. Secondly, it often offers lower prices than physical stores.\"",
    instructions: "Write one or two sentences that connect the same two ideas naturally.",
    minWords: 15,
    maxWords: 50,
  },
  {
    number: 48,
    title: "Referencing Without Repetition",
    phase: 2,
    difficulty: "mastery",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["coherence_cohesion", "lexical_resource"],
    missionType: "sentence",
    learningObjective: "Refer back to an idea already mentioned using \"this/these/such + noun\" instead of repeating the exact noun.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Repeating the same noun sentence after sentence is a common, easily-fixed Coherence & Cohesion and Lexical Resource limiter. English prefers referencing back with \"this,\" \"these,\" or \"such\" plus a summarising noun.",
      },
      {
        type: "example",
        content:
          "Repetitive: \"Governments should fund public transport. Funding public transport reduces congestion.\" Referenced: \"Governments should fund public transport; such investment reduces congestion.\"",
      },
    ],
    question:
      "Rewrite this pair of sentences using a referencing phrase instead of repeating the noun: \"Schools should teach financial literacy. Teaching financial literacy prepares students for adult life.\"",
    instructions: "Write one or two sentences using \"this/these/such\" to avoid repetition.",
    minWords: 12,
    maxWords: 45,
  },
  {
    number: 49,
    title: "Timed Sentence Drill",
    phase: 2,
    difficulty: "mastery",
    estimatedMinutes: 25,
    taskType: "task2",
    ieltsCriterion: ["grammatical_range", "lexical_resource"],
    missionType: "grammar",
    learningObjective: "Apply several Phase 2 skills together under light time pressure, the way you'll need to during a real essay.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "In a real exam you don't get to isolate one grammar point at a time — every sentence has to be planned, written, and checked together, quickly. This mission is a mixed review of everything from Missions 031-048.",
      },
      {
        type: "callout",
        content: "Try to write all three sentences in about 8 minutes total, then re-read once for articles, agreement, and prepositions before submitting.",
      },
    ],
    question:
      "Write three sentences about the causes of traffic congestion in major cities: one using a relative clause, one using a conditional, and one using a cause-effect expression other than \"because\" or \"so.\"",
    instructions: "Write three separate sentences, clearly using each required structure.",
    minWords: 30,
    maxWords: 90,
  },
  {
    number: 50,
    title: "Second Full Task 2 Essay",
    phase: 2,
    difficulty: "mastery",
    estimatedMinutes: 40,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "full_essay",
    learningObjective: "Write a complete Task 2 essay applying the full sentence-craft toolkit from Missions 021-049, not just Phase 1 structure.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "This is the Phase 2 capstone. The structure should already feel familiar from Mission 030 — the difference now is the sentence-level control you bring to it: relative clauses, hedging, varied cohesion, and clean grammar under real exam pacing.",
      },
      {
        type: "list",
        content: "Before you submit, check that your essay includes at least:",
        items: [
          "one relative clause used naturally (not forced in)",
          "one hedged claim rather than an absolute generalisation",
          "cohesion between paragraphs that doesn't rely only on \"Firstly/Secondly\"",
          "no repeated article, agreement, or preposition errors from your own Error Bank",
        ],
      },
      {
        type: "callout",
        content: "Compare this attempt's AI feedback with Mission 030's — Progress Analytics will show whether your Grammatical Range and Coherence & Cohesion scores actually moved.",
      },
    ],
    question:
      "Some people think that the best way to reduce traffic congestion in cities is to invest in public transport, while others believe restricting private car use is more effective. Discuss both views and give your own opinion.",
    instructions: "Write a complete four-paragraph essay: introduction, two body paragraphs, and a conclusion.",
    minWords: 250,
    maxWords: 320,
  },
];

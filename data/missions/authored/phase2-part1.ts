import type { Mission } from "@/types/domain";

/** Missions 031-040 — advanced sentence craft: clauses, conditionals, hedging, cohesion, punctuation. */
export const PHASE2_PART1: Mission[] = [
  {
    number: 31,
    title: "Relative Clauses",
    phase: 2,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["grammatical_range"],
    missionType: "grammar",
    learningObjective: "Add extra information about a noun in the same sentence using defining and non-defining relative clauses.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "A relative clause lets you attach information about a noun without starting a new sentence — one of the most reliable ways to raise your Grammatical Range score.",
      },
      {
        type: "list",
        content: "Two kinds, and the comma rule that separates them:",
        items: [
          "Defining (no commas): identifies which noun you mean — \"Students who study abroad often adapt faster.\"",
          "Non-defining (commas required): adds extra, non-essential detail — \"Renewable energy, which is becoming cheaper every year, is now competitive with fossil fuels.\"",
          "Use \"which\" for things, \"who\" for people, \"whose\" for possession, \"where\"/\"when\" for place/time.",
        ],
      },
      {
        type: "comparison",
        content: "Two separate sentences vs one relative clause",
        before: "Public transport is cheaper. It also reduces traffic congestion in cities.",
        after: "Public transport, which is cheaper than private cars, also reduces traffic congestion in cities.",
      },
    ],
    question:
      "Combine these into one sentence using a relative clause: \"Many governments now fund electric vehicle subsidies. These subsidies encourage consumers to abandon petrol cars.\"",
    instructions: "Write one combined sentence using an appropriate relative pronoun.",
    minWords: 10,
    maxWords: 40,
  },
  {
    number: 32,
    title: "Conditional Sentences",
    phase: 2,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["grammatical_range", "task_response"],
    missionType: "grammar",
    learningObjective: "Use first and second conditionals accurately to propose realistic outcomes and hypothetical solutions.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Conditionals are essential for problem-solution and opinion essays — they let you argue what would happen if a policy were adopted, without overclaiming certainty.",
      },
      {
        type: "list",
        content: "The two you'll use most often:",
        items: [
          "First conditional (likely/realistic): If + present simple, ... will/can + verb — \"If the government raises fuel taxes, congestion will likely decrease.\"",
          "Second conditional (hypothetical/less certain): If + past simple, ... would/might + verb — \"If cities invested more in cycling infrastructure, fewer people would drive.\"",
        ],
      },
      {
        type: "callout",
        content: "A very common error: mixing tenses, e.g. \"If governments would invest more, pollution will reduce.\" Keep the if-clause and result-clause tenses matched to one conditional pattern.",
      },
    ],
    question:
      "Write one first-conditional sentence and one second-conditional sentence about reducing traffic congestion in large cities.",
    instructions: "Write two separate sentences, one of each conditional type.",
    minWords: 15,
    maxWords: 50,
  },
  {
    number: 33,
    title: "Passive Voice for Objectivity",
    phase: 2,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["grammatical_range", "lexical_resource"],
    missionType: "grammar",
    learningObjective: "Use passive voice deliberately to sound objective and academic, without overusing it.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Passive voice shifts focus from who did something to what was done — useful when the action matters more than the actor, or when the actor is obvious/unimportant. Overusing it, however, makes writing feel vague and indirect.",
      },
      {
        type: "comparison",
        content: "Active vs passive — same idea, different focus",
        before: "Active: Researchers have identified several causes of urban air pollution.",
        after: "Passive: Several causes of urban air pollution have been identified.",
      },
      {
        type: "list",
        content: "Use passive voice when:",
        items: [
          "the actor is unknown, obvious, or unimportant (\"Plastic waste is often dumped into rivers.\")",
          "you're describing a general process or policy rather than a specific actor",
          "you want to foreground the topic itself, matching an academic, impersonal tone",
        ],
      },
    ],
    question:
      "Rewrite this sentence in passive voice, keeping the same meaning: \"Governments should enforce stricter regulations on single-use plastics.\"",
    instructions: "Write one passive-voice sentence.",
    minWords: 8,
    maxWords: 35,
  },
  {
    number: 34,
    title: "Nominalisation",
    phase: 2,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["lexical_resource", "grammatical_range"],
    missionType: "sentence",
    learningObjective: "Turn verbs and adjectives into nouns to write more compact, formal academic sentences.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Nominalisation — turning a verb or adjective into a noun (decide -> decision, grow -> growth, popular -> popularity) — is one of the clearest markers of an academic register. Band 8 scripts use it naturally; lower-band scripts rely almost entirely on verbs.",
      },
      {
        type: "comparison",
        content: "Verb-heavy vs nominalised",
        before: "The city grew quickly, and this caused traffic to become worse.",
        after: "The city's rapid growth caused a significant worsening of traffic congestion.",
      },
      {
        type: "callout",
        content: "Don't nominalise every verb in a sentence — that produces stiff, unnatural writing. One or two nominalisations per sentence, used where they genuinely tighten the idea, is the natural academic pattern.",
      },
    ],
    question:
      "Rewrite this sentence using at least one nominalisation: \"The population is increasing, and this has caused the city to need more housing.\"",
    instructions: "Write one rewritten sentence.",
    minWords: 8,
    maxWords: 35,
  },
  {
    number: 35,
    title: "Hedging Language",
    phase: 2,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["lexical_resource", "task_response"],
    missionType: "vocabulary",
    learningObjective: "Use hedging language to make claims appropriately cautious instead of overgeneralised.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Band 5-6 essays often overclaim (\"Social media always damages mental health\"). Band 7-8 essays hedge — they make a claim precise and defensible by acknowledging it isn't universally true.",
      },
      {
        type: "list",
        content: "Useful hedging language:",
        items: [
          "tends to / is likely to / can often",
          "in many cases / to some extent / arguably",
          "it could be argued that / some evidence suggests that",
          "may / might (for possibility, not certainty)",
        ],
      },
      {
        type: "example",
        content:
          "Overclaimed: \"Working from home always makes employees less productive.\" Hedged: \"Working from home can, in some cases, make certain employees less productive.\"",
      },
    ],
    question:
      "Rewrite this overclaimed sentence using appropriate hedging language: \"Fast food is the main cause of obesity in every country.\"",
    instructions: "Write one hedged, more defensible sentence.",
    minWords: 8,
    maxWords: 35,
  },
  {
    number: 36,
    title: "Comparative Structures",
    phase: 2,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["grammatical_range", "lexical_resource"],
    missionType: "sentence",
    learningObjective: "Compare two ideas, options, or trends accurately using a range of comparative structures beyond \"more/less.\"",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Advantage/disadvantage and discussion essays constantly require comparison. Relying only on \"more ... than\" caps your Lexical Resource score — Band 7-8 writing varies the structure.",
      },
      {
        type: "list",
        content: "Structures to rotate through:",
        items: [
          "far/considerably/slightly + more/less ... than (grading the difference)",
          "by far the most/least ... (superlative emphasis)",
          "compared with/to ..., X is ...",
          "unlike X, Y ... / whereas X ..., Y ...",
        ],
      },
    ],
    question:
      "Write two sentences comparing public transport and private cars as commuting options, using two different comparative structures.",
    instructions: "Write two separate sentences.",
    minWords: 15,
    maxWords: 50,
  },
  {
    number: 37,
    title: "Cause and Effect Language",
    phase: 2,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["coherence_cohesion", "lexical_resource"],
    missionType: "sentence",
    learningObjective: "Express cause and effect with a wider range of language than \"because\" and \"so.\"",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Problem-solution and opinion essays are built on cause-effect reasoning. Repeating \"because\" and \"so\" throughout an essay flattens your Coherence & Cohesion and Lexical Resource scores.",
      },
      {
        type: "list",
        content: "Rotate through these depending on sentence position:",
        items: [
          "X leads to / results in / contributes to Y",
          "Y stems from / arises from / is driven by X",
          "As a consequence of X, Y ...",
          "This, in turn, causes / triggers ...",
        ],
      },
    ],
    question:
      "Write two sentences describing how rising housing costs affect young people's decisions to move to cities, using two different cause-effect expressions from the list above.",
    instructions: "Write two separate sentences.",
    minWords: 15,
    maxWords: 55,
  },
  {
    number: 38,
    title: "Concession and Contrast",
    phase: 2,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["coherence_cohesion", "grammatical_range"],
    missionType: "sentence",
    learningObjective: "Acknowledge an opposing point within a sentence using concession language, without weakening your own position.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "A concession sentence shows the examiner you understand the counter-argument before you reject or limit it — a hallmark of Band 7-8 Task Response, especially in discussion and opinion essays.",
      },
      {
        type: "list",
        content: "Common patterns:",
        items: [
          "Although/Even though + clause, + main clause (\"Although remote work offers flexibility, it can isolate employees.\")",
          "Despite/In spite of + noun phrase, + main clause (\"Despite its convenience, online shopping has damaged local businesses.\")",
          "While + clause, + main clause — often signals a shift toward your real position",
        ],
      },
    ],
    question:
      "Write one sentence that concedes a benefit of social media before pointing out a serious drawback, using an appropriate concession structure.",
    instructions: "Write one sentence.",
    minWords: 10,
    maxWords: 40,
  },
  {
    number: 39,
    title: "Parallel Structure",
    phase: 2,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["grammatical_range"],
    missionType: "grammar",
    learningObjective: "Keep lists and paired ideas grammatically consistent so sentences read cleanly at speed.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "When you list ideas or connect them with \"not only ... but also,\" \"both ... and,\" or \"either ... or,\" every item must share the same grammatical form. Broken parallelism is a common, easily-avoided error that examiners notice immediately.",
      },
      {
        type: "comparison",
        content: "Broken vs parallel",
        before: "Governments should raise taxes on pollution, investing in public transport, and to educate the public.",
        after: "Governments should raise taxes on pollution, invest in public transport, and educate the public.",
      },
    ],
    question:
      "Correct the broken parallel structure: \"A good education system helps students to think critically, developing confidence, and it prepares them for employment.\"",
    instructions: "Write the corrected sentence.",
    minWords: 10,
    maxWords: 40,
  },
  {
    number: 40,
    title: "Punctuation for Complex Sentences",
    phase: 2,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["grammatical_range"],
    missionType: "grammar",
    learningObjective: "Punctuate complex sentences correctly — comma placement with subordinators, and when a semicolon is the right choice.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Punctuation errors rarely block meaning entirely, but frequent comma splices and misplaced commas signal a lack of control over sentence structure — capping Grammatical Range.",
      },
      {
        type: "list",
        content: "Three rules worth memorising:",
        items: [
          "Subordinator first: \"Although X, Y.\" — comma after the subordinate clause. Main clause first: \"Y although X.\" — usually no comma.",
          "Never join two independent clauses with only a comma (a comma splice): \"Prices rose, demand fell\" is incorrect.",
          "A semicolon can join two related independent clauses without a conjunction: \"Prices rose sharply; demand fell in response.\"",
        ],
      },
      {
        type: "callout",
        content: "This mission closes the sentence-craft block (031-040). From Mission 041 you'll apply these tools to specific high-frequency error categories the AI examiner tracks in your Error Bank.",
      },
    ],
    question:
      "Correct the punctuation in this sentence: \"Although online learning is convenient many students find it harder to stay motivated, this is a significant drawback.\"",
    instructions: "Write the corrected sentence.",
    minWords: 10,
    maxWords: 40,
  },
];

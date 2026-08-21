import type { Mission } from "@/types/domain";

/** Missions 021-030 — academic tone, vocabulary precision, grammar, first full essay. */
export const PHASE1_PART3: Mission[] = [
  {
    number: 21,
    title: "Academic Tone",
    phase: 2,
    difficulty: "developing",
    estimatedMinutes: 15,
    taskType: "task2",
    ieltsCriterion: ["lexical_resource"],
    missionType: "lesson",
    learningObjective: "Recognise the register shift needed between casual speech and IELTS academic writing.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "IELTS Task 2 is a formal, academic register — closer to an opinion column in a serious newspaper than to a spoken conversation or a text message.",
      },
      {
        type: "list",
        content: "Signals of academic tone:",
        items: [
          "No contractions (\"don't\" → \"do not\").",
          "No first-person storytelling anecdotes as your main evidence — general, illustrative examples instead.",
          "Precise, less emotional vocabulary (\"detrimental\" rather than \"terrible\"; \"beneficial\" rather than \"awesome\").",
          "Hedged, reasoned claims rather than absolute statements (\"tends to\", \"is likely to\" rather than \"always\" and \"never\").",
        ],
      },
    ],
    question:
      "Rewrite this sentence in a more academic tone: \"I think social media is really bad for kids because it's super addictive and it just wastes their time.\"",
    instructions: "Write one improved sentence.",
    minWords: 15,
    maxWords: 50,
  },
  {
    number: 22,
    title: "Avoiding Informal Language",
    phase: 2,
    difficulty: "developing",
    estimatedMinutes: 15,
    taskType: "task2",
    ieltsCriterion: ["lexical_resource"],
    missionType: "grammar",
    learningObjective: "Identify and replace informal words/phrases with their academic equivalents.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "Certain everyday words are so informal that using even one can pull an otherwise strong sentence down a band on Lexical Resource.",
      },
      {
        type: "list",
        content: "Common informal → academic swaps:",
        items: [
          "kids → children / young people",
          "a lot of / lots of → a great deal of / a significant number of",
          "get → obtain, receive, become (depending on meaning)",
          "stuff / things → resources, factors, issues (depending on meaning)",
          "big / huge → substantial, considerable, significant",
        ],
      },
    ],
    question:
      "Rewrite this sentence replacing every informal word with an academic equivalent: \"A lot of kids get stuff for free at school, which is a big help for poor families.\"",
    instructions: "Write one corrected sentence, keeping the original meaning intact.",
    minWords: 15,
    maxWords: 50,
  },
  {
    number: 23,
    title: "Precise Vocabulary",
    phase: 2,
    difficulty: "developing",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["lexical_resource"],
    missionType: "vocabulary",
    learningObjective: "Replace generic, overused words with vocabulary that expresses a more specific meaning.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "\"Very important\", \"good\", \"bad\", and \"a lot of\" appear in almost every Band 5-6 script. They aren't wrong, but they say very little — precision is what separates them from Band 7+ vocabulary.",
      },
      {
        type: "list",
        content: "Precision upgrades:",
        items: [
          "very important → crucial, essential, a decisive factor",
          "good/bad for the economy → beneficial to / detrimental to the economy",
          "many people → a considerable proportion of the population",
          "helps a lot → substantially improves / significantly contributes to",
        ],
      },
      {
        type: "callout",
        content: "Precision does not mean choosing the longest or rarest word — it means choosing the word that most exactly matches your intended meaning.",
      },
    ],
    question:
      "Rewrite this sentence, replacing every generic word/phrase with a more precise alternative: \"Having a good education is very important because it helps a lot of people get a good job.\"",
    instructions: "Write one improved sentence.",
    minWords: 15,
    maxWords: 50,
  },
  {
    number: 24,
    title: "Collocations",
    phase: 2,
    difficulty: "proficient",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["lexical_resource"],
    missionType: "vocabulary",
    learningObjective: "Recognise and correctly use common IELTS-topic collocations rather than word-by-word translations.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "A collocation is a combination of words that native speakers use together naturally. Getting individual words right but the combination wrong (\"make a role\" instead of \"play a role\") is one of the most common Lexical Resource errors at Band 6.",
      },
      {
        type: "list",
        content: "High-frequency IELTS collocations:",
        items: [
          "play a (key/vital/significant) role in",
          "have a (positive/negative/profound) impact/effect on",
          "raise/increase awareness of",
          "strike a balance between",
          "address/tackle the problem/issue of",
          "pose a (serious/significant) threat/challenge to",
        ],
      },
    ],
    question:
      "Fill in the correct collocation verbs (one word each) for these three sentences: (1) Government campaigns can ___ awareness of the dangers of smoking. (2) Automation ___ a serious threat to low-skilled jobs. (3) Effective policy must ___ a balance between economic growth and environmental protection.",
    instructions: "Answer as a numbered list of the three missing words.",
    minWords: 5,
    maxWords: 30,
  },
  {
    number: 25,
    title: "Avoiding Repetition",
    phase: 2,
    difficulty: "proficient",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["lexical_resource"],
    missionType: "vocabulary",
    learningObjective: "Vary word choice for a repeated concept without resorting to an unnatural thesaurus swap.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Repeating the same content word 4-5 times in a short essay is one of the most common — and easiest to fix — Lexical Resource problems.",
      },
      {
        type: "list",
        content: "Safe ways to vary vocabulary:",
        items: [
          "Use a genuine synonym that fits the exact context (\"students\" → \"learners\", \"undergraduates\" — check it still fits!).",
          "Switch word class (\"pollute\" → \"pollution\", \"the environment is polluted\").",
          "Use a pronoun or general reference once the noun has been clearly established (\"these institutions\", \"such measures\").",
        ],
      },
    ],
    question:
      "This short passage repeats \"important\" four times. Rewrite it, varying the vocabulary naturally: \"Education is important. Teachers play an important role. It is also important for parents to support learning, and government funding is important too.\"",
    instructions: "Rewrite the full passage (2-4 sentences is fine) without repeating the same word for \"important\" more than once.",
    minWords: 30,
    maxWords: 90,
  },
  {
    number: 26,
    title: "Complex Sentences",
    phase: 2,
    difficulty: "proficient",
    estimatedMinutes: 25,
    taskType: "task2",
    ieltsCriterion: ["grammatical_range"],
    missionType: "grammar",
    learningObjective: "Combine two related simple sentences into one accurate complex sentence using a subordinating conjunction.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Grammatical Range rewards genuine variety — a mix of simple, compound, and complex sentences — not just long sentences. A complex sentence has one main clause and at least one subordinate clause.",
      },
      {
        type: "list",
        content: "Common subordinators and what they signal:",
        items: [
          "because / since / as — reason",
          "although / even though / while — contrast or concession",
          "if / unless / provided that — condition",
          "which / who / that — additional information about a noun (relative clause)",
        ],
      },
      {
        type: "example",
        content:
          "Two simple sentences: \"Renewable energy is expensive to install. It reduces long-term costs.\" Combined: \"Although renewable energy is expensive to install, it substantially reduces long-term costs.\"",
      },
    ],
    question:
      "Combine these two simple sentences into one complex sentence using an appropriate subordinator: \"Many students study abroad. They want to improve their career prospects.\"",
    instructions: "Write one combined sentence.",
    minWords: 10,
    maxWords: 40,
  },
  {
    number: 27,
    title: "Grammar Accuracy",
    phase: 2,
    difficulty: "proficient",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["grammatical_range"],
    missionType: "grammar",
    learningObjective: "Find and correct the most common high-frequency ESL grammar errors: articles, agreement, and prepositions.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Three error types account for a large share of grammar mistakes in IELTS scripts: missing/extra articles, subject-verb agreement, and wrong prepositions after a fixed verb/adjective.",
      },
      {
        type: "example",
        content:
          "Errors: \"Government should invest on renewable energy because it have many long term benefit.\" Corrected: \"The government should invest in renewable energy because it has many long-term benefits.\"",
      },
      {
        type: "callout",
        content: "When you proofread, check these three things specifically on a second pass — they're easy to miss while focused on content.",
      },
    ],
    question:
      "Find and correct all the errors in this sentence: \"Many countries is facing a shortage of skilled worker, which depend of investment in a education.\"",
    instructions: "Write the fully corrected sentence.",
    minWords: 10,
    maxWords: 40,
  },
  {
    number: 28,
    title: "Writing Conclusions",
    phase: 2,
    difficulty: "proficient",
    estimatedMinutes: 15,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Write a conclusion that summarises the essay's reasoning without introducing new ideas or simply repeating the introduction.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "A Task 2 conclusion is short (1-2 sentences) and does exactly two things: restates your position in different words, and briefly summarises the reasoning that led there.",
      },
      {
        type: "callout",
        content: "Never introduce a brand-new argument in the conclusion — anything important enough to mention should have had its own body paragraph.",
      },
      {
        type: "example",
        content:
          "\"In conclusion, while community service does place some demands on students' time, its benefits — practical skill-building and stronger community ties — make it a worthwhile requirement for secondary education.\"",
      },
    ],
    question:
      "Write a conclusion (1-2 sentences) for an essay arguing that public transport investment should be prioritised over new roads, given the two reasons: it reduces congestion, and it lowers carbon emissions.",
    instructions: "Write the conclusion only.",
    minWords: 20,
    maxWords: 60,
  },
  {
    number: 29,
    title: "Full Paragraph Challenge",
    phase: 2,
    difficulty: "advanced",
    estimatedMinutes: 25,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "paragraph",
    learningObjective: "Independently plan and write one full, well-developed body paragraph without a template to fill in.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "No fill-in-the-blank support this time — you now have every tool from Missions 11-27. Plan and write a complete PEEL body paragraph from scratch.",
      },
      {
        type: "list",
        content: "Self-check before you submit:",
        items: [
          "Does your topic sentence state one specific, controlling idea?",
          "Did you explain the mechanism (why/how), not just restate the claim?",
          "Is your example specific and clearly linked back to the point?",
          "Did you vary your vocabulary and attempt at least one complex sentence?",
        ],
      },
    ],
    question:
      "Write one complete body paragraph (Point, Explain, Example, Link) for the prompt: \"Some people think that unpaid community service should be a compulsory part of high school programmes. To what extent do you agree or disagree?\" Argue in favour.",
    instructions: "Aim for 100-140 words.",
    minWords: 100,
    maxWords: 150,
  },
  {
    number: 30,
    title: "First Full Task 2 Essay",
    phase: 2,
    difficulty: "advanced",
    estimatedMinutes: 40,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "full_essay",
    learningObjective: "Combine every Phase 1-2 skill into one complete, properly structured Task 2 essay.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "This is the milestone mission for Phase 1. You will write a full essay end to end: introduction (paraphrase, position, thesis), two body paragraphs (PEEL), and a conclusion.",
      },
      {
        type: "list",
        content: "Structure to follow:",
        items: [
          "Introduction: 2-4 sentences (paraphrase + position + thesis).",
          "Body paragraph 1: one main idea, fully developed with PEEL.",
          "Body paragraph 2: a second, distinct main idea, fully developed with PEEL.",
          "Conclusion: 1-2 sentences, restating your position and summarising your reasoning.",
        ],
      },
      {
        type: "callout",
        content: "This is also your first attempt eligible for a full four-criterion AI evaluation and your first entry in Progress Analytics — take your time.",
      },
    ],
    question:
      "Some people believe that unpaid community service should be a compulsory part of high school programmes. Others believe students should be free to choose how they spend their free time. Discuss both views and give your own opinion.",
    instructions: "Write a complete four-paragraph essay: introduction, two body paragraphs, and a conclusion.",
    minWords: 250,
    maxWords: 320,
  },
];

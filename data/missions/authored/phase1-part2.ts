import type { Mission } from "@/types/domain";

/** Missions 011-020 — body paragraph construction, cohesion, linking. */
export const PHASE1_PART2: Mission[] = [
  {
    number: 11,
    title: "Topic Sentences",
    phase: 1,
    difficulty: "developing",
    estimatedMinutes: 15,
    taskType: "task2",
    ieltsCriterion: ["coherence_cohesion", "task_response"],
    missionType: "paragraph",
    learningObjective: "Write a topic sentence that states one clear, specific controlling idea for a paragraph.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Every body paragraph needs exactly one main idea, announced in its first sentence. If your topic sentence is vague, the whole paragraph tends to drift.",
      },
      {
        type: "comparison",
        content: "Vague vs specific topic sentence",
        before: "Vague: \"There are many reasons why exercise is good.\"",
        after: "Specific: \"Regular exercise significantly reduces the risk of developing chronic illnesses such as heart disease.\"",
      },
      {
        type: "callout",
        content: "A useful test: if your topic sentence could introduce three completely different paragraphs, it's too vague.",
      },
    ],
    question:
      "Write one topic sentence for a body paragraph arguing that remote work improves employee wellbeing (this is one paragraph of a larger essay on remote work).",
    instructions: "One sentence only. Make the controlling idea specific enough that only one paragraph could follow it.",
    minWords: 10,
    maxWords: 35,
  },
  {
    number: 12,
    title: "Main Ideas",
    phase: 1,
    difficulty: "developing",
    estimatedMinutes: 15,
    taskType: "task2",
    ieltsCriterion: ["task_response"],
    missionType: "paragraph",
    learningObjective: "Choose two main ideas for an essay that are distinct from each other and directly relevant to the prompt.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Most Band 7+ Task 2 essays develop exactly two main ideas — one per body paragraph. Choosing them well matters more than people expect.",
      },
      {
        type: "list",
        content: "Good main ideas are:",
        items: [
          "Distinct — they shouldn't overlap or restate each other in different words.",
          "Directly relevant — each one should answer the actual question, not a nearby topic.",
          "Developable — you should be able to explain and illustrate it, not just state it.",
        ],
      },
      {
        type: "example",
        content:
          "Prompt: \"Should university education be free?\" Two distinct, developable ideas: (1) free tuition removes the biggest financial barrier to social mobility; (2) it can strain public budgets and reduce funding elsewhere in education.",
      },
    ],
    question:
      "For the prompt \"Should governments invest more in renewable energy than fossil fuels?\", list two main ideas you could develop into full body paragraphs, and explain in one sentence each why they're distinct.",
    instructions: "Two ideas, each with a one-sentence justification of why it's distinct and developable.",
    minWords: 30,
    maxWords: 100,
  },
  {
    number: 13,
    title: "Developing Ideas",
    phase: 1,
    difficulty: "developing",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response"],
    missionType: "paragraph",
    learningObjective: "Extend a stated idea with a sentence that explains the mechanism behind it — the 'why' or 'how'.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "\"Insufficient development\" is one of the most common Task Response problems. It happens when a writer states an idea and moves straight to the next one, without explaining why or how it's true.",
      },
      {
        type: "comparison",
        content: "Stated vs developed",
        before: "Stated only: \"Working from home saves commuting time.\"",
        after: "Developed: \"Working from home saves commuting time, which employees can redirect toward rest, family, or professional development — directly improving their overall wellbeing and, in turn, their productivity.\"",
      },
      {
        type: "callout",
        content: "A simple habit: after any claim, silently ask \"why is that true?\" or \"what does that lead to?\" and write the answer down as your next sentence.",
      },
    ],
    question:
      "Take this topic sentence and write 1-2 sentences of development that explain the mechanism: \"Reducing single-use plastic packaging benefits the environment.\"",
    instructions: "Write only the development sentence(s), not a full paragraph.",
    minWords: 20,
    maxWords: 70,
  },
  {
    number: 14,
    title: "Explanation",
    phase: 1,
    difficulty: "developing",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Distinguish explanation (why/how something is true) from mere repetition of the same claim.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "A subtle trap: some sentences look like explanation but are actually just the same claim restated in different words. Real explanation adds new information about cause, mechanism, or consequence.",
      },
      {
        type: "comparison",
        content: "Restatement vs real explanation",
        before: "Restatement: \"Public transport reduces traffic. This means there are fewer cars on the road.\"",
        after: "Real explanation: \"Public transport reduces traffic because a single bus can carry the equivalent of dozens of cars' worth of passengers, directly cutting the number of vehicles competing for the same road space.\"",
      },
    ],
    question:
      "Look at this pair of sentences and decide whether the second sentence is a restatement or a real explanation: \"Higher taxes on sugary drinks discourage consumption. This means people will buy fewer sugary drinks.\" Then rewrite the second sentence as a real explanation.",
    instructions: "First state which one it is (restatement/explanation), then write your improved version.",
    minWords: 30,
    maxWords: 90,
  },
  {
    number: 15,
    title: "Examples",
    phase: 1,
    difficulty: "developing",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response"],
    missionType: "paragraph",
    learningObjective: "Write a specific, relevant example that directly illustrates the paragraph's main idea.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Examples make abstract claims concrete and countable as \"evidence\" for Task Response — but only if they're specific and actually connect back to the claim.",
      },
      {
        type: "list",
        content: "A good IELTS example is usually:",
        items: [
          "Specific — a real or plausible scenario, country, industry, or personal case, not another abstract claim.",
          "Brief — one to two sentences; this is supporting evidence, not a new topic.",
          "Clearly linked — explicitly connected back to the paragraph's main idea, not just placed nearby.",
        ],
      },
      {
        type: "example",
        content:
          "Claim: \"Investing in public libraries benefits low-income communities.\" Good example: \"For instance, in many rural towns, the public library is often the only place offering free internet access, which students without home broadband rely on to complete schoolwork.\"",
      },
    ],
    question:
      "Write a specific example (1-2 sentences) to support this claim: \"Learning a second language improves cognitive flexibility.\"",
    instructions: "Write the example only, and make sure the final sentence explicitly ties it back to the claim.",
    minWords: 20,
    maxWords: 70,
  },
  {
    number: 16,
    title: "PEEL-style Paragraph Logic",
    phase: 1,
    difficulty: "developing",
    estimatedMinutes: 25,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Combine topic sentence, explanation, example, and a linking sentence into one complete body paragraph.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "You now have all four pieces separately: topic sentence (11), development/explanation (13-14), and example (15). PEEL is a simple way to remember the order: Point, Explain, Example, Link.",
      },
      {
        type: "list",
        content: "The four PEEL parts:",
        items: [
          "Point — your topic sentence, stating the one controlling idea.",
          "Explain — 1-2 sentences on why or how it's true.",
          "Example — a specific, brief illustration.",
          "Link — a short closing sentence that connects back to the essay's overall position (not required in every paragraph, but strengthens Coherence when used well).",
        ],
      },
      {
        type: "example",
        content:
          "Point: \"Remote work allows employees to design a schedule around their personal energy levels.\" Explain: \"Rather than being bound to a fixed 9-to-5 structure, workers can complete demanding tasks during their most productive hours.\" Example: \"A software developer, for instance, might do focused coding in the early morning and handle meetings later in the day.\" Link: \"This flexibility is a key reason remote work tends to increase, rather than reduce, overall output.\"",
      },
    ],
    question:
      "Write one complete PEEL body paragraph (Point, Explain, Example, Link) for the topic: \"Reducing food waste at the household level helps address climate change.\"",
    instructions: "Aim for 80-120 words, following the PEEL order.",
    minWords: 80,
    maxWords: 130,
  },
  {
    number: 17,
    title: "Cohesion",
    phase: 1,
    difficulty: "developing",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["coherence_cohesion"],
    missionType: "lesson",
    learningObjective: "Understand referencing (pronouns, substitution) as a cohesion tool beyond just linking words.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Cohesion isn't only about linking words like \"however\" — it's also about how clearly one sentence connects to the sentence before it, especially through pronouns and reference words (\"this\", \"these\", \"it\", \"such\").",
      },
      {
        type: "comparison",
        content: "Unclear vs clear referencing",
        before: "Unclear: \"Governments should fund public transport and renewable energy. This will help the economy.\" (What does \"this\" refer to — both things, or just one?)",
        after: "Clear: \"Governments should fund public transport and renewable energy, as both investments would help the economy.\"",
      },
      {
        type: "callout",
        content: "If you're not sure what your own pronoun refers to, your reader won't be either. When in doubt, repeat the noun instead of using \"this\" or \"it.\"",
      },
    ],
    question:
      "This sentence pair has unclear referencing: \"Schools are cutting arts programmes and increasing test preparation. This has damaged students' creativity.\" Rewrite the second sentence so the reference is unambiguous.",
    instructions: "Write only the corrected second sentence.",
    minWords: 10,
    maxWords: 40,
  },
  {
    number: 18,
    title: "Linking Words",
    phase: 1,
    difficulty: "developing",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["coherence_cohesion"],
    missionType: "lesson",
    learningObjective: "Choose the linking word that matches the actual logical relationship between two ideas.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Linking words only help your score when they match the real relationship between ideas. The wrong linking word is often worse than none at all.",
      },
      {
        type: "list",
        content: "Match the relationship, not just the position in your essay:",
        items: [
          "Addition: in addition, furthermore, moreover — adding a similar-strength point.",
          "Contrast: however, on the other hand, whereas — a genuinely opposing or different idea.",
          "Cause/result: as a result, consequently, therefore — one thing directly causing another.",
          "Example: for example, for instance, such as — introducing a specific illustration.",
          "Concession: although, while, admittedly — acknowledging a valid point before your main argument.",
        ],
      },
      {
        type: "example",
        content:
          "Wrong: \"Cars cause pollution. However, they also cause traffic congestion.\" (These are both negatives, not a contrast — \"in addition\" fits better.) Right: \"Cars cause pollution. In addition, they contribute to traffic congestion.\"",
      },
    ],
    question:
      "Choose the best linking word (and explain your choice in one sentence) for this gap: \"Online learning offers flexibility for students with jobs or families. ___, it can leave students without a support network they would get on campus.\"",
    instructions: "Name the linking word and explain the logical relationship it signals.",
    minWords: 15,
    maxWords: 60,
  },
  {
    number: 19,
    title: "Avoiding Overuse of Linking Words",
    phase: 1,
    difficulty: "developing",
    estimatedMinutes: 15,
    taskType: "task2",
    ieltsCriterion: ["coherence_cohesion"],
    missionType: "rewrite",
    learningObjective: "Recognise mechanical overuse of linking words and revise toward more natural cohesion.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "A very common Band 6 pattern: starting nearly every sentence with \"Firstly\", \"Secondly\", \"Moreover\", \"Furthermore\" — technically cohesive devices, but so frequent that the writing sounds like a checklist rather than reasoning.",
      },
      {
        type: "example",
        content:
          "Overused: \"Firstly, exercise improves physical health. Secondly, it also improves mental health. Moreover, it helps people sleep better. Furthermore, it can improve social connections through team sports.\"",
      },
      {
        type: "callout",
        content: "Band 7-8 writing often connects ideas WITHOUT an explicit linking word at all — through logical ordering, referencing, or simply because one sentence clearly follows from the last.",
      },
    ],
    question:
      "Rewrite the overused example above so that only one explicit linking word remains, and the rest of the cohesion comes from sentence order and referencing.",
    instructions: "Rewrite the full short passage (4 sentences worth of content is fine to combine into fewer sentences).",
    minWords: 30,
    maxWords: 90,
  },
  {
    number: 20,
    title: "Paragraph Rewrite",
    phase: 1,
    difficulty: "proficient",
    estimatedMinutes: 25,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "lexical_resource"],
    missionType: "rewrite",
    learningObjective: "Apply everything from Missions 11-19 to diagnose and rewrite a full weak body paragraph.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "This mission closes Phase 1. Below is a Band 6-style body paragraph with several of the exact weaknesses you've now studied. Find them, then rewrite.",
      },
      {
        type: "example",
        content:
          "Weak paragraph: \"Firstly, technology is good for students. It help them learn. For example, computers are useful. This is very important for education in the future.\"",
      },
      {
        type: "list",
        content: "Weaknesses to find:",
        items: [
          "Vague topic sentence (\"technology is good for students\" — good how, specifically?).",
          "No real development — \"it help them learn\" restates rather than explains, plus a grammar slip (subject-verb agreement).",
          "The example is too generic (\"computers are useful\" isn't a specific example).",
          "Unclear referencing in the final sentence (\"this\" refers to what, exactly?).",
        ],
      },
    ],
    question:
      "Rewrite the weak paragraph above as a complete PEEL paragraph on the same general topic (technology and education), fixing all four weaknesses listed.",
    instructions: "Aim for 80-120 words. This is scored on Task Response, Coherence & Cohesion, and Lexical Resource.",
    minWords: 80,
    maxWords: 130,
  },
];

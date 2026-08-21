import type { Mission } from "@/types/domain";

/** Missions 346-355 — Final self-editing mastery, a third full mock exam, and weakness-targeted practice across all four criteria. */
export const PHASE10_PART5: Mission[] = [
  {
    number: 346,
    title: "The Final 5-Minute Check: A Band 8 Proofreading Routine",
    phase: 10,
    difficulty: "mastery",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "lesson",
    learningObjective: "Internalise a fast, repeatable final-check routine that fits within the last 3-5 minutes of exam time, covering all four criteria briefly rather than one deeply.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "list",
        content: "A 5-minute final-check routine (roughly one minute per step):",
        items: [
          "Read the prompt once more — did you address every part of it?",
          "Scan for repeated vocabulary — swap out the most-repeated content word for a synonym.",
          "Scan for repeated sentence openers (\"I think\", \"This is because\") — vary at least one.",
          "Check subject-verb agreement on your longest 2-3 sentences specifically (most error-prone).",
          "Confirm your word count meets the minimum and your conclusion matches your stated position.",
        ],
      },
    ],
    question:
      "In your own words, write this five-step routine as a numbered mental checklist you could recall from memory in the exam.",
    instructions: "Write 5 short numbered steps.",
    minWords: 40,
    maxWords: 100,
  },
  {
    number: 347,
    title: "Self-Editing for Grammatical Range: Are You Repeating Structures?",
    phase: 10,
    difficulty: "mastery",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["grammatical_range"],
    missionType: "lesson",
    learningObjective: "Audit a piece of writing for over-reliance on a single sentence structure (e.g., every sentence starting with the subject) and diversify.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "A quick self-audit: look at how each sentence in a paragraph begins. If most begin with a bare subject (\"Governments should...\", \"This policy...\", \"Employees often...\"), grammatical range is likely narrower than it could be. Aim for variety: a subordinate clause first, a participle clause, an inverted or fronted structure.",
      },
    ],
    question:
      "Take this paragraph (all sentences start with a bare subject) and rewrite the second sentence to begin differently: \"Remote work has become common. It offers flexibility to employees. It also reduces office costs for companies.\"",
    instructions: "Write the full three-sentence passage with at least one varied opener.",
    minWords: 30,
    maxWords: 75,
  },
  {
    number: 348,
    title: "Self-Editing for Lexical Precision: Word Choice Audit",
    phase: 10,
    difficulty: "mastery",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["lexical_resource"],
    missionType: "lesson",
    learningObjective: "Audit a piece of writing for the most frequently repeated content word and replace at least half its occurrences with precise synonyms or restructured phrasing.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Pick the content word (not \"the\"/\"and\") that appears most often in your essay — often the topic noun itself (\"technology\", \"government\", \"students\"). It's fine for it to appear several times, but if it appears in nearly every sentence with no variation, that's a Lexical Resource ceiling.",
      },
    ],
    question:
      "This passage repeats \"technology\" four times — rewrite it varying the vocabulary: \"Technology has changed education. Technology allows remote learning. Technology also creates distraction. Technology's role in classrooms remains debated.\"",
    instructions: "Write the rewritten passage, 40-70 words.",
    minWords: 40,
    maxWords: 80,
  },
  {
    number: 349,
    title: "Self-Editing for Task Achievement: The \"So What\" Test",
    phase: 10,
    difficulty: "mastery",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response"],
    missionType: "lesson",
    learningObjective: "Apply a \"so what\" test to each supporting point, checking that development goes beyond a bare claim to a genuine explanation of consequence.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "After writing a supporting sentence, silently ask \"so what?\" If you can't answer with at least one further sentence of genuine consequence or mechanism, the point is underdeveloped — this is the practical version of Mission 310's second-layer development, applied as a final check rather than a first-draft technique.",
      },
      {
        type: "example",
        content: "Claim: \"Remote work reduces commuting time.\" So what? → \"...which employees increasingly redirect toward exercise or family time, directly improving reported wellbeing scores in workplace surveys.\"",
      },
    ],
    question:
      "Apply the \"so what\" test to this claim and extend it by one sentence: \"Online learning platforms make education more accessible.\"",
    instructions: "Write the original claim plus one extending sentence.",
    minWords: 30,
    maxWords: 70,
  },
  {
    number: 350,
    title: "Full Mock Exam 3",
    phase: 10,
    difficulty: "mastery",
    estimatedMinutes: 60,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "exam",
    learningObjective: "Complete a third full, timed IELTS Writing exam simulation, applying the self-editing routines from Missions 346-349.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "This is your third full mock exam. Use the Exam Simulator for the authentic timed, hint-free experience — this mission page links directly to it.",
      },
      {
        type: "callout",
        content: "Apply Mission 346's 5-minute final-check routine explicitly this time, even under time pressure.",
      },
    ],
    question:
      "Open this mission's linked Exam Simulator session to receive your randomly-selected Task 1 and Task 2 prompts under real timed conditions.",
    instructions: "Complete both tasks within the 60-minute limit for a full four-criterion evaluation of each.",
    minWords: 400,
    maxWords: 600,
  },
  {
    number: 351,
    title: "Band Estimation Practice: Score Your Own Writing",
    phase: 10,
    difficulty: "mastery",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "lesson",
    learningObjective: "Estimate a band score for each of the four criteria on a completed essay before seeing the AI evaluation, and compare accuracy.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Being able to accurately estimate your own band score — not just recognise good writing when you see it — is itself a Band 8 skill: it means you've internalised the descriptors well enough to self-correct in real time, including in the real exam where no AI feedback exists.",
      },
    ],
    question:
      "Before checking your AI feedback on Mission 350, write your own predicted band (to the nearest 0.5) for each of the four criteria, with one reason for each prediction.",
    instructions: "Write four short predictions with justifications, 60-100 words total.",
    minWords: 60,
    maxWords: 110,
  },
  {
    number: 352,
    title: "Weakness-Targeted Practice: Task Response",
    phase: 10,
    difficulty: "mastery",
    estimatedMinutes: 40,
    taskType: "task2",
    ieltsCriterion: ["task_response"],
    missionType: "full_essay",
    learningObjective: "Write a full essay with deliberate, heightened focus on Task Response — full prompt coverage and second-layer development — treating it as the single criterion under the microscope.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "callout",
        content: "For this essay, before writing, explicitly list every part of the prompt you must address, and plan a second-layer \"so what\" extension (Mission 349) for every supporting point in advance.",
      },
    ],
    question:
      "As international travel becomes easier and cheaper, some people believe this brings countries and cultures closer together, while others believe it is eroding local cultures and traditions. Discuss both views and give your own opinion.",
    instructions: "Write a complete four-paragraph essay of at least 250 words, prioritising Task Response depth.",
    minWords: 250,
    maxWords: 320,
  },
  {
    number: 353,
    title: "Weakness-Targeted Practice: Coherence & Cohesion",
    phase: 10,
    difficulty: "mastery",
    estimatedMinutes: 40,
    taskType: "task1",
    ieltsCriterion: ["coherence_cohesion"],
    missionType: "task1_report",
    learningObjective: "Write a full Task 1 report with deliberate, heightened focus on Coherence — logical grouping and reduced reliance on obvious linkers — treating it as the single criterion under the microscope.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "callout",
        content: "For this report, before writing, explicitly plan your paragraph grouping strategy and aim to link at least half your sentences through vocabulary/structure (Mission 309) rather than explicit connectors.",
      },
    ],
    question:
      "The bar chart shows the percentage of renewable energy in total electricity generation for six countries in 2023: Country A 68%, Country B 55%, Country C 40%, Country D 38%, Country E 22%, Country F 18%. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    instructions: "Write a complete report of at least 150 words, prioritising Coherence & Cohesion.",
    minWords: 150,
    maxWords: 200,
  },
  {
    number: 354,
    title: "Weakness-Targeted Practice: Lexical Resource",
    phase: 10,
    difficulty: "mastery",
    estimatedMinutes: 40,
    taskType: "task2",
    ieltsCriterion: ["lexical_resource"],
    missionType: "full_essay",
    learningObjective: "Write a full essay with deliberate, heightened focus on Lexical Resource — precise, varied, natural vocabulary — treating it as the single criterion under the microscope.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "callout",
        content: "For this essay, apply Mission 308's precision-vocabulary discipline to every evaluative statement, and check afterward for any word repeated more than twice without variation (Mission 348).",
      },
    ],
    question:
      "Some people believe that advertising, particularly aimed at children, should be far more strictly regulated. To what extent do you agree or disagree?",
    instructions: "Write a complete four-paragraph essay of at least 250 words, prioritising Lexical Resource.",
    minWords: 250,
    maxWords: 320,
  },
  {
    number: 355,
    title: "Weakness-Targeted Practice: Grammatical Range & Accuracy",
    phase: 10,
    difficulty: "mastery",
    estimatedMinutes: 40,
    taskType: "task2",
    ieltsCriterion: ["grammatical_range"],
    missionType: "full_essay",
    learningObjective: "Write a full essay with deliberate, heightened focus on Grammatical Range & Accuracy — varied, accurate structures — treating it as the single criterion under the microscope.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "callout",
        content: "For this essay, deliberately include at least one semicolon or colon (Mission 314), one participle clause, and one sentence with a fronted subordinate clause — then check each for accuracy.",
      },
    ],
    question:
      "Many governments now offer financial incentives to encourage citizens to switch to electric vehicles. Do you think this is an effective way to address environmental problems?",
    instructions: "Write a complete four-paragraph essay of at least 250 words, prioritising Grammatical Range & Accuracy.",
    minWords: 250,
    maxWords: 320,
  },
];

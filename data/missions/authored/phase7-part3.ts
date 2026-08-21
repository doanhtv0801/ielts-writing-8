import type { Mission } from "@/types/domain";

/** Missions 206-215 — Common Topics: Remote Work, structure-choice diagnostics, timed practice, and the Phase 7 capstone (seventh full Task 2 essay). */
export const PHASE7_PART3: Mission[] = [
  {
    number: 206,
    title: "Common Topics: Remote Work — Identifying Advantages/Disadvantages",
    phase: 7,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response"],
    missionType: "lesson",
    learningObjective: "Identify genuine advantages and disadvantages of remote work, beyond \"flexibility\" and \"isolation.\"",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Remote work prompts reward advantages and disadvantages that name a specific organisational or personal mechanism, not just the words \"flexible\" or \"isolated.\"",
      },
      {
        type: "example",
        content:
          "\"Remote work removes the daily commute entirely, freeing up time that many employees redirect toward exercise, family, or further study — a tangible quality-of-life gain that is difficult to achieve within a fixed office schedule.\"",
      },
    ],
    question:
      "Identify one genuine advantage and one genuine disadvantage of remote work for employees (not simply \"flexibility\" / \"isolation\").",
    instructions: "Write two explained sentences.",
    minWords: 30,
    maxWords: 80,
  },
  {
    number: 207,
    title: "Common Topics: Remote Work — Vocabulary",
    phase: 7,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["lexical_resource"],
    missionType: "vocabulary",
    learningObjective: "Use precise remote-work-topic vocabulary and collocations instead of generic phrases like \"working from home is flexible.\"",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "list",
        content: "High-value remote-work-topic vocabulary (word + natural collocation):",
        items: [
          "work-life balance — \"a healthier work-life balance\"",
          "professional isolation — \"a growing sense of professional isolation\"",
          "commuting time — \"time previously lost to commuting\"",
          "team cohesion — \"weakened team cohesion\"",
          "productivity gains — \"measurable productivity gains\"",
        ],
      },
    ],
    question:
      "Write two sentences about the effect of remote work on employee wellbeing, each naturally using at least one phrase from the list above.",
    instructions: "Write two separate sentences.",
    minWords: 20,
    maxWords: 60,
  },
  {
    number: 208,
    title: "Common Topics: Remote Work — Advantages Paragraph",
    phase: 7,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Write a fully-developed advantages paragraph on remote work, applying topic vocabulary naturally.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "Apply Mission 207's vocabulary within genuine, explained advantages.",
      },
    ],
    question:
      "Write a complete advantages paragraph for this prompt: \"More and more people are working from home rather than in a traditional office. What are the advantages of this way of working?\"",
    instructions: "Aim for 100-140 words.",
    minWords: 100,
    maxWords: 150,
  },
  {
    number: 209,
    title: "Common Topics: Remote Work — Disadvantages Paragraph",
    phase: 7,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Write a fully-developed disadvantages paragraph on remote work, applying topic vocabulary naturally.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "Apply Mission 207's vocabulary within genuine, explained disadvantages.",
      },
    ],
    question:
      "Write a complete disadvantages paragraph for this prompt: \"More and more people are working from home rather than in a traditional office. What are the disadvantages of this way of working?\"",
    instructions: "Aim for 100-140 words.",
    minWords: 100,
    maxWords: 150,
  },
  {
    number: 210,
    title: "Full Essay: Remote Work Advantages/Disadvantages",
    phase: 7,
    difficulty: "advanced",
    estimatedMinutes: 40,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "full_essay",
    learningObjective: "Write a full balanced-discussion essay on remote work, with genuine, well-explained advantages and disadvantages.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "This essay closes the Remote Work block, combining Missions 206-209. Note this prompt uses similar wording to Mission 195 — compare your two attempts for growth.",
      },
    ],
    question:
      "More and more people are working from home rather than in a traditional office. What are the advantages and disadvantages of this way of working?",
    instructions: "Write a complete four-paragraph essay: introduction, advantages paragraph, disadvantages paragraph, conclusion.",
    minWords: 250,
    maxWords: 320,
  },
  {
    number: 211,
    title: "Recognising a Disguised Weighed-Judgement Prompt",
    phase: 7,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response"],
    missionType: "rewrite",
    learningObjective: "Correctly classify prompts that ask for a weighed judgement using less obvious phrasing than \"outweigh.\"",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Not every weighed-judgement prompt uses the word \"outweigh.\" Phrasings like \"to what extent do you agree that the benefits justify the costs\" or \"is this a positive or negative development overall\" also require a clear final judgement, not a neutral balanced summary.",
      },
      {
        type: "example",
        content: "\"Some people believe that the convenience of online shopping justifies its negative impact on traditional high street businesses. To what extent do you agree?\" — this requires a judgement, despite containing no form of the word \"outweigh.\"",
      },
    ],
    question:
      "Classify this prompt and justify your answer: \"Is the growth of remote work, on balance, a positive or negative development for the modern workplace?\"",
    instructions: "Write 2-3 sentences.",
    minWords: 25,
    maxWords: 70,
  },
  {
    number: 212,
    title: "Avoiding Overused, Generic Disadvantages",
    phase: 7,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "lexical_resource"],
    missionType: "rewrite",
    learningObjective: "Replace clichéd, overused disadvantages (\"it causes health problems\", \"it wastes time\") with a more specific, topic-relevant point.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Certain disadvantages appear in nearly every Task 2 essay regardless of topic — \"it causes health problems\", \"it wastes time\", \"it is bad for the environment\" — and examiners recognise them as under-developed filler. A specific, topic-relevant point stands out far more.",
      },
      {
        type: "comparison",
        content: "Generic vs specific disadvantage",
        before: "Generic (topic: online shopping): \"Online shopping wastes time and is bad for local businesses.\"",
        after: "Specific: \"The convenience of one-click purchasing on online platforms encourages impulsive, low-value purchases that would rarely occur in a physical store, where the effort of a trip curbs unnecessary spending.\"",
      },
    ],
    question:
      "Replace this generic disadvantage with a specific, topic-relevant one: \"Fast food is bad because it causes health problems.\"",
    instructions: "Write one improved sentence.",
    minWords: 20,
    maxWords: 60,
  },
  {
    number: 213,
    title: "Timed Advantages/Disadvantages Planning",
    phase: 7,
    difficulty: "advanced",
    estimatedMinutes: 15,
    taskType: "task2",
    ieltsCriterion: ["task_response"],
    missionType: "lesson",
    learningObjective: "Produce a complete advantages/disadvantages essay plan — structure choice, two advantages, two disadvantages — within 5 minutes.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "list",
        content: "An advantages/disadvantages plan template:",
        items: [
          "Structure choice: balanced discussion, or weighed judgement (Mission 187/211)?",
          "Advantage 1 (genuine, explained) + Advantage 2 (genuine, distinct).",
          "Disadvantage 1 (genuine, explained, not generic — Mission 212) + Disadvantage 2 (genuine, distinct).",
          "If weighed judgement: which side wins, and why, in one sentence.",
        ],
      },
    ],
    question:
      "In 5 minutes or less, write a plan (not the essay) for this prompt: \"Many people now do most of their shopping online rather than in physical stores. Do the advantages of this trend outweigh the disadvantages?\"",
    instructions: "Write only the plan.",
    minWords: 25,
    maxWords: 75,
  },
  {
    number: 214,
    title: "Advantages/Disadvantages Essay Under Time Pressure",
    phase: 7,
    difficulty: "mastery",
    estimatedMinutes: 40,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "full_essay",
    learningObjective: "Plan and write a complete weighed-judgement advantages/disadvantages essay within a realistic 40-minute budget.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "This mission applies the same exam-pacing discipline from Missions 079, 116, and 184 to the advantages/disadvantages format: roughly 4 minutes planning, 8 minutes per body paragraph, and 5 minutes checking that your conclusion matches the structure you chose.",
      },
      {
        type: "callout",
        content: "Set a 40-minute timer before you start. Use Mission 213's plan template.",
      },
    ],
    question:
      "Many people now do most of their shopping online rather than in physical stores. Do the advantages of this trend outweigh the disadvantages?",
    instructions: "Write a complete four-paragraph essay within 40 minutes, reaching and justifying a clear final judgement.",
    minWords: 250,
    maxWords: 320,
  },
  {
    number: 215,
    title: "Seventh Full Task 2 Essay",
    phase: 7,
    difficulty: "mastery",
    estimatedMinutes: 40,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "full_essay",
    learningObjective: "Write a complete advantages/disadvantages essay that demonstrates full command of Phase 7: correct structure choice, genuine explained points, and fair, justified weighing where required.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "This is the Phase 7 capstone and your seventh full essay overall. Every skill from Missions 186-214 applies: correctly reading whether the prompt wants a balanced discussion or a weighed judgement, developing genuine and specific points rather than clichés, and — if weighing — presenting the losing side fairly before reaching your verdict.",
      },
      {
        type: "list",
        content: "Before submitting, verify:",
        items: [
          "You correctly identified and followed the required structure (Mission 187/211).",
          "Every advantage and disadvantage is explained, not just listed (Mission 192).",
          "None of your points are generic filler (Mission 212).",
          "If a judgement was required, it is stated clearly and justified, not just asserted.",
        ],
      },
      {
        type: "callout",
        content: "Compare this attempt's feedback with Missions 030, 050, 080, 120, 155, and 185 in Progress Analytics — Task Response's handling of structure choice and point development should be the clearest gain from this phase.",
      },
    ],
    question:
      "Advances in artificial intelligence are changing the way many jobs are performed. Do you think the advantages of this development outweigh the disadvantages?",
    instructions: "Write a complete four-paragraph essay that reaches and justifies a clear final judgement.",
    minWords: 250,
    maxWords: 320,
  },
];

import type { Mission } from "@/types/domain";

/** Missions 111-120 — tricky question formats, self-editing, mixed practice, and the fourth full Task 2 essay (Phase 4 capstone). */
export const PHASE4_PART4: Mission[] = [
  {
    number: 111,
    title: "Handling Two-Part Questions",
    phase: 4,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response"],
    missionType: "lesson",
    learningObjective: "Recognise and fully address a prompt that asks both for your opinion and a related second question (e.g. \"and what are its effects?\").",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Some opinion prompts ask two connected questions in one: an opinion question plus a follow-up (causes, effects, or a recommendation). Answering only the opinion half is a common, costly Task Response gap.",
      },
      {
        type: "example",
        content:
          "\"Some people think children should begin learning a foreign language as early as possible. Do you agree, and what do you think are the effects of an early start?\" — this needs both your opinion AND a discussion of effects.",
      },
    ],
    question:
      "This prompt has two parts — identify both, and outline (in 2-3 sentences) how a four-paragraph essay could address both without adding a fifth paragraph: \"Many people believe employees should be allowed to choose their own working hours. Do you agree, and what impact might this have on productivity?\"",
    instructions: "Write 2-3 planning sentences, not a full essay.",
    minWords: 30,
    maxWords: 80,
  },
  {
    number: 112,
    title: "When the Prompt Gives You a Reason",
    phase: 4,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response"],
    missionType: "lesson",
    learningObjective: "Directly engage with a reason the prompt itself supplies, instead of ignoring it and arguing generically.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "When a prompt states a specific reason (\"...because online reviews are often biased. Do you agree?\"), your essay should engage with that exact reason — agreeing, disagreeing, or partially accepting it — not simply argue about the general topic while ignoring the reason given.",
      },
      {
        type: "callout",
        content: "Treat the prompt's given reason as something your introduction should explicitly respond to, even if your final position is that the reason is only partly valid.",
      },
    ],
    question:
      "Write a position statement that directly engages with the reason given in this prompt: \"Some people believe online customer reviews should not be trusted because they are often written by biased or paid reviewers. To what extent do you agree?\"",
    instructions: "Write one position statement that explicitly addresses the given reason.",
    minWords: 15,
    maxWords: 55,
  },
  {
    number: 113,
    title: "Avoiding Off-Topic Drift",
    phase: 4,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Catch a body paragraph that has drifted away from the specific prompt topic onto a related but different issue.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Off-topic drift at the essay level (as opposed to Mission 052's paragraph-level drift) happens when a body paragraph is well-written and relevant to the general subject, but no longer answers the specific question asked.",
      },
      {
        type: "example",
        content:
          "Prompt: \"Should university tuition be free?\" Drifted paragraph: an entire paragraph about how expensive housing is for students — a real issue, but not what the prompt asked about.",
      },
    ],
    question:
      "This paragraph has drifted off-topic — identify why, and rewrite it to directly answer the prompt \"Should university tuition be free?\": \"Being a student is expensive in many ways — rent, food, and transport all add significant costs that make life difficult for young people living away from home.\"",
    instructions: "Write the corrected, on-topic paragraph (2-3 sentences is fine).",
    minWords: 30,
    maxWords: 80,
  },
  {
    number: 114,
    title: "Strengthening a Weak Position Statement",
    phase: 4,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response"],
    missionType: "rewrite",
    learningObjective: "Diagnose exactly why a position statement is weak (too vague, hedged into meaninglessness, or missing) and fix it.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Weak position statements usually fail in one of three specific ways: they're too vague to commit to anything, they hedge so heavily the position disappears, or they're simply missing — the writer moves straight to body paragraphs.",
      },
    ],
    question:
      "Diagnose the specific weakness, then rewrite this position statement to be genuinely strong: \"There are advantages and disadvantages to this, and it really depends on the situation, so it is hard to say for certain.\"",
    instructions: "Name the weakness in one sentence, then write a corrected position statement.",
    minWords: 25,
    maxWords: 70,
  },
  {
    number: 115,
    title: "Timed Opinion Essay Planning",
    phase: 4,
    difficulty: "advanced",
    estimatedMinutes: 15,
    taskType: "task2",
    ieltsCriterion: ["task_response"],
    missionType: "lesson",
    learningObjective: "Produce a complete essay plan — position, two reasons, one example each — in under 5 minutes, the realistic exam planning budget.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Skipping planning to save time backfires — unplanned essays drift, run out of ideas mid-paragraph, or end up with two similar reasons. A fast, disciplined 5-minute plan more than pays for itself.",
      },
      {
        type: "list",
        content: "A plan that takes under 5 minutes:",
        items: [
          "Position: one phrase.",
          "Reason 1 + one-word example idea.",
          "Reason 2 + one-word example idea.",
          "One possible concession, if time allows.",
        ],
      },
    ],
    question:
      "In 5 minutes or less, write a plan (not the essay) for this prompt: \"Some people believe that fast fashion has a negative impact on both the environment and workers' rights. To what extent do you agree?\"",
    instructions: "Write only the plan: position, two reasons with example ideas, optional concession.",
    minWords: 25,
    maxWords: 70,
  },
  {
    number: 116,
    title: "Opinion Essay Under Full Time Pressure",
    phase: 4,
    difficulty: "mastery",
    estimatedMinutes: 40,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "full_essay",
    learningObjective: "Plan and write a complete opinion essay within a realistic 40-minute budget, from planning through to a final check.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "This mission simulates real exam pacing: roughly 4 minutes planning, 5 minutes introduction, 8 minutes per body paragraph, 5 minutes conclusion, and 5 minutes checking — the same budget from Mission 079, now applied to a complete essay.",
      },
      {
        type: "callout",
        content: "Set a 40-minute timer before you start. Resist the urge to over-plan — a 4-minute plan using Mission 115's format is enough.",
      },
    ],
    question:
      "Some people believe that fast fashion has a negative impact on both the environment and workers' rights. To what extent do you agree?",
    instructions: "Write a complete four-paragraph essay within 40 minutes.",
    minWords: 250,
    maxWords: 320,
  },
  {
    number: 117,
    title: "Self-Editing an Opinion Essay",
    phase: 4,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "grammatical_range"],
    missionType: "rewrite",
    learningObjective: "Apply the four-pass self-editing checklist (Mission 076) specifically to introduction and conclusion paragraphs.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Introductions and conclusions get less editing attention than body paragraphs, since writers are often rushing at the start (nervous) or the end (out of time) of the 40 minutes — exactly when a quick, targeted check pays off most.",
      },
      {
        type: "list",
        content: "A two-part check for intro + conclusion:",
        items: [
          "Introduction: is the paraphrase genuine (not near-identical wording), and is the position specific?",
          "Conclusion: does it synthesise the two reasons, or just repeat the thesis word-for-word?",
        ],
      },
    ],
    question:
      "Apply the two-part check to this introduction and conclusion pair, then submit corrected versions: Introduction — \"Nowadays technology is very important in our life and many people have opinion about it, I will discuss.\" Conclusion — \"In conclusion, technology is very important in our life and many people have opinion about it, as I discussed.\"",
    instructions: "Write the corrected introduction and conclusion.",
    minWords: 40,
    maxWords: 110,
  },
  {
    number: 118,
    title: "Mixed Topic Opinion Essay Challenge",
    phase: 4,
    difficulty: "mastery",
    estimatedMinutes: 40,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "full_essay",
    learningObjective: "Write a complete opinion essay on an unfamiliar topic combination, without the scaffolding of a dedicated vocabulary mission beforehand.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "The real exam won't tell you which topic block to prepare for. This mission deliberately combines two topic areas (health and government policy) without a preceding vocabulary mission, to test whether the underlying skills — not just memorised phrases — transfer.",
      },
    ],
    question:
      "Some people believe governments should tax unhealthy food and drinks to discourage consumption, while others believe this unfairly penalises consumers and does little to improve public health. To what extent do you agree that such taxes are justified?",
    instructions: "Write a complete four-paragraph essay: introduction, two body paragraphs, conclusion.",
    minWords: 250,
    maxWords: 320,
  },
  {
    number: 119,
    title: "Diagnosing Task Response Gaps",
    phase: 4,
    difficulty: "mastery",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response"],
    missionType: "rewrite",
    learningObjective: "Name the specific Task Response gap in a flawed essay opening (unclear position, unaddressed given-reason, or two-part question answered only halfway) and fix it.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "This mission draws together the diagnostic skill from across Phase 4: recognising which specific Task Response problem an essay opening has, from the categories covered in Missions 084, 111, 112, and 114.",
      },
    ],
    question:
      "Diagnose the specific Task Response gap in this introduction, then rewrite it corrected: \"Some people think children should learn a foreign language early. This is an interesting topic that many people discuss and there are different views on it.\" (Prompt: \"Do you agree, and what are the effects of an early start?\")",
    instructions: "Name the gap in one sentence, then write a corrected introduction addressing both parts of the prompt.",
    minWords: 40,
    maxWords: 110,
  },
  {
    number: 120,
    title: "Fourth Full Task 2 Essay",
    phase: 4,
    difficulty: "mastery",
    estimatedMinutes: 40,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "full_essay",
    learningObjective: "Write a complete opinion essay that demonstrates full command of Phase 4: precise positions, independent reasons, topic vocabulary, and correct handling of tricky question formats.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "This is the Phase 4 capstone and your fourth full essay overall. The prompt below is a two-part question (Mission 111) with a given reason (Mission 112) — read it carefully before planning.",
      },
      {
        type: "list",
        content: "Before submitting, verify:",
        items: [
          "Your introduction addresses both parts of the question.",
          "Your two body paragraphs argue genuinely independent points.",
          "At least one paragraph uses hedging language rather than an absolute claim.",
          "Your conclusion synthesises rather than repeats the thesis.",
        ],
      },
      {
        type: "callout",
        content: "Compare this attempt's feedback with Missions 030, 050, and 080 in Progress Analytics — Task Response, in particular, should show the clearest gain across Phase 4.",
      },
    ],
    question:
      "Some people believe that remote job interviews conducted entirely online are less effective than in-person interviews because they make it harder to judge a candidate's true character. To what extent do you agree, and what effect might a shift toward fully remote hiring have on workplace diversity?",
    instructions: "Write a complete four-paragraph essay: introduction, two body paragraphs, and a conclusion, addressing both parts of the question.",
    minWords: 250,
    maxWords: 320,
  },
];

import type { Mission } from "@/types/domain";

/** Missions 071-080 — diagnosis, upgrading, self-editing, and the Phase 3 capstone (third full essay). */
export const PHASE3_PART3: Mission[] = [
  {
    number: 71,
    title: "Diagnosing a Weak Paragraph",
    phase: 3,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "rewrite",
    learningObjective: "Identify specifically which paragraph-craft skill is missing from a flawed paragraph before attempting to fix it.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Improving a weak paragraph starts with correctly naming what's wrong with it — vague topic sentence, missing explanation, thin example, or poor cohesion — rather than rewriting on instinct alone.",
      },
      {
        type: "list",
        content: "A simple diagnostic checklist:",
        items: [
          "Is the topic sentence specific and controlling, or vague?",
          "Is there a real explanation (mechanism), or does it jump straight to an example?",
          "Is the example specific, or a restatement of the claim?",
          "Does the paragraph stay on one idea throughout?",
        ],
      },
    ],
    question:
      "Diagnose what's missing from this paragraph, then rewrite it fixed: \"Public libraries are useful. People can borrow books there. This is good for communities.\"",
    instructions: "Write the corrected, fully-developed paragraph (aim for 90-130 words).",
    minWords: 90,
    maxWords: 140,
  },
  {
    number: 72,
    title: "Upgrading a Band 6 Paragraph to Band 8",
    phase: 3,
    difficulty: "advanced",
    estimatedMinutes: 25,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "rewrite",
    learningObjective: "Apply multiple Phase 2-3 skills at once to transform an adequate-but-generic paragraph into a genuinely strong one.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "This paragraph isn't wrong — it's just generic: correct grammar, a real topic, but no precision, no chained explanation, and no specific example. That gap between \"acceptable\" and \"strong\" is exactly the Band 6-to-8 gap the Essay Lab's Band Transformer explores in more depth.",
      },
      {
        type: "example",
        content: "Band 6: \"Technology helps students learn better. They can use computers and the internet to find information easily.\"",
      },
    ],
    question:
      "Upgrade this Band 6 paragraph to Band 8 standard, adding precision, a chained explanation, and one specific example: \"Technology helps students learn better. They can use computers and the internet to find information easily.\"",
    instructions: "Write the upgraded paragraph (aim for 100-140 words).",
    minWords: 100,
    maxWords: 150,
  },
  {
    number: 73,
    title: "Paragraph Planning Before Writing",
    phase: 3,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Sketch a one-line plan (claim, explanation angle, example) before writing, to avoid drifting mid-paragraph.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Most paragraph drift (Mission 052) happens because the writer starts typing before deciding exactly what the explanation and example will be. A 15-second mental plan — claim, mechanism, example — prevents most of it.",
      },
      {
        type: "list",
        content: "A simple planning template:",
        items: [
          "Claim: one specific sentence.",
          "Mechanism: why/how, in a few words.",
          "Example: one concrete scenario you can name before writing a single sentence.",
        ],
      },
    ],
    question:
      "Before writing, plan (in 3 short bullet-style phrases) then write a full body paragraph for the claim: \"Urban tree-planting programmes benefit city residents.\"",
    instructions: "You may jot your plan first, but submit only the final paragraph (100-140 words).",
    minWords: 100,
    maxWords: 150,
  },
  {
    number: 74,
    title: "Writing Under a Word-Count Ceiling",
    phase: 3,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "lexical_resource"],
    missionType: "paragraph",
    learningObjective: "Compress a fully-developed paragraph into a strict word limit without losing the explanation or example.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "In a real 40-minute Task 2 essay, you can't always afford 150 words per paragraph. This mission practises keeping every essential part — claim, mechanism, example — while cutting to a tighter limit, a genuinely useful exam-pacing skill.",
      },
      {
        type: "callout",
        content: "When compressing, cut redundant words first (hedging repeated twice, an over-long lead-in), not the example — a paragraph without a specific example is weaker than one that's merely a little long.",
      },
    ],
    question:
      "Write a body paragraph for the claim \"Banning private cars from city centres improves quality of life\" in no more than 90 words, while still including a claim, an explanation, and one specific example.",
    instructions: "Stay at or under 90 words.",
    minWords: 70,
    maxWords: 95,
  },
  {
    number: 75,
    title: "Combining Two Weak Paragraphs Into One Strong One",
    phase: 3,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "rewrite",
    learningObjective: "Recognise when two thin paragraphs are actually making the same point, and merge them into one properly developed paragraph.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Sometimes a writer splits one idea across two thin paragraphs instead of developing it properly in one. If your two body paragraphs turn out to be making essentially the same point, merging them (and finding a genuinely distinct second idea) is the right fix.",
      },
      {
        type: "callout",
        content: "A quick test: can you summarise each paragraph's claim in one sentence? If both summaries are nearly identical, they're the same idea, not two.",
      },
    ],
    question:
      "These two thin paragraphs make the same underlying point — merge them into one well-developed paragraph: \"Exercise is good for physical health. It keeps your body fit.\" / \"Exercise also helps your heart and muscles stay strong.\"",
    instructions: "Write one merged, fully-developed paragraph (100-140 words).",
    minWords: 100,
    maxWords: 150,
  },
  {
    number: 76,
    title: "Self-Editing Checklist Practice",
    phase: 3,
    difficulty: "mastery",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "grammatical_range"],
    missionType: "rewrite",
    learningObjective: "Apply a short self-editing checklist to a paragraph systematically, catching issues a single read-through would miss.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Proofreading everything at once misses things. A short, specific checklist — read once per item — catches more than one general read-through, and takes less time than it seems.",
      },
      {
        type: "list",
        content: "A four-pass checklist:",
        items: [
          "Pass 1 — Claim: is the topic sentence specific?",
          "Pass 2 — Development: is there a real explanation and one specific example?",
          "Pass 3 — Grammar: check articles, agreement, and prepositions specifically.",
          "Pass 4 — Cohesion: any noun repeated that could become \"this/such\"?",
        ],
      },
    ],
    question:
      "Apply the four-pass checklist to this paragraph and submit the corrected version: \"A pollution is serious problem in many city. Government must to solve it because it effect on people health and it make city less attractive for a tourist.\"",
    instructions: "Write the fully corrected and, where needed, better-developed paragraph.",
    minWords: 60,
    maxWords: 140,
  },
  {
    number: 77,
    title: "Full Essay: Two Fully Independent Paragraphs",
    phase: 3,
    difficulty: "mastery",
    estimatedMinutes: 40,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "full_essay",
    learningObjective: "Write a full essay in which both body paragraphs are independently well-developed, with neither noticeably thinner than the other.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "This mission targets the exact gap named in Mission 069: an essay where one paragraph is clearly stronger than the other. Plan both paragraphs before writing either, so the second doesn't get whatever time and ideas are left over.",
      },
      {
        type: "callout",
        content: "Before submitting, count both body paragraphs' word counts — if they differ by more than 20-30 words, the shorter one likely needs another sentence of development.",
      },
    ],
    question:
      "Some people believe that advertising encourages unnecessary consumption and should be more heavily restricted. Others believe advertising provides useful information and should remain largely unrestricted. Discuss both views and give your own opinion.",
    instructions: "Write a complete four-paragraph essay with two independently well-developed body paragraphs of similar length.",
    minWords: 250,
    maxWords: 320,
  },
  {
    number: 78,
    title: "Full Essay: Consistent Paragraph Voice",
    phase: 3,
    difficulty: "mastery",
    estimatedMinutes: 40,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "full_essay",
    learningObjective: "Maintain a consistent academic tone and paragraph structure across the whole essay, from introduction to conclusion.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "It's common for an essay's introduction to be carefully written and formal, while the body paragraphs slip into a more casual register, or vice versa. Band 7-8 essays hold one consistent, controlled voice throughout every paragraph.",
      },
      {
        type: "callout",
        content: "After writing, read your introduction and your second body paragraph back to back — do they sound like they were written by the same person, at the same level of care?",
      },
    ],
    question:
      "Some people think that scientific research should be funded equally across all fields, while others believe funding should prioritise research with the most immediate practical benefits. Discuss both views and give your own opinion.",
    instructions: "Write a complete four-paragraph essay, keeping a consistent academic tone in every paragraph.",
    minWords: 250,
    maxWords: 320,
  },
  {
    number: 79,
    title: "Timed Body Paragraph Under Pressure",
    phase: 3,
    difficulty: "mastery",
    estimatedMinutes: 15,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "grammatical_range"],
    missionType: "paragraph",
    learningObjective: "Produce one fully-developed body paragraph within roughly 8 minutes, the realistic per-paragraph budget in a 40-minute essay.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "A realistic 40-minute Task 2 budget looks roughly like: 4 minutes planning, 5 minutes introduction, 8 minutes per body paragraph, 5 minutes conclusion, 5 minutes checking. This mission isolates and drills that 8-minute body-paragraph budget.",
      },
      {
        type: "callout",
        content: "Set a timer for 8 minutes before you start writing. Plan for 60-90 seconds, then write without stopping to overthink word choice.",
      },
    ],
    question:
      "In roughly 8 minutes, write one complete body paragraph for the claim: \"Governments should offer financial incentives for citizens to use public transport instead of private cars.\"",
    instructions: "Aim for 100-140 words within your 8-minute budget.",
    minWords: 100,
    maxWords: 150,
  },
  {
    number: 80,
    title: "Third Full Task 2 Essay",
    phase: 3,
    difficulty: "mastery",
    estimatedMinutes: 40,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "full_essay",
    learningObjective: "Write a complete Task 2 essay that demonstrates every Phase 3 paragraph-craft skill under full exam conditions.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "This is the Phase 3 capstone — your third full essay overall, and the first written entirely with the paragraph-level toolkit from Missions 051-079: specific topic sentences, chained explanations, one strong example per paragraph, internal cohesion, and a synthesising conclusion.",
      },
      {
        type: "list",
        content: "Before submitting, verify:",
        items: [
          "Both body paragraphs have specific, controlling topic sentences.",
          "Each has at least one chained explanation step, not just a restated claim.",
          "Each has exactly one well-developed example, not a list of shallow ones.",
          "The conclusion synthesises both ideas rather than repeating the thesis.",
        ],
      },
      {
        type: "callout",
        content: "Compare this attempt's four-criterion feedback with Missions 030 and 050 in Progress Analytics — by now, Task Response and Coherence & Cohesion should show a clear upward trend.",
      },
    ],
    question:
      "Some people believe that the rise of remote and hybrid work will permanently reduce the need for large city-centre office buildings. Others believe offices will remain essential for most businesses. Discuss both views and give your own opinion.",
    instructions: "Write a complete four-paragraph essay: introduction, two body paragraphs, and a conclusion.",
    minWords: 250,
    maxWords: 320,
  },
];

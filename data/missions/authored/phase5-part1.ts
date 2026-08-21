import type { Mission } from "@/types/domain";

/** Missions 121-130 — discussion essay fundamentals: structure, fair presentation of both views, opinion placement. */
export const PHASE5_PART1: Mission[] = [
  {
    number: 121,
    title: "Discussion Essay Structure Overview",
    phase: 5,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "lesson",
    learningObjective: "Understand the discussion-essay shape: two views developed roughly equally, plus your own opinion, before Missions 122+ drill each part.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Welcome to Phase 5. \"Discuss both views and give your own opinion\" is the second most common Task 2 format. Its shape looks similar to the opinion essay's four paragraphs, but the content requirement is different: you must develop two views, not two reasons for one view.",
      },
      {
        type: "list",
        content: "The discussion-essay shape:",
        items: [
          "Introduction: paraphrase, preview both views, and (optionally) flag your own opinion.",
          "Body 1: develop View A fully — claim, explanation, example.",
          "Body 2: develop View B fully, with equal development to Body 1.",
          "Conclusion: state or restate your own opinion, weighing the two views you presented.",
        ],
      },
      {
        type: "callout",
        content: "Every skill in this phase exists to solve one recurring problem: writers naturally favour the view they agree with and shortchange the other one. Missions 123-135 build the habit of fixing that.",
      },
    ],
    question:
      "In your own words, explain the key structural difference between a discussion essay and an opinion essay from Phase 4 — specifically, what each body paragraph is responsible for in each essay type.",
    instructions: "Write 3-5 sentences.",
    minWords: 40,
    maxWords: 100,
  },
  {
    number: 122,
    title: "Discussion vs Opinion: What Changes",
    phase: 5,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response"],
    missionType: "lesson",
    learningObjective: "Recognise the specific wording that signals a discussion prompt rather than an opinion prompt, and adjust the essay plan accordingly.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "\"Discuss both views\" and \"To what extent do you agree\" look similar but require different essays. Misreading one as the other is a Task Response error that no amount of good writing can fix.",
      },
      {
        type: "comparison",
        content: "Discussion wording vs opinion wording",
        before: "Discussion: \"Some believe X. Others believe Y. Discuss both views and give your own opinion.\"",
        after: "Opinion: \"Some believe X. To what extent do you agree?\" — here Y is never mentioned; you argue for or against X only.",
      },
    ],
    question:
      "Read this prompt and state whether it is a discussion or opinion format, and why: \"Some people believe that students should be taught to code from a young age. To what extent do you agree with this approach to education?\"",
    instructions: "Write 1-2 sentences identifying the format and the wording that signals it.",
    minWords: 15,
    maxWords: 50,
  },
  {
    number: 123,
    title: "Presenting View One Fairly",
    phase: 5,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Present a view you don't personally hold with the same seriousness and development as one you agree with.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "A \"fair\" presentation doesn't mean pretending to agree — it means genuinely explaining the strongest version of that view, with a real mechanism and example, exactly as you would for a view you hold.",
      },
      {
        type: "callout",
        content: "If you can't write a convincing paragraph for the view you disagree with, you likely don't fully understand it yet — which is itself a sign to think about the topic more before writing.",
      },
    ],
    question:
      "Write a fully-developed body paragraph presenting the view that university education should focus mainly on career preparation — even if this is not your personal opinion.",
    instructions: "Aim for 100-140 words.",
    minWords: 100,
    maxWords: 150,
  },
  {
    number: 124,
    title: "Presenting View Two Fairly",
    phase: 5,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Present the second view with matching depth to the first, whether or not it's the view you personally hold.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "This paragraph should feel like a genuine counterpart to Mission 123's, not an afterthought. Count words as you write — matching length is a simple, reliable proxy for matching development.",
      },
    ],
    question:
      "Write a fully-developed body paragraph presenting the opposing view — that university education should provide a broad general education rather than focusing mainly on career preparation.",
    instructions: "Aim for 100-140 words, matching Mission 123's length.",
    minWords: 100,
    maxWords: 150,
  },
  {
    number: 125,
    title: "Avoiding the 80/20 Imbalance",
    phase: 5,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "rewrite",
    learningObjective: "Diagnose and fix an essay that spends most of its words on one view and only a token sentence on the other.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "The most common discussion-essay Task Response failure: roughly 80% of the essay develops the view the writer agrees with, and the other view gets one thin, dismissive sentence. Examiners read this as not genuinely discussing both views.",
      },
      {
        type: "example",
        content:
          "Imbalanced: \"Some people say working from home has downsides, but I don't think this is a big problem.\" — this isn't a developed view, it's a dismissal.",
      },
    ],
    question:
      "This second-view sentence is a token dismissal, not real development — expand it into a properly developed paragraph (100+ words) that fairly presents the view: \"Some people say working from home has downsides, but I don't think this is a big problem.\"",
    instructions: "Write the expanded, fairly-developed paragraph.",
    minWords: 100,
    maxWords: 150,
  },
  {
    number: 126,
    title: "Where Does Your Opinion Go?",
    phase: 5,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "introduction",
    learningObjective: "Decide whether to flag your opinion early (in the introduction) or reveal it only in the conclusion, and write an introduction accordingly.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Both approaches are valid and score equally well: flagging your opinion in the introduction (then weighing it against both views in the body) or building up to it, revealing your opinion clearly only in the conclusion. What matters is that it appears clearly at least once, unambiguously.",
      },
      {
        type: "comparison",
        content: "Early-flag vs build-up introduction",
        before: "Early flag: \"...While both perspectives have merit, this essay will argue that the environmental benefits ultimately outweigh the economic costs.\"",
        after: "Build-up: \"...This essay will examine both perspectives before reaching a conclusion.\" (opinion appears only in the conclusion paragraph)",
      },
    ],
    question:
      "Write one introduction (paraphrase + preview of both views) for this prompt using the early-flag approach: \"Some people believe zoos are essential for conservation and education. Others believe keeping animals in captivity is unethical. Discuss both views and give your own opinion.\"",
    instructions: "Write a complete introduction (2-4 sentences) that flags your opinion early.",
    minWords: 30,
    maxWords: 90,
  },
  {
    number: 127,
    title: "View One Body Paragraph",
    phase: 5,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Write a complete first body paragraph developing one view of a discussion prompt in full.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "Apply the same Phase 3 paragraph-craft toolkit here as in any other body paragraph — a discussion essay's body paragraphs are structurally identical to an opinion essay's, they just each argue a different \"side.\"",
      },
    ],
    question:
      "Write a complete first body paragraph presenting the view that zoos play an essential role in conservation and public education.",
    instructions: "Aim for 100-140 words.",
    minWords: 100,
    maxWords: 150,
  },
  {
    number: 128,
    title: "View Two Body Paragraph",
    phase: 5,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Write a second body paragraph developing the opposing view with matching depth.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "As in Mission 124, match Mission 127's development and length — this pairing is the core discipline of the whole phase.",
      },
    ],
    question:
      "Write a complete second body paragraph presenting the opposing view — that keeping animals in captivity in zoos is fundamentally unethical.",
    instructions: "Aim for 100-140 words, matching Mission 127's length.",
    minWords: 100,
    maxWords: 150,
  },
  {
    number: 129,
    title: "Signalling Balance Between Views",
    phase: 5,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Open the second view's paragraph with language that signals genuine, balanced discussion rather than a dismissive pivot.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "The transition into your second view matters even more in a discussion essay than in an opinion essay, since it signals to the examiner whether you're genuinely presenting a different perspective or setting up to knock it down.",
      },
      {
        type: "list",
        content: "Balanced transition language:",
        items: [
          "\"On the other hand, an equally compelling case can be made that...\"",
          "\"Others, however, approach this issue from a different perspective, arguing that...\"",
          "\"An alternative viewpoint holds that...\"",
        ],
      },
    ],
    question:
      "Write an opening sentence for a second-view paragraph that signals genuine balance, transitioning from a paragraph about zoos supporting conservation to one about the ethics of animal captivity.",
    instructions: "Write one transition/topic sentence.",
    minWords: 12,
    maxWords: 45,
  },
  {
    number: 130,
    title: "Genuine vs Superficial Balance",
    phase: 5,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "rewrite",
    learningObjective: "Distinguish a paragraph that genuinely engages with a view from one that presents it only to immediately undermine it.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Superficial balance presents the second view only to spend most of the paragraph arguing against it — which is really just a rebuttal wearing a discussion essay's clothes. Genuine balance lets the view stand on its own merits within its own paragraph.",
      },
      {
        type: "example",
        content:
          "Superficial: \"Some argue zoos aid conservation, but this is misleading because most zoo animals are never released, and the real motive is entertainment, not science.\" — this never actually develops the conservation view.",
      },
    ],
    question:
      "Rewrite this superficially-balanced paragraph so it genuinely develops the view before the essay's own opinion is reserved for elsewhere: \"Some argue zoos aid conservation, but this is misleading because most zoo animals are never released, and the real motive is entertainment, not science.\"",
    instructions: "Write a rewritten paragraph (90-130 words) that genuinely develops the conservation view.",
    minWords: 90,
    maxWords: 140,
  },
];

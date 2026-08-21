import type { Mission } from "@/types/domain";

/** Missions 146-155 — Common Topics: Crime and Family, ending with the Phase 5 capstone (fifth full Task 2 essay). */
export const PHASE5_PART4: Mission[] = [
  {
    number: 146,
    title: "Common Topics: Crime — Previewing Both Views",
    phase: 5,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "introduction",
    learningObjective: "Write an introduction that previews both views on a crime-and-punishment discussion prompt.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Crime-topic prompts (punishment vs rehabilitation, prison sentences, youth crime) reward a preview that names the underlying philosophy each view rests on, not just \"harsh\" vs \"lenient.\"",
      },
      {
        type: "example",
        content:
          "\"While some argue that longer prison sentences are essential to deter crime and protect the public, others believe that investing in rehabilitation programmes does more to reduce reoffending in the long term.\"",
      },
    ],
    question:
      "Write an introduction (paraphrase + preview of both views) for this prompt: \"Some people believe that harsher prison sentences are the most effective way to reduce crime. Others believe that rehabilitation and education programmes are more effective. Discuss both views and give your own opinion.\"",
    instructions: "Write a complete introduction (2-4 sentences).",
    minWords: 30,
    maxWords: 90,
  },
  {
    number: 147,
    title: "Common Topics: Crime — Vocabulary",
    phase: 5,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["lexical_resource"],
    missionType: "vocabulary",
    learningObjective: "Use precise crime-topic vocabulary and collocations instead of generic phrases like \"crime is bad\" or \"punishment should be strong.\"",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "list",
        content: "High-value crime-topic vocabulary (word + natural collocation):",
        items: [
          "reoffending — \"significantly reduce reoffending rates\"",
          "deterrent — \"act as an effective deterrent\"",
          "rehabilitation programmes — \"invest in rehabilitation programmes\"",
          "custodial sentence — \"a lengthy custodial sentence\"",
          "root causes — \"address the root causes of crime\"",
        ],
      },
    ],
    question:
      "Write two sentences about youth crime, each naturally using at least one phrase from the list above.",
    instructions: "Write two separate sentences.",
    minWords: 20,
    maxWords: 60,
  },
  {
    number: 148,
    title: "Common Topics: Crime — View One Paragraph",
    phase: 5,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Write a fully-developed paragraph presenting the deterrence-focused view of a crime discussion topic.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "Apply Mission 147's vocabulary naturally within a genuine chained explanation.",
      },
    ],
    question:
      "Write a body paragraph presenting the view that harsher prison sentences are the most effective way to reduce crime.",
    instructions: "Aim for 100-140 words.",
    minWords: 100,
    maxWords: 150,
  },
  {
    number: 149,
    title: "Common Topics: Crime — View Two Paragraph",
    phase: 5,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Write a fully-developed paragraph presenting the rehabilitation-focused view, matching the first in depth.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "Match Mission 148's length and development.",
      },
    ],
    question:
      "Write a body paragraph presenting the opposing view — that rehabilitation and education programmes are more effective at reducing crime than harsher sentences.",
    instructions: "Aim for 100-140 words, matching Mission 148's length.",
    minWords: 100,
    maxWords: 150,
  },
  {
    number: 150,
    title: "Full Essay: Crime & Punishment Discussion",
    phase: 5,
    difficulty: "advanced",
    estimatedMinutes: 40,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "full_essay",
    learningObjective: "Write a full discussion essay on a crime-and-punishment topic, balancing both views with topic-specific vocabulary.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "This essay closes the Crime block, combining Missions 146-149.",
      },
    ],
    question:
      "Some people believe that harsher prison sentences are the most effective way to reduce crime. Others believe that rehabilitation and education programmes are more effective. Discuss both views and give your own opinion.",
    instructions: "Write a complete four-paragraph discussion essay, developing both views with roughly equal length.",
    minWords: 250,
    maxWords: 320,
  },
  {
    number: 151,
    title: "Common Topics: Family — Previewing Both Views",
    phase: 5,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "introduction",
    learningObjective: "Write an introduction that previews both views on a family-related discussion prompt.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Family-topic prompts (parenting styles, extended family living, elder care, generational roles) reward previews grounded in a specific mechanism, since these topics tempt vague, feelings-based generalisation.",
      },
      {
        type: "example",
        content:
          "\"While some believe that placing elderly parents in care homes provides them with more appropriate professional support, others believe that families have a duty to care for their elders at home.\"",
      },
    ],
    question:
      "Write an introduction (paraphrase + preview of both views) for this prompt: \"Some people believe that elderly parents should be cared for by their own families at home. Others believe professional care homes provide better support. Discuss both views and give your own opinion.\"",
    instructions: "Write a complete introduction (2-4 sentences).",
    minWords: 30,
    maxWords: 90,
  },
  {
    number: 152,
    title: "Common Topics: Family — Vocabulary",
    phase: 5,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["lexical_resource"],
    missionType: "vocabulary",
    learningObjective: "Use precise family-topic vocabulary and collocations instead of generic phrases like \"family is important.\"",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "list",
        content: "High-value family-topic vocabulary (word + natural collocation):",
        items: [
          "filial duty — \"a strong sense of filial duty\"",
          "extended family — \"support from the extended family\"",
          "generational gap — \"bridge the generational gap\"",
          "caregiving responsibilities — \"share caregiving responsibilities\"",
          "nuclear family — \"the rise of the nuclear family\"",
        ],
      },
    ],
    question:
      "Write two sentences about elder care arrangements, each naturally using at least one phrase from the list above.",
    instructions: "Write two separate sentences.",
    minWords: 20,
    maxWords: 60,
  },
  {
    number: 153,
    title: "Common Topics: Family — View One Paragraph",
    phase: 5,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Write a fully-developed paragraph presenting one side of a family-related discussion topic.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "Apply Mission 152's vocabulary naturally within a genuine chained explanation.",
      },
    ],
    question:
      "Write a body paragraph presenting the view that families have a duty to care for elderly parents at home rather than in a care home.",
    instructions: "Aim for 100-140 words.",
    minWords: 100,
    maxWords: 150,
  },
  {
    number: 154,
    title: "Common Topics: Family — View Two Paragraph",
    phase: 5,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Write a fully-developed paragraph presenting the opposing side, matching the first in depth.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "Match Mission 153's length and development — the last matched pair before the Phase 5 capstone.",
      },
    ],
    question:
      "Write a body paragraph presenting the opposing view — that professional care homes provide better support for elderly parents than family care at home.",
    instructions: "Aim for 100-140 words, matching Mission 153's length.",
    minWords: 100,
    maxWords: 150,
  },
  {
    number: 155,
    title: "Fifth Full Task 2 Essay",
    phase: 5,
    difficulty: "mastery",
    estimatedMinutes: 40,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "full_essay",
    learningObjective: "Write a complete discussion essay that demonstrates full command of Phase 5: genuine balance, matched development, and a precise, defensible opinion.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "This is the Phase 5 capstone and your fifth full essay overall. Every skill from Missions 121-154 applies here: fair presentation of both views, matched paragraph length, genuine (not superficial) balance, and a specific, weighed opinion.",
      },
      {
        type: "list",
        content: "Before submitting, verify:",
        items: [
          "Both body paragraphs are within about 20-30 words of each other in length.",
          "Neither paragraph reads as a rebuttal disguised as a view.",
          "Your opinion is stated clearly at least once, and is specific rather than a vague \"both sides have a point.\"",
          "The conclusion weighs the two views by name, not with a generic wrap-up sentence.",
        ],
      },
      {
        type: "callout",
        content: "Compare this attempt's feedback with Missions 030, 050, 080, and 120 in Progress Analytics — Task Response's handling of balance should be the clearest gain from this phase.",
      },
    ],
    question:
      "Some people believe that parents should closely monitor and restrict their teenagers' use of social media. Others believe teenagers should be given the freedom to manage their own online activity. Discuss both views and give your own opinion.",
    instructions: "Write a complete four-paragraph essay: introduction, two body paragraphs, and a conclusion, developing both views with roughly equal length.",
    minWords: 250,
    maxWords: 320,
  },
];

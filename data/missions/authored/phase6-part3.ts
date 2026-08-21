import type { Mission } from "@/types/domain";

/** Missions 176-185 — Common Topics: Transportation, solution-quality diagnostics, and the Phase 6 capstone (sixth full Task 2 essay). */
export const PHASE6_PART3: Mission[] = [
  {
    number: 176,
    title: "Common Topics: Transportation — Identifying Causes",
    phase: 6,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response"],
    missionType: "lesson",
    learningObjective: "Identify genuine causes behind transportation problems such as traffic congestion and road accidents.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Transportation prompts (congestion, road safety, public transport underuse) reward causes that name a specific incentive or constraint, not just \"there are too many cars.\"",
      },
      {
        type: "example",
        content:
          "\"Traffic congestion in many cities is worsened by fuel prices that remain low relative to income, removing much of the financial incentive to switch away from private car use.\"",
      },
    ],
    question:
      "Identify two genuine, distinct causes of traffic congestion in major cities (not simply \"too many cars\").",
    instructions: "Write two cause sentences.",
    minWords: 25,
    maxWords: 70,
  },
  {
    number: 177,
    title: "Common Topics: Transportation — Vocabulary",
    phase: 6,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["lexical_resource"],
    missionType: "vocabulary",
    learningObjective: "Use precise transportation-topic vocabulary and collocations instead of generic phrases like \"traffic is bad.\"",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "list",
        content: "High-value transportation-topic vocabulary (word + natural collocation):",
        items: [
          "traffic congestion — \"chronic traffic congestion\"",
          "public transport network — \"expand the public transport network\"",
          "commuting patterns — \"shift long-standing commuting patterns\"",
          "congestion pricing — \"introduce congestion pricing\"",
          "carbon emissions — \"a significant cut in carbon emissions\"",
        ],
      },
    ],
    question:
      "Write two sentences about reducing car dependency in cities, each naturally using at least one phrase from the list above.",
    instructions: "Write two separate sentences.",
    minWords: 20,
    maxWords: 60,
  },
  {
    number: 178,
    title: "Common Topics: Transportation — Causes Paragraph",
    phase: 6,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Write a fully-developed causes paragraph on a transportation topic, applying topic vocabulary naturally.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "Apply Mission 177's vocabulary within genuine, explained causes.",
      },
    ],
    question:
      "Write a complete causes paragraph for this prompt: \"Traffic congestion is worsening in many major cities. What are the causes of this problem?\"",
    instructions: "Aim for 100-140 words.",
    minWords: 100,
    maxWords: 150,
  },
  {
    number: 179,
    title: "Common Topics: Transportation — Solutions Paragraph",
    phase: 6,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Write a solutions paragraph that explicitly responds to the causes from Mission 178.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "Reference Mission 178's causes directly, and check each solution against the feasibility test.",
      },
    ],
    question:
      "Write a complete solutions paragraph responding directly to Mission 178's causes of worsening traffic congestion.",
    instructions: "Aim for 100-140 words.",
    minWords: 100,
    maxWords: 150,
  },
  {
    number: 180,
    title: "Full Essay: Transportation Problem/Solution",
    phase: 6,
    difficulty: "advanced",
    estimatedMinutes: 40,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "full_essay",
    learningObjective: "Write a full problem/solution essay on a transportation topic, with solutions explicitly linked to genuine causes.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "This essay closes the Transportation block, combining Missions 176-179.",
      },
    ],
    question:
      "Traffic congestion is worsening in many major cities. What are the causes of this problem, and what measures could be taken to address it?",
    instructions: "Write a complete four-paragraph essay: introduction, one causes paragraph, one solutions paragraph, conclusion.",
    minWords: 250,
    maxWords: 320,
  },
  {
    number: 181,
    title: "Solutions That Don't Address the Cause",
    phase: 6,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "rewrite",
    learningObjective: "Diagnose a solution that is reasonable in isolation but doesn't actually respond to the cause the essay named.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "A subtle version of the cause-solution mismatch: the solution sounds plausible and even related to the general topic, but doesn't actually target the specific cause named earlier in the essay.",
      },
      {
        type: "example",
        content:
          "Cause: \"...because fuel prices remain too low to discourage driving.\" Mismatched solution: \"The government should build more roads to accommodate demand.\" — this doesn't address the low-fuel-price cause at all; it accepts high car use rather than reducing the incentive for it.",
      },
    ],
    question:
      "This solution doesn't address the stated cause — identify the mismatch, then propose a solution that does: Cause — \"Traffic congestion is worsened by fuel prices that remain low relative to income.\" Mismatched solution — \"The government should build more roads to accommodate demand.\"",
    instructions: "Name the mismatch in one sentence, then write a properly linked solution.",
    minWords: 25,
    maxWords: 75,
  },
  {
    number: 182,
    title: "Realistic vs Idealistic Solutions",
    phase: 6,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response"],
    missionType: "paragraph",
    learningObjective: "Write a solutions paragraph that acknowledges implementation cost or difficulty while still proposing a workable solution.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "As in Mission 109, problem/solution essays benefit from acknowledging that a solution has a real cost or difficulty — this makes the proposal more credible than presenting it as a costless, perfect fix.",
      },
      {
        type: "example",
        content:
          "\"While expanding public transport networks requires substantial upfront government investment, phasing this in gradually — starting with the most congested routes — would make the cost politically and financially manageable.\"",
      },
    ],
    question:
      "Write one solutions-paragraph sentence for the traffic congestion topic that acknowledges a real implementation cost while still proposing the solution as workable.",
    instructions: "Write one or two sentences.",
    minWords: 20,
    maxWords: 65,
  },
  {
    number: 183,
    title: "Timed Problem/Solution Planning",
    phase: 6,
    difficulty: "advanced",
    estimatedMinutes: 15,
    taskType: "task2",
    ieltsCriterion: ["task_response"],
    missionType: "lesson",
    learningObjective: "Produce a complete problem/solution essay plan — two genuine causes, two linked solutions — within 5 minutes.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "list",
        content: "A problem/solution plan template:",
        items: [
          "Cause 1 (genuine, not a symptom) + linked solution.",
          "Cause 2 (genuine, distinct from cause 1) + linked solution.",
          "Structure choice: separated (causes paragraph, solutions paragraph) or paired (Mission 163).",
        ],
      },
    ],
    question:
      "In 5 minutes or less, write a plan (not the essay) for this prompt: \"In many countries, plastic waste in oceans and waterways is a growing environmental problem. What are the causes of this problem, and what measures could be taken to address it?\"",
    instructions: "Write only the plan.",
    minWords: 25,
    maxWords: 75,
  },
  {
    number: 184,
    title: "Problem/Solution Essay Under Time Pressure",
    phase: 6,
    difficulty: "mastery",
    estimatedMinutes: 40,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "full_essay",
    learningObjective: "Plan and write a complete problem/solution essay within a realistic 40-minute budget.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "This mission applies the same exam-pacing discipline from Missions 079 and 116 to the problem/solution format: roughly 4 minutes planning, 8 minutes per body paragraph, and 5 minutes checking specifically for cause-solution linkage.",
      },
      {
        type: "callout",
        content: "Set a 40-minute timer before you start. Use Mission 183's plan template.",
      },
    ],
    question:
      "In many countries, plastic waste in oceans and waterways is a growing environmental problem. What are the causes of this problem, and what measures could be taken to address it?",
    instructions: "Write a complete four-paragraph essay within 40 minutes.",
    minWords: 250,
    maxWords: 320,
  },
  {
    number: 185,
    title: "Sixth Full Task 2 Essay",
    phase: 6,
    difficulty: "mastery",
    estimatedMinutes: 40,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "full_essay",
    learningObjective: "Write a complete problem/solution essay that demonstrates full command of Phase 6: genuine causes, tightly linked and feasible solutions.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "This is the Phase 6 capstone and your sixth full essay overall. Every skill from Missions 156-184 applies: genuine causes (not symptoms), solutions explicitly linked to those causes, and a feasibility-aware, realistic proposal.",
      },
      {
        type: "list",
        content: "Before submitting, verify:",
        items: [
          "Each cause explains why the problem exists, not just what it looks like.",
          "Each solution names who would act and explicitly references its cause.",
          "At least one solution acknowledges a real cost or difficulty (Mission 182), rather than presenting an idealised fix.",
        ],
      },
      {
        type: "callout",
        content: "Compare this attempt's feedback with Missions 030, 050, 080, 120, and 155 in Progress Analytics — Task Response's handling of cause-solution logic should be the clearest gain from this phase.",
      },
    ],
    question:
      "In many countries, small local shops and businesses are closing at an increasing rate as large retail chains and online shopping grow. What are the causes of this problem, and what measures could be taken to address it?",
    instructions: "Write a complete four-paragraph essay: introduction, one causes paragraph, one solutions paragraph, conclusion.",
    minWords: 250,
    maxWords: 320,
  },
];

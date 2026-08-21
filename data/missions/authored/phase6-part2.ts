import type { Mission } from "@/types/domain";

/** Missions 166-175 — Common Topics: Urbanisation and Health, each building to a full problem/solution essay. */
export const PHASE6_PART2: Mission[] = [
  {
    number: 166,
    title: "Common Topics: Urbanisation — Identifying Causes",
    phase: 6,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response"],
    missionType: "lesson",
    learningObjective: "Identify genuine causes behind urbanisation-related problems such as housing shortages and overcrowding.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Urbanisation prompts (housing, overcrowding, urban sprawl, infrastructure strain) tempt vague causes like \"too many people moving to cities.\" A genuine cause explains why that migration happens or why supply hasn't kept pace.",
      },
      {
        type: "example",
        content:
          "\"Urban housing shortages stem largely from a mismatch between rapid rural-to-urban migration, driven by concentrated job opportunities, and construction rates that have not kept pace with demand due to restrictive zoning laws.\"",
      },
    ],
    question:
      "Identify two genuine, distinct causes of housing shortages in major cities (not simply \"too many people\").",
    instructions: "Write two cause sentences.",
    minWords: 25,
    maxWords: 70,
  },
  {
    number: 167,
    title: "Common Topics: Urbanisation — Vocabulary",
    phase: 6,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["lexical_resource"],
    missionType: "vocabulary",
    learningObjective: "Use precise urbanisation-topic vocabulary and collocations instead of generic phrases like \"cities are too crowded.\"",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "list",
        content: "High-value urbanisation-topic vocabulary (word + natural collocation):",
        items: [
          "urban sprawl — \"uncontrolled urban sprawl\"",
          "zoning regulations — \"restrictive zoning regulations\"",
          "affordable housing — \"a severe shortage of affordable housing\"",
          "gentrification — \"displacement caused by gentrification\"",
          "urban infrastructure — \"strain on urban infrastructure\"",
        ],
      },
    ],
    question:
      "Write two sentences about rising city housing costs, each naturally using at least one phrase from the list above.",
    instructions: "Write two separate sentences.",
    minWords: 20,
    maxWords: 60,
  },
  {
    number: 168,
    title: "Common Topics: Urbanisation — Causes Paragraph",
    phase: 6,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Write a fully-developed causes paragraph on an urbanisation topic, applying topic vocabulary naturally.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "Apply Mission 167's vocabulary within genuine, explained causes — not a list of terms.",
      },
    ],
    question:
      "Write a complete causes paragraph for this prompt: \"Housing has become increasingly unaffordable in many major cities. What are the causes of this problem?\"",
    instructions: "Aim for 100-140 words.",
    minWords: 100,
    maxWords: 150,
  },
  {
    number: 169,
    title: "Common Topics: Urbanisation — Solutions Paragraph",
    phase: 6,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Write a solutions paragraph that explicitly responds to the causes from Mission 168.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "Reference Mission 168's causes directly, and check each solution against the feasibility test from Mission 162.",
      },
    ],
    question:
      "Write a complete solutions paragraph responding directly to Mission 168's causes of unaffordable urban housing.",
    instructions: "Aim for 100-140 words.",
    minWords: 100,
    maxWords: 150,
  },
  {
    number: 170,
    title: "Problem/Solution: Urban Housing Shortages",
    phase: 6,
    difficulty: "advanced",
    estimatedMinutes: 40,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "full_essay",
    learningObjective: "Separate cause analysis from solution proposal into two clearly distinct body paragraphs.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "This essay closes the Urbanisation block, combining Missions 166-169. Problem/solution essays reward a clean separation: one paragraph genuinely analysing why the problem exists, and a second proposing solutions that logically respond to those specific causes — not generic, unconnected fixes.",
      },
      {
        type: "callout",
        content: "A solution paragraph that doesn't connect back to a cause you named will read as a list of unrelated ideas, weakening Coherence.",
      },
    ],
    question:
      "In many major cities, housing has become increasingly unaffordable for average earners. What are the causes of this problem, and what measures could be taken to address it?",
    instructions: "Write a complete four-paragraph essay: introduction, one causes paragraph, one solutions paragraph, conclusion.",
    minWords: 250,
    maxWords: 320,
  },
  {
    number: 171,
    title: "Common Topics: Health — Identifying Causes",
    phase: 6,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response"],
    missionType: "lesson",
    learningObjective: "Identify genuine causes behind public-health problems such as rising rates of chronic illness.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Health prompts (obesity, mental health, sedentary lifestyles, access to care) reward causes that name a specific mechanism — a change in behaviour, environment, or access — rather than \"people are less healthy nowadays.\"",
      },
      {
        type: "example",
        content:
          "\"Rising rates of sedentary-lifestyle illness are closely linked to the growth of desk-based, screen-mediated work, which has sharply reduced the incidental physical activity that earlier generations built into their daily routines.\"",
      },
    ],
    question:
      "Identify two genuine, distinct causes of rising rates of mental health problems among young people (not simply \"life is more stressful now\").",
    instructions: "Write two cause sentences.",
    minWords: 25,
    maxWords: 70,
  },
  {
    number: 172,
    title: "Common Topics: Health — Vocabulary",
    phase: 6,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["lexical_resource"],
    missionType: "vocabulary",
    learningObjective: "Use precise health-topic vocabulary and collocations instead of generic phrases like \"health is getting worse.\"",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "list",
        content: "High-value health-topic vocabulary (word + natural collocation):",
        items: [
          "sedentary lifestyle — \"an increasingly sedentary lifestyle\"",
          "preventable illness — \"a rise in preventable illness\"",
          "healthcare access — \"unequal healthcare access\"",
          "public health campaign — \"launch a public health campaign\"",
          "mental health support — \"insufficient mental health support\"",
        ],
      },
    ],
    question:
      "Write two sentences about rising obesity rates, each naturally using at least one phrase from the list above.",
    instructions: "Write two separate sentences.",
    minWords: 20,
    maxWords: 60,
  },
  {
    number: 173,
    title: "Common Topics: Health — Causes Paragraph",
    phase: 6,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Write a fully-developed causes paragraph on a health topic, applying topic vocabulary naturally.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "Apply Mission 172's vocabulary within genuine, explained causes.",
      },
    ],
    question:
      "Write a complete causes paragraph for this prompt: \"Rates of mental health problems among young people are rising in many countries. What are the causes of this problem?\"",
    instructions: "Aim for 100-140 words.",
    minWords: 100,
    maxWords: 150,
  },
  {
    number: 174,
    title: "Common Topics: Health — Solutions Paragraph",
    phase: 6,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Write a solutions paragraph that explicitly responds to the causes from Mission 173.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "Reference Mission 173's causes directly, and check each solution against the feasibility test.",
      },
    ],
    question:
      "Write a complete solutions paragraph responding directly to Mission 173's causes of rising youth mental health problems.",
    instructions: "Aim for 100-140 words.",
    minWords: 100,
    maxWords: 150,
  },
  {
    number: 175,
    title: "Full Essay: Health Problem/Solution",
    phase: 6,
    difficulty: "advanced",
    estimatedMinutes: 40,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "full_essay",
    learningObjective: "Write a full problem/solution essay on a health topic, with solutions explicitly linked to genuine causes.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "This essay closes the Health block, combining Missions 171-174.",
      },
    ],
    question:
      "Rates of mental health problems among young people are rising in many countries. What are the causes of this problem, and what measures could be taken to address it?",
    instructions: "Write a complete four-paragraph essay: introduction, one causes paragraph, one solutions paragraph, conclusion.",
    minWords: 250,
    maxWords: 320,
  },
];

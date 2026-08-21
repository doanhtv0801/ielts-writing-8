import type { Mission } from "@/types/domain";

/** Missions 156-165 — problem/solution essay fundamentals: causes, solutions, evaluation, and the block's first full essay. */
export const PHASE6_PART1: Mission[] = [
  {
    number: 156,
    title: "Problem/Solution Essay Structure Overview",
    phase: 6,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "lesson",
    learningObjective: "Understand the problem/solution essay shape: one paragraph analysing causes, one proposing solutions that respond to those exact causes.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Welcome to Phase 6. \"What are the causes of this problem, and what solutions can be suggested?\" is a distinct format from both opinion and discussion essays — its two body paragraphs have different, sequential jobs rather than two independent reasons or two balanced views.",
      },
      {
        type: "list",
        content: "The problem/solution shape:",
        items: [
          "Introduction: paraphrase the problem, briefly preview that you'll cover causes and solutions.",
          "Body 1: analyse genuine causes — why the problem exists, not just what it looks like.",
          "Body 2: propose solutions that logically respond to the specific causes named in Body 1.",
          "Conclusion: briefly summarise the link between the causes you identified and the solutions you proposed.",
        ],
      },
      {
        type: "callout",
        content: "Missions 157-164 build the single most important skill in this phase: keeping Body 2's solutions logically connected to Body 1's causes, rather than two unrelated lists.",
      },
    ],
    question:
      "In your own words, explain why a problem/solution essay's two body paragraphs need to connect logically, and what happens to Coherence & Cohesion when they don't.",
    instructions: "Write 3-5 sentences.",
    minWords: 40,
    maxWords: 100,
  },
  {
    number: 157,
    title: "Reading the Prompt: One Problem or Two?",
    phase: 6,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response"],
    missionType: "lesson",
    learningObjective: "Identify whether a prompt describes one problem with multiple causes, or two distinct problems each needing its own treatment.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Most problem/solution prompts describe one problem (causes + solutions). Some, however, name two separate problems that both need addressing — misreading which type you have leads to an essay that answers only half the question.",
      },
      {
        type: "example",
        content:
          "One problem: \"Traffic congestion is worsening in cities. What are the causes, and what solutions can be suggested?\" Two problems: \"Many cities face both traffic congestion and air pollution. What are the causes of these problems, and what can be done to address them?\"",
      },
    ],
    question:
      "Read this prompt and state whether it describes one problem or two, and how that would affect your essay's body paragraph plan: \"In many countries, obesity rates and rates of related illnesses such as diabetes are both rising. What are the causes of this, and what measures could be taken to address it?\"",
    instructions: "Write 2-3 sentences.",
    minWords: 25,
    maxWords: 70,
  },
  {
    number: 158,
    title: "Identifying Genuine Causes",
    phase: 6,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response"],
    missionType: "rewrite",
    learningObjective: "Distinguish a genuine underlying cause from a surface-level symptom or restatement of the problem.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "A common Task Response weakness: naming a \"cause\" that's really just another description of the problem, not something that explains why it happens. A genuine cause answers \"why does this happen?\", not \"what does this look like?\"",
      },
      {
        type: "comparison",
        content: "Symptom disguised as cause vs genuine cause",
        before: "Symptom: \"Traffic congestion happens because there are too many cars on the road.\"",
        after: "Genuine cause: \"Traffic congestion happens because affordable, reliable public transport is unavailable in many areas, leaving car ownership as the only practical commuting option.\"",
      },
    ],
    question:
      "This \"cause\" is really just a restated symptom — identify why, then rewrite it as a genuine underlying cause: \"Obesity is rising because more people are overweight than before.\"",
    instructions: "Name the issue in one sentence, then write a genuine cause sentence.",
    minWords: 20,
    maxWords: 65,
  },
  {
    number: 159,
    title: "From Cause to Solution: Keeping the Logical Link",
    phase: 6,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Propose a solution that responds directly to a specific, previously-named cause, rather than a generic unrelated fix.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "The strongest problem/solution essays make the connection explicit: \"Because the cause is X, the solution should directly target X.\" A solution that doesn't reference the cause reads as a list of generically \"good\" ideas.",
      },
      {
        type: "example",
        content:
          "Cause: \"...because affordable public transport is unavailable in many areas.\" Linked solution: \"Addressing this would require governments to expand subsidised bus and rail networks specifically into underserved suburban areas, directly removing the barrier that pushes commuters toward private cars.\"",
      },
    ],
    question:
      "Write a solution sentence that logically responds to this cause: \"Childhood obesity is rising partly because schools have reduced physical education time in favour of academic subjects.\"",
    instructions: "Write one solution sentence that explicitly connects back to the cause.",
    minWords: 15,
    maxWords: 55,
  },
  {
    number: 160,
    title: "Causes Body Paragraph",
    phase: 6,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Write a complete first body paragraph analysing one or two genuine causes of a problem.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "Apply Mission 158's \"genuine cause\" test as you write — check each claim actually explains why, not just what.",
      },
    ],
    question:
      "Write a complete causes paragraph for this prompt: \"Rates of childhood obesity are rising in many countries. What are the causes of this problem?\"",
    instructions: "Aim for 100-140 words.",
    minWords: 100,
    maxWords: 150,
  },
  {
    number: 161,
    title: "Solutions Body Paragraph",
    phase: 6,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Write a second body paragraph proposing solutions that explicitly respond to the causes named in the first paragraph.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "This paragraph should read as a direct answer to Mission 160's paragraph — reference the causes by name where natural, rather than starting a completely separate list.",
      },
    ],
    question:
      "Write a complete solutions paragraph responding directly to the causes from Mission 160's paragraph on childhood obesity.",
    instructions: "Aim for 100-140 words.",
    minWords: 100,
    maxWords: 150,
  },
  {
    number: 162,
    title: "Evaluating Solutions: A Feasibility Check",
    phase: 6,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response"],
    missionType: "lesson",
    learningObjective: "Judge whether a proposed solution is realistic and actionable, or merely an idealistic wish.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Not every solution that would technically solve a problem is worth proposing — a strong essay favours solutions that are specific and plausibly implementable over ones that are correct in theory but essentially impossible.",
      },
      {
        type: "list",
        content: "A quick feasibility check for any solution:",
        items: [
          "Who, specifically, would carry it out? (a vague \"society should change\" fails this test)",
          "Is there a realistic mechanism, or does it require unlikely universal cooperation?",
          "Does it target the cause directly, or only a downstream effect?",
        ],
      },
    ],
    question:
      "Apply the feasibility check to this solution and explain in 2-3 sentences why it is weak, then propose a more feasible alternative: \"To solve traffic congestion, everyone should simply agree to drive less.\"",
    instructions: "Write your evaluation and improved solution.",
    minWords: 30,
    maxWords: 80,
  },
  {
    number: 163,
    title: "One Cause/Solution Pair vs Two",
    phase: 6,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "lesson",
    learningObjective: "Choose between a causes-paragraph/solutions-paragraph structure and a cause-1-with-solution/cause-2-with-solution structure, and commit to one.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Missions 160-161 used the most common structure: Body 1 = all causes, Body 2 = all solutions. An equally valid alternative pairs each cause with its solution within its own paragraph. Either works — mixing them within one essay is what causes confusion.",
      },
      {
        type: "list",
        content: "Two valid structures:",
        items: [
          "Separated: Body 1 = causes (both), Body 2 = solutions (both), each solution referencing its cause.",
          "Paired: Body 1 = cause 1 + its solution, Body 2 = cause 2 + its solution.",
        ],
      },
    ],
    question:
      "For the childhood obesity topic, briefly outline (2-3 sentences) how a \"paired\" structure essay would be organised, naming which cause and solution would go in each body paragraph.",
    instructions: "Write a short structural outline, not the full essay.",
    minWords: 25,
    maxWords: 75,
  },
  {
    number: 164,
    title: "Self-Editing a Problem/Solution Essay",
    phase: 6,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "rewrite",
    learningObjective: "Apply a cause-solution linkage check specifically, in addition to the general self-editing checklist from Mission 076.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "list",
        content: "A problem/solution-specific self-edit:",
        items: [
          "For every solution sentence, can you point to exactly which cause sentence it responds to?",
          "Are any \"causes\" actually just restated symptoms (Mission 158)?",
          "Would each solution pass the feasibility check from Mission 162?",
        ],
      },
    ],
    question:
      "This solutions paragraph doesn't connect to any specific cause — apply the checklist and rewrite it so it clearly responds to this cause: \"Traffic congestion happens partly because most commuters have no affordable alternative to driving alone.\" Weak solutions paragraph to fix: \"The government should build more roads and also encourage people to be more environmentally friendly.\"",
    instructions: "Write the corrected solutions paragraph (90-130 words), clearly linked to the given cause.",
    minWords: 90,
    maxWords: 140,
  },
  {
    number: 165,
    title: "First Phase 6 Full Essay",
    phase: 6,
    difficulty: "advanced",
    estimatedMinutes: 40,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "full_essay",
    learningObjective: "Write a complete problem/solution essay with genuine causes and solutions that logically respond to them.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "This essay combines Missions 156-164: genuine (not symptomatic) causes, solutions explicitly linked back to those causes, and each solution passing the feasibility check.",
      },
      {
        type: "list",
        content: "Before submitting, verify:",
        items: [
          "Each cause explains \"why,\" not just \"what.\"",
          "Each solution references a specific cause you named.",
          "Each solution names who would act and how, not a vague \"society should change.\"",
        ],
      },
    ],
    question:
      "In many countries, youth unemployment rates remain persistently high even during periods of economic growth. What are the causes of this problem, and what measures could be taken to address it?",
    instructions: "Write a complete four-paragraph essay: introduction, one causes paragraph, one solutions paragraph, conclusion.",
    minWords: 250,
    maxWords: 320,
  },
];

import type { Mission } from "@/types/domain";

/** Missions 356-365 — Final mock exams, reflection on the full journey, Band 9 stretch content, and the graduation capstone (mission 365, the final mission of the entire curriculum). */
export const PHASE10_PART6: Mission[] = [
  {
    number: 356,
    title: "Full Mock Exam 4",
    phase: 10,
    difficulty: "mastery",
    estimatedMinutes: 60,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "exam",
    learningObjective: "Complete a fourth full, timed IELTS Writing exam simulation, consolidating the weakness-targeted practice from Missions 352-355.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "This is your fourth full mock exam. Use the Exam Simulator for the authentic timed, hint-free experience — this mission page links directly to it.",
      },
      {
        type: "callout",
        content: "Which of the four criteria from Missions 352-355 felt like it had improved the most going into this attempt?",
      },
    ],
    question:
      "Open this mission's linked Exam Simulator session to receive your randomly-selected Task 1 and Task 2 prompts under real timed conditions.",
    instructions: "Complete both tasks within the 60-minute limit for a full four-criterion evaluation of each.",
    minWords: 400,
    maxWords: 600,
  },
  {
    number: 357,
    title: "Comparing Your Journey: Mission 001 vs Now",
    phase: 10,
    difficulty: "mastery",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "lesson",
    learningObjective: "Directly compare an early attempt with a recent one to consolidate a concrete sense of measurable progress across the full curriculum.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Open your Writing History and find your very first submitted attempt (from the Phase 1 missions) alongside your most recent mock exam. The contrast is often more motivating and more instructive than any single piece of feedback — you can see, in your own words, exactly what \"Band 6 to Band 8\" looks like in practice.",
      },
    ],
    question:
      "Compare one sentence from your earliest attempt with one sentence on a similar idea from a recent attempt. What specifically changed — vocabulary, sentence structure, depth of explanation?",
    instructions: "Write 3-4 sentences of comparison.",
    minWords: 40,
    maxWords: 90,
  },
  {
    number: 358,
    title: "Building Your Personal Error Log Habit Going Forward",
    phase: 10,
    difficulty: "mastery",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["grammatical_range", "lexical_resource"],
    missionType: "lesson",
    learningObjective: "Establish a habit of reviewing the Error Bank regularly beyond the structured curriculum, to catch any remaining systematic errors before the real exam.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "The Error Bank has been logging every recurring mistake since Mission 001. With the structured curriculum now nearly complete, the most valuable ongoing habit is reviewing it independently — a genuinely systematic error (the same mistake across many different essays) is worth targeted attention even after finishing all 365 missions.",
      },
    ],
    question:
      "Open your Error Bank and identify one error type that has appeared more than twice across your attempts. Write one sentence describing how you will specifically watch for it in your next piece of writing.",
    instructions: "Write 1-2 sentences.",
    minWords: 20,
    maxWords: 55,
  },
  {
    number: 359,
    title: "Beyond Band 8: Refining for Band 9 Nuances",
    phase: 10,
    difficulty: "mastery",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "lesson",
    learningObjective: "Recognise the further, more subtle refinements that separate Band 8 from Band 9, as an optional stretch goal beyond this curriculum's primary target.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Band 9 is defined less by additional techniques and more by total consistency and effortless naturalness: virtually no errors of any kind, vocabulary and structure so well-controlled that nothing draws attention to itself as \"trying hard\" to sound sophisticated, and ideas that feel genuinely insightful rather than well-executed but familiar.",
      },
      {
        type: "callout",
        content: "This app's curriculum targets Band 8 as its primary goal — Band 9 requires the kind of extended, wide-ranging reading and writing practice that goes beyond any single structured course. Treat this mission as a signpost, not a requirement.",
      },
    ],
    question:
      "In your own words, describe in 2-3 sentences what \"effortless naturalness\" might look like in your own writing, compared with your current style.",
    instructions: "Write 2-3 sentences.",
    minWords: 30,
    maxWords: 75,
  },
  {
    number: 360,
    title: "Full Mock Exam 5",
    phase: 10,
    difficulty: "mastery",
    estimatedMinutes: 60,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "exam",
    learningObjective: "Complete a fifth full, timed IELTS Writing exam simulation, with attention to naturalness rather than just correctness.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "This is your fifth full mock exam. Use the Exam Simulator for the authentic timed, hint-free experience — this mission page links directly to it.",
      },
    ],
    question:
      "Open this mission's linked Exam Simulator session to receive your randomly-selected Task 1 and Task 2 prompts under real timed conditions.",
    instructions: "Complete both tasks within the 60-minute limit for a full four-criterion evaluation of each.",
    minWords: 400,
    maxWords: 600,
  },
  {
    number: 361,
    title: "Timed Task 1 Final Diagnostic",
    phase: 10,
    difficulty: "mastery",
    estimatedMinutes: 20,
    taskType: "task1",
    ieltsCriterion: ["task_achievement", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "task1_report",
    learningObjective: "Complete a final standalone Task 1 report under full exam conditions, as a last checkpoint before the curriculum's final missions.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "callout",
        content: "Set a 20-minute timer before you start. Treat this as your final Task 1 checkpoint.",
      },
    ],
    question:
      "The two pie charts show household water usage by category in a city in 2000 and 2023. In 2000: bathing/showering 35%, laundry 20%, toilet flushing 25%, garden/outdoor 15%, other 5%. In 2023, following a city-wide water conservation campaign: bathing/showering 30%, laundry 18%, toilet flushing 15%, garden/outdoor 12%, other 25% (largely due to new greywater recycling systems). Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    instructions: "Write a complete report of at least 150 words within 20 minutes.",
    minWords: 150,
    maxWords: 200,
  },
  {
    number: 362,
    title: "Timed Task 2 Final Diagnostic",
    phase: 10,
    difficulty: "mastery",
    estimatedMinutes: 40,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "full_essay",
    learningObjective: "Complete a final standalone Task 2 essay under full exam conditions, as a last checkpoint before the curriculum's final missions.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "callout",
        content: "Set a 40-minute timer before you start. Treat this as your final Task 2 checkpoint.",
      },
    ],
    question:
      "In the future, it is likely that there will be no cash transactions as people will rely on debit and credit cards for all their purchases. Is this a positive or negative development?",
    instructions: "Write a complete four-paragraph essay of at least 250 words within 40 minutes.",
    minWords: 250,
    maxWords: 320,
  },
  {
    number: 363,
    title: "Full Mock Exam 6",
    phase: 10,
    difficulty: "mastery",
    estimatedMinutes: 60,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "exam",
    learningObjective: "Complete a sixth and final full mock exam under real timed conditions, immediately before the closing reflection and graduation missions.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "This is your sixth and final full mock exam in this curriculum. Use the Exam Simulator for the authentic timed, hint-free experience — this mission page links directly to it.",
      },
      {
        type: "callout",
        content: "Approach this one exactly as you would the real test day — full routine, full checklist, no shortcuts.",
      },
    ],
    question:
      "Open this mission's linked Exam Simulator session to receive your randomly-selected Task 1 and Task 2 prompts under real timed conditions.",
    instructions: "Complete both tasks within the 60-minute limit for a full four-criterion evaluation of each.",
    minWords: 400,
    maxWords: 600,
  },
  {
    number: 364,
    title: "Final Self-Assessment and Study Plan",
    phase: 10,
    difficulty: "mastery",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "lesson",
    learningObjective: "Review the full arc of Progress Analytics across all six mock exams and 365 missions, and set a concrete, targeted study plan for the period immediately before the real test.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Open Progress Analytics and review your band trajectory across Missions 340, 345, 350, 356, 360, and 363. Identify which single criterion has grown the most, and which still shows the most room for improvement — this becomes the focus of your remaining independent practice.",
      },
      {
        type: "list",
        content: "A closing study plan should specify:",
        items: [
          "Your current estimated band per criterion, based on your six mock exams.",
          "The one criterion you will prioritise in remaining practice time.",
          "A concrete weekly habit (e.g., reviewing the Error Bank, one timed essay per week) to maintain the standard until test day.",
        ],
      },
    ],
    question:
      "Write your closing study plan following the three points above.",
    instructions: "Write 60-120 words.",
    minWords: 60,
    maxWords: 130,
  },
  {
    number: 365,
    title: "Graduation Essay: The Final Mission",
    phase: 10,
    difficulty: "mastery",
    estimatedMinutes: 40,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "full_essay",
    learningObjective: "Write one final, complete Task 2 essay that represents the full accumulated skill of the entire 365-mission curriculum, as a closing benchmark of your IELTS Writing journey.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "This is mission 365 — the final mission of the entire curriculum. There is no new technique to learn here; every skill needed is already yours, built mission by mission from Phase 1's foundations through Phase 10's refinements. Write this essay the way you intend to write on the real test day.",
      },
      {
        type: "callout",
        content: "Once submitted, compare this essay's feedback against Mission 030 (your very first full essay) in Progress Analytics — that comparison is the real measure of this entire course. Congratulations on reaching mission 365.",
      },
    ],
    question:
      "Some people believe that the skills and habits developed while working toward a difficult long-term goal are more valuable than achieving the goal itself. To what extent do you agree or disagree?",
    instructions: "Write a complete four-paragraph essay of at least 250 words.",
    minWords: 250,
    maxWords: 320,
  },
];

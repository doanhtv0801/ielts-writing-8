import type { Mission } from "@/types/domain";

/**
 * Representative, fully-authored sample missions for phase 10 (product
 * spec section 28, item 4: "representative sample missions for later
 * phases"). Phases 1-9 (missions 001-305) are now fully authored instead —
 * see authored/phase1-*.ts through phase9-*.ts. Every other mission number
 * in phase 10 still exists via data/missions/generated.ts and is fully
 * practisable — this sample is an example of the depth every mission will
 * eventually have.
 */
export const SAMPLE_MISSIONS: Mission[] = [
  {
    number: 340,
    title: "Full Mock Exam: Task 1 + Task 2",
    phase: 10,
    difficulty: "mastery",
    estimatedMinutes: 60,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "exam",
    learningObjective: "Complete a full, timed IELTS Writing exam simulation under real time pressure.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "This mission mirrors the real exam: 20 minutes recommended for Task 1 (150+ words), 40 minutes for Task 2 (250+ words), 60 minutes total. Use the Exam Simulator for the authentic timed, hint-free experience — this mission page links directly to it.",
      },
      {
        type: "callout",
        content: "No AI hints, grammar checking, or vocabulary suggestions are available during the timed session — full evaluation appears only after you submit both tasks, exactly as in the real exam.",
      },
    ],
    question:
      "Open this mission's linked Exam Simulator session to receive your randomly-selected Task 1 and Task 2 prompts under real timed conditions.",
    instructions: "Complete both tasks within the 60-minute limit for a full four-criterion evaluation of each.",
    minWords: 400,
    maxWords: 600,
  },
];

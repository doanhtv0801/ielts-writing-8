import type { Mission } from "@/types/domain";

/**
 * Representative, fully-authored sample missions for phases 9-10 (product
 * spec section 28, item 4: "representative sample missions for later
 * phases"). Phases 1-8 (missions 001-275) are now fully authored instead —
 * see authored/phase1-*.ts through phase8-*.ts. Every other mission number
 * in phases 9-10 still exists via data/missions/generated.ts and is fully
 * practisable — these samples are examples of the depth every mission will
 * eventually have.
 */
export const SAMPLE_MISSIONS: Mission[] = [
  {
    number: 290,
    title: "Process Diagram: Sequencing Language",
    phase: 9,
    difficulty: "proficient",
    estimatedMinutes: 25,
    taskType: "task1",
    ieltsCriterion: ["task_achievement", "coherence_cohesion"],
    missionType: "task1_report",
    learningObjective: "Sequence process steps clearly using stage-marking language, and correctly use the passive voice where the agent is unimportant.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Process descriptions are graded on clear sequencing and on using the passive voice appropriately — most manufacturing/natural processes describe what happens to a material, not who does it.",
      },
      {
        type: "list",
        content: "Sequencing language:",
        items: [
          "First / At the initial stage / The process begins with...",
          "Next / Following this / Once X has occurred...",
          "Subsequently / After this stage...",
          "Finally / At the final stage / The process ends with...",
        ],
      },
      {
        type: "example",
        content: "\"Once the raw material has been sorted, it is transported to the processing plant, where it is cleaned and separated into three grades.\"",
      },
    ],
    question:
      "The diagram (not shown in this preview) shows the stages of recycling glass bottles, from collection through to sorting, crushing, melting, and remoulding into new bottles. Write a description of this process using appropriate sequencing language and the passive voice.",
    instructions: "Describe all stages in order. Aim for 150-180 words.",
    minWords: 150,
    maxWords: 190,
  },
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

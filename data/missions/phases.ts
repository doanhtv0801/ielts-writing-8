import type { MissionPhase } from "@/types/domain";

export const MISSION_PHASES: MissionPhase[] = [
  {
    id: 1,
    name: "IELTS Foundations",
    range: [1, 20],
    description: "Understand the exam, the four criteria, and the building blocks of a Task 2 answer.",
    focus: "Orientation",
  },
  {
    id: 2,
    name: "Band 7-8 Sentences",
    range: [21, 50],
    description: "Write accurate, natural, academically-toned sentences.",
    focus: "Sentence craft",
  },
  {
    id: 3,
    name: "Paragraph Mastery",
    range: [51, 80],
    description: "Build well-developed, unified body paragraphs.",
    focus: "Paragraphing",
  },
  {
    id: 4,
    name: "Task 2 Opinion Essays",
    range: [81, 120],
    description: "Plan and write full opinion essays under real exam constraints.",
    focus: "Opinion essays",
  },
  {
    id: 5,
    name: "Discussion Essays",
    range: [121, 155],
    description: "Discuss both views convincingly before giving your own opinion.",
    focus: "Discussion essays",
  },
  {
    id: 6,
    name: "Problem / Solution Essays",
    range: [156, 185],
    description: "Analyse causes and propose realistic solutions.",
    focus: "Problem/solution",
  },
  {
    id: 7,
    name: "Advantages / Disadvantages",
    range: [186, 215],
    description: "Weigh advantages and disadvantages with balance and precision.",
    focus: "Adv/disadv essays",
  },
  {
    id: 8,
    name: "Task 1 Charts",
    range: [216, 275],
    description: "Describe line graphs, bar charts, pie charts, tables, and mixed charts.",
    focus: "Task 1 data reports",
  },
  {
    id: 9,
    name: "Process & Maps",
    range: [276, 305],
    description: "Describe processes and map changes clearly and sequentially.",
    focus: "Task 1 process/maps",
  },
  {
    id: 10,
    name: "Band 8 Mastery",
    range: [306, 365],
    description: "Full timed practice, mixed drills, and mock exams at Band 8 standard.",
    focus: "Mastery & exam readiness",
  },
];

export function phaseForMissionNumber(missionNumber: number): MissionPhase {
  return (
    MISSION_PHASES.find((p) => missionNumber >= p.range[0] && missionNumber <= p.range[1]) ??
    MISSION_PHASES[MISSION_PHASES.length - 1]
  );
}

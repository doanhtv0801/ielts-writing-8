import type { Mission, MissionDifficulty, MissionType, TaskType } from "@/types/domain";
import { phaseForMissionNumber } from "@/data/missions/phases";

/**
 * Procedurally builds a lightweight stub for every mission number from 1 to
 * 365 so the full curriculum architecture (data/missions/index.ts) works
 * before every lesson is hand-written (product spec section 28: "seed all
 * mission numbers 001-365 with phase metadata"). Numbers with real,
 * hand-authored content (see data/missions/authored/*) are overridden by
 * `mergeAuthoredMissions` in index.ts — this file is never imported to
 * *display* a mission on its own once an authored version exists.
 */

const PHASE_SKILL_SEQUENCES: Record<number, string[]> = {
  1: ["Orientation", "Band Criteria", "Question Types", "Prompt Analysis", "Paraphrasing", "Position Statements", "Thesis Statements", "Introductions", "Topic Sentences", "Development", "Examples", "Paragraph Logic", "Cohesion", "Linking Words", "Conclusions"],
  2: ["Simple Sentences", "Compound Sentences", "Complex Sentences", "Relative Clauses", "Conditionals", "Passive Voice", "Noun Phrases", "Academic Tone", "Collocations", "Precision", "Hedging Language", "Comparative Structures", "Cause and Effect Language", "Concession Language", "Sentence Variety"],
  3: ["Topic Sentences", "Supporting Ideas", "Explanation", "Examples", "Counter-argument", "Paragraph Unity", "Paragraph Length", "Linking Between Paragraphs", "Body Paragraph 1", "Body Paragraph 2"],
  4: ["Opinion Essay Structure", "Strong Positions", "Reasons and Evidence", "Personal Examples", "Balanced Opinions", "Common Topics: Education", "Common Topics: Technology", "Common Topics: Environment", "Common Topics: Government", "Timed Practice"],
  5: ["Discussion Essay Structure", "Presenting View One", "Presenting View Two", "Balancing Both Views", "Giving Your Opinion", "Common Topics: Work", "Common Topics: Media", "Common Topics: Crime", "Common Topics: Family", "Timed Practice"],
  6: ["Problem/Solution Structure", "Identifying Causes", "Proposing Solutions", "Evaluating Solutions", "Common Topics: Urbanisation", "Common Topics: Health", "Common Topics: Transportation", "Timed Practice"],
  7: ["Advantages/Disadvantages Structure", "Weighing Both Sides", "Common Topics: Tourism", "Common Topics: Globalisation", "Common Topics: Advertising", "Timed Practice"],
  8: ["Line Graphs", "Bar Charts", "Pie Charts", "Tables", "Mixed Charts", "Overview Writing", "Comparison Language", "Trend Language", "Data Selection", "Timed Practice"],
  9: ["Process Diagrams", "Natural Processes", "Manufacturing Processes", "Map Changes: Before/After", "Sequencing Language", "Timed Practice"],
  10: ["Mixed Practice", "Weak-Area Drills", "Full Task 1 Mock", "Full Task 2 Mock", "Full Timed Exam", "Band 8 Case Study"],
};

function difficultyForPosition(positionInPhase: number, phaseLength: number): MissionDifficulty {
  const ratio = positionInPhase / phaseLength;
  if (ratio < 0.2) return "foundation";
  if (ratio < 0.45) return "developing";
  if (ratio < 0.7) return "proficient";
  if (ratio < 0.9) return "advanced";
  return "mastery";
}

function taskTypeForPhase(phaseId: number): TaskType | "general" {
  if (phaseId === 8 || phaseId === 9) return "task1";
  if (phaseId === 1 || phaseId === 2) return "general";
  return "task2";
}

function missionTypeFor(phaseId: number, skill: string, positionInPhase: number): MissionType {
  const lower = skill.toLowerCase();
  if (phaseId === 10) {
    if (lower.includes("mock") || lower.includes("exam")) return "exam";
    return "rewrite";
  }
  if (phaseId === 8 || phaseId === 9) return "task1_report";
  if (lower.includes("sentence") || lower.includes("clause") || lower.includes("voice") || lower.includes("language") || lower.includes("collocation") || lower.includes("tone")) {
    return positionInPhase % 3 === 0 ? "grammar" : "sentence";
  }
  if (lower.includes("topic sentence") || lower.includes("paragraph")) return "paragraph";
  if (lower.includes("introduction") || lower.includes("thesis") || lower.includes("position")) return "introduction";
  if (lower.includes("essay structure") || lower.includes("timed practice") || lower.includes("full")) return "full_essay";
  return "lesson";
}

function estimatedMinutesFor(missionType: MissionType): number {
  switch (missionType) {
    case "lesson":
      return 15;
    case "sentence":
    case "grammar":
    case "vocabulary":
      return 15;
    case "introduction":
    case "paragraph":
      return 20;
    case "full_essay":
    case "rewrite":
      return 40;
    case "task1_report":
      return 25;
    case "exam":
      return 60;
    default:
      return 20;
  }
}

function buildStub(missionNumber: number): Mission {
  const phase = phaseForMissionNumber(missionNumber);
  const positionInPhase = missionNumber - phase.range[0] + 1;
  const phaseLength = phase.range[1] - phase.range[0] + 1;
  const sequence = PHASE_SKILL_SEQUENCES[phase.id] ?? [phase.focus];
  const skill = sequence[(positionInPhase - 1) % sequence.length];
  const taskType = taskTypeForPhase(phase.id);
  const missionType = missionTypeFor(phase.id, skill, positionInPhase);
  const difficulty = difficultyForPosition(positionInPhase, phaseLength);

  return {
    number: missionNumber,
    title: `${skill}`,
    phase: phase.id,
    difficulty,
    estimatedMinutes: estimatedMinutesFor(missionType),
    taskType,
    ieltsCriterion: taskType === "task1" ? ["task_achievement", "coherence_cohesion"] : ["task_response", "coherence_cohesion"],
    missionType,
    learningObjective: `Practise: ${skill.toLowerCase()} (Phase ${phase.id} — ${phase.name}).`,
    lessonContent: [
      {
        type: "paragraph",
        content: `This mission focuses on ${skill.toLowerCase()}, part of the "${phase.name}" phase of the curriculum. Full step-by-step teaching content for this mission is being added — for now, use the question below for open practice and submit for AI feedback as usual.`,
      },
    ],
    question: missionType === "task1_report"
      ? "A chart or table relevant to this mission's skill will be shown here. Describe the main features you can identify."
      : "Write a short, focused response that demonstrates the skill this mission targets, using a topic of your choice.",
    instructions: "Draft your response, then submit it for AI feedback. Aim to specifically practise this mission's target skill.",
    minWords: missionType === "full_essay" || missionType === "exam" ? 250 : missionType === "task1_report" ? 150 : 40,
    maxWords: missionType === "full_essay" || missionType === "exam" ? 320 : missionType === "task1_report" ? 200 : 120,
    unlockRequirement: missionNumber > 1 ? missionNumber - 1 : undefined,
    isPublished: true,
    hasFullContent: false,
  };
}

export function buildAllGeneratedMissions(): Mission[] {
  return Array.from({ length: 365 }, (_, i) => buildStub(i + 1));
}

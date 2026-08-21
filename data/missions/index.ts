import type { Mission } from "@/types/domain";
import { buildAllGeneratedMissions } from "@/data/missions/generated";
import { PHASE1_PART1 } from "@/data/missions/authored/phase1-part1";
import { PHASE1_PART2 } from "@/data/missions/authored/phase1-part2";
import { PHASE1_PART3 } from "@/data/missions/authored/phase1-part3";
import { PHASE2_PART1 } from "@/data/missions/authored/phase2-part1";
import { PHASE2_PART2 } from "@/data/missions/authored/phase2-part2";
import { PHASE3_PART1 } from "@/data/missions/authored/phase3-part1";
import { PHASE3_PART2 } from "@/data/missions/authored/phase3-part2";
import { PHASE3_PART3 } from "@/data/missions/authored/phase3-part3";
import { PHASE4_PART1 } from "@/data/missions/authored/phase4-part1";
import { PHASE4_PART2 } from "@/data/missions/authored/phase4-part2";
import { PHASE4_PART3 } from "@/data/missions/authored/phase4-part3";
import { PHASE4_PART4 } from "@/data/missions/authored/phase4-part4";
import { PHASE5_PART1 } from "@/data/missions/authored/phase5-part1";
import { PHASE5_PART2 } from "@/data/missions/authored/phase5-part2";
import { PHASE5_PART3 } from "@/data/missions/authored/phase5-part3";
import { PHASE5_PART4 } from "@/data/missions/authored/phase5-part4";
import { PHASE6_PART1 } from "@/data/missions/authored/phase6-part1";
import { PHASE6_PART2 } from "@/data/missions/authored/phase6-part2";
import { PHASE6_PART3 } from "@/data/missions/authored/phase6-part3";
import { PHASE7_PART1 } from "@/data/missions/authored/phase7-part1";
import { PHASE7_PART2 } from "@/data/missions/authored/phase7-part2";
import { PHASE7_PART3 } from "@/data/missions/authored/phase7-part3";
import { PHASE8_PART1 } from "@/data/missions/authored/phase8-part1";
import { PHASE8_PART2 } from "@/data/missions/authored/phase8-part2";
import { PHASE8_PART3 } from "@/data/missions/authored/phase8-part3";
import { PHASE8_PART4 } from "@/data/missions/authored/phase8-part4";
import { PHASE8_PART5 } from "@/data/missions/authored/phase8-part5";
import { PHASE8_PART6 } from "@/data/missions/authored/phase8-part6";
import { PHASE9_PART1 } from "@/data/missions/authored/phase9-part1";
import { PHASE9_PART2 } from "@/data/missions/authored/phase9-part2";
import { PHASE9_PART3 } from "@/data/missions/authored/phase9-part3";
import { PHASE10_PART1 } from "@/data/missions/authored/phase10-part1";
import { PHASE10_PART2 } from "@/data/missions/authored/phase10-part2";
import { PHASE10_PART3 } from "@/data/missions/authored/phase10-part3";
import { PHASE10_PART4 } from "@/data/missions/authored/phase10-part4";
import { PHASE10_PART5 } from "@/data/missions/authored/phase10-part5";
import { PHASE10_PART6 } from "@/data/missions/authored/phase10-part6";
import { SAMPLE_MISSIONS } from "@/data/missions/authored/samples";

export { MISSION_PHASES, phaseForMissionNumber } from "@/data/missions/phases";

const AUTHORED_MISSIONS: Mission[] = [
  ...PHASE1_PART1,
  ...PHASE1_PART2,
  ...PHASE1_PART3,
  ...PHASE2_PART1,
  ...PHASE2_PART2,
  ...PHASE3_PART1,
  ...PHASE3_PART2,
  ...PHASE3_PART3,
  ...PHASE4_PART1,
  ...PHASE4_PART2,
  ...PHASE4_PART3,
  ...PHASE4_PART4,
  ...PHASE5_PART1,
  ...PHASE5_PART2,
  ...PHASE5_PART3,
  ...PHASE5_PART4,
  ...PHASE6_PART1,
  ...PHASE6_PART2,
  ...PHASE6_PART3,
  ...PHASE7_PART1,
  ...PHASE7_PART2,
  ...PHASE7_PART3,
  ...PHASE8_PART1,
  ...PHASE8_PART2,
  ...PHASE8_PART3,
  ...PHASE8_PART4,
  ...PHASE8_PART5,
  ...PHASE8_PART6,
  ...PHASE9_PART1,
  ...PHASE9_PART2,
  ...PHASE9_PART3,
  ...PHASE10_PART1,
  ...PHASE10_PART2,
  ...PHASE10_PART3,
  ...PHASE10_PART4,
  ...PHASE10_PART5,
  ...PHASE10_PART6,
  ...SAMPLE_MISSIONS,
];

let cachedAll: Mission[] | null = null;

/** All 365 missions, with hand-authored content overriding generated stubs. */
export function getAllMissions(): Mission[] {
  if (cachedAll) return cachedAll;

  const generated = buildAllGeneratedMissions();
  const authoredByNumber = new Map(AUTHORED_MISSIONS.map((m) => [m.number, m]));

  cachedAll = generated.map((stub) => authoredByNumber.get(stub.number) ?? stub);
  return cachedAll;
}

export function getMissionByNumber(number: number): Mission | undefined {
  return getAllMissions().find((m) => m.number === number);
}

export function getMissionsByPhase(phase: number): Mission[] {
  return getAllMissions().filter((m) => m.phase === phase);
}

export function getTotalMissionCount(): number {
  return getAllMissions().length;
}

export function getAuthoredMissionNumbers(): number[] {
  return AUTHORED_MISSIONS.map((m) => m.number).sort((a, b) => a - b);
}

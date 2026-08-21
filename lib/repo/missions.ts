import { isSupabaseConfigured } from "@/lib/env";
import { demoStore } from "@/lib/demo/store";
import { getAllMissions, getMissionByNumber } from "@/data/missions";
import type { Mission } from "@/types/domain";

export interface MissionWithProgress extends Mission {
  status: "completed" | "current" | "locked" | "available";
}

export async function getMissionsWithProgress(): Promise<MissionWithProgress[]> {
  const all = getAllMissions();

  if (!isSupabaseConfigured()) {
    const completed = demoStore.completedMissions;
    const next = Math.max(...completed, 0) + 1;
    return all.map((m) => ({
      ...m,
      status: completed.has(m.number) ? "completed" : m.number === next ? "current" : m.number < next ? "available" : "locked",
    }));
  }

  const { createSupabaseServerClient } = await import("@/lib/supabase/server");
  const supabase = await createSupabaseServerClient();
  const { data: authData } = await supabase.auth.getUser();
  if (!authData.user) {
    return all.map((m) => ({ ...m, status: m.number === 1 ? "current" : "locked" }));
  }

  const { data: attempts } = await supabase
    .from("mission_attempts")
    .select("mission_number, status")
    .eq("user_id", authData.user.id);

  const completedNumbers = new Set((attempts ?? []).filter((a) => a.status === "completed").map((a) => a.mission_number));
  const next = Math.max(0, ...completedNumbers) + 1;

  return all.map((m) => ({
    ...m,
    status: completedNumbers.has(m.number) ? "completed" : m.number === next ? "current" : m.number < next ? "available" : "locked",
  }));
}

export async function getMission(number: number): Promise<MissionWithProgress | undefined> {
  const mission = getMissionByNumber(number);
  if (!mission) return undefined;

  if (!isSupabaseConfigured()) {
    const completed = demoStore.completedMissions;
    const next = Math.max(...completed, 0) + 1;
    return {
      ...mission,
      status: completed.has(number) ? "completed" : number === next ? "current" : number < next ? "available" : "locked",
    };
  }

  const missions = await getMissionsWithProgress();
  return missions.find((m) => m.number === number);
}

export async function markMissionCompleted(missionNumber: number): Promise<void> {
  if (!isSupabaseConfigured()) {
    demoStore.completedMissions.add(missionNumber);
    return;
  }

  const { createSupabaseServerClient } = await import("@/lib/supabase/server");
  const supabase = await createSupabaseServerClient();
  const { data: authData } = await supabase.auth.getUser();
  if (!authData.user) return;

  await supabase.from("mission_attempts").upsert(
    {
      user_id: authData.user.id,
      mission_number: missionNumber,
      status: "completed",
      completed_at: new Date().toISOString(),
    },
    { onConflict: "user_id,mission_number" }
  );

  const { data: progress } = await supabase
    .from("user_progress")
    .select("missions_completed")
    .eq("user_id", authData.user.id)
    .single();
  await supabase
    .from("user_progress")
    .update({ missions_completed: (progress?.missions_completed ?? 0) + 1 })
    .eq("user_id", authData.user.id);
}

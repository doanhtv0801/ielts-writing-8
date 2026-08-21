import { MISSION_PHASES } from "@/data/missions";
import { getMissionsWithProgress } from "@/lib/repo/missions";
import { PhaseProgress } from "@/components/features/missions/phase-progress";
import { MissionCard } from "@/components/features/missions/mission-card";

export const metadata = { title: "Learning Path" };

export default async function MissionsPage() {
  const missions = await getMissionsWithProgress();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Learning Path</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          365 missions across 10 phases, from IELTS foundations to Band 8 mastery.
        </p>
      </div>

      <div className="space-y-2">
        {MISSION_PHASES.map((phase) => {
          const phaseMissions = missions.filter((m) => m.phase === phase.id);
          const completedCount = phaseMissions.filter((m) => m.status === "completed").length;
          return (
            <PhaseProgress
              key={phase.id}
              phase={phase}
              completedCount={completedCount}
              totalCount={phaseMissions.length}
            />
          );
        })}
      </div>

      <div className="space-y-10">
        {MISSION_PHASES.map((phase) => {
          const phaseMissions = missions.filter((m) => m.phase === phase.id);
          return (
            <section key={phase.id} className="space-y-3">
              <h2 className="text-base font-semibold">
                Phase {phase.id} &middot; {phase.name}
              </h2>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {phaseMissions.map((mission) => (
                  <MissionCard key={mission.number} mission={mission} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

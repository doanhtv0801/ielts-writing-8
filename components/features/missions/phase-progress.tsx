import { Progress } from "@/components/ui/progress";
import type { MissionPhase } from "@/types/domain";

export function PhaseProgress({
  phase,
  completedCount,
  totalCount,
}: {
  phase: MissionPhase;
  completedCount: number;
  totalCount: number;
}) {
  const pct = totalCount ? (completedCount / totalCount) * 100 : 0;
  return (
    <div id={`phase-${phase.id}`} className="space-y-1.5">
      <div className="flex items-baseline justify-between">
        <div>
          <span className="text-sm font-medium">
            Phase {phase.id}: {phase.name}
          </span>
          <span className="ml-2 text-xs text-muted-foreground">{phase.description}</span>
        </div>
        <span className="text-xs text-muted-foreground">
          {completedCount}/{totalCount}
        </span>
      </div>
      <Progress value={pct} />
    </div>
  );
}

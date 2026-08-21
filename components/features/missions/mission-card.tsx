import Link from "next/link";
import { CheckCircle2, Lock, PlayCircle } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { MissionWithProgress } from "@/lib/repo/missions";

const DIFFICULTY_VARIANT: Record<string, "secondary" | "outline" | "warning" | "gold"> = {
  foundation: "secondary",
  developing: "outline",
  proficient: "outline",
  advanced: "warning",
  mastery: "gold",
};

export function MissionCard({ mission }: { mission: MissionWithProgress }) {
  const locked = mission.status === "locked";

  const content = (
    <Card
      className={cn(
        "h-full py-4 transition-colors",
        mission.status === "current" && "border-primary/50 ring-1 ring-primary/20",
        locked ? "opacity-60" : "hover:border-primary/40"
      )}
    >
      <CardContent className="flex h-full flex-col gap-2 px-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-muted-foreground">
            Mission {String(mission.number).padStart(3, "0")}
          </span>
          {mission.status === "completed" && <CheckCircle2 className="size-4 text-success" />}
          {mission.status === "current" && <PlayCircle className="size-4 text-primary" />}
          {locked && <Lock className="size-3.5 text-muted-foreground" />}
        </div>
        <h3 className="text-sm font-medium leading-snug">{mission.title}</h3>
        <div className="mt-auto flex items-center gap-1.5 pt-1">
          <Badge variant={DIFFICULTY_VARIANT[mission.difficulty] ?? "outline"} className="capitalize">
            {mission.difficulty}
          </Badge>
          <Badge variant="muted">{mission.estimatedMinutes} min</Badge>
        </div>
      </CardContent>
    </Card>
  );

  if (locked) {
    return <div aria-disabled>{content}</div>;
  }

  return <Link href={`/missions/${mission.number}`}>{content}</Link>;
}

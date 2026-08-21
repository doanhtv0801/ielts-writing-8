import { ArrowDown, ArrowRight, ArrowUp } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { formatBand, cn } from "@/lib/utils";
import type { IeltsCriterion } from "@/types/domain";

const CRITERION_LABELS: Record<string, string> = {
  task_response: "Task Response",
  task_achievement: "Task Achievement",
  coherence_cohesion: "Coherence & Cohesion",
  lexical_resource: "Lexical Resource",
  grammatical_range: "Grammatical Range & Accuracy",
};

export function CriterionScoreCard({
  criterion,
  band,
  trend,
  summary,
}: {
  criterion: IeltsCriterion;
  band: number;
  trend?: "up" | "down" | "flat";
  summary?: string;
}) {
  return (
    <Card className="py-4">
      <CardContent className="flex flex-col gap-2 px-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-muted-foreground">{CRITERION_LABELS[criterion] ?? criterion}</span>
          {trend && (
            <span
              className={cn(
                "flex items-center gap-0.5 text-xs",
                trend === "up" && "text-success",
                trend === "down" && "text-destructive",
                trend === "flat" && "text-muted-foreground"
              )}
            >
              {trend === "up" && <ArrowUp className="size-3" />}
              {trend === "down" && <ArrowDown className="size-3" />}
              {trend === "flat" && <ArrowRight className="size-3" />}
            </span>
          )}
        </div>
        <div className="text-2xl font-semibold tabular-nums">{formatBand(band)}</div>
        {summary && <p className="text-xs text-muted-foreground">{summary}</p>}
      </CardContent>
    </Card>
  );
}

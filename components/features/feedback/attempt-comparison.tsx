import { ArrowRight, Minus, TrendingDown, TrendingUp } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BandBadge } from "@/components/features/band-badge";
import { formatBand } from "@/lib/utils";
import type { EssayVersion } from "@/types/domain";

export function AttemptComparison({ versions }: { versions: EssayVersion[] }) {
  if (versions.length < 2) return null;
  const previous = versions[versions.length - 2];
  const current = versions[versions.length - 1];
  if (!previous.evaluation || !current.evaluation) return null;

  const delta = current.evaluation.overallBand - previous.evaluation.overallBand;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm">Attempt Comparison</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-center gap-6">
          <div className="text-center">
            <div className="text-xs text-muted-foreground">Attempt {previous.attemptNumber}</div>
            <BandBadge band={previous.evaluation.overallBand} />
          </div>
          <ArrowRight className="size-5 text-muted-foreground" />
          <div className="text-center">
            <div className="text-xs text-muted-foreground">Attempt {current.attemptNumber}</div>
            <BandBadge band={current.evaluation.overallBand} />
          </div>
          <div
            className={
              "flex items-center gap-1 rounded-full px-3 py-1 text-sm font-medium " +
              (delta > 0
                ? "bg-success/10 text-success"
                : delta < 0
                  ? "bg-destructive/10 text-destructive"
                  : "bg-muted text-muted-foreground")
            }
          >
            {delta > 0 && <TrendingUp className="size-3.5" />}
            {delta < 0 && <TrendingDown className="size-3.5" />}
            {delta === 0 && <Minus className="size-3.5" />}
            {delta > 0 ? "+" : ""}
            {formatBand(delta)}
          </div>
        </div>

        <div className="grid gap-2 sm:grid-cols-4">
          {current.evaluation.criteria.map((c) => {
            const prevScore = previous.evaluation!.criteria.find((p) => p.criterion === c.criterion);
            const criterionDelta = prevScore ? c.band - prevScore.band : 0;
            return (
              <div key={c.criterion} className="rounded-md border border-border p-2 text-center">
                <div className="text-[11px] text-muted-foreground">{c.criterion.replace(/_/g, " ")}</div>
                <div className="text-sm font-medium">{formatBand(c.band)}</div>
                {criterionDelta !== 0 && (
                  <div className={criterionDelta > 0 ? "text-xs text-success" : "text-xs text-destructive"}>
                    {criterionDelta > 0 ? "+" : ""}
                    {formatBand(criterionDelta)}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

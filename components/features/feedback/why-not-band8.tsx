import { AlertTriangle } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { WeaknessInsight } from "@/types/domain";

const CRITERION_LABELS: Record<string, string> = {
  task_response: "Task Response",
  task_achievement: "Task Achievement",
  coherence_cohesion: "Coherence & Cohesion",
  lexical_resource: "Lexical Resource",
  grammatical_range: "Grammatical Range & Accuracy",
};

/**
 * The signature "Why Isn't This Band 8?" feature (product spec section 13).
 * Deliberately limited to 1-3 insights — the point is focus, not an
 * exhaustive audit.
 */
export function WhyNotBand8({ insights }: { insights: WeaknessInsight[] }) {
  if (!insights.length) return null;

  return (
    <Card className="border-primary/30 bg-primary/[0.03]">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <AlertTriangle className="size-4 text-primary" />
          Why Isn&rsquo;t This Band 8?
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          {insights.length === 1 ? "One thing" : `${insights.length} things`} currently holding this response back.
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        {insights.map((insight) => (
          <div key={insight.id} className="flex gap-3 rounded-md border border-border bg-card p-3">
            <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
              {insight.rank}
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h4 className="text-sm font-medium">{insight.title}</h4>
                <Badge variant="outline" className="text-[10px]">
                  {CRITERION_LABELS[insight.criterion] ?? insight.criterion}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">{insight.explanation}</p>
              {insight.examples.length > 0 && (
                <ul className="mt-1 list-inside list-disc space-y-0.5 text-xs text-muted-foreground">
                  {insight.examples.map((ex, i) => (
                    <li key={i} className="italic">
                      &ldquo;{ex}&rdquo;
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

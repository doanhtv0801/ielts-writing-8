import { ArrowDown, ArrowRight, ArrowUp, Sparkles } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BandProgressChart } from "@/components/features/analytics/band-progress-chart";
import { getBandHistory, getCriterionTrends, generateAIInsight } from "@/lib/repo/analytics";
import { milestoneForBand } from "@/data/band-milestones";
import { getDashboardData } from "@/lib/repo/profile";
import { formatBand } from "@/lib/utils";

export const metadata = { title: "Analytics" };

const CRITERION_LABELS: Record<string, string> = {
  task_response: "Task Response",
  coherence_cohesion: "Coherence & Cohesion",
  lexical_resource: "Lexical Resource",
  grammatical_range: "Grammatical Range & Accuracy",
};

export default async function AnalyticsPage() {
  const [history, trends, dashboard] = await Promise.all([getBandHistory(), getCriterionTrends(), getDashboardData()]);
  const insight = generateAIInsight(trends);
  const milestone = milestoneForBand(dashboard.currentBand);

  if (history.length === 0) {
    return (
      <div className="py-24 text-center text-sm text-muted-foreground">
        No writing history yet. Complete a few missions to unlock your progress analytics.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Progress Analytics</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          AI band estimates over time — real IELTS results may differ from these estimates.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Writing Band Over Time</CardTitle>
        </CardHeader>
        <CardContent>
          <BandProgressChart history={history} />
        </CardContent>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Criterion Trends</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {trends.map((t) => (
              <div key={t.criterion} className="flex items-center justify-between text-sm">
                <span>{CRITERION_LABELS[t.criterion] ?? t.criterion}</span>
                <span className="flex items-center gap-1.5 font-medium">
                  {formatBand(t.band)}
                  {t.trend === "up" && <ArrowUp className="size-3.5 text-success" />}
                  {t.trend === "down" && <ArrowDown className="size-3.5 text-destructive" />}
                  {t.trend === "flat" && <ArrowRight className="size-3.5 text-muted-foreground" />}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-primary/30 bg-primary/[0.03]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Sparkles className="size-4 text-primary" /> AI Insight
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">{insight}</CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">{milestone.label}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <p className="text-sm text-muted-foreground">{milestone.summary}</p>
          <ul className="list-inside list-disc space-y-1 text-sm text-muted-foreground">
            {milestone.toReachNext.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}

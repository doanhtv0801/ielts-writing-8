import Link from "next/link";
import { ArrowRight, Target } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { BandBadge } from "@/components/features/band-badge";
import { CriterionScoreCard } from "@/components/features/criterion-score-card";
import { getDashboardData } from "@/lib/repo/profile";
import { getMission } from "@/lib/repo/missions";
import { formatBand } from "@/lib/utils";

export const metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const dashboard = await getDashboardData();
  const nextMission = await getMission(dashboard.nextMissionNumber);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight">IELTS Writing 8.0</h1>
        <p className="text-sm text-muted-foreground">Your personal path to Band {formatBand(dashboard.targetBand)}.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="md:col-span-1">
          <CardContent className="flex items-center gap-4 pt-2">
            <BandBadge band={dashboard.currentBand} size="lg" />
            <div>
              <div className="text-xs text-muted-foreground">Current Estimated Band</div>
              <div className="flex items-center gap-1.5 text-sm">
                <Target className="size-3.5 text-gold" />
                Target: <span className="font-medium">Band {formatBand(dashboard.targetBand)}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="md:col-span-1">
          <CardContent className="flex flex-col gap-2 pt-2">
            <div className="flex items-baseline justify-between">
              <span className="text-xs text-muted-foreground">Mission Progress</span>
              <span className="text-sm font-medium">
                {dashboard.missionsCompleted} / {dashboard.totalMissions}
              </span>
            </div>
            <Progress value={(dashboard.missionsCompleted / dashboard.totalMissions) * 100} />
            <span className="text-xs text-muted-foreground">
              {Math.round((dashboard.missionsCompleted / dashboard.totalMissions) * 100)}% of the curriculum complete
            </span>
          </CardContent>
        </Card>

        <Card className="md:col-span-1">
          <CardContent className="flex flex-col gap-2 pt-2">
            <span className="text-xs text-muted-foreground">Current Streak</span>
            <div className="text-2xl font-semibold">{dashboard.currentStreak} days</div>
            <span className="text-xs text-muted-foreground">Best streak: {dashboard.bestStreak} days</span>
          </CardContent>
        </Card>
      </div>

      <div>
        <h2 className="mb-3 text-sm font-medium text-muted-foreground">IELTS Writing Criteria</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {dashboard.criteria.map((c) => (
            <CriterionScoreCard key={c.criterion} criterion={c.criterion} band={c.band} trend={c.trend} />
          ))}
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Continue your training</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-between gap-4">
            <div>
              <div className="text-sm font-medium">
                Mission {String(dashboard.nextMissionNumber).padStart(3, "0")}
                {nextMission ? `: ${nextMission.title}` : ""}
              </div>
              {nextMission && <p className="mt-1 text-sm text-muted-foreground">{nextMission.learningObjective}</p>}
            </div>
            <Button asChild>
              <Link href={`/missions/${dashboard.nextMissionNumber}`}>
                Continue <ArrowRight className="size-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="border-warning/40 bg-warning/5">
          <CardHeader>
            <CardTitle className="text-base">Today&rsquo;s Focus: {dashboard.todaysFocus.title}</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <p className="text-sm text-muted-foreground">{dashboard.todaysFocus.description}</p>
            <Button variant="outline" asChild className="self-start">
              <Link href="/errors">
                Practice My Weaknesses <ArrowRight className="size-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

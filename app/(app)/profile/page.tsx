import { CalendarDays, Flame, GraduationCap, Target } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { BandBadge } from "@/components/features/band-badge";
import { TargetBandSelector } from "@/components/features/settings/target-band-selector";
import { getCurrentProfile, getDashboardData } from "@/lib/repo/profile";
import { getTotalMissionCount } from "@/data/missions";
import { milestoneForBand } from "@/data/band-milestones";
import { formatDate } from "@/lib/utils";

export const metadata = { title: "Profile" };

export default async function ProfilePage() {
  const [profile, dashboard] = await Promise.all([getCurrentProfile(), getDashboardData()]);
  const totalMissions = getTotalMissionCount();
  const milestone = milestoneForBand(profile.currentEstimatedBand);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Profile</h1>
        <p className="mt-1 text-sm text-muted-foreground">Your learning identity, goal, and lifetime progress.</p>
      </div>

      <Card>
        <CardContent className="flex flex-wrap items-center gap-6 pt-2">
          <BandBadge band={profile.currentEstimatedBand} size="lg" />
          <div className="flex-1 space-y-1">
            <h2 className="text-lg font-semibold">{profile.fullName || "IELTS Learner"}</h2>
            <p className="text-sm text-muted-foreground">{profile.email}</p>
            <p className="text-xs text-muted-foreground">
              Member since {formatDate(profile.createdAt)}
            </p>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="flex items-center gap-3 pt-2">
            <GraduationCap className="size-5 text-primary" />
            <div>
              <div className="text-xl font-semibold tabular-nums">
                {dashboard.missionsCompleted}/{totalMissions}
              </div>
              <div className="text-xs text-muted-foreground">Missions completed</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 pt-2">
            <Flame className="size-5 text-warning-foreground" />
            <div>
              <div className="text-xl font-semibold tabular-nums">{dashboard.currentStreak} days</div>
              <div className="text-xs text-muted-foreground">Current streak (best: {dashboard.bestStreak})</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 pt-2">
            <Target className="size-5 text-success" />
            <div>
              <div className="text-xl font-semibold tabular-nums">{profile.targetBand.toFixed(1)}</div>
              <div className="text-xs text-muted-foreground">Target band</div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Target Band</CardTitle>
          <CardDescription>Used across your dashboard, progress charts, and mission recommendations.</CardDescription>
        </CardHeader>
        <CardContent>
          <TargetBandSelector initialBand={profile.targetBand} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Where You Are — {milestone.label}</CardTitle>
          <CardDescription>{milestone.summary}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          <p className="text-xs font-medium text-muted-foreground">To reach the next level:</p>
          <ul className="space-y-1.5 text-sm text-muted-foreground">
            {milestone.toReachNext.map((item, i) => (
              <li key={i} className="flex gap-2">
                <span className="text-primary">&bull;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <Separator className="my-3" />
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <CalendarDays className="size-3.5" />
            This estimate comes from your recent AI-evaluated attempts — always shown as an estimate, never an
            official IELTS score.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Lock } from "lucide-react";

import { getMission } from "@/lib/repo/missions";
import { getEssayByMission } from "@/lib/repo/essays";
import { getTotalMissionCount } from "@/data/missions";
import { MissionWorkspace } from "@/components/features/missions/mission-workspace";
import { Button } from "@/components/ui/button";

export async function generateMetadata(props: PageProps<"/missions/[number]">) {
  const { number } = await props.params;
  const mission = await getMission(Number(number));
  return { title: mission ? `Mission ${number}: ${mission.title}` : "Mission" };
}

export default async function MissionPage(props: PageProps<"/missions/[number]">) {
  const { number } = await props.params;
  const missionNumber = Number(number);
  const mission = await getMission(missionNumber);
  if (!mission) notFound();

  if (mission.status === "locked") {
    return (
      <div className="flex flex-col items-center gap-3 py-24 text-center">
        <Lock className="size-8 text-muted-foreground" />
        <h1 className="text-lg font-semibold">Mission {number} is locked</h1>
        <p className="max-w-sm text-sm text-muted-foreground">
          Complete the missions before this one to unlock it — the curriculum is designed to build skills in order.
        </p>
        <Button asChild variant="outline">
          <Link href="/missions">Back to Learning Path</Link>
        </Button>
      </div>
    );
  }

  const existingSubmission = await getEssayByMission(missionNumber);
  const totalMissions = getTotalMissionCount();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Link href="/missions" className="text-sm text-muted-foreground hover:text-foreground">
          &larr; Learning Path
        </Link>
        <div className="flex items-center gap-2">
          {missionNumber > 1 ? (
            <Button variant="ghost" size="icon" asChild>
              <Link href={`/missions/${missionNumber - 1}`} aria-label="Previous mission">
                <ChevronLeft className="size-4" />
              </Link>
            </Button>
          ) : (
            <Button variant="ghost" size="icon" disabled aria-label="Previous mission">
              <ChevronLeft className="size-4" />
            </Button>
          )}
          {missionNumber < totalMissions ? (
            <Button variant="ghost" size="icon" asChild>
              <Link href={`/missions/${missionNumber + 1}`} aria-label="Next mission">
                <ChevronRight className="size-4" />
              </Link>
            </Button>
          ) : (
            <Button variant="ghost" size="icon" disabled aria-label="Next mission">
              <ChevronRight className="size-4" />
            </Button>
          )}
        </div>
      </div>

      <div>
        <p className="text-sm font-medium text-primary">Mission {String(mission.number).padStart(3, "0")}</p>
        <h1 className="text-2xl font-semibold tracking-tight">{mission.title}</h1>
      </div>

      <MissionWorkspace mission={mission} initialSubmission={existingSubmission} />
    </div>
  );
}

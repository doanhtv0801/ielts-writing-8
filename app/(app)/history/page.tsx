import Link from "next/link";
import { History } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BandBadge } from "@/components/features/band-badge";
import { getWritingHistory } from "@/lib/repo/essays";
import { formatBand, formatDate } from "@/lib/utils";

export const metadata = { title: "Writing History" };

export default async function WritingHistoryPage() {
  const history = await getWritingHistory();

  if (!history.length) {
    return (
      <div className="flex flex-col items-center gap-3 py-24 text-center">
        <History className="size-8 text-muted-foreground" />
        <h1 className="text-lg font-semibold">No essays yet</h1>
        <p className="max-w-sm text-sm text-muted-foreground">
          Complete your first mission to start building your writing history.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">My Writing</h1>
        <p className="mt-1 text-sm text-muted-foreground">Every attempt is saved — nothing is ever overwritten.</p>
      </div>

      <div className="space-y-3">
        {history.map((essay) => {
          const latest = essay.versions[essay.versions.length - 1];
          const first = essay.versions[0];
          const improvement =
            latest?.evaluation && first?.evaluation ? latest.evaluation.overallBand - first.evaluation.overallBand : 0;

          return (
            <Link key={essay.id} href={`/history/${essay.id}`}>
              <Card className="transition-colors hover:border-primary/40">
                <CardContent className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">
                        {essay.missionNumber ? `Mission ${String(essay.missionNumber).padStart(3, "0")}` : "Free Practice"}
                      </span>
                      <Badge variant="outline" className="uppercase">
                        {essay.taskType}
                      </Badge>
                    </div>
                    <p className="max-w-lg truncate text-xs text-muted-foreground">{essay.prompt}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatDate(essay.createdAt)} &middot; {latest?.wordCount ?? 0} words &middot; {essay.versions.length}{" "}
                      attempt{essay.versions.length > 1 ? "s" : ""}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    {improvement !== 0 && (
                      <Badge variant={improvement > 0 ? "success" : "destructive"}>
                        {improvement > 0 ? "+" : ""}
                        {formatBand(improvement)}
                      </Badge>
                    )}
                    <BandBadge band={latest?.evaluation?.overallBand} />
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

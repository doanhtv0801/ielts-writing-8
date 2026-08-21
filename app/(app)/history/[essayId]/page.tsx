import Link from "next/link";
import { notFound } from "next/navigation";

import { EssayFeedback } from "@/components/features/feedback/essay-feedback";
import { AttemptComparison } from "@/components/features/feedback/attempt-comparison";
import { Card, CardContent } from "@/components/ui/card";
import { getEssayById } from "@/lib/repo/essays";
import { formatDate } from "@/lib/utils";

export default async function EssayDetailPage(props: PageProps<"/history/[essayId]">) {
  const { essayId } = await props.params;
  const essay = await getEssayById(essayId);
  if (!essay) notFound();

  const latest = essay.versions[essay.versions.length - 1];

  return (
    <div className="space-y-6">
      <Link href="/history" className="text-sm text-muted-foreground hover:text-foreground">
        &larr; Writing History
      </Link>

      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          {essay.missionNumber ? `Mission ${String(essay.missionNumber).padStart(3, "0")}` : "Free Practice"}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">{formatDate(essay.createdAt)}</p>
      </div>

      <Card>
        <CardContent className="pt-2">
          <p className="text-sm font-medium text-muted-foreground">Prompt</p>
          <p className="mt-1 text-sm leading-relaxed">{essay.prompt}</p>
        </CardContent>
      </Card>

      {essay.versions.length > 1 && <AttemptComparison versions={essay.versions} />}

      <div className="space-y-3">
        <h2 className="text-sm font-medium text-muted-foreground">Latest Attempt (Attempt {latest.attemptNumber})</h2>
        <Card>
          <CardContent className="pt-2 font-serif text-[15px] leading-relaxed whitespace-pre-wrap">
            {latest.content}
          </CardContent>
        </Card>
        {latest.evaluation && <EssayFeedback evaluation={latest.evaluation} />}
      </div>
    </div>
  );
}

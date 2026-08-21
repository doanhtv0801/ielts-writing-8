"use client";

import * as React from "react";
import { toast } from "sonner";

import { WritingEditor } from "@/components/features/writing/writing-editor";
import { EssayFeedback } from "@/components/features/feedback/essay-feedback";
import { AttemptComparison } from "@/components/features/feedback/attempt-comparison";
import { LessonContent } from "@/components/features/missions/lesson-content";
import { Task1Chart } from "@/components/features/missions/task1-chart";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { submitEssayAction } from "@/lib/actions/essays";
import { TASK1_CHART_SPECS } from "@/data/missions/task1-charts";
import type { EssaySubmission } from "@/types/domain";
import type { Mission } from "@/types/domain";

export function MissionWorkspace({
  mission,
  initialSubmission,
}: {
  mission: Mission;
  initialSubmission?: EssaySubmission;
}) {
  const [submission, setSubmission] = React.useState<EssaySubmission | undefined>(initialSubmission);
  const [submitting, setSubmitting] = React.useState(false);
  const [rewriteMode, setRewriteMode] = React.useState(false);

  const latestVersion = submission?.versions[submission.versions.length - 1];
  const chartSpec = mission.taskType === "task1" ? TASK1_CHART_SPECS[mission.number] : undefined;

  async function handleSubmit(content: string) {
    setSubmitting(true);
    try {
      const result = await submitEssayAction({
        missionNumber: mission.number,
        taskType: mission.taskType === "general" ? "task2" : mission.taskType,
        prompt: mission.question ?? "",
        content,
        missionLearningObjective: mission.learningObjective,
      });
      setSubmission(result.submission);
      setRewriteMode(false);
      toast.success(`Attempt ${result.evaluation.attemptNumber} evaluated — Band ${result.evaluation.overallBand}`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Evaluation failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const showEditor = !latestVersion || rewriteMode;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="outline" className="capitalize">
          {mission.difficulty}
        </Badge>
        <Badge variant="muted">{mission.estimatedMinutes} minutes</Badge>
        <Badge variant="secondary" className="capitalize">
          {mission.missionType.replace(/_/g, " ")}
        </Badge>
      </div>

      <LessonContent mission={mission} />

      {chartSpec && <Task1Chart spec={chartSpec} />}

      {mission.question && (
        <Card>
          <CardContent className="space-y-3 pt-2">
            <div>
              <h3 className="text-sm font-medium text-muted-foreground">Question</h3>
              <p className="mt-1 text-sm leading-relaxed">{mission.question}</p>
            </div>
            {mission.instructions && (
              <div>
                <h3 className="text-sm font-medium text-muted-foreground">Your Mission</h3>
                <p className="mt-1 text-sm leading-relaxed">{mission.instructions}</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {showEditor && (
        <WritingEditor
          storageKey={`mission-${mission.number}`}
          minWords={mission.minWords}
          maxWords={mission.maxWords}
          initialValue={rewriteMode ? latestVersion?.content : undefined}
          onSubmit={handleSubmit}
          submitting={submitting}
          submitLabel={rewriteMode ? "Submit Rewrite" : "Submit for Evaluation"}
        />
      )}

      {latestVersion?.evaluation && !showEditor && (
        <div className="space-y-4">
          <EssayFeedback evaluation={latestVersion.evaluation} />
          {submission && submission.versions.length > 1 && <AttemptComparison versions={submission.versions} />}
          <div className="flex justify-end">
            <Button variant="outline" onClick={() => setRewriteMode(true)}>
              Rewrite This Attempt
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

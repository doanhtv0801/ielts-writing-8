"use client";

import * as React from "react";
import { toast } from "sonner";

import { WritingEditor } from "@/components/features/writing/writing-editor";
import { EssayFeedback } from "@/components/features/feedback/essay-feedback";
import { AttemptComparison } from "@/components/features/feedback/attempt-comparison";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { submitEssayAction } from "@/lib/actions/essays";
import type { EssaySubmission, TaskType } from "@/types/domain";
import type { WritingPromptSeed } from "@/data/writing-prompts";

export function FreePracticeWorkspace({ prompt, taskType }: { prompt: WritingPromptSeed; taskType: TaskType }) {
  const [submission, setSubmission] = React.useState<EssaySubmission | undefined>();
  const [submitting, setSubmitting] = React.useState(false);
  const [rewriteMode, setRewriteMode] = React.useState(false);

  const latestVersion = submission?.versions[submission.versions.length - 1];
  const showEditor = !latestVersion || rewriteMode;

  async function handleSubmit(content: string) {
    setSubmitting(true);
    try {
      const result = await submitEssayAction({ taskType, prompt: prompt.prompt, content });
      setSubmission((prev) =>
        prev
          ? { ...prev, versions: [...prev.versions, result.submission.versions[0]] }
          : result.submission
      );
      setRewriteMode(false);
      toast.success(`Attempt evaluated — Band ${result.evaluation.overallBand}`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Evaluation failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="space-y-1 pt-2">
          <p className="text-xs font-medium text-muted-foreground">
            {taskType === "task1" ? "Task 1" : "Task 2"} &middot; {prompt.topic}
          </p>
          <p className="text-sm leading-relaxed">{prompt.prompt}</p>
        </CardContent>
      </Card>

      {showEditor && (
        <WritingEditor
          storageKey={`practice-${prompt.id}`}
          minWords={prompt.minWords}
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

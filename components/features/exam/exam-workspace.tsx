"use client";

import * as React from "react";
import { AlertTriangle, Clock, PlayCircle } from "lucide-react";
import { toast } from "sonner";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { BandBadge } from "@/components/features/band-badge";
import { CriterionScoreCard } from "@/components/features/criterion-score-card";
import { EssayFeedback } from "@/components/features/feedback/essay-feedback";
import { completeExamAction } from "@/lib/actions/exam";
import { cn } from "@/lib/utils";
import type { EssayEvaluation } from "@/types/domain";
import type { WritingPromptSeed } from "@/data/writing-prompts";

type Phase = "intro" | "task1" | "task2" | "submitting" | "results";

const TASK1_SECONDS = 20 * 60;
const TASK2_SECONDS = 40 * 60;

function formatClock(seconds: number) {
  const m = Math.floor(seconds / 60)
    .toString()
    .padStart(2, "0");
  const s = Math.floor(seconds % 60)
    .toString()
    .padStart(2, "0");
  return `${m}:${s}`;
}

export function ExamWorkspace({ task1, task2 }: { task1: WritingPromptSeed; task2: WritingPromptSeed }) {
  const [phase, setPhase] = React.useState<Phase>("intro");
  const [task1Essay, setTask1Essay] = React.useState("");
  const [task2Essay, setTask2Essay] = React.useState("");
  const [secondsLeft, setSecondsLeft] = React.useState(TASK1_SECONDS);
  const [startedAt, setStartedAt] = React.useState<string | null>(null);
  const [results, setResults] = React.useState<{ task1Evaluation: EssayEvaluation; task2Evaluation: EssayEvaluation; overallBand: number; criteria: { criterion: string; band: number }[] } | null>(null);

  const submitExam = React.useCallback(
    async (finalTask2Essay: string) => {
      setPhase("submitting");
      try {
        const result = await completeExamAction({
          startedAt: startedAt ?? new Date().toISOString(),
          task1Prompt: task1.prompt,
          task1Essay,
          task2Prompt: task2.prompt,
          task2Essay: finalTask2Essay,
        });
        setResults({
          task1Evaluation: result.task1Evaluation,
          task2Evaluation: result.task2Evaluation,
          overallBand: result.session.overallBand ?? 0,
          criteria: result.session.criteria ?? [],
        });
        setPhase("results");
      } catch (error) {
        toast.error(error instanceof Error ? error.message : "Evaluation failed. Please try again.");
        setPhase("task2");
      }
    },
    [startedAt, task1.prompt, task1Essay, task2.prompt]
  );

  const advanceToTask2 = React.useCallback(() => {
    setPhase("task2");
    setSecondsLeft(TASK2_SECONDS);
  }, []);

  React.useEffect(() => {
    if (phase !== "task1" && phase !== "task2") return;
    if (secondsLeft <= 0) {
      // Intentional: the exam clock driving an automatic phase transition
      // (time's up -> move on) is the state being synchronized here, not a
      // side effect of rendering — same pattern as the theme-toggle mount flag.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (phase === "task1") advanceToTask2();
      else void submitExam(task2Essay);
      return;
    }
    const interval = setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, secondsLeft]);

  if (phase === "intro") {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="size-5 text-primary" /> Exam Simulator
          </CardTitle>
          <CardDescription>
            A full, timed writing test: 20 minutes for Task 1, then 40 minutes for Task 2. Once you begin, there are no
            hints, no AI corrections, and no way to pause — exactly like the real exam. Full evaluation appears only
            after you submit Task 2.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-start gap-2 rounded-md border border-warning/40 bg-warning/10 p-3 text-sm text-warning-foreground">
            <AlertTriangle className="mt-0.5 size-4 shrink-0" />
            <p>Once the timer starts, it cannot be paused. Make sure you have 60 uninterrupted minutes.</p>
          </div>
          <Button
            size="lg"
            onClick={() => {
              setStartedAt(new Date().toISOString());
              setPhase("task1");
              setSecondsLeft(TASK1_SECONDS);
            }}
          >
            <PlayCircle className="mr-1 size-4" /> Start Exam
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (phase === "task1" || phase === "task2") {
    const isTask1 = phase === "task1";
    const totalSeconds = isTask1 ? TASK1_SECONDS : TASK2_SECONDS;
    const prompt = isTask1 ? task1 : task2;
    const essay = isTask1 ? task1Essay : task2Essay;
    const setEssay = isTask1 ? setTask1Essay : setTask2Essay;
    const wordCount = essay.trim() ? essay.trim().split(/\s+/).length : 0;
    const urgent = secondsLeft < 120;

    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between rounded-lg border border-border bg-card px-4 py-3">
          <div className="flex items-center gap-2">
            <Badge>{isTask1 ? "Task 1" : "Task 2"}</Badge>
            <span className="text-xs text-muted-foreground">{wordCount} words</span>
          </div>
          <div className={cn("flex items-center gap-1.5 font-mono text-lg tabular-nums", urgent && "text-destructive")}>
            <Clock className="size-4" />
            {formatClock(secondsLeft)}
          </div>
        </div>

        <Card>
          <CardContent className="pt-2">
            <p className="text-sm leading-relaxed">{prompt.prompt}</p>
          </CardContent>
        </Card>

        <Textarea
          value={essay}
          onChange={(e) => setEssay(e.target.value)}
          placeholder="Write your response here — no hints or corrections are available during the exam."
          className="min-h-[320px] resize-none font-serif text-[15px] leading-relaxed"
        />

        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>
            Recommended: {prompt.minWords}+ words in {Math.round(totalSeconds / 60)} minutes
          </span>
          <Button
            onClick={() => (isTask1 ? advanceToTask2() : void submitExam(essay))}
            disabled={wordCount === 0}
          >
            {isTask1 ? "Submit Task 1 & Continue" : "Finish Exam"}
          </Button>
        </div>
      </div>
    );
  }

  if (phase === "submitting") {
    return (
      <Card>
        <CardContent className="flex flex-col items-center gap-3 py-16 text-center">
          <div className="size-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          <p className="text-sm text-muted-foreground">Evaluating both tasks — this takes a moment...</p>
        </CardContent>
      </Card>
    );
  }

  if (phase === "results" && results) {
    return (
      <div className="space-y-6">
        <Card>
          <CardContent className="flex flex-wrap items-center gap-6 pt-2">
            <div className="flex items-center gap-4">
              <BandBadge band={results.overallBand} size="lg" />
              <div>
                <div className="text-xs text-muted-foreground">Overall AI Band Estimate</div>
                <p className="max-w-xs text-xs text-muted-foreground">
                  Average of Task 1 (Band {results.task1Evaluation.overallBand}) and Task 2 (Band{" "}
                  {results.task2Evaluation.overallBand}) — not an official IELTS score.
                </p>
              </div>
            </div>
            <div className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-4">
              {results.criteria.map((c) => (
                <CriterionScoreCard key={c.criterion} criterion={c.criterion as never} band={c.band} />
              ))}
            </div>
          </CardContent>
        </Card>

        <Separator />

        <div>
          <h2 className="mb-3 text-lg font-semibold">Task 1 Feedback</h2>
          <EssayFeedback evaluation={results.task1Evaluation} />
        </div>

        <Separator />

        <div>
          <h2 className="mb-3 text-lg font-semibold">Task 2 Feedback</h2>
          <EssayFeedback evaluation={results.task2Evaluation} />
        </div>
      </div>
    );
  }

  return null;
}

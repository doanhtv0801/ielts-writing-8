"use client";

import * as React from "react";
import { toast } from "sonner";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { completeOnboardingAction } from "@/lib/actions/profile";
import type { OnboardingAnswers } from "@/types/domain";

const CURRENT_BAND_OPTIONS: { value: OnboardingAnswers["currentBand"]; label: string }[] = [
  { value: "5.0-", label: "Below 5.5" },
  { value: "5.5", label: "5.5" },
  { value: "6.0", label: "6.0" },
  { value: "6.5", label: "6.5" },
  { value: "7.0", label: "7.0" },
  { value: "7.5+", label: "7.5+" },
  { value: "not_sure", label: "Not sure" },
];

const TARGET_BAND_OPTIONS: OnboardingAnswers["targetBand"][] = [6.5, 7.0, 7.5, 8.0];
const MINUTES_OPTIONS: OnboardingAnswers["minutesPerDay"][] = [15, 30, 45, 60];

function OptionGroup<T extends string | number>({
  options,
  value,
  onChange,
  renderLabel,
}: {
  options: T[];
  value: T | undefined;
  onChange: (v: T) => void;
  renderLabel: (v: T) => string;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <Button
          key={String(option)}
          type="button"
          variant={value === option ? "default" : "outline"}
          size="sm"
          onClick={() => onChange(option)}
        >
          {renderLabel(option)}
        </Button>
      ))}
    </div>
  );
}

export function OnboardingWizard() {
  const [currentBand, setCurrentBand] = React.useState<OnboardingAnswers["currentBand"]>();
  const [targetBand, setTargetBand] = React.useState<OnboardingAnswers["targetBand"]>();
  const [minutesPerDay, setMinutesPerDay] = React.useState<OnboardingAnswers["minutesPerDay"]>();
  const [examDate, setExamDate] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);

  const canSubmit = Boolean(currentBand && targetBand && minutesPerDay);

  async function handleSubmit() {
    if (!currentBand || !targetBand || !minutesPerDay) return;
    setSubmitting(true);
    try {
      await completeOnboardingAction({ currentBand, targetBand, minutesPerDay, examDate: examDate || undefined });
    } catch (error) {
      // completeOnboardingAction redirects on success, which surfaces as a
      // thrown NEXT_REDIRECT — only report genuine failures.
      if (error instanceof Error && !error.message.includes("NEXT_REDIRECT")) {
        toast.error(error.message);
        setSubmitting(false);
      }
    }
  }

  return (
    <div className="mx-auto w-full max-w-lg space-y-6">
      <div className="text-center">
        <h1 className="text-2xl font-semibold tracking-tight">Let&rsquo;s set up your path</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          A few quick questions so we can personalise your missions and daily focus.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Where are you now?</CardTitle>
          <CardDescription>Your best guess at your current IELTS Writing band.</CardDescription>
        </CardHeader>
        <CardContent>
          <OptionGroup
            options={CURRENT_BAND_OPTIONS.map((o) => o.value)}
            value={currentBand}
            onChange={setCurrentBand}
            renderLabel={(v) => CURRENT_BAND_OPTIONS.find((o) => o.value === v)?.label ?? v}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Where do you want to go?</CardTitle>
          <CardDescription>Your target band — this shapes what &ldquo;Band 8&rdquo; feedback looks like for you.</CardDescription>
        </CardHeader>
        <CardContent>
          <OptionGroup options={TARGET_BAND_OPTIONS} value={targetBand} onChange={setTargetBand} renderLabel={(v) => v.toFixed(1)} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm">How much time can you commit daily?</CardTitle>
          <CardDescription>We&rsquo;ll pace mission recommendations around this.</CardDescription>
        </CardHeader>
        <CardContent>
          <OptionGroup options={MINUTES_OPTIONS} value={minutesPerDay} onChange={setMinutesPerDay} renderLabel={(v) => `${v} min`} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Exam date (optional)</CardTitle>
          <CardDescription>If you have one booked, we can factor it into your pacing later.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-1.5">
            <Label htmlFor="examDate">Exam date</Label>
            <Input id="examDate" type="date" value={examDate} onChange={(e) => setExamDate(e.target.value)} className={cn("max-w-xs")} />
          </div>
        </CardContent>
      </Card>

      <Button size="lg" className="w-full" disabled={!canSubmit || submitting} onClick={handleSubmit}>
        {submitting ? "Setting up..." : "Start My Journey"}
        {!submitting && <ArrowRight className="ml-1 size-4" />}
      </Button>
    </div>
  );
}

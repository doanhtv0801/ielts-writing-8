"use client";

import * as React from "react";
import { CheckCircle2, XCircle } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { attemptExerciseAction } from "@/app/(app)/errors/actions";
import type { PersonalisedExercise } from "@/types/domain";

export function ExerciseList({ exercises }: { exercises: PersonalisedExercise[] }) {
  if (!exercises.length) {
    return (
      <p className="text-sm text-muted-foreground">
        No personalised exercises yet. Submit a few essays and this list will fill up with practice built
        from your own mistakes.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      {exercises.map((exercise) => (
        <ExerciseCard key={exercise.id} exercise={exercise} />
      ))}
    </div>
  );
}

function ExerciseCard({ exercise }: { exercise: PersonalisedExercise }) {
  const [selected, setSelected] = React.useState<number | null>(null);
  const [result, setResult] = React.useState<boolean | null>(null);

  async function handleSelect(index: number) {
    if (result !== null) return;
    setSelected(index);
    const res = await attemptExerciseAction(exercise.id, index);
    setResult(res?.isCorrect ?? index === exercise.correctIndex);
  }

  return (
    <Card>
      <CardContent className="space-y-3 pt-2">
        <p className="text-sm font-medium">{exercise.prompt}</p>
        <div className="grid gap-2 sm:grid-cols-2">
          {exercise.choices.map((choice, i) => {
            const isSelected = selected === i;
            const isCorrectChoice = result !== null && i === exercise.correctIndex;
            return (
              <button
                key={i}
                type="button"
                onClick={() => handleSelect(i)}
                disabled={result !== null}
                className={cn(
                  "flex items-center justify-between rounded-md border px-3 py-2 text-left text-sm transition-colors",
                  isSelected && result === false && "border-destructive bg-destructive/10",
                  isCorrectChoice && "border-success bg-success/10",
                  !isSelected && !isCorrectChoice && "border-border hover:bg-secondary"
                )}
              >
                {choice}
                {isSelected && result === false && <XCircle className="size-4 text-destructive" />}
                {isCorrectChoice && <CheckCircle2 className="size-4 text-success" />}
              </button>
            );
          })}
        </div>
        {result !== null && (
          <p className="text-xs text-muted-foreground">
            {result ? "Correct!" : "Not quite — the correct answer is highlighted above."} {exercise.explanation}
          </p>
        )}
      </CardContent>
    </Card>
  );
}

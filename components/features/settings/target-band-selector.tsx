"use client";

import * as React from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { updateTargetBandAction } from "@/lib/actions/profile";
import { cn } from "@/lib/utils";

const OPTIONS = [6.5, 7.0, 7.5, 8.0];

export function TargetBandSelector({ initialBand }: { initialBand: number }) {
  const [band, setBand] = React.useState(initialBand);
  const [pending, setPending] = React.useState(false);

  async function handleSelect(next: number) {
    setPending(true);
    const previous = band;
    setBand(next);
    try {
      const result = await updateTargetBandAction(next);
      if (result?.error) {
        setBand(previous);
        toast.error(result.error);
      } else {
        toast.success(`Target band updated to ${next.toFixed(1)}`);
      }
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="flex flex-wrap gap-2">
      {OPTIONS.map((option) => (
        <Button
          key={option}
          type="button"
          variant={option === band ? "default" : "outline"}
          size="sm"
          disabled={pending}
          onClick={() => handleSelect(option)}
          className={cn("min-w-16")}
        >
          {option.toFixed(1)}
        </Button>
      ))}
    </div>
  );
}

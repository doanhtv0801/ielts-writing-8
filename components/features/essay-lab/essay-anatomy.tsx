"use client";

import * as React from "react";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ESSAY_ANATOMY_EXAMPLE } from "@/data/essay-anatomy";

export function EssayAnatomy() {
  const [activeId, setActiveId] = React.useState<string | null>(ESSAY_ANATOMY_EXAMPLE.segments[0].id);
  const active = ESSAY_ANATOMY_EXAMPLE.segments.find((s) => s.id === activeId);

  return (
    <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
      <Card>
        <CardContent className="space-y-1.5 pt-3 leading-relaxed">
          <p className="mb-2 text-xs font-medium text-muted-foreground">{ESSAY_ANATOMY_EXAMPLE.title}</p>
          {ESSAY_ANATOMY_EXAMPLE.segments.map((segment) => (
            <button
              key={segment.id}
              type="button"
              onClick={() => setActiveId(segment.id)}
              className={cn(
                "mr-1 inline rounded px-1 py-0.5 text-left text-sm transition-colors",
                activeId === segment.id ? "bg-primary/15 text-primary" : "hover:bg-secondary"
              )}
            >
              {segment.text}
            </button>
          ))}
        </CardContent>
      </Card>

      <Card className="lg:sticky lg:top-20 lg:self-start">
        <CardContent className="space-y-2 pt-3">
          {active ? (
            <>
              <Badge>{active.label}</Badge>
              <p className="text-sm text-muted-foreground">{active.explanation}</p>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">Click any part of the essay to see its purpose.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

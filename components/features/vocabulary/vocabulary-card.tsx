"use client";

import * as React from "react";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import type { VocabularyItem } from "@/types/domain";

export function VocabularyCard({ item }: { item: VocabularyItem }) {
  const [open, setOpen] = React.useState(false);

  return (
    <Card className="cursor-pointer" onClick={() => setOpen((o) => !o)}>
      <CardContent className="space-y-2 pt-2">
        <div className="flex items-baseline justify-between">
          <div>
            <span className="text-sm font-semibold">{item.word}</span>
            <span className="ml-2 text-xs text-muted-foreground">{item.ipa}</span>
          </div>
          <Badge variant="outline" className="capitalize">
            {item.partOfSpeech}
          </Badge>
        </div>
        <p className="text-sm text-muted-foreground">{item.definition}</p>

        {open && (
          <div className="space-y-2 border-t border-border pt-2 text-sm">
            {item.collocations.length > 0 && (
              <div>
                <span className="font-medium">Collocations: </span>
                {item.collocations.join(" · ")}
              </div>
            )}
            <div>
              <span className="font-medium">IELTS example: </span>
              <span className="italic">{item.ieltsExample}</span>
            </div>
            {item.learnerExample && (
              <div>
                <span className="font-medium">Your example: </span>
                {item.learnerExample}
              </div>
            )}
          </div>
        )}

        <div className="flex items-center gap-2 pt-1">
          <Progress value={(item.masteryLevel / 5) * 100} className="h-1.5" />
          <span className="whitespace-nowrap text-[11px] text-muted-foreground">Mastery {item.masteryLevel}/5</span>
        </div>
      </CardContent>
    </Card>
  );
}

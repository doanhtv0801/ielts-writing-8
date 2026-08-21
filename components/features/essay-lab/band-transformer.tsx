"use client";

import * as React from "react";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BAND_TRANSFORMER_EXAMPLES } from "@/data/band-transformer-examples";

const CATEGORY_LABELS: Record<string, string> = {
  precision: "Precision",
  collocation: "Collocation",
  grammar: "Grammar",
  clarity: "Clarity",
  academic_tone: "Academic Tone",
  idea_development: "Idea Development",
};

export function BandTransformer() {
  const [exampleId, setExampleId] = React.useState(BAND_TRANSFORMER_EXAMPLES[0].id);
  const example = BAND_TRANSFORMER_EXAMPLES.find((e) => e.id === exampleId) ?? BAND_TRANSFORMER_EXAMPLES[0];

  return (
    <div className="space-y-4">
      <Select value={exampleId} onValueChange={setExampleId}>
        <SelectTrigger className="w-64">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {BAND_TRANSFORMER_EXAMPLES.map((e) => (
            <SelectItem key={e.id} value={e.id}>
              {e.topic}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <div className="grid gap-3">
        {[
          { band: "Band 6", text: example.band6 },
          { band: "Band 7", text: example.band7 },
          { band: "Band 8", text: example.band8 },
        ].map((row) => (
          <Card key={row.band}>
            <CardContent className="flex items-start gap-3 pt-2">
              <Badge variant={row.band === "Band 8" ? "gold" : "outline"} className="mt-0.5 shrink-0">
                {row.band}
              </Badge>
              <p className="text-sm leading-relaxed">{row.text}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-secondary/50">
        <CardContent className="space-y-2 pt-3">
          <h3 className="text-sm font-medium">Why the writing improved</h3>
          {example.why.map((w, i) => (
            <div key={i} className="flex gap-2 text-sm">
              <Badge variant="secondary" className="mt-0.5 shrink-0">
                {CATEGORY_LABELS[w.category]}
              </Badge>
              <p className="text-muted-foreground">{w.note}</p>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

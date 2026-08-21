"use client";

import * as React from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { addVocabularyAction } from "@/app/(app)/vocabulary/actions";
import { TOPICS } from "@/data/topics";
import type { VocabularyCatalogueItem } from "@/data/vocabulary-catalogue";

export function CatalogueBrowser({ catalogue }: { catalogue: VocabularyCatalogueItem[] }) {
  const [topic, setTopic] = React.useState<string>("all");
  const [pending, setPending] = React.useState<string | null>(null);

  const filtered = topic === "all" ? catalogue : catalogue.filter((v) => v.topicSlug === topic);

  async function handleAdd(word: string) {
    setPending(word);
    await addVocabularyAction(word);
    setPending(null);
    toast.success(`Added "${word}" to your Vocabulary Bank`);
  }

  return (
    <div className="space-y-3">
      <Select value={topic} onValueChange={setTopic}>
        <SelectTrigger className="w-56">
          <SelectValue placeholder="Filter by topic" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All topics</SelectItem>
          {TOPICS.map((t) => (
            <SelectItem key={t.slug} value={t.slug}>
              {t.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <div className="grid gap-3 sm:grid-cols-2">
        {filtered.map((item) => (
          <Card key={item.word}>
            <CardContent className="space-y-2 pt-2">
              <div className="flex items-baseline justify-between">
                <div>
                  <span className="text-sm font-semibold">{item.word}</span>
                  <span className="ml-2 text-xs text-muted-foreground">{item.ipa}</span>
                </div>
                <Button size="sm" variant="outline" disabled={pending === item.word} onClick={() => handleAdd(item.word)}>
                  Add to Vocabulary Bank
                </Button>
              </div>
              <p className="text-sm text-muted-foreground">{item.definition}</p>
              <p className="text-xs text-muted-foreground">
                <span className="font-medium">Collocations: </span>
                {item.collocations.join(" · ")}
              </p>
              <p className="text-xs italic text-muted-foreground">{item.ieltsExample}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

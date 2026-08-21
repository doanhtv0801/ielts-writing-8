"use client";

import * as React from "react";
import { Maximize2, Minimize2, Save } from "lucide-react";

import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function WritingEditor({
  storageKey,
  minWords,
  maxWords,
  initialValue = "",
  onSubmit,
  submitting,
  submitLabel = "Submit for Evaluation",
}: {
  storageKey: string;
  minWords?: number;
  maxWords?: number;
  initialValue?: string;
  onSubmit: (content: string) => void;
  submitting?: boolean;
  submitLabel?: string;
}) {
  const [content, setContent] = React.useState(initialValue);
  const [focusMode, setFocusMode] = React.useState(false);
  const [savedAt, setSavedAt] = React.useState<Date | null>(null);
  const draftKey = `ielts8-draft-${storageKey}`;

  React.useEffect(() => {
    if (initialValue) return;
    const saved = typeof window !== "undefined" ? window.localStorage.getItem(draftKey) : null;
    // Intentional: restoring a locally-saved draft on mount is a one-time
    // sync from an external system (localStorage), not a render side effect.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (saved) setContent(saved);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  React.useEffect(() => {
    const timeout = setTimeout(() => {
      if (typeof window !== "undefined" && content) {
        window.localStorage.setItem(draftKey, content);
        setSavedAt(new Date());
      }
    }, 800);
    return () => clearTimeout(timeout);
  }, [content, draftKey]);

  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;
  const belowMin = minWords ? wordCount < minWords : false;
  const aboveMax = maxWords ? wordCount > maxWords * 1.3 : false;

  return (
    <div
      className={cn(
        "flex flex-col gap-3 rounded-lg border border-border bg-card p-4",
        focusMode && "fixed inset-4 z-50 overflow-y-auto shadow-2xl lg:inset-10"
      )}
    >
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <div className="flex items-center gap-3">
          <span className={cn("font-medium", belowMin && "text-warning-foreground", aboveMax && "text-destructive")}>
            {wordCount} words
          </span>
          {(minWords || maxWords) && (
            <span>
              Recommended: {minWords ?? 0}
              {maxWords ? `–${maxWords}` : "+"} words
            </span>
          )}
          {savedAt && (
            <span className="flex items-center gap-1">
              <Save className="size-3" /> Draft saved
            </span>
          )}
        </div>
        <Button variant="ghost" size="icon" onClick={() => setFocusMode((f) => !f)} aria-label="Toggle focus mode">
          {focusMode ? <Minimize2 className="size-4" /> : <Maximize2 className="size-4" />}
        </Button>
      </div>

      <Textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Write your response here..."
        className={cn("min-h-[220px] resize-none font-serif text-[15px] leading-relaxed", focusMode && "min-h-[60vh]")}
      />

      <div className="flex items-center justify-between">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            if (typeof window !== "undefined") window.localStorage.setItem(draftKey, content);
            setSavedAt(new Date());
          }}
        >
          Save draft
        </Button>
        <Button onClick={() => onSubmit(content)} disabled={submitting || wordCount === 0}>
          {submitting ? "Evaluating..." : submitLabel}
        </Button>
      </div>
    </div>
  );
}

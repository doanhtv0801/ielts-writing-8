import { Card, CardContent } from "@/components/ui/card";
import type { Mission } from "@/types/domain";

export function LessonContent({ mission }: { mission: Mission }) {
  return (
    <div className="space-y-4">
      <div>
        <p className="text-xs font-medium text-primary">Today&rsquo;s Goal</p>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{mission.learningObjective}</p>
      </div>

      {mission.lessonContent.map((block, i) => {
        switch (block.type) {
          case "heading":
            return (
              <h3 key={i} className="text-sm font-semibold">
                {block.content}
              </h3>
            );
          case "paragraph":
            return (
              <p key={i} className="text-sm leading-relaxed text-foreground/90">
                {block.content}
              </p>
            );
          case "list":
            return (
              <div key={i} className="space-y-1.5">
                {block.content && <p className="text-sm text-foreground/90">{block.content}</p>}
                <ul className="list-inside list-disc space-y-1 text-sm text-muted-foreground">
                  {block.items?.map((item, j) => <li key={j}>{item}</li>)}
                </ul>
              </div>
            );
          case "example":
            return (
              <Card key={i} className="border-primary/20 bg-primary/[0.03] py-3">
                <CardContent className="px-4 text-sm italic leading-relaxed text-foreground/90">
                  {block.content}
                </CardContent>
              </Card>
            );
          case "callout":
            return (
              <Card key={i} className="border-gold/30 bg-gold/[0.06] py-3">
                <CardContent className="px-4 text-sm leading-relaxed text-foreground/90">
                  <span className="font-medium">Tip: </span>
                  {block.content}
                </CardContent>
              </Card>
            );
          case "comparison":
            return (
              <div key={i} className="space-y-2">
                {block.content && <p className="text-sm font-medium text-foreground/90">{block.content}</p>}
                <div className="grid gap-2 sm:grid-cols-2">
                  <div className="rounded-md border border-destructive/30 bg-destructive/5 p-3 text-sm">{block.before}</div>
                  <div className="rounded-md border border-success/30 bg-success/5 p-3 text-sm">{block.after}</div>
                </div>
              </div>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}

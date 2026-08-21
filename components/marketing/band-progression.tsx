import { BAND_MILESTONES } from "@/data/band-milestones";
import { cn } from "@/lib/utils";

export function BandProgression() {
  const shown = BAND_MILESTONES.filter((m) => m.band >= 5.5);

  return (
    <section id="bands" className="border-b border-border/60 bg-muted/20 py-20">
      <div className="mx-auto max-w-6xl px-4 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">From 5.5 to 8.0, one clear step at a time</h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Every band level has specific, learnable gaps — not a vague sense of &ldquo;better.&rdquo; We show you
            exactly what separates your current writing from the next level.
          </p>
        </div>

        <div className="mt-12 grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {shown.map((milestone, i) => (
            <div
              key={milestone.band}
              className={cn(
                "flex flex-col items-center gap-2 rounded-lg border border-border bg-card p-4 text-center transition-transform",
                i === shown.length - 1 && "border-gold/50 bg-gold/[0.06]"
              )}
            >
              <div
                className={cn(
                  "flex size-12 items-center justify-center rounded-full text-lg font-semibold",
                  i === shown.length - 1 ? "bg-gold/20 text-gold-foreground" : "bg-primary/10 text-primary"
                )}
              >
                {milestone.band.toFixed(1)}
              </div>
              <span className="text-xs font-medium text-muted-foreground">{milestone.label.split("—")[1]?.trim()}</span>
            </div>
          ))}
        </div>

        <p className="mx-auto mt-8 max-w-xl text-center text-xs text-muted-foreground">
          AI band estimates are always shown as estimates to guide your practice — never as an official IELTS score.
        </p>
      </div>
    </section>
  );
}

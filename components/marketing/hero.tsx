import Link from "next/link";
import { ArrowRight, Map as MapIcon, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function Hero({ demoMode }: { demoMode: boolean }) {
  return (
    <section className="relative overflow-hidden border-b border-border/60">
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-60"
        style={{
          background:
            "radial-gradient(600px circle at 20% 0%, color-mix(in oklch, var(--color-primary) 12%, transparent), transparent), radial-gradient(500px circle at 90% 20%, color-mix(in oklch, var(--color-gold) 14%, transparent), transparent)",
        }}
      />
      <div className="mx-auto flex max-w-6xl flex-col items-center px-4 py-20 text-center lg:px-8 lg:py-28">
        <Badge variant="gold" className="mb-6 gap-1.5">
          <Sparkles className="size-3.5" /> AI-guided academic writing practice
        </Badge>
        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">IELTS Writing 8.0</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground sm:text-xl">
          365 Missions to Master IELTS Academic Writing
        </p>
        <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground">
          A structured, AI-guided path from your current band to Band 8.0 — daily missions, a specialised AI
          examiner, a personal error bank, and deliberate rewrite practice. Not a sample essay library: a complete
          learning loop.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg" className="gap-1.5">
            <Link href={demoMode ? "/missions/1" : "/signup"}>
              Start Mission 001 <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="gap-1.5">
            <Link href="/missions">
              <MapIcon className="size-4" /> Explore Learning Path
            </Link>
          </Button>
        </div>
        {demoMode && (
          <p className="mt-4 text-xs text-muted-foreground">
            Running in demo mode with seeded sample data — no sign-up required to explore.
          </p>
        )}
      </div>
    </section>
  );
}

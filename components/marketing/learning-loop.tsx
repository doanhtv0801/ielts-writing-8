import { BookOpen, PenLine, Search, Lightbulb, Dumbbell, RotateCcw, Brain, Trophy } from "lucide-react";

const STEPS = [
  { icon: BookOpen, title: "Learn", detail: "A short, focused lesson teaches one specific skill before you write." },
  { icon: PenLine, title: "Write", detail: "You respond to a real Task 1 or Task 2 prompt in a distraction-free editor." },
  { icon: Search, title: "Analyse", detail: "Four specialised AI evaluators score Task Response, Coherence, Lexical Resource, and Grammar." },
  { icon: Lightbulb, title: "Understand", detail: "\"Why Isn't This Band 8?\" surfaces 1-3 prioritised insights — not an overwhelming list." },
  { icon: Dumbbell, title: "Practise", detail: "Exercises generated from your own errors, not generic drills." },
  { icon: RotateCcw, title: "Rewrite", detail: "Apply the feedback and submit again — every version is saved, never overwritten." },
  { icon: Brain, title: "Remember", detail: "Recurring mistakes join your personal Error Bank, tracked by frequency over time." },
  { icon: Trophy, title: "Master", detail: "Progress compounds across missions, visible in band-over-time analytics." },
];

export function LearningLoop() {
  return (
    <section id="learning-loop" className="border-b border-border/60 py-20">
      <div className="mx-auto max-w-6xl px-4 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">A learning loop, not a sample library</h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Reading model essays doesn&rsquo;t improve your writing. This eight-step loop repeats every mission until
            the gap between your writing and Band 8 keeps closing.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <div key={step.title} className="relative rounded-lg border border-border bg-card p-5">
              <span className="absolute right-4 top-4 text-xs font-medium text-muted-foreground/50">
                {String(i + 1).padStart(2, "0")}
              </span>
              <step.icon className="size-5 text-primary" />
              <h3 className="mt-3 text-sm font-semibold">{step.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{step.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

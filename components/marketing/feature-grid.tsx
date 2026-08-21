import { AlertCircle, BarChart2, FlaskConical, Library, ShieldCheck, Timer } from "lucide-react";

const FEATURES = [
  {
    icon: ShieldCheck,
    title: "Specialised AI Examiner",
    detail:
      "Not one generic prompt — separate evaluators for Task Response, Coherence & Cohesion, Lexical Resource, and Grammar, aggregated into a labelled band estimate.",
  },
  {
    icon: AlertCircle,
    title: "Personal Error Bank",
    detail:
      "Every mistake is categorised and tracked by frequency, so recurring patterns — not one-off slips — drive what you practise next.",
  },
  {
    icon: Library,
    title: "Vocabulary in Context",
    detail: "Every entry pairs a word with its collocation, a real sentence, and topic context — never an isolated word list.",
  },
  {
    icon: FlaskConical,
    title: "Band 6 → 8 Transformer",
    detail: "See exactly why a sentence improves between bands — precision and natural collocation, not just harder words.",
  },
  {
    icon: Timer,
    title: "Exam Simulator",
    detail: "A full, timed Task 1 + Task 2 session with zero hints or corrections — evaluation only after you submit.",
  },
  {
    icon: BarChart2,
    title: "Progress Analytics",
    detail: "Band-over-time and per-criterion trends, with AI-generated insights on what actually moved the needle.",
  },
];

export function FeatureGrid() {
  return (
    <section id="features" className="border-b border-border/60 bg-muted/20 py-20">
      <div className="mx-auto max-w-6xl px-4 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Everything a serious learner needs</h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Built around the four official IELTS Writing criteria, with nothing distracting from the work of getting
            better.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <div key={feature.title} className="rounded-lg border border-border bg-card p-5">
              <feature.icon className="size-5 text-primary" />
              <h3 className="mt-3 text-sm font-semibold">{feature.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{feature.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

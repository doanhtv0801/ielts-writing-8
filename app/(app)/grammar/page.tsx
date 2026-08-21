import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ErrorCard } from "@/components/features/errors/error-card";
import { getErrorBank } from "@/lib/repo/errors";

export const metadata = { title: "Grammar" };

const GRAMMAR_TIPS = [
  {
    title: "Articles (a / an / the)",
    tip: "Use \"a\"/\"an\" for one non-specific thing (by sound, not spelling), and \"the\" once something specific has already been introduced.",
  },
  {
    title: "Subject-Verb Agreement",
    tip: "Find the true subject of the verb, ignoring any phrase in between (\"The number of applicants... is rising\", not \"are rising\").",
  },
  {
    title: "Complex Sentences",
    tip: "A complex sentence has exactly one main clause and at least one subordinate clause — never combine two conjunctions for the same contrast (\"although... but\").",
  },
  {
    title: "Conditionals",
    tip: "Match your conditional clause and main clause forms: \"If governments invested more (past simple), outcomes would improve (would + base form).\"",
  },
];

export default async function GrammarPage() {
  const errors = await getErrorBank();
  const grammarErrors = errors.filter((e) => e.category !== "word_choice" && ["articles", "subject_verb_agreement", "verb_tense", "prepositions", "countable_uncountable", "sentence_fragments", "run_on_sentences", "relative_clauses", "conditionals", "complex_sentence_errors"].includes(e.category));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Grammar Training</h1>
        <p className="mt-1 text-sm text-muted-foreground">Reference rules plus the grammar patterns you personally need to fix.</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {GRAMMAR_TIPS.map((t) => (
          <Card key={t.title}>
            <CardHeader>
              <CardTitle className="text-sm">{t.title}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">{t.tip}</CardContent>
          </Card>
        ))}
      </div>

      <div className="space-y-3">
        <h2 className="text-sm font-medium text-muted-foreground">Your Recurring Grammar Errors</h2>
        {grammarErrors.length === 0 ? (
          <p className="text-sm text-muted-foreground">No grammar errors recorded yet — keep submitting missions.</p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {grammarErrors.map((e) => (
              <ErrorCard key={e.category} error={e} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

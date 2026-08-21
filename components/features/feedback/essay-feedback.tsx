import { CheckCircle2, Lightbulb, TrendingUp } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { BandBadge } from "@/components/features/band-badge";
import { CriterionScoreCard } from "@/components/features/criterion-score-card";
import { WhyNotBand8 } from "@/components/features/feedback/why-not-band8";
import { ERROR_CATEGORY_META, type EssayEvaluation } from "@/types/domain";

export function EssayFeedback({ evaluation }: { evaluation: EssayEvaluation }) {
  return (
    <div className="space-y-5">
      <Card>
        <CardContent className="flex flex-wrap items-center gap-6 pt-2">
          <div className="flex items-center gap-4">
            <BandBadge band={evaluation.overallBand} size="lg" />
            <div>
              <div className="text-xs text-muted-foreground">AI Band Estimate — Attempt {evaluation.attemptNumber}</div>
              <p className="max-w-xs text-xs text-muted-foreground">
                This is an estimate based on public IELTS assessment principles, not an official score.
              </p>
            </div>
          </div>
          <div className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-4">
            {evaluation.criteria.map((c) => (
              <CriterionScoreCard key={c.criterion} criterion={c.criterion} band={c.band} />
            ))}
          </div>
        </CardContent>
      </Card>

      <WhyNotBand8 insights={evaluation.whyNotBand8} />

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sm">
              <CheckCircle2 className="size-4 text-success" /> What You Did Well
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {evaluation.strengths.map((f) => (
              <p key={f.id} className="text-sm text-muted-foreground">
                {f.detail}
              </p>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sm">
              <TrendingUp className="size-4 text-destructive" /> What Is Holding You Back
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {evaluation.problems.map((f) => (
              <p key={f.id} className="text-sm text-muted-foreground">
                {f.detail}
              </p>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card className="border-gold/40 bg-gold/[0.06]">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-sm">
            <Lightbulb className="size-4 text-gold-foreground" /> Priority Fixes
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {evaluation.priorityFixes.map((f) => (
            <div key={f.id}>
              <div className="text-sm font-medium">{f.title}</div>
              <p className="text-sm text-muted-foreground">{f.detail}</p>
            </div>
          ))}
        </CardContent>
      </Card>

      {evaluation.sentenceFeedback.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Sentence-Level Feedback</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {evaluation.sentenceFeedback.map((s) => (
              <div key={s.id} className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <Badge variant="outline">{ERROR_CATEGORY_META[s.errorCategory]?.label ?? s.issue}</Badge>
                </div>
                <p className="text-sm">
                  <span className="rounded bg-destructive/10 px-1 text-destructive line-through">{s.original}</span>
                </p>
                <p className="text-sm">
                  <span className="rounded bg-success/10 px-1 text-success">{s.suggestion}</span>
                </p>
                <p className="text-xs text-muted-foreground">{s.explanation}</p>
                <Separator className="mt-2" />
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {evaluation.vocabularyFeedback.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Vocabulary Feedback</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {evaluation.vocabularyFeedback.map((v, i) => (
                <p key={i} className="text-sm text-muted-foreground">
                  {v}
                </p>
              ))}
            </CardContent>
          </Card>
        )}
        {evaluation.grammarFeedback.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Grammar Feedback</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {evaluation.grammarFeedback.map((v, i) => (
                <p key={i} className="text-sm text-muted-foreground">
                  {v}
                </p>
              ))}
            </CardContent>
          </Card>
        )}
      </div>

      {evaluation.betterExpressions.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Better Ways to Express Your Ideas</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {evaluation.betterExpressions.map((b, i) => (
              <div key={i} className="text-sm">
                <div className="text-muted-foreground line-through">{b.original}</div>
                <div className="font-medium text-foreground">{b.improved}</div>
                <div className="text-xs text-muted-foreground">{b.reason}</div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}

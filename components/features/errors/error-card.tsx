import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";
import { ERROR_CATEGORY_META, type UserErrorRecord } from "@/types/domain";

export function ErrorCard({ error }: { error: UserErrorRecord }) {
  const meta = ERROR_CATEGORY_META[error.category];
  const recurring = error.recentAttemptsTotal > 0 && error.recentAttemptsAffected / error.recentAttemptsTotal >= 0.5;

  return (
    <Card>
      <CardContent className="space-y-2 pt-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-medium">{meta?.label ?? error.category}</h3>
            <Badge variant="muted" className="capitalize">
              {meta?.group.replace(/_/g, " ")}
            </Badge>
          </div>
          <span className="text-sm font-semibold tabular-nums">{error.occurrences}</span>
        </div>
        {recurring && (
          <p className="text-xs text-warning-foreground">
            This has appeared in {error.recentAttemptsAffected} of your last {error.recentAttemptsTotal} attempts.
          </p>
        )}
        {error.examples[0] && (
          <div className="rounded-md border border-border bg-muted/40 p-2 text-xs">
            <p className="text-destructive line-through">{error.examples[0].original}</p>
            <p className="text-success">{error.examples[0].correction}</p>
            <p className="mt-1 text-muted-foreground">{error.examples[0].explanation}</p>
          </div>
        )}
        <p className="text-[11px] text-muted-foreground">Last seen {formatDate(error.lastSeenAt)}</p>
      </CardContent>
    </Card>
  );
}

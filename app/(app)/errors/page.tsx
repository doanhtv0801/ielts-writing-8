import { AlertCircle } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ErrorCard } from "@/components/features/errors/error-card";
import { ErrorFrequencyChart } from "@/components/features/errors/error-frequency-chart";
import { ExerciseList } from "@/components/features/errors/exercise-list";
import { getErrorBank } from "@/lib/repo/errors";
import { getPersonalisedExercises } from "@/lib/repo/exercises";

export const metadata = { title: "Error Bank" };

export default async function ErrorBankPage() {
  const [errors, exercises] = await Promise.all([getErrorBank(), getPersonalisedExercises()]);

  if (!errors.length) {
    return (
      <div className="flex flex-col items-center gap-3 py-24 text-center">
        <AlertCircle className="size-8 text-muted-foreground" />
        <h1 className="text-lg font-semibold">No errors recorded yet</h1>
        <p className="max-w-sm text-sm text-muted-foreground">
          Complete your first mission to start building your Personal Error Bank.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Personal Error Bank</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Every recurring mistake, tracked across your writing — and turned into practice.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Error Frequency</CardTitle>
        </CardHeader>
        <CardContent>
          <ErrorFrequencyChart errors={errors} />
        </CardContent>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="space-y-3">
          <h2 className="text-sm font-medium text-muted-foreground">All Recorded Errors</h2>
          {errors.map((error) => (
            <ErrorCard key={error.category} error={error} />
          ))}
        </div>
        <div className="space-y-3">
          <h2 className="text-sm font-medium text-muted-foreground">Practice From Your Mistakes</h2>
          <ExerciseList exercises={exercises} />
        </div>
      </div>
    </div>
  );
}

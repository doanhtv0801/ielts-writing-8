import { ExamWorkspace } from "@/components/features/exam/exam-workspace";
import { startNewExamPrompts } from "@/lib/repo/exam";

export const metadata = { title: "Exam Simulator" };

// A fresh random prompt pair per visit.
export const dynamic = "force-dynamic";

export default function ExamPage() {
  const { task1, task2 } = startNewExamPrompts();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Exam Simulator</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          A timed, full-length writing test — Task 1 and Task 2 back to back, evaluated only once you finish.
        </p>
      </div>

      <ExamWorkspace task1={task1} task2={task2} />
    </div>
  );
}

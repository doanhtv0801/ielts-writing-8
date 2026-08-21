import Link from "next/link";

import { FreePracticeWorkspace } from "@/components/features/writing/free-practice-workspace";
import { randomTask2Prompt } from "@/data/writing-prompts";

export const metadata = { title: "Task 2 Practice" };

// A fresh random prompt on every visit — force dynamic rendering so this
// route is never statically cached with a single baked-in prompt.
export const dynamic = "force-dynamic";

export default function Task2PracticePage() {
  const prompt = randomTask2Prompt();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Link href="/practice" className="text-sm text-muted-foreground hover:text-foreground">
          &larr; Writing Practice
        </Link>
        <Link href="/practice/task2" className="text-sm text-primary hover:underline">
          New prompt
        </Link>
      </div>

      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Task 2 Practice</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Develop a clear position with well-supported arguments. Aim for at least 250 words in about 40 minutes.
        </p>
      </div>

      <FreePracticeWorkspace prompt={prompt} taskType="task2" />
    </div>
  );
}

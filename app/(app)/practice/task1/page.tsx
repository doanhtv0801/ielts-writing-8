import Link from "next/link";

import { FreePracticeWorkspace } from "@/components/features/writing/free-practice-workspace";
import { randomTask1Prompt } from "@/data/writing-prompts";

export const metadata = { title: "Task 1 Practice" };

// A fresh random prompt on every visit — force dynamic rendering so this
// route is never statically cached with a single baked-in prompt.
export const dynamic = "force-dynamic";

export default function Task1PracticePage() {
  const prompt = randomTask1Prompt();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Link href="/practice" className="text-sm text-muted-foreground hover:text-foreground">
          &larr; Writing Practice
        </Link>
        <Link href="/practice/task1" className="text-sm text-primary hover:underline">
          New prompt
        </Link>
      </div>

      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Task 1 Practice</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Report the visual information accurately and objectively. Aim for at least 150 words in about 20 minutes.
        </p>
      </div>

      <FreePracticeWorkspace prompt={prompt} taskType="task1" />
    </div>
  );
}

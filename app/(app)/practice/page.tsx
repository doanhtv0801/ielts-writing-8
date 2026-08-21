import Link from "next/link";
import { FileText, BarChart2, Timer, ArrowRight } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Writing Practice" };

const PRACTICE_MODES = [
  {
    href: "/practice/task1",
    icon: FileText,
    title: "Task 1 Practice",
    description:
      "Describe a chart, graph, table, process, or map with a randomly selected prompt. Full AI evaluation on submission.",
    meta: "~20 minutes · 150+ words",
  },
  {
    href: "/practice/task2",
    icon: BarChart2,
    title: "Task 2 Practice",
    description:
      "Respond to an essay question with a randomly selected prompt covering opinion, discussion, and problem-solution styles.",
    meta: "~40 minutes · 250+ words",
  },
  {
    href: "/exam",
    icon: Timer,
    title: "Exam Simulator",
    description:
      "Sit a full, timed Task 1 + Task 2 session with no hints or corrections. Evaluation is revealed only after you submit both tasks.",
    meta: "60 minutes · both tasks",
  },
];

export default function PracticeHubPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Writing Practice</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Free practice outside the mission curriculum — pick a mode and get full AI feedback on submission.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PRACTICE_MODES.map((mode) => (
          <Card key={mode.href} className="flex flex-col">
            <CardHeader>
              <mode.icon className="size-5 text-primary" />
              <CardTitle className="mt-2">{mode.title}</CardTitle>
              <CardDescription>{mode.description}</CardDescription>
            </CardHeader>
            <CardContent className="mt-auto flex items-center justify-between pt-0">
              <span className="text-xs text-muted-foreground">{mode.meta}</span>
              <Button asChild size="sm" variant="ghost">
                <Link href={mode.href}>
                  Start <ArrowRight className="ml-1 size-3.5" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

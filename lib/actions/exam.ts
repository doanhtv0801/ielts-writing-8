"use server";

import { revalidatePath } from "next/cache";

import { completeExam, type CompleteExamParams } from "@/lib/repo/exam";

/** Finishes an exam session: runs full AI evaluation on both tasks at once, never mid-exam. */
export async function completeExamAction(params: CompleteExamParams) {
  const result = await completeExam(params);
  revalidatePath("/dashboard");
  revalidatePath("/errors");
  revalidatePath("/analytics");
  return result;
}

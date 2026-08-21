"use server";

import { revalidatePath } from "next/cache";

import { submitEssay, type SubmitEssayParams } from "@/lib/repo/essays";

/** Shared server action used by mission pages, free practice, and the exam simulator. */
export async function submitEssayAction(params: SubmitEssayParams) {
  const result = await submitEssay(params);

  if (params.missionNumber) {
    revalidatePath(`/missions/${params.missionNumber}`);
    revalidatePath("/missions");
  }
  revalidatePath("/dashboard");
  revalidatePath("/errors");
  revalidatePath("/history");

  return result;
}

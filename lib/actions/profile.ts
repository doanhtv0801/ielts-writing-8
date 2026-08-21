"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { completeOnboarding, updateFullName, updateTargetBand } from "@/lib/repo/profile";
import type { OnboardingAnswers } from "@/types/domain";

export async function updateTargetBandAction(targetBand: number) {
  if (![6.5, 7.0, 7.5, 8.0].includes(targetBand)) return { error: "Invalid target band." };
  await updateTargetBand(targetBand);
  revalidatePath("/profile");
  revalidatePath("/settings");
  revalidatePath("/dashboard");
  return { success: true };
}

export async function updateFullNameAction(formData: FormData) {
  const fullName = String(formData.get("fullName") ?? "").trim();
  if (!fullName) return { error: "Name cannot be empty." };
  await updateFullName(fullName);
  revalidatePath("/profile");
  revalidatePath("/settings");
  return { success: true };
}

export async function completeOnboardingAction(answers: OnboardingAnswers) {
  await completeOnboarding(answers);
  revalidatePath("/dashboard");
  redirect("/dashboard");
}

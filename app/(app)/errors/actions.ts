"use server";

import { attemptExercise } from "@/lib/repo/exercises";

export async function attemptExerciseAction(exerciseId: string, selectedIndex: number) {
  return attemptExercise(exerciseId, selectedIndex);
}

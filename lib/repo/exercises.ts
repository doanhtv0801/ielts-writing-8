import { isSupabaseConfigured } from "@/lib/env";
import { demoStore } from "@/lib/demo/store";
import type { PersonalisedExercise } from "@/types/domain";

export async function getPersonalisedExercises(): Promise<PersonalisedExercise[]> {
  if (!isSupabaseConfigured()) {
    return demoStore.exercises.sort((a, b) => a.timesAttempted - b.timesAttempted);
  }

  const { createSupabaseServerClient } = await import("@/lib/supabase/server");
  const supabase = await createSupabaseServerClient();
  const { data: authData } = await supabase.auth.getUser();
  if (!authData.user) return [];

  const { data } = await supabase
    .from("personalised_exercises")
    .select("*")
    .eq("user_id", authData.user.id)
    .order("priority", { ascending: false })
    .limit(20);

  return (data ?? []).map((row) => ({
    id: row.id,
    category: row.category,
    sourceOriginal: "",
    sourceCorrection: "",
    explanation: "",
    prompt: row.prompt,
    choices: row.choices as string[],
    correctIndex: row.correct_index,
    timesAttempted: 0,
    timesCorrect: 0,
  }));
}

export async function attemptExercise(
  exerciseId: string,
  selectedIndex: number
): Promise<{ isCorrect: boolean } | null> {
  if (!isSupabaseConfigured()) {
    const result = demoStore.recordExerciseAttempt(exerciseId, selectedIndex);
    return result ? { isCorrect: result.isCorrect } : null;
  }

  const { createSupabaseServerClient } = await import("@/lib/supabase/server");
  const supabase = await createSupabaseServerClient();
  const { data: authData } = await supabase.auth.getUser();
  if (!authData.user) return null;

  const { data: exercise } = await supabase
    .from("personalised_exercises")
    .select("correct_index")
    .eq("id", exerciseId)
    .single();
  if (!exercise) return null;

  const isCorrect = selectedIndex === exercise.correct_index;
  await supabase.from("exercise_attempts").insert({
    user_id: authData.user.id,
    exercise_id: exerciseId,
    selected_index: selectedIndex,
    is_correct: isCorrect,
  });

  return { isCorrect };
}

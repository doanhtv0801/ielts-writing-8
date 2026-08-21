"use server";

import { revalidatePath } from "next/cache";
import { addVocabularyFromCatalogue } from "@/lib/repo/vocabulary";

export async function addVocabularyAction(word: string) {
  await addVocabularyFromCatalogue(word);
  revalidatePath("/vocabulary");
}

import { isSupabaseConfigured } from "@/lib/env";
import { demoStore } from "@/lib/demo/store";
import { VOCABULARY_CATALOGUE, type VocabularyCatalogueItem } from "@/data/vocabulary-catalogue";
import type { VocabularyItem } from "@/types/domain";

export async function getUserVocabulary(): Promise<VocabularyItem[]> {
  if (!isSupabaseConfigured()) {
    return demoStore.vocabulary;
  }

  const { createSupabaseServerClient } = await import("@/lib/supabase/server");
  const supabase = await createSupabaseServerClient();
  const { data: authData } = await supabase.auth.getUser();
  if (!authData.user) return [];

  const { data } = await supabase
    .from("user_vocabulary")
    .select(
      "id, learner_example, mastery_level, next_review_at, added_at, vocabulary_items(word, ipa, part_of_speech, definition, synonyms, antonyms, collocations, ielts_example, topic_slug)"
    )
    .eq("user_id", authData.user.id);

  interface UserVocabularyRow {
    id: string;
    learner_example: string | null;
    mastery_level: VocabularyItem["masteryLevel"];
    next_review_at: string | null;
    added_at: string;
    vocabulary_items: {
      word: string;
      ipa: string | null;
      part_of_speech: string | null;
      definition: string;
      synonyms: string[] | null;
      antonyms: string[] | null;
      collocations: string[] | null;
      ielts_example: string | null;
      topic_slug: string | null;
    } | null;
  }

  return ((data ?? []) as unknown as UserVocabularyRow[]).map((row) => ({
    id: row.id,
    word: row.vocabulary_items?.word ?? "",
    ipa: row.vocabulary_items?.ipa ?? "",
    partOfSpeech: row.vocabulary_items?.part_of_speech ?? "",
    definition: row.vocabulary_items?.definition ?? "",
    synonyms: row.vocabulary_items?.synonyms ?? [],
    antonyms: row.vocabulary_items?.antonyms ?? [],
    collocations: row.vocabulary_items?.collocations ?? [],
    ieltsExample: row.vocabulary_items?.ielts_example ?? "",
    topic: row.vocabulary_items?.topic_slug ?? "",
    learnerExample: row.learner_example ?? undefined,
    masteryLevel: row.mastery_level,
    nextReviewAt: row.next_review_at ?? undefined,
    addedAt: row.added_at,
  }));
}

export function getVocabularyCatalogue(): VocabularyCatalogueItem[] {
  return VOCABULARY_CATALOGUE;
}

export async function addVocabularyFromCatalogue(word: string): Promise<void> {
  const catalogueItem = VOCABULARY_CATALOGUE.find((v) => v.word === word);
  if (!catalogueItem) return;

  if (!isSupabaseConfigured()) {
    demoStore.addVocabularyItem({
      id: `vocab-${Date.now()}`,
      word: catalogueItem.word,
      ipa: catalogueItem.ipa,
      partOfSpeech: catalogueItem.partOfSpeech,
      definition: catalogueItem.definition,
      synonyms: catalogueItem.synonyms,
      antonyms: catalogueItem.antonyms,
      collocations: catalogueItem.collocations,
      ieltsExample: catalogueItem.ieltsExample,
      topic: catalogueItem.topicSlug,
      masteryLevel: 0,
      addedAt: new Date().toISOString(),
    });
    return;
  }

  const { createSupabaseServerClient } = await import("@/lib/supabase/server");
  const supabase = await createSupabaseServerClient();
  const { data: authData } = await supabase.auth.getUser();
  if (!authData.user) return;

  const { data: vocabRow } = await supabase.from("vocabulary_items").select("id").eq("word", word).maybeSingle();
  if (!vocabRow) return;

  await supabase.from("user_vocabulary").upsert(
    { user_id: authData.user.id, vocabulary_item_id: vocabRow.id },
    { onConflict: "user_id,vocabulary_item_id" }
  );
}

export async function updateVocabularyMastery(id: string, masteryLevel: 0 | 1 | 2 | 3 | 4 | 5): Promise<void> {
  if (!isSupabaseConfigured()) {
    demoStore.updateVocabularyMastery(id, masteryLevel);
    return;
  }

  const { createSupabaseServerClient } = await import("@/lib/supabase/server");
  const supabase = await createSupabaseServerClient();
  await supabase.from("user_vocabulary").update({ mastery_level: masteryLevel }).eq("id", id);
}

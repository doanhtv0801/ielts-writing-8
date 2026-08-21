/**
 * Hand-maintained mirror of the SQL schema (supabase/migrations/0001_init.sql).
 *
 * In a live project, regenerate this with:
 *   npx supabase gen types typescript --project-id <id> > lib/supabase/types.ts
 * This hand-written version keeps the app type-safe before that's wired up.
 */
export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string | null;
          email: string;
          target_band: number;
          current_estimated_band: number;
          minutes_per_day: number;
          exam_date: string | null;
          onboarded: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["profiles"]["Row"]> & { id: string; email: string };
        Update: Partial<Database["public"]["Tables"]["profiles"]["Row"]>;
      };
      missions: {
        Row: {
          id: string;
          mission_number: number;
          title: string;
          phase: number;
          difficulty: string;
          estimated_minutes: number;
          task_type: string;
          ielts_criterion: string[];
          learning_objective: string;
          lesson_content: unknown;
          question: string | null;
          instructions: string | null;
          min_words: number | null;
          max_words: number | null;
          mission_type: string;
          unlock_requirement: number | null;
          is_published: boolean;
          has_full_content: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["missions"]["Row"]>;
        Update: Partial<Database["public"]["Tables"]["missions"]["Row"]>;
      };
      [table: string]: {
        Row: Record<string, unknown>;
        Insert: Record<string, unknown>;
        Update: Record<string, unknown>;
      };
    };
  };
}

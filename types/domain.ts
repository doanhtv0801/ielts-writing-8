/**
 * Core domain types shared across the app (UI components, repositories, AI pipeline).
 * These mirror the Postgres schema in supabase/migrations but are the shape the
 * application actually works with in memory — camelCase, with a few derived fields.
 */

export type TaskType = "task1" | "task2";

export type IeltsCriterionTask2 =
  | "task_response"
  | "coherence_cohesion"
  | "lexical_resource"
  | "grammatical_range";

export type IeltsCriterionTask1 =
  | "task_achievement"
  | "coherence_cohesion"
  | "lexical_resource"
  | "grammatical_range";

export type IeltsCriterion = IeltsCriterionTask2 | IeltsCriterionTask1;

export const TASK2_CRITERIA: { key: IeltsCriterionTask2; label: string; short: string }[] = [
  { key: "task_response", label: "Task Response", short: "TR" },
  { key: "coherence_cohesion", label: "Coherence & Cohesion", short: "CC" },
  { key: "lexical_resource", label: "Lexical Resource", short: "LR" },
  { key: "grammatical_range", label: "Grammatical Range & Accuracy", short: "GRA" },
];

export const TASK1_CRITERIA: { key: IeltsCriterionTask1; label: string; short: string }[] = [
  { key: "task_achievement", label: "Task Achievement", short: "TA" },
  { key: "coherence_cohesion", label: "Coherence & Cohesion", short: "CC" },
  { key: "lexical_resource", label: "Lexical Resource", short: "LR" },
  { key: "grammatical_range", label: "Grammatical Range & Accuracy", short: "GRA" },
];

export type MissionType =
  | "lesson"
  | "sentence"
  | "paraphrase"
  | "introduction"
  | "paragraph"
  | "full_essay"
  | "task1_report"
  | "grammar"
  | "vocabulary"
  | "rewrite"
  | "exam";

export type MissionDifficulty = "foundation" | "developing" | "proficient" | "advanced" | "mastery";

export interface MissionPhase {
  id: number;
  name: string;
  range: [number, number];
  description: string;
  focus: string;
}

export interface LessonBlock {
  type: "paragraph" | "heading" | "list" | "example" | "callout" | "comparison";
  content: string;
  items?: string[];
  before?: string;
  after?: string;
}

/**
 * A rendered visual for a Task 1 mission's described chart/diagram, keyed by
 * mission number in data/missions/task1-charts/. Rendered by
 * components/features/missions/task1-chart.tsx using Recharts for line/bar/pie,
 * and plain styled markup for table/process/map. Values are drawn directly from
 * (or, where the mission text says "invent plausible data," a representative
 * illustration of) the mission's question text.
 */
export type ChartSpec =
  | {
      kind: "line";
      unit?: string;
      categories: string[];
      series: { name: string; values: number[] }[];
    }
  | {
      kind: "bar";
      unit?: string;
      horizontal?: boolean;
      categories: string[];
      series: { name: string; values: number[] }[];
    }
  | {
      kind: "pie";
      charts: { title: string; data: { name: string; value: number }[] }[];
    }
  | {
      kind: "table";
      columns: string[];
      rows: (string | number)[][];
    }
  | {
      kind: "process";
      stages: string[];
    }
  | {
      kind: "map";
      beforeLabel: string;
      afterLabel: string;
      beforeItems: string[];
      afterItems: string[];
    }
  | {
      /** Two related charts shown side by side (e.g. a bar chart + a pie chart) for "mixed chart" missions. */
      kind: "mixed";
      items: { label: string; chart: Exclude<ChartSpec, { kind: "mixed" }> }[];
    };

export interface Mission {
  number: number;
  title: string;
  phase: number;
  difficulty: MissionDifficulty;
  estimatedMinutes: number;
  taskType: TaskType | "general";
  ieltsCriterion: IeltsCriterion[];
  missionType: MissionType;
  learningObjective: string;
  lessonContent: LessonBlock[];
  question?: string;
  instructions?: string;
  minWords?: number;
  maxWords?: number;
  unlockRequirement?: number;
  isPublished: boolean;
  hasFullContent: boolean;
}

export interface CriterionScore {
  criterion: IeltsCriterion;
  band: number;
  summary: string;
}

export interface FeedbackItem {
  id: string;
  category: "strength" | "problem" | "priority_fix";
  criterion: IeltsCriterion;
  title: string;
  detail: string;
  evidenceQuote?: string;
  impact: "high" | "medium" | "low";
}

export interface SentenceFeedback {
  id: string;
  original: string;
  issue: string;
  suggestion: string;
  explanation: string;
  errorCategory: ErrorCategoryKey;
}

export interface WeaknessInsight {
  id: string;
  title: string;
  explanation: string;
  criterion: IeltsCriterion;
  examples: string[];
  rank: number;
}

export interface EssayEvaluation {
  id: string;
  attemptNumber: number;
  overallBand: number;
  criteria: CriterionScore[];
  strengths: FeedbackItem[];
  problems: FeedbackItem[];
  priorityFixes: FeedbackItem[];
  sentenceFeedback: SentenceFeedback[];
  vocabularyFeedback: string[];
  grammarFeedback: string[];
  betterExpressions: { original: string; improved: string; reason: string }[];
  whyNotBand8: WeaknessInsight[];
  createdAt: string;
}

export interface EssayVersion {
  id: string;
  attemptNumber: number;
  content: string;
  wordCount: number;
  submittedAt: string;
  evaluation?: EssayEvaluation;
}

export interface EssaySubmission {
  id: string;
  missionNumber?: number;
  taskType: TaskType;
  prompt: string;
  versions: EssayVersion[];
  createdAt: string;
}

export type ErrorCategoryGroup = "grammar" | "vocabulary" | "coherence" | "task_response";

export type ErrorCategoryKey =
  | "articles"
  | "subject_verb_agreement"
  | "verb_tense"
  | "prepositions"
  | "countable_uncountable"
  | "sentence_fragments"
  | "run_on_sentences"
  | "relative_clauses"
  | "conditionals"
  | "complex_sentence_errors"
  | "word_choice"
  | "collocation"
  | "repetition"
  | "informal_language"
  | "unnatural_expression"
  | "wrong_word_form"
  | "linking_words"
  | "paragraph_structure"
  | "logical_progression"
  | "referencing"
  | "unclear_position"
  | "insufficient_development"
  | "irrelevant_example"
  | "incomplete_answer";

export const ERROR_CATEGORY_META: Record<
  ErrorCategoryKey,
  { label: string; group: ErrorCategoryGroup }
> = {
  articles: { label: "Articles", group: "grammar" },
  subject_verb_agreement: { label: "Subject–Verb Agreement", group: "grammar" },
  verb_tense: { label: "Verb Tense", group: "grammar" },
  prepositions: { label: "Prepositions", group: "grammar" },
  countable_uncountable: { label: "Countable / Uncountable Nouns", group: "grammar" },
  sentence_fragments: { label: "Sentence Fragments", group: "grammar" },
  run_on_sentences: { label: "Run-on Sentences", group: "grammar" },
  relative_clauses: { label: "Relative Clauses", group: "grammar" },
  conditionals: { label: "Conditionals", group: "grammar" },
  complex_sentence_errors: { label: "Complex Sentence Errors", group: "grammar" },
  word_choice: { label: "Word Choice", group: "vocabulary" },
  collocation: { label: "Collocations", group: "vocabulary" },
  repetition: { label: "Repetition", group: "vocabulary" },
  informal_language: { label: "Informal Language", group: "vocabulary" },
  unnatural_expression: { label: "Unnatural Expression", group: "vocabulary" },
  wrong_word_form: { label: "Wrong Word Form", group: "vocabulary" },
  linking_words: { label: "Linking Words", group: "coherence" },
  paragraph_structure: { label: "Paragraph Structure", group: "coherence" },
  logical_progression: { label: "Logical Progression", group: "coherence" },
  referencing: { label: "Referencing", group: "coherence" },
  unclear_position: { label: "Unclear Position", group: "task_response" },
  insufficient_development: { label: "Insufficient Development", group: "task_response" },
  irrelevant_example: { label: "Irrelevant Example", group: "task_response" },
  incomplete_answer: { label: "Incomplete Answer", group: "task_response" },
};

export interface UserErrorRecord {
  category: ErrorCategoryKey;
  occurrences: number;
  lastSeenAt: string;
  recentAttemptsAffected: number;
  recentAttemptsTotal: number;
  examples: { original: string; correction: string; explanation: string }[];
}

export interface PersonalisedExercise {
  id: string;
  category: ErrorCategoryKey;
  sourceOriginal: string;
  sourceCorrection: string;
  explanation: string;
  prompt: string;
  choices: string[];
  correctIndex: number;
  timesAttempted: number;
  timesCorrect: number;
}

export interface VocabularyItem {
  id: string;
  word: string;
  ipa: string;
  partOfSpeech: string;
  definition: string;
  synonyms: string[];
  antonyms: string[];
  collocations: string[];
  ieltsExample: string;
  topic: string;
  learnerExample?: string;
  masteryLevel: 0 | 1 | 2 | 3 | 4 | 5;
  nextReviewAt?: string;
  addedAt: string;
}

export interface CriterionSnapshot {
  criterion: IeltsCriterionTask2;
  band: number;
  trend: "up" | "down" | "flat";
}

export interface DashboardData {
  currentBand: number;
  targetBand: number;
  missionsCompleted: number;
  totalMissions: number;
  currentStreak: number;
  bestStreak: number;
  criteria: CriterionSnapshot[];
  nextMissionNumber: number;
  todaysFocus: {
    title: string;
    description: string;
    categories: ErrorCategoryKey[];
  };
}

export interface BandHistoryPoint {
  label: string;
  date: string;
  overall: number;
  task_response?: number;
  coherence_cohesion?: number;
  lexical_resource?: number;
  grammatical_range?: number;
}

export interface ExamSession {
  id: string;
  startedAt: string;
  completedAt?: string;
  task1Prompt: string;
  task2Prompt: string;
  task1Essay?: string;
  task2Essay?: string;
  overallBand?: number;
  task1Band?: number;
  task2Band?: number;
  criteria?: CriterionScore[];
}

export interface OnboardingAnswers {
  targetBand: 6.5 | 7.0 | 7.5 | 8.0;
  currentBand: "5.0-" | "5.5" | "6.0" | "6.5" | "7.0" | "7.5+" | "not_sure";
  examDate?: string;
  minutesPerDay: 15 | 30 | 45 | 60;
}

export interface Profile {
  id: string;
  fullName: string;
  email: string;
  targetBand: number;
  currentEstimatedBand: number;
  onboarded: boolean;
  createdAt: string;
}

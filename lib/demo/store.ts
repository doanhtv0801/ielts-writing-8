import type {
  EssayEvaluation,
  EssaySubmission,
  ExamSession,
  PersonalisedExercise,
  TaskType,
  UserErrorRecord,
  VocabularyItem,
} from "@/types/domain";
import {
  DEMO_AI_REQUESTS,
  DEMO_COMPLETED_MISSIONS,
  DEMO_ERROR_BANK,
  DEMO_ESSAY_SUBMISSIONS,
  DEMO_EXAM_SESSIONS,
  DEMO_PROFILE,
  DEMO_STREAK,
  DEMO_VOCABULARY,
} from "@/lib/demo/seed";

/**
 * In-memory, mutable demo "database". Module-level state persists for the
 * lifetime of the Node process running `next dev`/`next start` — enough for
 * a realistic single-session demo without any external database. Never
 * imported by client components; only server-side repo functions touch it.
 */
class DemoStore {
  profile = { ...DEMO_PROFILE };
  completedMissions = new Set<number>(DEMO_COMPLETED_MISSIONS);
  essaySubmissions: EssaySubmission[] = DEMO_ESSAY_SUBMISSIONS.map((e) => ({ ...e, versions: [...e.versions] }));
  errorBank: Map<string, UserErrorRecord> = new Map(DEMO_ERROR_BANK.map((e) => [e.category, { ...e }]));
  vocabulary: VocabularyItem[] = [...DEMO_VOCABULARY];
  exercises: PersonalisedExercise[] = [];
  streak = { ...DEMO_STREAK };
  examSessions = [...DEMO_EXAM_SESSIONS];
  aiRequests = [...DEMO_AI_REQUESTS];

  findEssayByMission(missionNumber: number): EssaySubmission | undefined {
    return this.essaySubmissions.find((e) => e.missionNumber === missionNumber);
  }

  recordEssayVersion(params: {
    missionNumber?: number;
    taskType: TaskType;
    prompt: string;
    content: string;
    evaluation: EssayEvaluation;
  }): EssaySubmission {
    let submission = params.missionNumber ? this.findEssayByMission(params.missionNumber) : undefined;

    if (!submission) {
      submission = {
        id: `essay-${Date.now()}`,
        missionNumber: params.missionNumber,
        taskType: params.taskType,
        prompt: params.prompt,
        versions: [],
        createdAt: new Date().toISOString(),
      };
      this.essaySubmissions.unshift(submission);
    }

    const attemptNumber = submission.versions.length + 1;
    submission.versions.push({
      id: `${submission.id}-v${attemptNumber}`,
      attemptNumber,
      content: params.content,
      wordCount: params.content.trim().split(/\s+/).filter(Boolean).length,
      submittedAt: new Date().toISOString(),
      evaluation: { ...params.evaluation, attemptNumber },
    });

    if (params.missionNumber) this.completedMissions.add(params.missionNumber);

    return submission;
  }

  recordErrorOccurrences(errors: { category: string; original: string; correction: string; explanation: string }[]) {
    for (const err of errors) {
      const existing = this.errorBank.get(err.category);
      if (existing) {
        existing.occurrences += 1;
        existing.lastSeenAt = new Date().toISOString();
        existing.examples = [{ original: err.original, correction: err.correction, explanation: err.explanation }, ...existing.examples].slice(0, 5);
      } else {
        this.errorBank.set(err.category, {
          category: err.category as UserErrorRecord["category"],
          occurrences: 1,
          lastSeenAt: new Date().toISOString(),
          recentAttemptsAffected: 1,
          recentAttemptsTotal: 1,
          examples: [{ original: err.original, correction: err.correction, explanation: err.explanation }],
        });
      }
    }
  }

  addExercises(exercises: PersonalisedExercise[]) {
    this.exercises.unshift(...exercises);
  }

  recordExerciseAttempt(exerciseId: string, selectedIndex: number) {
    const exercise = this.exercises.find((e) => e.id === exerciseId);
    if (!exercise) return null;
    exercise.timesAttempted += 1;
    const isCorrect = selectedIndex === exercise.correctIndex;
    if (isCorrect) exercise.timesCorrect += 1;
    return { isCorrect, exercise };
  }

  addVocabularyItem(item: VocabularyItem) {
    if (this.vocabulary.some((v) => v.word.toLowerCase() === item.word.toLowerCase())) return;
    this.vocabulary.unshift(item);
  }

  updateVocabularyMastery(id: string, masteryLevel: VocabularyItem["masteryLevel"]) {
    const item = this.vocabulary.find((v) => v.id === id);
    if (item) item.masteryLevel = masteryLevel;
  }

  recordExamSession(session: ExamSession) {
    this.examSessions.unshift(session);
    return session;
  }
}

export const demoStore = new DemoStore();

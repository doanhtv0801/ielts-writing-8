import type {
  BandHistoryPoint,
  EssaySubmission,
  ExamSession,
  Profile,
  UserErrorRecord,
  VocabularyItem,
} from "@/types/domain";
import type { AIRequestLogEntry } from "@/lib/ai/types";
import { VOCABULARY_CATALOGUE } from "@/data/vocabulary-catalogue";

/**
 * The seeded demo learner described in the product spec (section 40), used
 * whenever Supabase isn't configured so every screen has real, coherent
 * data to render instead of an empty state. All dates are relative to
 * `DEMO_TODAY` so the seed stays sensible regardless of when the app runs.
 */
export const DEMO_TODAY = new Date("2026-08-21T09:00:00Z");

function daysAgo(days: number): string {
  const d = new Date(DEMO_TODAY);
  d.setDate(d.getDate() - days);
  return d.toISOString();
}

function monthLabel(monthsAgo: number): { label: string; date: string } {
  const d = new Date(DEMO_TODAY);
  d.setMonth(d.getMonth() - monthsAgo);
  return { label: d.toLocaleDateString("en-US", { month: "short" }), date: d.toISOString() };
}

export const DEMO_PROFILE: Profile = {
  id: "demo-user",
  fullName: "Alex Nguyen",
  email: "demo@ieltswriting8.app",
  targetBand: 8.0,
  currentEstimatedBand: 6.5,
  onboarded: true,
  createdAt: daysAgo(140),
};

export const DEMO_COMPLETED_MISSIONS = Array.from({ length: 83 }, (_, i) => i + 1);
export const DEMO_NEXT_MISSION = 84;

export const DEMO_CRITERIA = {
  task_response: 7.0,
  coherence_cohesion: 7.0,
  lexical_resource: 6.5,
  grammatical_range: 6.0,
};

export const DEMO_STREAK = { current: 27, best: 34 };

export const DEMO_BAND_HISTORY: BandHistoryPoint[] = [5, 4, 3, 2, 1, 0].map((monthsAgo, idx) => {
  const { label, date } = monthLabel(monthsAgo);
  const overallSeries = [5.5, 6.0, 6.0, 6.5, 6.5, 6.5];
  const trSeries = [5.5, 6.0, 6.5, 6.5, 7.0, 7.0];
  const ccSeries = [5.5, 6.0, 6.0, 6.5, 7.0, 7.0];
  const lrSeries = [5.5, 5.5, 6.0, 6.0, 6.5, 6.5];
  const graSeries = [5.0, 5.5, 5.5, 6.0, 6.0, 6.0];
  return {
    label,
    date,
    overall: overallSeries[idx],
    task_response: trSeries[idx],
    coherence_cohesion: ccSeries[idx],
    lexical_resource: lrSeries[idx],
    grammatical_range: graSeries[idx],
  };
});

/** Mirrors the exact example numbers in the product spec (section 15). */
export const DEMO_ERROR_BANK: UserErrorRecord[] = [
  {
    category: "word_choice",
    occurrences: 31,
    lastSeenAt: daysAgo(1),
    recentAttemptsAffected: 6,
    recentAttemptsTotal: 10,
    examples: [
      {
        original: "Technology is very important for good life.",
        correction: "Technology is a crucial factor in improving quality of life.",
        explanation: '"Very important" and "good life" are generic; more precise vocabulary reads as more academic.',
      },
    ],
  },
  {
    category: "collocation",
    occurrences: 26,
    lastSeenAt: daysAgo(1),
    recentAttemptsAffected: 6,
    recentAttemptsTotal: 10,
    examples: [
      {
        original: "Education can make a big role in society.",
        correction: "Education can play a significant role in society.",
        explanation: '"Role" collocates with "play", not "make".',
      },
    ],
  },
  {
    category: "articles",
    occurrences: 23,
    lastSeenAt: daysAgo(2),
    recentAttemptsAffected: 7,
    recentAttemptsTotal: 10,
    examples: [
      {
        original: "This is a unique opportunity for a interesting career.",
        correction: "This is a unique opportunity for an interesting career.",
        explanation: '"Interesting" starts with a vowel sound, so it takes "an", not "a".',
      },
    ],
  },
  {
    category: "complex_sentence_errors",
    occurrences: 19,
    lastSeenAt: daysAgo(3),
    recentAttemptsAffected: 5,
    recentAttemptsTotal: 10,
    examples: [
      {
        original: "Although the policy is expensive but it will help many people.",
        correction: "Although the policy is expensive, it will help many people.",
        explanation: 'Do not use both "although" and "but" — choose one to signal the contrast.',
      },
    ],
  },
  {
    category: "subject_verb_agreement",
    occurrences: 17,
    lastSeenAt: daysAgo(4),
    recentAttemptsAffected: 4,
    recentAttemptsTotal: 10,
    examples: [
      {
        original: "The number of students who choose online courses is increase every year.",
        correction: "The number of students who choose online courses is increasing every year.",
        explanation: "Use the correct verb form after \"is\" — the present continuous, not the base form.",
      },
    ],
  },
  {
    category: "prepositions",
    occurrences: 15,
    lastSeenAt: daysAgo(5),
    recentAttemptsAffected: 4,
    recentAttemptsTotal: 10,
    examples: [
      {
        original: "The outcome depends of the resources available.",
        correction: "The outcome depends on the resources available.",
        explanation: '"Depend" is followed by "on", not "of".',
      },
    ],
  },
];

/** Curated to match the product spec's "primary weaknesses" example (section 40). */
export const DEMO_PRIMARY_WEAKNESSES = ["articles", "collocation", "complex_sentence_errors"] as const;

export const DEMO_ESSAY_SUBMISSIONS: EssaySubmission[] = [
  {
    id: "essay-mission-30",
    missionNumber: 30,
    taskType: "task2",
    prompt:
      "Some people believe that unpaid community service should be a compulsory part of high school programmes. Others believe students should be free to choose how they spend their free time. Discuss both views and give your own opinion.",
    createdAt: daysAgo(58),
    versions: [
      {
        id: "essay-mission-30-v1",
        attemptNumber: 1,
        wordCount: 261,
        submittedAt: daysAgo(58),
        content:
          "Nowadays, many schools are thinking to make community service compulsory for student. Some people think it is a good idea but other people think student should choose their own free time activity. In this essay I will discuss both view and give my opinion.\n\nOn the one hand, people who support compulsory service think it teach student about responsibility and helping others. For example, student who help at a elderly home can learn how to care about people. This experience is very important for their future life and can make they a better person in society.\n\nOn the other hand, other people think student already have too much homework and exam pressure, so free time should be free for them to choose. They think student can use this time for sport, hobby or rest, which is also important for mental health. Forcing student to do something they don't want might make they hate the activity instead of enjoy it.\n\nIn my opinion, I think compulsory community service is good but school should give student some choice about what type of service, so they still have some freedom. This way student can get the benefit of service and also enjoy their free time.\n\nIn conclusion, both view have some good point, but I believe a flexible compulsory system is the best solution for this problem.",
        evaluation: {
          id: "eval-mission-30-v1",
          attemptNumber: 1,
          overallBand: 6.0,
          createdAt: daysAgo(58),
          criteria: [
            { criterion: "task_response", band: 6.5, summary: "Both views are addressed and an opinion is given, but development is uneven." },
            { criterion: "coherence_cohesion", band: 6.0, summary: "Paragraphing is clear but linking is mechanical (\"On the one hand / On the other hand\")." },
            { criterion: "lexical_resource", band: 5.5, summary: "Vocabulary is adequate but repetitive and imprecise (\"good\", \"important\")." },
            { criterion: "grammatical_range", band: 6.0, summary: "A mix of sentence types attempted, but frequent subject-verb agreement and article errors." },
          ],
          strengths: [
            { id: "s1", category: "strength", criterion: "task_response", title: "Both views addressed", detail: "Both sides of the discussion are covered with a relevant point each.", impact: "medium" },
          ],
          problems: [
            { id: "p1", category: "problem", criterion: "grammatical_range", title: "Subject-verb agreement", detail: "\"Student\" is treated as both singular and plural inconsistently, and several verbs don't agree with their subject.", impact: "high" },
            { id: "p2", category: "problem", criterion: "lexical_resource", title: "Repetitive vocabulary", detail: "\"Important\" and \"good\" are repeated several times where more precise words would score higher.", impact: "medium" },
          ],
          priorityFixes: [
            { id: "f1", category: "priority_fix", criterion: "grammatical_range", title: "Fix subject-verb agreement", detail: "Decide whether you mean \"students\" (plural) or \"a student\" (singular) and keep verbs consistent with that choice throughout.", impact: "high" },
            { id: "f2", category: "priority_fix", criterion: "lexical_resource", title: "Replace generic vocabulary", detail: "Swap \"very important\" and \"good\" for more precise alternatives like \"valuable\" or \"beneficial\".", impact: "high" },
          ],
          sentenceFeedback: [
            {
              id: "sf1",
              original: "Some people think it is a good idea but other people think student should choose",
              issue: "Articles",
              suggestion: "...but other people think students should choose...",
              explanation: "\"Student\" here refers to students in general, so it needs the plural form without \"a\".",
              errorCategory: "articles",
            },
            {
              id: "sf2",
              original: "student who help at a elderly home",
              issue: "Articles",
              suggestion: "a student who helps at an elderly home",
              explanation: "\"Elderly\" starts with a vowel sound, so it takes \"an\", not \"a\".",
              errorCategory: "articles",
            },
          ],
          vocabularyFeedback: [
            "\"Good\", \"important\", and \"free time\" repeat often — vary with synonyms like \"valuable\", \"significant\", or \"personal time\".",
          ],
          grammarFeedback: [
            "\"Student\" switches between singular and plural without a consistent rule — decide once and stay consistent.",
            "\"Make they a better person\" should be \"make them a better person\" — object pronoun, not subject pronoun.",
          ],
          betterExpressions: [
            { original: "very important for their future life", improved: "valuable preparation for adult life", reason: "More precise and less generic." },
          ],
          whyNotBand8: [
            {
              id: "w1",
              title: "Grammatical accuracy is the biggest limit",
              explanation: "Frequent article and subject-verb agreement errors appear across nearly every paragraph, which caps the Grammatical Range score regardless of sentence variety attempted.",
              criterion: "grammatical_range",
              examples: ["make they a better person", "student who help at a elderly home"],
              rank: 1,
            },
            {
              id: "w2",
              title: "Development is present but generic",
              explanation: "Both body paragraphs make a relevant point but explain it in general terms rather than a specific, concrete example.",
              criterion: "task_response",
              examples: [],
              rank: 2,
            },
          ],
        },
      },
      {
        id: "essay-mission-30-v2",
        attemptNumber: 2,
        wordCount: 274,
        submittedAt: daysAgo(55),
        content:
          "An increasing number of schools are considering whether to make community service a compulsory part of the curriculum. While some support this policy, others believe students should be free to choose how they spend their own time. This essay will discuss both views before giving my own opinion.\n\nOn the one hand, supporters of compulsory service argue that it teaches students valuable lessons about responsibility and empathy. For instance, a student who volunteers at a care home for the elderly learns first-hand how to communicate with and support vulnerable people — a skill that textbooks alone cannot teach. This kind of experience can shape a more socially aware adult.\n\nOn the other hand, critics point out that students already face considerable pressure from homework and exams, so their remaining free time should be entirely their own. They argue that students can use this time for sport, hobbies, or simply rest, all of which support mental wellbeing. Forcing an unwilling student into a service role risks producing resentment rather than genuine civic engagement.\n\nIn my opinion, compulsory service is valuable, but schools should allow students some choice over the type of service they perform, striking a balance between structure and personal freedom.\n\nIn conclusion, although both views raise legitimate concerns, a flexible compulsory scheme — one that mandates participation but not the specific activity — offers the most reasonable solution.",
        evaluation: {
          id: "eval-mission-30-v2",
          attemptNumber: 2,
          overallBand: 6.5,
          createdAt: daysAgo(55),
          criteria: [
            { criterion: "task_response", band: 7.0, summary: "Both views are well developed with a specific example, and the opinion is clearly justified." },
            { criterion: "coherence_cohesion", band: 6.5, summary: "Improved variety in linking, though still leans on \"on the one hand/on the other hand\"." },
            { criterion: "lexical_resource", band: 6.5, summary: "More precise, varied vocabulary (\"vulnerable\", \"civic engagement\") with fewer repeated generic words." },
            { criterion: "grammatical_range", band: 6.0, summary: "Subject-verb agreement is now consistent; a few article and complex-sentence slips remain." },
          ],
          strengths: [
            { id: "s1", category: "strength", criterion: "task_response", title: "Specific example added", detail: "The care-home example is now concrete and clearly linked to the point about empathy.", impact: "high" },
            { id: "s2", category: "strength", criterion: "lexical_resource", title: "More precise vocabulary", detail: "\"Vulnerable\", \"civic engagement\", and \"resentment\" replace the earlier generic word choices.", impact: "medium" },
          ],
          problems: [
            { id: "p1", category: "problem", criterion: "grammatical_range", title: "Occasional complex sentence slip", detail: "One sentence combines \"although\" with a comma splice that slightly obscures the contrast.", impact: "medium" },
          ],
          priorityFixes: [
            { id: "f1", category: "priority_fix", criterion: "grammatical_range", title: "Tighten complex sentence accuracy", detail: "Re-read every sentence using \"although\" or \"while\" and check it has exactly one main clause and one subordinate clause.", impact: "medium" },
          ],
          sentenceFeedback: [
            {
              id: "sf1",
              original: "a student who volunteers at a care home for the elderly",
              issue: "Articles",
              suggestion: "(correct as written)",
              explanation: "This is now correctly formed — good improvement from the previous attempt.",
              errorCategory: "articles",
            },
          ],
          vocabularyFeedback: ["Vocabulary is now noticeably more precise and varied compared to Attempt 1."],
          grammarFeedback: ["Subject-verb agreement errors from Attempt 1 are no longer present."],
          betterExpressions: [],
          whyNotBand8: [
            {
              id: "w1",
              title: "Grammatical range is still the ceiling",
              explanation: "Complex sentences are attempted more ambitiously now, which is good, but accuracy under that complexity still slips occasionally.",
              criterion: "grammatical_range",
              examples: [],
              rank: 1,
            },
          ],
        },
      },
    ],
  },
];

export const DEMO_VOCABULARY: VocabularyItem[] = VOCABULARY_CATALOGUE.slice(0, 8).map((v, i) => ({
  id: `vocab-${i}`,
  word: v.word,
  ipa: v.ipa,
  partOfSpeech: v.partOfSpeech,
  definition: v.definition,
  synonyms: v.synonyms,
  antonyms: v.antonyms,
  collocations: v.collocations,
  ieltsExample: v.ieltsExample,
  topic: v.topicSlug,
  learnerExample: i === 0 ? "Getting enough sleep plays an important role in academic performance." : undefined,
  masteryLevel: ([3, 2, 4, 1, 0, 3, 2, 1] as const)[i] ?? 0,
  nextReviewAt: daysAgo(-((i % 5) + 1)),
  addedAt: daysAgo(20 + i * 3),
}));

export const DEMO_EXAM_SESSIONS: ExamSession[] = [
  {
    id: "exam-1",
    startedAt: daysAgo(30),
    completedAt: daysAgo(30),
    task1Prompt: "The line graph below shows internet usage rates in three countries between 2000 and 2020.",
    task2Prompt:
      "Some people believe social media has a positive effect on society, while others believe its effect is negative. Discuss both views and give your own opinion.",
    overallBand: 6.5,
    task1Band: 6.5,
    task2Band: 6.5,
    criteria: [
      { criterion: "task_response", band: 6.5, summary: "" },
      { criterion: "coherence_cohesion", band: 7.0, summary: "" },
      { criterion: "lexical_resource", band: 6.0, summary: "" },
      { criterion: "grammatical_range", band: 6.0, summary: "" },
    ],
  },
];

export const DEMO_AI_REQUESTS: (AIRequestLogEntry & { userId?: string; createdAt: string })[] = [];

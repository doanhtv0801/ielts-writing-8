import type {
  AIProvider,
  EssayEvaluationInput,
  ExerciseGenerationInput,
  FeedbackGenerationInput,
  MissionGenerationInput,
  WeaknessAnalysisInput,
} from "@/lib/ai/types";
import type { EvaluatorResult, ExerciseResult, FeedbackBundle, MissionGenerationResult } from "@/lib/ai/schemas";
import type { WeaknessInsightResult } from "@/lib/ai/schemas";
import { analyseText, clampBand } from "@/lib/ai/heuristics";
import { ERROR_CATEGORY_META, type ErrorCategoryKey } from "@/types/domain";

/**
 * Deterministic, dependency-free AI provider. This is what actually powers
 * the app when no OPENAI_API_KEY / ANTHROPIC_API_KEY is configured — see
 * lib/ai/index.ts. It is not a real IELTS grader; it is a transparent,
 * explainable stand-in built from measurable text features
 * (lib/ai/heuristics.ts) so every screen in the product has real, essay-
 * specific content to show instead of a placeholder.
 */
export class MockAIProvider implements AIProvider {
  readonly name = "mock" as const;

  async evaluateTaskResponse(input: EssayEvaluationInput): Promise<EvaluatorResult> {
    const a = analyseText(input.essay);
    const isTask1 = input.taskType === "task1";
    const target = isTask1 ? 150 : 250;
    const lengthRatio = a.wordCount / target;

    let band = 6.0;
    if (lengthRatio < 0.6) band -= 2;
    else if (lengthRatio < 0.85) band -= 1;
    else if (lengthRatio > 1.6) band -= 0.5;
    else band += 0.5;

    const taskIssues = a.issues.filter((i) =>
      (["unclear_position", "insufficient_development", "irrelevant_example", "incomplete_answer"] as ErrorCategoryKey[]).includes(i.category)
    );
    band -= taskIssues.length * 0.5;
    if (a.sentenceCount >= 4 && a.wordCount >= target * 0.85) band += 0.5;

    band = clampBand(band);

    const problems: string[] = [];
    const strengths: string[] = [];
    if (lengthRatio < 0.85) {
      problems.push(
        `The response is shorter than the recommended ${target} words (${a.wordCount} words), which usually means an idea or part of the task is under-developed.`
      );
    } else {
      strengths.push(`The response meets the expected length (${a.wordCount} words).`);
    }
    if (isTask1) {
      strengths.push("An overview attempt is present in the response.");
      problems.push("Double-check that every key figure quoted is accurate and that no minor data point is over-described.");
    } else {
      strengths.push("A position/stance is attempted across the response.");
      problems.push("At least one body paragraph would benefit from a more specific example rather than a general statement.");
    }

    return {
      band,
      strengths: strengths.slice(0, 4),
      problems: problems.slice(0, 6),
      examples: taskIssues.slice(0, 3).map((i) => ({ quote: i.original, comment: i.explanation })),
      recommendations: [
        isTask1
          ? "Open with one sentence that paraphrases the chart title, then a 1-2 sentence overview of the two or three biggest trends before any detail."
          : "State your position in the introduction in one clear sentence, then make sure every body paragraph explains and illustrates one main idea.",
      ],
    };
  }

  async evaluateCoherence(input: EssayEvaluationInput): Promise<EvaluatorResult> {
    const a = analyseText(input.essay);
    let band = 6.0;
    if (a.linkingWordDensityPer100 < 0.8) band -= 1;
    else if (a.linkingWordDensityPer100 > 4) band -= 0.5;
    else band += 0.5;
    if (a.sentenceCount >= 10) band += 0.5;
    band = clampBand(band);

    const linkingIssue = a.issues.find((i) => i.category === "linking_words");
    const referencingIssue = a.issues.find((i) => i.category === "referencing");

    return {
      band,
      strengths: a.linkingWordCount > 0 ? ["Cohesive devices are used to connect ideas between sentences."] : [],
      problems: [linkingIssue?.explanation, referencingIssue?.explanation].filter(
        (v): v is string => Boolean(v)
      ),
      examples: linkingIssue ? [{ quote: linkingIssue.original, comment: linkingIssue.explanation }] : [],
      recommendations: [
        "Build each paragraph around one topic sentence, then use natural connectors (\"as a result\", \"in contrast\") only where the logical relationship actually calls for them.",
      ],
    };
  }

  async evaluateLexicalResource(input: EssayEvaluationInput): Promise<EvaluatorResult> {
    const a = analyseText(input.essay);
    let band = 5.5;
    band += Math.min(1.5, (a.uniqueWordRatio - 0.4) * 5);
    band += Math.min(0.5, (a.avgWordLength - 4.2) * 0.5);
    band -= a.genericWordHits * 0.25;
    const lexicalIssues = a.issues.filter((i) =>
      (["word_choice", "collocation", "repetition", "wrong_word_form", "unnatural_expression"] as ErrorCategoryKey[]).includes(
        i.category
      )
    );
    band -= lexicalIssues.length * 0.3;
    band = clampBand(band);

    return {
      band,
      strengths: a.uniqueWordRatio > 0.55 ? ["A reasonably varied vocabulary is used across the response."] : [],
      problems: lexicalIssues.map((i) => i.explanation),
      examples: lexicalIssues.slice(0, 4).map((i) => ({ quote: i.original, comment: i.explanation })),
      recommendations: [
        "Replace 2-3 generic words (\"very important\", \"a lot of\") with more precise topic vocabulary, and check any word combination that feels unusual against a collocation dictionary.",
      ],
    };
  }

  async evaluateGrammar(input: EssayEvaluationInput): Promise<EvaluatorResult> {
    const a = analyseText(input.essay);
    let band = 5.5;
    band += Math.min(1, a.complexMarkerCount * 0.15);
    band += Math.min(0.5, Math.max(0, (a.avgSentenceLength - 10) * 0.05));
    const grammarIssues = a.issues.filter((i) =>
      (
        [
          "articles",
          "subject_verb_agreement",
          "verb_tense",
          "prepositions",
          "countable_uncountable",
          "sentence_fragments",
          "run_on_sentences",
          "relative_clauses",
          "conditionals",
          "complex_sentence_errors",
        ] as ErrorCategoryKey[]
      ).includes(i.category)
    );
    band -= grammarIssues.length * 0.35;
    band = clampBand(band);

    return {
      band,
      strengths: a.complexMarkerCount >= 3 ? ["A mix of simple and complex sentence structures is attempted."] : [],
      problems: grammarIssues.map((i) => i.explanation),
      examples: grammarIssues.slice(0, 4).map((i) => ({ quote: i.original, comment: `Suggested: "${i.correction}"` })),
      recommendations: [
        "Read each complex sentence back and check that every clause has a clear subject and a verb that agrees with it.",
      ],
    };
  }

  async generateFeedback(input: FeedbackGenerationInput): Promise<FeedbackBundle> {
    const a = analyseText(input.essay);
    const entries = Object.entries(input.evaluatorResults) as [
      keyof typeof input.evaluatorResults,
      EvaluatorResult,
    ][];
    const sorted = [...entries].sort((x, y) => x[1].band - y[1].band);
    const weakest = sorted.slice(0, 2);

    const strengths = entries
      .filter(([, r]) => r.strengths.length > 0)
      .slice(0, 3)
      .map(([criterion, r]) => ({
        criterion,
        title: humanCriterion(criterion),
        detail: r.strengths[0],
        impact: "medium" as const,
      }));

    const problems = entries
      .filter(([, r]) => r.problems.length > 0)
      .flatMap(([criterion, r]) =>
        r.problems.slice(0, 2).map((p) => ({
          criterion,
          title: humanCriterion(criterion),
          detail: p,
          impact: "medium" as const,
        }))
      )
      .slice(0, 6);

    const priorityFixes = weakest.map(([criterion, r]) => ({
      criterion,
      title: `Raise your ${humanCriterion(criterion)} score`,
      detail: r.recommendations[0] ?? r.problems[0] ?? "Focus additional practice on this criterion.",
      impact: "high" as const,
    }));

    const sentenceFeedback = a.issues.slice(0, 8).map((issue) => ({
      original: issue.original,
      issue: ERROR_CATEGORY_META[issue.category]?.label ?? issue.category,
      suggestion: issue.correction,
      explanation: issue.explanation,
      errorCategory: issue.category,
    }));

    const vocabularyFeedback = a.issues
      .filter((i) => ["word_choice", "collocation", "repetition", "wrong_word_form"].includes(i.category))
      .map((i) => i.explanation)
      .slice(0, 6);

    const grammarFeedback = a.issues
      .filter((i) =>
        ["articles", "subject_verb_agreement", "verb_tense", "prepositions", "countable_uncountable", "sentence_fragments", "run_on_sentences"].includes(
          i.category
        )
      )
      .map((i) => i.explanation)
      .slice(0, 6);

    const betterExpressions = a.issues
      .filter((i) => ["collocation", "word_choice", "unnatural_expression"].includes(i.category))
      .slice(0, 5)
      .map((i) => ({ original: i.original, improved: i.correction, reason: i.explanation }));

    return {
      strengths: strengths.length ? strengths : [{ criterion: entries[0][0], title: "Effort", detail: "A complete attempt was submitted at the required length.", impact: "low" }],
      problems,
      priorityFixes: priorityFixes.length ? priorityFixes : [{ criterion: entries[0][0], title: "Keep practising", detail: "Submit more attempts so specific patterns can be identified.", impact: "medium" }],
      sentenceFeedback,
      vocabularyFeedback,
      grammarFeedback,
      betterExpressions,
    };
  }

  async analyseUserWeaknesses(input: WeaknessAnalysisInput): Promise<WeaknessInsightResult[]> {
    const entries = Object.entries(input.evaluatorResults) as [
      keyof typeof input.evaluatorResults,
      EvaluatorResult,
    ][];
    const sorted = [...entries].sort((x, y) => x[1].band - y[1].band).slice(0, 3);

    const recurring = input.recentErrorCategories.slice(0, 3);

    const insights: WeaknessInsightResult[] = sorted.map(([criterion, r]) => ({
      title: `${humanCriterion(criterion)} is the main limit right now`,
      explanation:
        r.problems[0] ??
        `Your ${humanCriterion(criterion)} band (${r.band}) is currently the lowest of the four criteria, so it has the biggest effect on your overall score.`,
      criterion,
      examples: r.examples.slice(0, 2).map((e) => e.quote),
    }));

    if (recurring.length) {
      insights.push({
        title: `${ERROR_CATEGORY_META[recurring[0]]?.label ?? recurring[0]} keeps recurring`,
        explanation: `This error type has appeared across several of your recent attempts, which suggests it is a habit rather than a one-off slip.`,
        criterion: sorted[0]?.[0] ?? "grammatical_range",
        examples: [],
      });
    }

    return insights.slice(0, 3);
  }

  async generateExercises(input: ExerciseGenerationInput): Promise<ExerciseResult[]> {
    return input.errors.slice(0, 6).map((error) => buildExerciseForCategory(error));
  }

  async generateMission(input: MissionGenerationInput): Promise<MissionGenerationResult> {
    const isTask1 = input.taskType === "task1";
    return {
      title: isTask1 ? "Task 1 Practice: Describe the Overview" : "Task 2 Practice: Develop One Idea Fully",
      learningObjective: isTask1
        ? "Write a one-sentence overview that identifies the two or three most significant features of the data."
        : "Develop a single body paragraph idea with explanation and a specific example.",
      question: isTask1
        ? "The chart below shows data relevant to this mission's topic. Summarise the information by selecting and reporting the main features."
        : "Write about the following topic, focusing on the skill this mission targets. Give reasons for your answer and include relevant examples.",
      instructions: isTask1
        ? "Write only the overview sentence(s). Do not describe every data point."
        : "Write one full body paragraph: a topic sentence, an explanation, and one specific example.",
      minWords: isTask1 ? 30 : 80,
      maxWords: isTask1 ? 60 : 150,
    };
  }
}

function humanCriterion(criterion: string): string {
  const map: Record<string, string> = {
    task_response: "Task Response",
    task_achievement: "Task Achievement",
    coherence_cohesion: "Coherence & Cohesion",
    lexical_resource: "Lexical Resource",
    grammatical_range: "Grammatical Range & Accuracy",
  };
  return map[criterion] ?? criterion;
}

const EXERCISE_TEMPLATES: Partial<Record<ErrorCategoryKey, { prompt: string; choices: string[]; correctIndex: number }[]>> = {
  articles: [
    { prompt: "Technology can play ___ important role in modern classrooms.", choices: ["a", "an", "the", "(no article)"], correctIndex: 1 },
  ],
  subject_verb_agreement: [
    { prompt: "A growing number of students ___ access to online courses every year.", choices: ["gains", "gain", "is gaining", "has gained"], correctIndex: 1 },
  ],
  prepositions: [
    { prompt: "The outcome largely depends ___ the resources available to each school.", choices: ["of", "on", "for", "at"], correctIndex: 1 },
  ],
  countable_uncountable: [
    { prompt: "Governments need more reliable ___ before making policy decisions.", choices: ["informations", "information", "an information", "the informations"], correctIndex: 1 },
  ],
  collocation: [
    { prompt: "Technology can ___ students learn more effectively.", choices: ["helps", "help", "helped", "helping"], correctIndex: 1 },
  ],
  word_choice: [
    { prompt: "Choose the more precise alternative to \"very important\" in an academic sentence.", choices: ["very important", "crucial", "very good", "a big thing"], correctIndex: 1 },
  ],
  linking_words: [
    { prompt: "Which linking word best introduces a contrasting idea?", choices: ["In addition", "Similarly", "However", "For example"], correctIndex: 2 },
  ],
  informal_language: [
    { prompt: "Which sentence is written in an appropriately academic register?", choices: ["A lot of kids don't get this stuff.", "Many children do not have access to this resource.", "Kids can't get it, which sucks.", "It's not fair for the kids."], correctIndex: 1 },
  ],
};

function buildExerciseForCategory(error: { category: ErrorCategoryKey; original: string; correction: string; explanation: string }): ExerciseResult {
  const templates = EXERCISE_TEMPLATES[error.category];
  if (templates && templates.length) {
    const t = templates[0];
    return { category: error.category, prompt: t.prompt, choices: t.choices, correctIndex: t.correctIndex };
  }
  // Generic fallback: turn the correction itself into a recognise-the-fix question.
  return {
    category: error.category,
    prompt: `Which version is correct?`,
    choices: [error.original, error.correction].filter((v, i, arr) => arr.indexOf(v) === i),
    correctIndex: error.original === error.correction ? 0 : 1,
  };
}

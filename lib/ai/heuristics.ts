import type { ErrorCategoryKey } from "@/types/domain";

/**
 * Deterministic text analysis that powers the Mock AI provider
 * (lib/ai/providers/mock.ts). None of this is a real IELTS grading model —
 * it is a set of measurable, explainable heuristics (sentence variety,
 * lexical diversity, known error patterns) so the app is genuinely usable
 * end-to-end with zero API keys configured. Real grading happens once an
 * OpenAI or Anthropic key is set (see lib/ai/providers/openai.ts / anthropic.ts).
 */

export interface DetectedIssue {
  category: ErrorCategoryKey;
  original: string;
  correction: string;
  explanation: string;
}

export interface TextAnalysis {
  wordCount: number;
  sentenceCount: number;
  avgSentenceLength: number;
  uniqueWordRatio: number;
  avgWordLength: number;
  linkingWordCount: number;
  linkingWordDensityPer100: number;
  complexMarkerCount: number;
  genericWordHits: number;
  issues: DetectedIssue[];
  sentences: string[];
}

const LINKING_WORDS = [
  "however",
  "therefore",
  "furthermore",
  "moreover",
  "in addition",
  "for example",
  "for instance",
  "as a result",
  "consequently",
  "in contrast",
  "on the other hand",
  "in conclusion",
  "overall",
  "nevertheless",
  "in particular",
  "similarly",
  "meanwhile",
  "firstly",
  "secondly",
  "finally",
];

const COMPLEX_MARKERS = [
  "because",
  "although",
  "while",
  "whereas",
  "which",
  "who",
  "that",
  "if",
  "when",
  "unless",
  "despite",
  "even though",
  "so that",
  "in order to",
];

const GENERIC_WORDS = [
  "very good",
  "very important",
  "very bad",
  "many things",
  "a lot of",
  "good for",
  "bad for",
  "nice",
  "stuff",
  "things",
];

const INFORMAL_PATTERNS: RegExp[] = [
  /\bdon't\b/i,
  /\bcan't\b/i,
  /\bwon't\b/i,
  /\bisn't\b/i,
  /\bit's\b/i,
  /\bI'm\b/,
  /\bkids\b/i,
  /\bguys\b/i,
  /\ba lot\b/i,
  /\bgonna\b/i,
];

const COLLOCATION_ERRORS: { pattern: RegExp; correction: string; explanation: string }[] = [
  {
    pattern: /\bmake a role\b/i,
    correction: "play a role",
    explanation: '"Role" collocates with "play", not "make".',
  },
  {
    pattern: /\bdo a mistake\b/i,
    correction: "make a mistake",
    explanation: '"Mistake" collocates with "make", not "do".',
  },
  {
    pattern: /\bpay attention on\b/i,
    correction: "pay attention to",
    explanation: '"Pay attention" is followed by "to", not "on".',
  },
  {
    pattern: /\bincrease the amount of people\b/i,
    correction: "increase the number of people",
    explanation: '"People" is countable, so use "number of", not "amount of".',
  },
  {
    pattern: /\bdepend of\b/i,
    correction: "depend on",
    explanation: '"Depend" is followed by "on", not "of".',
  },
  {
    pattern: /\bconsist on\b/i,
    correction: "consist of",
    explanation: '"Consist" is followed by "of", not "on".',
  },
  {
    pattern: /\bresponsible of\b/i,
    correction: "responsible for",
    explanation: '"Responsible" is followed by "for", not "of".',
  },
];

const UNCOUNTABLE_PLURAL_ERRORS: { pattern: RegExp; correction: string }[] = [
  { pattern: /\binformations\b/i, correction: "information" },
  { pattern: /\badvices\b/i, correction: "advice" },
  { pattern: /\bknowledges\b/i, correction: "knowledge" },
  { pattern: /\bequipments\b/i, correction: "equipment" },
  { pattern: /\bresearches\b/i, correction: "research" },
];

const ARTICLE_EXCEPTIONS = new Set([
  "university",
  "unique",
  "european",
  "used",
  "user",
  "united",
  "one",
  "once",
]);

function splitSentences(text: string): string[] {
  return text
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

function countOccurrences(text: string, needle: string): number {
  return (text.toLowerCase().match(new RegExp(escapeRegExp(needle), "g")) || []).length;
}

function escapeRegExp(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function analyseText(essay: string): TextAnalysis {
  const cleaned = essay.trim();
  const words = cleaned.split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const sentences = splitSentences(cleaned);
  const sentenceCount = Math.max(sentences.length, 1);
  const avgSentenceLength = wordCount / sentenceCount;

  const lowerWords = words.map((w) => w.toLowerCase().replace(/[^a-z']/g, "")).filter(Boolean);
  const uniqueWords = new Set(lowerWords);
  const uniqueWordRatio = lowerWords.length ? uniqueWords.size / lowerWords.length : 0;
  const avgWordLength = lowerWords.length
    ? lowerWords.reduce((sum, w) => sum + w.length, 0) / lowerWords.length
    : 0;

  const lowerText = cleaned.toLowerCase();
  const linkingWordCount = LINKING_WORDS.reduce((sum, lw) => sum + countOccurrences(lowerText, lw), 0);
  const linkingWordDensityPer100 = wordCount ? (linkingWordCount / wordCount) * 100 : 0;
  const complexMarkerCount = COMPLEX_MARKERS.reduce(
    (sum, m) => sum + countOccurrences(lowerText, m),
    0
  );
  const genericWordHits = GENERIC_WORDS.reduce((sum, g) => sum + countOccurrences(lowerText, g), 0);

  const issues: DetectedIssue[] = [];

  // Articles: "a" + vowel-initial word (excluding common exceptions), and
  // "an" + consonant-initial word.
  const aVowelMatches = cleaned.match(/\ba [aeiouAEIOU]\w*/g) || [];
  for (const m of aVowelMatches.slice(0, 3)) {
    const word = m.split(" ")[1]?.toLowerCase() ?? "";
    if (ARTICLE_EXCEPTIONS.has(word)) continue;
    issues.push({
      category: "articles",
      original: m,
      correction: `an ${word}`,
      explanation: `"${word}" starts with a vowel sound, so it takes "an", not "a".`,
    });
  }
  const anConsonantMatches = cleaned.match(/\ban [b-df-hj-np-tv-z]\w*/gi) || [];
  for (const m of anConsonantMatches.slice(0, 3)) {
    const word = m.split(" ")[1]?.toLowerCase() ?? "";
    if (ARTICLE_EXCEPTIONS.has(word)) continue;
    issues.push({
      category: "articles",
      original: m,
      correction: `a ${word}`,
      explanation: `"${word}" starts with a consonant sound, so it takes "a", not "an".`,
    });
  }

  // Subject-verb agreement (a few common ESL patterns).
  const svaPatterns: { pattern: RegExp; fix: (m: string) => string }[] = [
    { pattern: /\bpeople is\b/gi, fix: () => "people are" },
    { pattern: /\bthey (was|has)\b/gi, fix: (m) => m.replace(/was|has/i, (w) => (w.toLowerCase() === "was" ? "were" : "have")) },
    { pattern: /\b(he|she|it) (don't|are|were|have)\b/gi, fix: (m) => m.replace(/don't|are|were|have/i, (w) => {
      const map: Record<string, string> = { "don't": "doesn't", are: "is", were: "was", have: "has" };
      return map[w.toLowerCase()] ?? w;
    }) },
  ];
  for (const { pattern, fix } of svaPatterns) {
    const matches = cleaned.match(pattern) || [];
    for (const m of matches.slice(0, 2)) {
      issues.push({
        category: "subject_verb_agreement",
        original: m,
        correction: fix(m),
        explanation: "The verb form must agree with its subject in number.",
      });
    }
  }

  // Countable/uncountable plural errors.
  for (const { pattern, correction } of UNCOUNTABLE_PLURAL_ERRORS) {
    const match = cleaned.match(pattern);
    if (match) {
      issues.push({
        category: "countable_uncountable",
        original: match[0],
        correction,
        explanation: `"${correction}" is uncountable in English and has no plural form.`,
      });
    }
  }

  // Preposition / collocation errors.
  for (const { pattern, correction, explanation } of COLLOCATION_ERRORS) {
    const match = cleaned.match(pattern);
    if (match) {
      issues.push({
        category: pattern.source.includes("of") || pattern.source.includes("on") ? "prepositions" : "collocation",
        original: match[0],
        correction,
        explanation,
      });
    }
  }

  // Informal language.
  for (const pattern of INFORMAL_PATTERNS) {
    const match = cleaned.match(pattern);
    if (match) {
      issues.push({
        category: "informal_language",
        original: match[0],
        correction: expandContraction(match[0]),
        explanation: "Academic writing avoids contractions and spoken-register words.",
      });
      break; // one example is enough to illustrate the pattern
    }
  }

  // Repetition: any content word (5+ letters) used 4 or more times.
  const freq = new Map<string, number>();
  for (const w of lowerWords) {
    if (w.length >= 5) freq.set(w, (freq.get(w) ?? 0) + 1);
  }
  const repeated = [...freq.entries()].filter(([, count]) => count >= 4).sort((a, b) => b[1] - a[1])[0];
  if (repeated) {
    issues.push({
      category: "repetition",
      original: repeated[0],
      correction: `${repeated[0]} (used ${repeated[1]} times — vary with a synonym or paraphrase)`,
      explanation: "Repeating the same content word reduces the lexical resource score.",
    });
  }

  // Run-on sentence: any sentence over 42 words.
  const longSentence = sentences.find((s) => s.split(/\s+/).length > 42);
  if (longSentence) {
    issues.push({
      category: "run_on_sentences",
      original: `${longSentence.slice(0, 80)}...`,
      correction: "Split this into two or three sentences at natural clause boundaries.",
      explanation: "A single sentence this long is hard to follow and often loses grammatical control.",
    });
  }

  // Sentence fragment: any "sentence" under 3 words.
  const fragment = sentences.find((s) => s.split(/\s+/).filter(Boolean).length <= 2);
  if (fragment) {
    issues.push({
      category: "sentence_fragments",
      original: fragment,
      correction: "Combine this with the previous or next sentence to form a complete idea.",
      explanation: "This is too short to be a complete, independent sentence.",
    });
  }

  if (linkingWordDensityPer100 < 0.8 && wordCount > 80) {
    issues.push({
      category: "linking_words",
      original: "(essay as a whole)",
      correction: "Add linking words such as \"however\", \"as a result\", or \"in addition\".",
      explanation: "Very few cohesive devices were found, which makes the logical structure harder to follow.",
    });
  } else if (linkingWordDensityPer100 > 4 && wordCount > 80) {
    issues.push({
      category: "linking_words",
      original: "(essay as a whole)",
      correction: "Remove some linking words and let a few sentences connect without one.",
      explanation: "Linking words appear so often that the essay reads as mechanical rather than natural.",
    });
  }

  if (genericWordHits >= 2) {
    issues.push({
      category: "word_choice",
      original: "very important / many things / a lot of",
      correction: "significant, a range of, numerous",
      explanation: "These generic phrases appear often; more precise vocabulary reads as more academic.",
    });
  }

  return {
    wordCount,
    sentenceCount,
    avgSentenceLength,
    uniqueWordRatio,
    avgWordLength,
    linkingWordCount,
    linkingWordDensityPer100,
    complexMarkerCount,
    genericWordHits,
    issues,
    sentences,
  };
}

function expandContraction(word: string): string {
  const map: Record<string, string> = {
    "don't": "do not",
    "can't": "cannot",
    "won't": "will not",
    "isn't": "is not",
    "it's": "it is",
    "i'm": "I am",
    "kids": "children",
    "guys": "individuals",
    "a lot": "a great deal",
    "gonna": "going to",
  };
  return map[word.toLowerCase()] ?? word;
}

export function clampBand(value: number): number {
  const clamped = Math.min(8.5, Math.max(3.5, value));
  return Math.round(clamped * 2) / 2;
}

export interface BandMilestone {
  band: number;
  label: string;
  summary: string;
  toReachNext: string[];
}

/**
 * Plain-language milestone summaries (product spec section 24). These are
 * written in our own words as a learning aid, not a reproduction of the
 * official IELTS band descriptors — and every screen that shows an AI band
 * estimate must be labelled as an estimate, never an official score.
 */
export const BAND_MILESTONES: BandMilestone[] = [
  {
    band: 5.5,
    label: "Band 5.5 — Modest",
    summary:
      "You can communicate a basic position, but ideas are often underdeveloped, paragraphing may be unclear, and grammar errors are frequent enough to occasionally obscure meaning.",
    toReachNext: [
      "Make sure every paragraph has one clear main idea, not several loosely related ones.",
      "Explain your ideas with a second sentence instead of moving straight to the next point.",
      "Reduce basic errors: articles, subject-verb agreement, and verb tense.",
    ],
  },
  {
    band: 6.0,
    label: "Band 6.0 — Competent",
    summary:
      "Your position is generally clear and paragraphs are mostly organised, but development is uneven — some ideas are well supported, others are just stated. Vocabulary is adequate but often generic.",
    toReachNext: [
      "Develop every main idea with explanation AND a specific example, not just one or the other.",
      "Replace generic vocabulary (\"very important\", \"a lot of\") with more precise alternatives.",
      "Attempt more complex sentences, and proofread them for accuracy.",
    ],
  },
  {
    band: 6.5,
    label: "Band 6.5 — Competent+",
    summary:
      "Ideas are relevant and mostly well developed. Cohesion is generally good but may rely too heavily on a small set of linking words. Grammar range is decent but errors still appear under complexity.",
    toReachNext: [
      "Vary cohesive devices — use referencing and logical ordering, not only \"firstly/secondly/moreover\".",
      "Push for more precise word choice and natural collocations, not just correct-but-generic vocabulary.",
      "Increase the ratio of complex sentences that are also fully accurate.",
    ],
  },
  {
    band: 7.0,
    label: "Band 7.0 — Good",
    summary:
      "You address the task well with clear, extended ideas, though a conclusion may be predictable or one paragraph slightly less developed than the other. Some flexibility in language and structure, with occasional errors.",
    toReachNext: [
      "Ensure both body paragraphs are equally well-developed — a common Band 7 gap is one strong paragraph and one thinner one.",
      "Reduce error frequency further, especially in longer, more ambitious sentences.",
      "Sharpen vocabulary precision — aim for exact meaning, not just topic-appropriate words.",
    ],
  },
  {
    band: 7.5,
    label: "Band 7.5 — Very Good",
    summary:
      "Ideas are well-extended, logically sequenced, and supported with relevant, specific detail. Language is flexible with a wide range of structures; errors are occasional and rarely affect meaning.",
    toReachNext: [
      "Push for near-consistent accuracy in complex grammar (relative clauses, conditionals) rather than occasional slips.",
      "Use less common but fully natural vocabulary and collocations across the whole response, not just in places.",
      "Refine cohesion so ideas connect almost invisibly — minimal reliance on explicit linking words.",
    ],
  },
  {
    band: 8.0,
    label: "Band 8.0 — Very Good, Consistently",
    summary:
      "At this level, the four criteria come together consistently: fully developed, precise ideas; near-seamless cohesion; wide, natural vocabulary; and a wide range of accurate grammar with only rare, non-systematic slips.",
    toReachNext: [
      "There isn't a single next step — Band 8 is about consistency across an entire response, every time, under timed conditions.",
      "Keep timed practice (the Exam Simulator) in your routine so this level holds under real exam pressure.",
    ],
  },
];

export function milestoneForBand(band: number): BandMilestone {
  const rounded = Math.round(band * 2) / 2;
  let closest = BAND_MILESTONES[0];
  for (const m of BAND_MILESTONES) {
    if (Math.abs(m.band - rounded) < Math.abs(closest.band - rounded)) closest = m;
  }
  return closest;
}

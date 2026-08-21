export interface BandTransformerExample {
  id: string;
  topic: string;
  band6: string;
  band7: string;
  band8: string;
  why: { category: "precision" | "collocation" | "grammar" | "clarity" | "academic_tone" | "idea_development"; note: string }[];
}

/**
 * Product spec section 19: shows *why* writing improves between bands —
 * explicitly not "Band 8 = harder words". Precision and natural collocation
 * matter more than difficulty.
 */
export const BAND_TRANSFORMER_EXAMPLES: BandTransformerExample[] = [
  {
    id: "technology-education",
    topic: "Technology in Education",
    band6: "Technology is very useful for students because they can learn many things online.",
    band7: "Technology provides students with access to a wide range of educational resources.",
    band8:
      "Digital technology has significantly broadened access to high-quality educational resources, particularly for students living in remote areas.",
    why: [
      { category: "precision", note: "\"Very useful\" and \"many things\" become \"significantly broadened access\" — measurable and specific instead of vague." },
      { category: "idea_development", note: "Band 8 adds a specific beneficiary (\"students in remote areas\"), which Band 6-7 never names." },
      { category: "academic_tone", note: "\"Learn many things online\" (casual) becomes \"educational resources\" (academic register)." },
    ],
  },
  {
    id: "urban-housing",
    topic: "Urban Housing",
    band6: "Housing is very expensive in big cities and this is a big problem for people.",
    band7: "Housing costs in major cities have risen sharply, creating financial pressure for many residents.",
    band8:
      "Soaring housing costs in major cities have placed considerable financial strain on middle- and low-income residents, pushing many toward the outskirts in search of affordable options.",
    why: [
      { category: "collocation", note: "\"Very expensive\" becomes \"soaring housing costs\" — a natural collocation, not a difficult word swap." },
      { category: "clarity", note: "\"A big problem for people\" is replaced with a specific consequence (moving to the outskirts) — clarity through specificity." },
      { category: "idea_development", note: "Band 8 identifies WHO is affected (middle- and low-income residents) and WHAT they do about it." },
    ],
  },
  {
    id: "remote-work",
    topic: "Remote Work",
    band6: "Working from home is good because people don't need to travel and they have more free time.",
    band7: "Remote work benefits employees by eliminating commuting time and improving work-life balance.",
    band8:
      "By eliminating daily commutes, remote work has given employees measurably more control over their schedules, a shift that has meaningfully improved work-life balance for many.",
    why: [
      { category: "grammar", note: "Band 8 opens with a participial phrase (\"By eliminating...\") — a controlled complex structure, not just a longer sentence." },
      { category: "precision", note: "\"More free time\" becomes \"more control over their schedules\" — the real underlying benefit, stated precisely." },
      { category: "academic_tone", note: "\"Good because\" (casual reasoning) becomes an integrated cause-effect structure without needing to state \"because\" at all." },
    ],
  },
];

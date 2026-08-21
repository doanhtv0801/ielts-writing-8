import type { Mission } from "@/types/domain";

/** Missions 131-135 — weighing views in the conclusion, partial agreement with both, self-editing, and the block's full essay. */
export const PHASE5_PART2: Mission[] = [
  {
    number: 131,
    title: "Weighing Both Views in the Conclusion",
    phase: 5,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Write a conclusion that references both views specifically before stating your opinion, rather than a generic wrap-up sentence.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "A weak discussion-essay conclusion just says \"both views have merit, but I agree with the first.\" A strong one briefly names what each view got right before explaining why one, on balance, is more persuasive.",
      },
      {
        type: "example",
        content:
          "\"While zoos undeniably contribute to conservation research and public education, the ethical cost of permanent captivity for animals that will never be released is, in my view, the more significant consideration.\"",
      },
    ],
    question:
      "Write a conclusion (1-2 sentences) that specifically weighs the conservation and animal-welfare views before stating an opinion on the zoos debate.",
    instructions: "Write one or two sentences.",
    minWords: 20,
    maxWords: 65,
  },
  {
    number: 132,
    title: "When You Partially Agree With Both Views",
    phase: 5,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response"],
    missionType: "introduction",
    learningObjective: "State an opinion that accepts part of each view, without collapsing into \"it depends\" vagueness.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "You don't have to fully agree with only one view. A specific, well-defined middle position — accepting a defined part of each side — is a legitimate and often sophisticated-sounding opinion, as long as it's precise rather than a vague shrug.",
      },
      {
        type: "comparison",
        content: "Vague middle vs specific middle",
        before: "Vague: It depends on the situation, so both views have some truth to them.",
        after: "Specific: Zoos accredited for genuine conservation breeding programmes are ethically justifiable, but purely recreational zoos with no conservation role are not.",
      },
    ],
    question:
      "Write a specific, precise middle-ground opinion statement for the zoos debate, defining exactly which part of each view you accept.",
    instructions: "Write one or two sentences.",
    minWords: 20,
    maxWords: 65,
  },
  {
    number: 133,
    title: "Self-Editing a Discussion Essay for Balance",
    phase: 5,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "rewrite",
    learningObjective: "Apply a word-count and tone check specifically for balance before submitting a discussion essay.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "list",
        content: "A balance-specific self-edit, in addition to Mission 076's general checklist:",
        items: [
          "Count both body paragraphs' words — are they within about 20-30 words of each other?",
          "Re-read your second-view paragraph alone — does it stand as a genuine argument, or only as a rebuttal?",
          "Check your opinion appears clearly at least once, and isn't buried in hedged, vague language.",
        ],
      },
    ],
    question:
      "This second-view paragraph is noticeably thinner and more dismissive than a typical developed paragraph — apply the balance checklist and rewrite it as genuine, matched development: \"Others might say screen time is bad for children, which is a common opinion but not always true.\"",
    instructions: "Write the rewritten, fully-developed paragraph (100-140 words).",
    minWords: 100,
    maxWords: 150,
  },
  {
    number: 134,
    title: "Timed Discussion Essay Planning",
    phase: 5,
    difficulty: "advanced",
    estimatedMinutes: 15,
    taskType: "task2",
    ieltsCriterion: ["task_response"],
    missionType: "lesson",
    learningObjective: "Produce a complete discussion-essay plan — both views, one example idea each, and your opinion — within 5 minutes.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "list",
        content: "A discussion-essay plan template, matching Mission 115's opinion-essay version:",
        items: [
          "View A + one example idea.",
          "View B + one example idea (spend equal thought here, not less).",
          "Your opinion: full agreement with one, or a specific middle position (Mission 132).",
        ],
      },
    ],
    question:
      "In 5 minutes or less, write a plan (not the essay) for this prompt: \"Some people believe that children should be given unlimited access to screens and the internet from a young age, while others believe strict limits are necessary. Discuss both views and give your own opinion.\"",
    instructions: "Write only the plan.",
    minWords: 25,
    maxWords: 75,
  },
  {
    number: 135,
    title: "Discussion Essay: Both Views, Genuinely Explored",
    phase: 5,
    difficulty: "advanced",
    estimatedMinutes: 40,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "full_essay",
    learningObjective: "Give equal, substantive development to both sides of a discussion prompt before stating your own opinion.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "The most common Task Response failure on discussion prompts is spending 80% of the essay on the view you personally agree with. Examiners expect roughly balanced development of both views, with your opinion appearing clearly (commonly in the conclusion, or flagged early and maintained).",
      },
      {
        type: "list",
        content: "A safe structure:",
        items: [
          "Introduction: paraphrase + preview both views + (optionally) your own opinion.",
          "Body 1: develop view A fully, with explanation and example.",
          "Body 2: develop view B fully, with explanation and example.",
          "Conclusion: state/restate your own opinion, weighing the two.",
        ],
      },
    ],
    question:
      "Some people think that the government should invest more in public transport rather than roads. Others believe road infrastructure should remain the priority. Discuss both views and give your own opinion.",
    instructions: "Write a complete four-paragraph discussion essay, developing both views with roughly equal length.",
    minWords: 250,
    maxWords: 320,
  },
];

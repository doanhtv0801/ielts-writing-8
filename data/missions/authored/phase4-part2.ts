import type { Mission } from "@/types/domain";

/** Missions 091-100 — Common Topics: Education and Technology, each building to a full opinion essay. */
export const PHASE4_PART2: Mission[] = [
  {
    number: 91,
    title: "Common Topics: Education — Position Statements",
    phase: 4,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response"],
    missionType: "introduction",
    learningObjective: "Write clear position statements for education-topic opinion prompts, one of the most frequent Task 2 topic areas.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Education prompts recur constantly: standardised testing, university funding, vocational vs academic tracks, class sizes, technology in classrooms. The position-statement skill from Missions 082-083 now gets applied specifically to this topic area.",
      },
      {
        type: "example",
        content:
          "\"I disagree that all students should follow an identical academic curriculum; a system that also offers vocational pathways better serves students with different strengths and career goals.\"",
      },
    ],
    question:
      "Write a clear position statement for this prompt: \"Some people believe that university education should focus mainly on preparing students for specific careers, while others believe it should provide a broad general education. To what extent do you agree with focusing mainly on career preparation?\"",
    instructions: "Write one position statement.",
    minWords: 15,
    maxWords: 55,
  },
  {
    number: 92,
    title: "Common Topics: Education — Vocabulary",
    phase: 4,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["lexical_resource"],
    missionType: "vocabulary",
    learningObjective: "Use precise education-topic vocabulary and collocations instead of generic words like \"good education\" or \"study hard.\"",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "list",
        content: "High-value education vocabulary (word + natural collocation):",
        items: [
          "academic performance — \"a decline in academic performance\"",
          "educational inequality — \"widening educational inequality between regions\"",
          "vocational training — \"expand access to vocational training\"",
          "learning outcomes — \"measurably improve learning outcomes\"",
          "rote learning — \"an overreliance on rote learning\"",
        ],
      },
      {
        type: "callout",
        content: "This vocabulary set is also saved in your Vocabulary Bank under the Education topic — review it there alongside this mission.",
      },
    ],
    question:
      "Write two sentences about standardised testing, each naturally using at least one phrase from the list above.",
    instructions: "Write two separate sentences.",
    minWords: 20,
    maxWords: 60,
  },
  {
    number: 93,
    title: "Common Topics: Education — Body Paragraph Practice",
    phase: 4,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Write a fully-developed body paragraph on an education topic, applying topic vocabulary naturally.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "This mission combines the paragraph-craft toolkit from Phase 3 with the education vocabulary from Mission 092 — the goal is for the vocabulary to appear naturally within a genuine explanation, not bolted on.",
      },
    ],
    question:
      "Write a complete body paragraph arguing that smaller class sizes improve learning outcomes, using at least one phrase from Mission 092's vocabulary list.",
    instructions: "Aim for 100-140 words.",
    minWords: 100,
    maxWords: 150,
  },
  {
    number: 94,
    title: "Common Topics: Education — Counter-Consideration",
    phase: 4,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Write an education-topic paragraph that briefly concedes a counter-point before reinforcing your position, as in Mission 060.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Education topics often have a genuinely strong counter-argument (cost, practicality, fairness) — acknowledging it briefly, rather than ignoring it, is what separates Band 7-8 Task Response from Band 6.",
      },
      {
        type: "example",
        content:
          "\"Admittedly, providing free university education for all students would place a significant burden on public finances. However, the long-term economic return from a more highly-skilled workforce is likely to outweigh this initial cost.\"",
      },
    ],
    question:
      "Write a second body paragraph for the free-university-education essay, briefly conceding the cost argument before reinforcing a position in favour.",
    instructions: "Aim for 100-140 words; one concession sentence maximum.",
    minWords: 100,
    maxWords: 150,
  },
  {
    number: 95,
    title: "Opinion Essay: Education Topics",
    phase: 4,
    difficulty: "advanced",
    estimatedMinutes: 40,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "full_essay",
    learningObjective: "Write a full opinion essay on an education topic, using topic-specific vocabulary (academic performance, educational inequality).",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "This is the Education-block capstone, combining Missions 091-094: a clear position, topic vocabulary used naturally, and a considered counter-point.",
      },
      {
        type: "list",
        content: "Useful vocabulary to work in naturally:",
        items: ["academic performance", "educational inequality", "access to education", "learning outcomes", "vocational training"],
      },
    ],
    question:
      "Some people believe that standardised testing is the fairest way to measure student ability, while others believe it disadvantages certain groups of students. To what extent do you agree that standardised testing is fair?",
    instructions: "Write a complete four-paragraph opinion essay: introduction, two body paragraphs, conclusion.",
    minWords: 250,
    maxWords: 320,
  },
  {
    number: 96,
    title: "Common Topics: Technology — Position Statements",
    phase: 4,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response"],
    missionType: "introduction",
    learningObjective: "Write clear position statements for technology-topic opinion prompts, covering AI, social media, and automation.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Technology prompts are everywhere in Task 2 and often tempt vague, sweeping claims (\"technology is changing everything\"). A strong position statement on a technology topic names a specific effect, not a general trend.",
      },
      {
        type: "example",
        content:
          "\"I believe that increasing automation in manufacturing will, on balance, create more new jobs in technology and maintenance than it eliminates in production.\"",
      },
    ],
    question:
      "Write a clear position statement for this prompt: \"Some people believe that artificial intelligence will eliminate more jobs than it creates. To what extent do you agree?\"",
    instructions: "Write one position statement.",
    minWords: 15,
    maxWords: 55,
  },
  {
    number: 97,
    title: "Common Topics: Technology — Vocabulary",
    phase: 4,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["lexical_resource"],
    missionType: "vocabulary",
    learningObjective: "Use precise technology-topic vocabulary and collocations instead of generic words like \"technology helps people.\"",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "list",
        content: "High-value technology vocabulary (word + natural collocation):",
        items: [
          "automation — \"widespread automation of routine tasks\"",
          "digital divide — \"widen the digital divide between generations\"",
          "data privacy — \"growing concerns over data privacy\"",
          "screen time — \"excessive screen time among children\"",
          "algorithmic bias — \"algorithmic bias in hiring software\"",
        ],
      },
    ],
    question:
      "Write two sentences about social media's effect on teenagers, each naturally using at least one phrase from the list above.",
    instructions: "Write two separate sentences.",
    minWords: 20,
    maxWords: 60,
  },
  {
    number: 98,
    title: "Common Topics: Technology — Body Paragraph Practice",
    phase: 4,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Write a fully-developed body paragraph on a technology topic, applying topic vocabulary naturally.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "As in Mission 093, the goal is natural integration — vocabulary that supports the argument, not vocabulary inserted for its own sake.",
      },
    ],
    question:
      "Write a complete body paragraph arguing that social media platforms should be more heavily regulated to protect data privacy, using at least one phrase from Mission 097's vocabulary list.",
    instructions: "Aim for 100-140 words.",
    minWords: 100,
    maxWords: 150,
  },
  {
    number: 99,
    title: "Common Topics: Technology — Ethical Dimensions",
    phase: 4,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Address the ethical dimension of a technology topic (fairness, responsibility, consent) rather than only its practical effects.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Many technology prompts have both a practical dimension (does it work, is it efficient) and an ethical one (is it fair, who is responsible, was consent given). Addressing the ethical dimension, even briefly, often distinguishes a Band 7-8 response.",
      },
      {
        type: "example",
        content:
          "\"Beyond the question of accuracy, using facial recognition in public spaces raises a deeper concern: citizens are rarely given a meaningful choice about whether their data is collected at all.\"",
      },
    ],
    question:
      "Write one body paragraph addressing the ethical dimension (not just the practical effect) of using AI to screen job applicants.",
    instructions: "Aim for 90-130 words.",
    minWords: 90,
    maxWords: 140,
  },
  {
    number: 100,
    title: "Full Essay: Technology Opinion",
    phase: 4,
    difficulty: "mastery",
    estimatedMinutes: 40,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "full_essay",
    learningObjective: "Write a full opinion essay on a technology topic, combining precise vocabulary with a considered ethical dimension.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Mission 100 — a milestone. This essay closes the Technology block, combining Missions 096-099: a specific position, natural topic vocabulary, and at least a brief nod to the ethical dimension of the issue.",
      },
      {
        type: "callout",
        content: "Check your Progress Analytics after this attempt — by mission 100 you should be able to see a clear trend across all four criteria compared to Mission 030.",
      },
    ],
    question:
      "Some people believe that artificial intelligence will eliminate more jobs than it creates, while others believe it will ultimately create more opportunities than it destroys. To what extent do you agree that AI will eliminate more jobs than it creates?",
    instructions: "Write a complete four-paragraph opinion essay: introduction, two body paragraphs, conclusion.",
    minWords: 250,
    maxWords: 320,
  },
];

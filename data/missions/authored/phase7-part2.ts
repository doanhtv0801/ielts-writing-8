import type { Mission } from "@/types/domain";

/** Missions 196-205 — Common Topics: Globalization/Tourism and Social Media, each building to a full advantages/disadvantages essay. */
export const PHASE7_PART2: Mission[] = [
  {
    number: 196,
    title: "Common Topics: Globalization & Tourism — Identifying Advantages/Disadvantages",
    phase: 7,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response"],
    missionType: "lesson",
    learningObjective: "Identify genuine advantages and disadvantages of globalization and international tourism.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Globalization and tourism prompts reward specificity: instead of \"tourism is good for the economy,\" name the mechanism — jobs, foreign currency, infrastructure investment — and the specific cost — environmental strain, cultural erosion, price inflation for locals.",
      },
      {
        type: "example",
        content:
          "\"International tourism generates substantial foreign currency revenue and creates employment across a wide range of skill levels, from hospitality to transport, but this economic benefit often comes at the cost of environmental degradation in the fragile natural sites tourists are drawn to.\"",
      },
    ],
    question:
      "Identify one genuine advantage and one genuine disadvantage of international tourism for a host country (not simply \"good for the economy\" / \"bad for the environment\").",
    instructions: "Write two explained sentences.",
    minWords: 30,
    maxWords: 80,
  },
  {
    number: 197,
    title: "Common Topics: Globalization & Tourism — Vocabulary",
    phase: 7,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["lexical_resource"],
    missionType: "vocabulary",
    learningObjective: "Use precise globalization/tourism-topic vocabulary and collocations instead of generic phrases like \"tourism brings money.\"",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "list",
        content: "High-value globalization/tourism-topic vocabulary (word + natural collocation):",
        items: [
          "foreign currency revenue — \"a valuable source of foreign currency revenue\"",
          "cultural erosion — \"gradual cultural erosion\"",
          "overtourism — \"the strain of overtourism on local infrastructure\"",
          "economic dependency — \"an unhealthy economic dependency on tourism\"",
          "cultural exchange — \"genuine cross-cultural exchange\"",
        ],
      },
    ],
    question:
      "Write two sentences about the effects of international tourism on a small coastal town, each naturally using at least one phrase from the list above.",
    instructions: "Write two separate sentences.",
    minWords: 20,
    maxWords: 60,
  },
  {
    number: 198,
    title: "Common Topics: Globalization & Tourism — Advantages Paragraph",
    phase: 7,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Write a fully-developed advantages paragraph on international tourism, applying topic vocabulary naturally.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "Apply Mission 197's vocabulary within genuine, explained advantages — not a list of terms.",
      },
    ],
    question:
      "Write a complete advantages paragraph for this prompt: \"Tourism brings significant economic benefits to many countries, but it can also cause serious problems. What are the advantages of tourism?\"",
    instructions: "Aim for 100-140 words.",
    minWords: 100,
    maxWords: 150,
  },
  {
    number: 199,
    title: "Common Topics: Globalization & Tourism — Disadvantages Paragraph",
    phase: 7,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Write a fully-developed disadvantages paragraph on international tourism that fairly balances Mission 198's advantages.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "Present the disadvantages with the same depth as Mission 198's advantages — this pair feeds directly into Mission 200's weighed judgement.",
      },
    ],
    question:
      "Write a complete disadvantages paragraph for this prompt: \"Tourism brings significant economic benefits to many countries, but it can also cause serious problems. What are the disadvantages of tourism?\"",
    instructions: "Aim for 100-140 words.",
    minWords: 100,
    maxWords: 150,
  },
  {
    number: 200,
    title: "Advantages/Disadvantages: Weighing, Not Just Listing",
    phase: 7,
    difficulty: "advanced",
    estimatedMinutes: 40,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "full_essay",
    learningObjective: "Explicitly weigh advantages against disadvantages rather than presenting an unweighted list of both.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "This essay closes the Globalization & Tourism block, combining Missions 196-199. When a prompt asks \"do the advantages outweigh the disadvantages\", it is asking for a judgement, not just a balanced list. Your conclusion (and ideally your thesis) needs to state which side wins and briefly why.",
      },
      {
        type: "example",
        content:
          "\"While international tourism creates valuable revenue for local economies, its environmental cost — particularly in fragile ecosystems — means that, on balance, the disadvantages are becoming increasingly difficult to justify.\"",
      },
    ],
    question:
      "Tourism brings significant economic benefits to many countries, but it can also cause serious problems. Do the advantages of tourism outweigh the disadvantages?",
    instructions: "Write a complete four-paragraph essay that reaches and justifies a clear final judgement.",
    minWords: 250,
    maxWords: 320,
  },
  {
    number: 201,
    title: "Common Topics: Social Media — Identifying Advantages/Disadvantages",
    phase: 7,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response"],
    missionType: "lesson",
    learningObjective: "Identify genuine advantages and disadvantages of social media use, beyond \"it connects people\" / \"it's addictive.\"",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Social media prompts are among the most frequently answered with vague clichés. A genuine advantage or disadvantage names a specific behavioural or social mechanism.",
      },
      {
        type: "example",
        content:
          "\"Social media platforms allow individuals with rare medical conditions or niche interests to find supportive communities that would be geographically impossible to assemble offline, but the same algorithmic design that enables this connection is optimised for engagement rather than wellbeing, contributing to documented increases in anxiety among frequent adolescent users.\"",
      },
    ],
    question:
      "Identify one genuine advantage and one genuine disadvantage of social media use among teenagers (not simply \"it connects people\" / \"it's addictive\").",
    instructions: "Write two explained sentences.",
    minWords: 30,
    maxWords: 80,
  },
  {
    number: 202,
    title: "Common Topics: Social Media — Vocabulary",
    phase: 7,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["lexical_resource"],
    missionType: "vocabulary",
    learningObjective: "Use precise social-media-topic vocabulary and collocations instead of generic phrases like \"social media is addictive.\"",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "list",
        content: "High-value social-media-topic vocabulary (word + natural collocation):",
        items: [
          "algorithmic feed — \"an algorithmic feed designed to maximise engagement\"",
          "social comparison — \"unhealthy social comparison\"",
          "digital literacy — \"a lack of digital literacy\"",
          "online community — \"a supportive online community\"",
          "screen time — \"excessive, unstructured screen time\"",
        ],
      },
    ],
    question:
      "Write two sentences about the impact of social media on teenagers' self-esteem, each naturally using at least one phrase from the list above.",
    instructions: "Write two separate sentences.",
    minWords: 20,
    maxWords: 60,
  },
  {
    number: 203,
    title: "Common Topics: Social Media — Advantages Paragraph",
    phase: 7,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Write a fully-developed advantages paragraph on social media, applying topic vocabulary naturally.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "Apply Mission 202's vocabulary within genuine, explained advantages.",
      },
    ],
    question:
      "Write a complete advantages paragraph for this prompt: \"What are the advantages and disadvantages of social media for young people?\"",
    instructions: "Aim for 100-140 words, covering advantages only.",
    minWords: 100,
    maxWords: 150,
  },
  {
    number: 204,
    title: "Common Topics: Social Media — Disadvantages Paragraph",
    phase: 7,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Write a fully-developed disadvantages paragraph on social media, applying topic vocabulary naturally.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "Apply Mission 202's vocabulary within genuine, explained disadvantages.",
      },
    ],
    question:
      "Write a complete disadvantages paragraph for this prompt: \"What are the advantages and disadvantages of social media for young people?\"",
    instructions: "Aim for 100-140 words, covering disadvantages only.",
    minWords: 100,
    maxWords: 150,
  },
  {
    number: 205,
    title: "Full Essay: Social Media Advantages/Disadvantages",
    phase: 7,
    difficulty: "advanced",
    estimatedMinutes: 40,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "full_essay",
    learningObjective: "Write a full balanced-discussion essay on social media, with genuine, well-explained advantages and disadvantages.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "This essay closes the Social Media block, combining Missions 201-204.",
      },
    ],
    question:
      "What are the advantages and disadvantages of social media for young people?",
    instructions: "Write a complete four-paragraph essay: introduction, advantages paragraph, disadvantages paragraph, conclusion.",
    minWords: 250,
    maxWords: 320,
  },
];

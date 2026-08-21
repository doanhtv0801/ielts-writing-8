import type { Mission } from "@/types/domain";

/**
 * Representative, fully-authored sample missions for phases 3-10 (product
 * spec section 28, item 4: "representative sample missions for later
 * phases"). Every other mission number in these phases still exists via
 * data/missions/generated.ts and is fully practisable — these are examples
 * of the depth every mission will eventually have.
 */
export const SAMPLE_MISSIONS: Mission[] = [
  {
    number: 60,
    title: "Body Paragraph 2: The Counter-Consideration",
    phase: 3,
    difficulty: "advanced",
    estimatedMinutes: 25,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Write a second body paragraph that anticipates and briefly addresses the opposite view before returning to your position.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "At Band 7+, a strong opinion essay often shows the examiner you've considered the other side — briefly acknowledging a counter-point before explaining why your position still holds strengthens Task Response.",
      },
      {
        type: "example",
        content:
          "\"Admittedly, mandatory service could be seen as an infringement on students' free time. However, the long-term benefit of developing empathy and civic responsibility at a formative age outweighs this short-term inconvenience.\"",
      },
      {
        type: "callout",
        content: "Keep the concession brief (one sentence) — this paragraph should still spend most of its words developing your own point, not the opposing one.",
      },
    ],
    question:
      "Write a second body paragraph for the community-service essay (Mission 030's prompt) that briefly concedes a counter-point before reinforcing your position.",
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
          "Education is one of the most frequent IELTS Task 2 topics. This mission pairs the opinion-essay structure from Phase 4 with topic vocabulary from the Education topic bank in your Vocabulary Bank.",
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
  {
    number: 170,
    title: "Problem/Solution: Urban Housing Shortages",
    phase: 6,
    difficulty: "advanced",
    estimatedMinutes: 40,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "full_essay",
    learningObjective: "Separate cause analysis from solution proposal into two clearly distinct body paragraphs.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Problem/solution essays reward a clean separation: one paragraph genuinely analysing why the problem exists, and a second proposing solutions that logically respond to those specific causes — not generic, unconnected fixes.",
      },
      {
        type: "callout",
        content: "A solution paragraph that doesn't connect back to a cause you named will read as a list of unrelated ideas, weakening Coherence.",
      },
    ],
    question:
      "In many major cities, housing has become increasingly unaffordable for average earners. What are the causes of this problem, and what measures could be taken to address it?",
    instructions: "Write a complete four-paragraph essay: introduction, one causes paragraph, one solutions paragraph, conclusion.",
    minWords: 250,
    maxWords: 320,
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
          "When a prompt asks \"do the advantages outweigh the disadvantages\", it is asking for a judgement, not just a balanced list. Your conclusion (and ideally your thesis) needs to state which side wins and briefly why.",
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
    number: 240,
    title: "Line Graph: Describing Trends Precisely",
    phase: 8,
    difficulty: "proficient",
    estimatedMinutes: 25,
    taskType: "task1",
    ieltsCriterion: ["task_achievement", "lexical_resource"],
    missionType: "task1_report",
    learningObjective: "Use accurate trend and rate-of-change vocabulary (rose sharply, fluctuated, plateaued) to describe a line graph.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Line graphs are graded heavily on precise trend vocabulary: not just whether a value went up or down, but how — sharply, gradually, steadily — and what happened to the rate of change over time.",
      },
      {
        type: "list",
        content: "Trend vocabulary by intensity:",
        items: [
          "Sharp/dramatic change: soared, plummeted, rocketed, collapsed",
          "Steady/gradual change: rose steadily, declined gradually, edged up",
          "No change/stability: remained stable, levelled off, plateaued",
          "Irregular change: fluctuated, varied erratically",
        ],
      },
    ],
    question:
      "The line graph (not shown in this preview) tracks internet usage in three countries from 2000 to 2020, with a sharp rise in Country A after 2010, a steady increase in Country B throughout, and a plateau in Country C after 2015. Write an overview paragraph (2-3 sentences) describing these three patterns.",
    instructions: "Write the overview only — do not describe every individual year.",
    minWords: 40,
    maxWords: 80,
  },
  {
    number: 290,
    title: "Process Diagram: Sequencing Language",
    phase: 9,
    difficulty: "proficient",
    estimatedMinutes: 25,
    taskType: "task1",
    ieltsCriterion: ["task_achievement", "coherence_cohesion"],
    missionType: "task1_report",
    learningObjective: "Sequence process steps clearly using stage-marking language, and correctly use the passive voice where the agent is unimportant.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Process descriptions are graded on clear sequencing and on using the passive voice appropriately — most manufacturing/natural processes describe what happens to a material, not who does it.",
      },
      {
        type: "list",
        content: "Sequencing language:",
        items: [
          "First / At the initial stage / The process begins with...",
          "Next / Following this / Once X has occurred...",
          "Subsequently / After this stage...",
          "Finally / At the final stage / The process ends with...",
        ],
      },
      {
        type: "example",
        content: "\"Once the raw material has been sorted, it is transported to the processing plant, where it is cleaned and separated into three grades.\"",
      },
    ],
    question:
      "The diagram (not shown in this preview) shows the stages of recycling glass bottles, from collection through to sorting, crushing, melting, and remoulding into new bottles. Write a description of this process using appropriate sequencing language and the passive voice.",
    instructions: "Describe all stages in order. Aim for 150-180 words.",
    minWords: 150,
    maxWords: 190,
  },
  {
    number: 340,
    title: "Full Mock Exam: Task 1 + Task 2",
    phase: 10,
    difficulty: "mastery",
    estimatedMinutes: 60,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "exam",
    learningObjective: "Complete a full, timed IELTS Writing exam simulation under real time pressure.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "This mission mirrors the real exam: 20 minutes recommended for Task 1 (150+ words), 40 minutes for Task 2 (250+ words), 60 minutes total. Use the Exam Simulator for the authentic timed, hint-free experience — this mission page links directly to it.",
      },
      {
        type: "callout",
        content: "No AI hints, grammar checking, or vocabulary suggestions are available during the timed session — full evaluation appears only after you submit both tasks, exactly as in the real exam.",
      },
    ],
    question:
      "Open this mission's linked Exam Simulator session to receive your randomly-selected Task 1 and Task 2 prompts under real timed conditions.",
    instructions: "Complete both tasks within the 60-minute limit for a full four-criterion evaluation of each.",
    minWords: 400,
    maxWords: 600,
  },
];

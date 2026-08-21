import type { Mission } from "@/types/domain";

/** Missions 051-060 — topic sentences, explanation depth, examples, and the counter-consideration paragraph. */
export const PHASE3_PART1: Mission[] = [
  {
    number: 51,
    title: "Topic Sentences That Actually Control",
    phase: 3,
    difficulty: "proficient",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Write a topic sentence that states one specific, arguable claim the rest of the paragraph must support.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Welcome to Phase 3. Every skill so far has worked at the sentence level; from here, the unit is the paragraph. A topic sentence's job is to make a promise — a single, specific claim — that every following sentence must keep.",
      },
      {
        type: "comparison",
        content: "Too broad vs genuinely controlling",
        before: "Technology has changed education in many ways.",
        after: "Access to online courses has made high-quality education available to students who could never previously afford it.",
      },
      {
        type: "callout",
        content: "If you can't predict what the next two sentences will say just from reading the topic sentence, it isn't specific enough yet.",
      },
    ],
    question:
      "Write one topic sentence for a body paragraph arguing that remote work improves employees' quality of life. Make it specific enough that a reader could predict what comes next.",
    instructions: "Write one sentence only.",
    minWords: 10,
    maxWords: 35,
  },
  {
    number: 52,
    title: "One Idea Per Paragraph",
    phase: 3,
    difficulty: "proficient",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Recognise when a paragraph has drifted onto a second, unrelated idea, and split or cut accordingly.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "A very common Band 6 pattern: a paragraph starts on one idea, then quietly drifts to a second, related-but-distinct idea halfway through. Examiners read this as weak paragraphing, even if every individual sentence is grammatically fine.",
      },
      {
        type: "example",
        content:
          "Drifting: \"Remote work improves quality of life because employees save commuting time. It also helps companies save money on office space, which lets them offer higher salaries.\" — this has quietly become a paragraph about company savings, not employee quality of life.",
      },
    ],
    question:
      "This paragraph drifts onto a second idea halfway through — identify where, and rewrite it so every sentence supports the same single claim: \"Remote work improves quality of life because employees save commuting time every day. It also helps companies reduce office costs significantly.\"",
    instructions: "Write the corrected, single-idea version (2-3 sentences).",
    minWords: 20,
    maxWords: 60,
  },
  {
    number: 53,
    title: "Explaining \"Why\" Before \"What\"",
    phase: 3,
    difficulty: "proficient",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response"],
    missionType: "paragraph",
    learningObjective: "Follow a claim with an explanation of the underlying mechanism, not just a restatement of the claim.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "The single biggest gap between Band 6 and Band 7-8 Task Response is explanation depth. Band 6 states a claim and moves on; Band 7-8 explains the mechanism — why or how the claim is true — before reaching for an example.",
      },
      {
        type: "comparison",
        content: "Restating vs explaining the mechanism",
        before: "Claim: Public transport reduces congestion. Restatement: This is because fewer people drive when public transport is available.",
        after: "Claim: Public transport reduces congestion. Mechanism: When a reliable, affordable alternative exists, commuters who would otherwise drive alone switch to shared transport, directly reducing the number of vehicles on the road at peak hours.",
      },
    ],
    question:
      "Write an explanation sentence (the mechanism, not a restatement) that follows this claim: \"Reading for pleasure improves children's academic performance.\"",
    instructions: "Write one explanation sentence.",
    minWords: 15,
    maxWords: 50,
  },
  {
    number: 54,
    title: "From General Claim to Specific Example",
    phase: 3,
    difficulty: "proficient",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "lexical_resource"],
    missionType: "paragraph",
    learningObjective: "Support a general claim with a concrete, specific example rather than a second general statement.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "A genuine example names something specific — a place, a policy, a number, a scenario — rather than simply repeating the claim in slightly different words, which examiners recognise immediately as a non-example.",
      },
      {
        type: "comparison",
        content: "Fake example vs real example",
        before: "Fake example: For instance, many companies have started allowing remote work, and this has been good for employees.",
        after: "Real example: For instance, a software company that shifted to a fully remote model reported that employees saved an average of five hours per week previously spent commuting — time they redirected toward exercise and family.",
      },
    ],
    question:
      "Write one specific example (not a second general statement) that supports this claim: \"Urban green spaces improve residents' mental wellbeing.\"",
    instructions: "Write one example sentence, as concrete as possible.",
    minWords: 15,
    maxWords: 55,
  },
  {
    number: 55,
    title: "Personal vs Hypothetical Examples",
    phase: 3,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "lexical_resource"],
    missionType: "paragraph",
    learningObjective: "Choose between a brief personal anecdote and a hypothetical/general example depending on which better fits the claim.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Both personal anecdotes (\"I have noticed...\") and hypothetical/general examples (\"Consider a city that...\") are acceptable in Task 2 — examiners don't penalise either type. What matters is that the example is specific and clearly linked back to the claim, not which type you choose.",
      },
      {
        type: "list",
        content: "When each tends to work better:",
        items: [
          "Personal anecdote: strong for everyday-life topics (work, technology habits, family) where a brief, believable detail adds credibility.",
          "Hypothetical/general example: safer for policy-level topics (government spending, urban planning) where a personal story would feel out of place.",
        ],
      },
    ],
    question:
      "Write one brief personal-style example and one general/hypothetical example, both supporting this claim: \"Learning a musical instrument builds discipline in children.\"",
    instructions: "Write two separate example sentences, one of each type.",
    minWords: 25,
    maxWords: 70,
  },
  {
    number: 56,
    title: "The PEEL Paragraph, Internalised",
    phase: 3,
    difficulty: "advanced",
    estimatedMinutes: 25,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Write a full PEEL paragraph (Point, Explain, Example, Link) fluidly, without treating it as a rigid four-sentence template.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "You met PEEL early in the curriculum as scaffolding. By now it should feel like a natural shape, not a checklist — Point and Explain often blend into one or two sentences, and Link can be a single clause rather than a full sentence.",
      },
      {
        type: "example",
        content:
          "\"Reducing class sizes allows teachers to give each student more individual attention, since a teacher managing fewer pupils can identify and respond to specific learning gaps rather than teaching to an average. In one widely cited trial, students in smaller classes showed measurably faster reading progress within a single school year — a clear illustration of how attention translates directly into outcomes.\"",
      },
    ],
    question:
      "Write one complete, fluidly-written body paragraph (Point, Explain, Example, Link) for the claim: \"Reducing class sizes improves student learning outcomes.\"",
    instructions: "Aim for 100-140 words. Do not label the PEEL parts — let them flow naturally.",
    minWords: 100,
    maxWords: 150,
  },
  {
    number: 57,
    title: "Paragraph Unity: Cutting Irrelevant Sentences",
    phase: 3,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Identify and remove a sentence that, while true, doesn't actually support the paragraph's controlling idea.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Not every true, well-written sentence belongs in a given paragraph. Paragraph unity means every sentence serves the topic sentence's specific claim — an interesting but tangential fact still weakens Coherence & Cohesion.",
      },
      {
        type: "callout",
        content: "Ask of every sentence: \"Does this directly support my topic sentence, or is it just related to the general topic?\" Cut anything that's only the latter.",
      },
    ],
    question:
      "This paragraph has one irrelevant sentence — find it and rewrite the paragraph without it: \"Urban parks improve residents' mental wellbeing by providing a space to exercise and unwind outdoors. Many cities have also invested heavily in park lighting to reduce crime at night. Regular contact with green space has been linked in multiple studies to lower reported stress levels.\"",
    instructions: "Write the corrected paragraph without the irrelevant sentence.",
    minWords: 30,
    maxWords: 80,
  },
  {
    number: 58,
    title: "Paragraph Length: How Much Is Enough?",
    phase: 3,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Judge whether a paragraph is under-developed, well-developed, or padded, and adjust length accordingly.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "There's no fixed word count for a \"good\" body paragraph, but under 60 words is almost always under-developed, and a paragraph that keeps restating the same point past 160 words is usually padding rather than developing.",
      },
      {
        type: "list",
        content: "A reliable target for a Task 2 body paragraph:",
        items: [
          "100-150 words for a two-body-paragraph essay (250-320 words total).",
          "Under-developed sign: only Point + Example, missing Explain or Link.",
          "Padded sign: the Explain sentence just repeats the Point in different words, adding length without adding a new idea.",
        ],
      },
    ],
    question:
      "This paragraph is under-developed at only 35 words — expand it to roughly 100-130 words by adding genuine explanation and a specific example, not by repeating the point: \"Working from home is good for employees. It gives them more free time and makes them happier at work.\"",
    instructions: "Write the expanded paragraph.",
    minWords: 100,
    maxWords: 140,
  },
  {
    number: 59,
    title: "Linking Between Paragraphs",
    phase: 3,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Open a second body paragraph in a way that signals its relationship to the first, without repeating \"Secondly.\"",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "The transition into a new paragraph matters as much as the paragraph itself for Coherence & Cohesion. A flat restart (\"Secondly, ...\") is acceptable but forgettable; a transition that signals the relationship between the two ideas reads as more sophisticated.",
      },
      {
        type: "list",
        content: "Ways to signal the relationship, not just the order:",
        items: [
          "Building on it: \"Beyond the personal benefits already outlined, [topic] also has a broader societal impact.\"",
          "Contrasting: \"Despite these advantages, [topic] is not without significant drawbacks.\"",
          "Narrowing focus: \"A closer look at [specific aspect] reveals a further benefit.\"",
        ],
      },
    ],
    question:
      "Write an opening sentence for a second body paragraph that argues remote work has downsides for company culture, given that the first paragraph argued remote work benefits individual employees.",
    instructions: "Write one transition/topic sentence that signals the contrast with the first paragraph.",
    minWords: 12,
    maxWords: 45,
  },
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
];

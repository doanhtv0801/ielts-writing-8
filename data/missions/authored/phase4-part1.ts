import type { Mission } from "@/types/domain";

/** Missions 081-090 — opinion essay structure, position statements, reasons, examples, balance, first Phase 4 full essay. */
export const PHASE4_PART1: Mission[] = [
  {
    number: 81,
    title: "Opinion Essay Structure Overview",
    phase: 4,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "lesson",
    learningObjective: "Understand the standard four-paragraph shape of an opinion essay and what each paragraph's specific job is.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Welcome to Phase 4. Opinion essays (\"To what extent do you agree or disagree?\") are the single most common Task 2 question type. Everything in Phases 1-3 — sentence craft, paragraph development — now gets applied to one consistent essay shape you'll use repeatedly.",
      },
      {
        type: "list",
        content: "The four-paragraph shape, and each paragraph's one job:",
        items: [
          "Introduction: paraphrase the question, then state your position clearly (agree, disagree, or partially).",
          "Body 1: your strongest reason, fully developed (claim, explanation, example).",
          "Body 2: your second reason, fully developed — or a considered concession before reinforcing your view.",
          "Conclusion: restate your position, synthesising both reasons — never introduce a new idea here.",
        ],
      },
      {
        type: "callout",
        content: "This shape isn't a creativity constraint — it's what lets an examiner follow your argument quickly and confidently, which is exactly what Task Response and Coherence & Cohesion reward.",
      },
    ],
    question:
      "In your own words, explain what would go wrong with an opinion essay that spent its introduction restating the question, its two body paragraphs on two different topics (not two reasons for one position), and its conclusion introducing a brand new argument.",
    instructions: "Write a short explanation (3-5 sentences) of the structural problems.",
    minWords: 40,
    maxWords: 100,
  },
  {
    number: 82,
    title: "Strong vs Weak Position Statements",
    phase: 4,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response"],
    missionType: "introduction",
    learningObjective: "Write a position statement specific enough that a reader knows exactly what you'll argue, not just that you have an opinion.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "\"I have my own opinion about this\" is not a position statement — it says nothing. A strong position statement names your actual stance in a way that commits you to a specific argument.",
      },
      {
        type: "comparison",
        content: "Weak vs strong position",
        before: "Weak: There are many opinions about whether zoos are good or bad, and I have my own view on this topic.",
        after: "Strong: I believe that modern zoos, when properly regulated, do more to support conservation than to harm animal welfare.",
      },
    ],
    question:
      "Write a strong, specific position statement for this prompt: \"Some people think that celebrities have too much influence on young people's opinions and behaviour. To what extent do you agree?\"",
    instructions: "Write one position statement.",
    minWords: 15,
    maxWords: 50,
  },
  {
    number: 83,
    title: "Full Agreement vs Partial Agreement",
    phase: 4,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response"],
    missionType: "introduction",
    learningObjective: "Decide whether a prompt calls for full agreement, full disagreement, or a partial position — and state a partial position clearly.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "All three positions — fully agree, fully disagree, partially agree — can score equally well. A partial position is not a weaker or more indecisive choice; it simply needs to say exactly which part you agree with and which part you don't.",
      },
      {
        type: "example",
        content:
          "\"I partially agree: while stricter advertising regulations can reduce children's exposure to unhealthy food marketing, I do not believe advertising alone is the primary cause of rising childhood obesity rates.\"",
      },
      {
        type: "callout",
        content: "If you choose a partial position, both body paragraphs should reflect that split — one supporting the part you agree with, one addressing the part you don't — not two paragraphs both arguing the same side.",
      },
    ],
    question:
      "Write a clearly-stated partial-agreement position statement for this prompt: \"Some people believe that working from home makes employees more productive. To what extent do you agree?\"",
    instructions: "Write one position statement that specifies exactly what you agree and disagree with.",
    minWords: 20,
    maxWords: 60,
  },
  {
    number: 84,
    title: "Reading the Real Question",
    phase: 4,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response"],
    missionType: "lesson",
    learningObjective: "Identify exactly what a prompt is asking before planning an essay, since misreading the question is the single biggest Task Response risk.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "\"To what extent do you agree or disagree?\" only ever asks for your opinion — nothing else. But many prompts hide a second requirement inside the statement itself, and missing it caps Task Response regardless of how well-written the essay is.",
      },
      {
        type: "example",
        content:
          "\"Some people think social media has made society more divided, and that governments should regulate it more strictly. To what extent do you agree?\" — this actually contains two claims (more divided; governments should regulate) that your opinion needs to address, not just one.",
      },
    ],
    question:
      "Identify the two separate claims hidden in this prompt, then state which parts your essay would need to address: \"Many people believe that celebrities have a responsibility to use their influence for positive social causes, and that those who fail to do so should face public criticism.\"",
    instructions: "Write 2-3 sentences naming both claims and how your essay would address each.",
    minWords: 30,
    maxWords: 80,
  },
  {
    number: 85,
    title: "Choosing Your Best Two Reasons",
    phase: 4,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response"],
    missionType: "lesson",
    learningObjective: "Select the two strongest, most independent reasons for a position instead of the first two ideas that come to mind.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Brainstorming five reasons and picking the first two isn't the same as picking the two best. A good pair of reasons should be genuinely independent — not two versions of the same underlying point — and each should be something you can actually explain and exemplify.",
      },
      {
        type: "callout",
        content: "A quick test: if your reason 2 is just a slightly different phrasing of reason 1 (\"it saves money\" / \"it's cheaper\"), you don't have two reasons yet.",
      },
    ],
    question:
      "For the prompt \"Should governments subsidise renewable energy more heavily than fossil fuels?\", list two genuinely independent reasons that would support a \"yes\" position, and briefly explain why they are independent of each other.",
    instructions: "Write two reasons plus a one-sentence explanation of their independence.",
    minWords: 30,
    maxWords: 80,
  },
  {
    number: 86,
    title: "Reason 1 Body Paragraph",
    phase: 4,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Write a complete, well-developed first body paragraph presenting your strongest reason.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Your first body paragraph should carry your strongest, most confidently-argued reason — it sets the tone for how seriously the examiner takes the rest of the essay.",
      },
      {
        type: "callout",
        content: "Apply everything from Phase 3: a specific topic sentence, a chained explanation, and one well-developed example.",
      },
    ],
    question:
      "Write a complete first body paragraph presenting your strongest reason for this position: agreeing that governments should subsidise renewable energy more heavily than fossil fuels.",
    instructions: "Aim for 100-140 words.",
    minWords: 100,
    maxWords: 150,
  },
  {
    number: 87,
    title: "Reason 2 Body Paragraph",
    phase: 4,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Write a second body paragraph that is genuinely distinct from the first and equally well-developed.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "This paragraph needs to do two things at once: introduce a genuinely different reason, and match the first paragraph's depth of development (Mission 069's balance principle applies here directly).",
      },
      {
        type: "callout",
        content: "Use a transition that signals this is a second, additional reason rather than a repeat — see Mission 059 for transition options beyond \"Secondly.\"",
      },
    ],
    question:
      "Write a second body paragraph, genuinely distinct from Mission 086's reason, continuing to support the same position on renewable energy subsidies.",
    instructions: "Aim for 100-140 words, matching Mission 086's length.",
    minWords: 100,
    maxWords: 150,
  },
  {
    number: 88,
    title: "Personal Examples in Opinion Essays",
    phase: 4,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "lexical_resource"],
    missionType: "paragraph",
    learningObjective: "Use a brief, specific personal-style example to support an opinion without turning the paragraph into a personal story.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "A personal example in an opinion essay should stay brief — one or two sentences supporting a general claim, not a full narrative. The claim, not the story, remains the main content of the paragraph.",
      },
      {
        type: "comparison",
        content: "Story-length vs appropriately brief",
        before: "Too long: When I was at university, I remember one particular semester where I had a part-time job and also had exams, and I found it very difficult to manage my time, which took me almost the whole term to figure out...",
        after: "Appropriately brief: I experienced this first-hand at university, where balancing part-time work with coursework taught me time-management skills no classroom lesson had managed to.",
      },
    ],
    question:
      "Write one body paragraph on the claim \"Part-time work during university builds valuable life skills,\" including one appropriately brief personal-style example.",
    instructions: "Aim for 90-130 words; keep the personal example to one or two sentences.",
    minWords: 90,
    maxWords: 140,
  },
  {
    number: 89,
    title: "Conceding Without Losing Your Position",
    phase: 4,
    difficulty: "advanced",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "paragraph",
    learningObjective: "Acknowledge a real limitation of your position without undermining your overall argument.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Mission 060 introduced the counter-consideration paragraph. Here, the concession is even more contained — a single clause inside your own body paragraph, immediately followed by why your position still holds despite it.",
      },
      {
        type: "example",
        content:
          "\"While it is true that renewable energy sources like solar power remain more expensive to install than fossil-fuel plants in the short term, this initial cost is consistently offset within a decade by dramatically lower operating and fuel costs.\"",
      },
    ],
    question:
      "Write one sentence that concedes a real limitation of banning private cars from city centres, then immediately explains why the policy is still justified despite it.",
    instructions: "Write one sentence using this concession-then-reinforcement structure.",
    minWords: 15,
    maxWords: 55,
  },
  {
    number: 90,
    title: "First Phase 4 Full Essay",
    phase: 4,
    difficulty: "advanced",
    estimatedMinutes: 40,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "full_essay",
    learningObjective: "Write a complete opinion essay combining a clear position, two well-developed reasons, and a synthesising conclusion.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "This essay brings together Missions 081-089: a specific position statement, two genuinely independent reasons each fully developed, and a conclusion that synthesises rather than repeats.",
      },
      {
        type: "list",
        content: "Before submitting, verify:",
        items: [
          "Your position is stated clearly in the introduction, not just implied.",
          "Your two body paragraphs argue independent reasons, not the same point twice.",
          "At least one paragraph includes a brief, appropriately-scaled concession.",
        ],
      },
    ],
    question:
      "Some people believe that reading books is a more valuable use of free time than watching television or films. To what extent do you agree or disagree?",
    instructions: "Write a complete four-paragraph essay: introduction, two body paragraphs, and a conclusion.",
    minWords: 250,
    maxWords: 320,
  },
];

import type { Mission } from "@/types/domain";

/** Missions 001-010 — orientation, question types, paraphrasing, position. */
export const PHASE1_PART1: Mission[] = [
  {
    number: 1,
    title: "Understanding Task 2",
    phase: 1,
    difficulty: "foundation",
    estimatedMinutes: 15,
    taskType: "task2",
    ieltsCriterion: ["task_response"],
    missionType: "lesson",
    learningObjective: "Understand what IELTS Writing Task 2 actually asks you to produce, and how it's scored.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "IELTS Writing Task 2 asks you to write a formal essay of at least 250 words in response to a point of view, argument, or problem. It counts for roughly two-thirds of your Writing score, so it's where most of your Band 8 journey happens.",
      },
      {
        type: "heading",
        content: "What examiners are actually looking for",
      },
      {
        type: "list",
        content: "Every Task 2 essay is judged on four equally-weighted criteria:",
        items: [
          "Task Response — did you fully address the question with a clear, developed position?",
          "Coherence & Cohesion — is it organised logically, with ideas connected clearly?",
          "Lexical Resource — is your vocabulary accurate, varied, and natural?",
          "Grammatical Range & Accuracy — do you control a range of sentence structures accurately?",
        ],
      },
      {
        type: "callout",
        content:
          "A common mistake: writing a longer essay does not raise your score by itself. A focused 260-word essay that fully answers the question beats a rambling 400-word one that drifts off-topic.",
      },
      {
        type: "paragraph",
        content:
          "Over the next 19 missions, you'll build each of these skills in isolation — position, thesis, paragraphing, cohesion — before combining them into full essays from Mission 030 onward.",
      },
    ],
    question: "In your own words, write 2-3 sentences describing what you think makes an IELTS Task 2 essay score well, based on what you already know or have heard.",
    instructions: "This is a warm-up, not a graded essay — there's no wrong answer. Just write honestly so you have a baseline to compare against later.",
    minWords: 30,
    maxWords: 100,
  },
  {
    number: 2,
    title: "Understanding the Four Band Criteria",
    phase: 1,
    difficulty: "foundation",
    estimatedMinutes: 15,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "lexical_resource", "grammatical_range"],
    missionType: "lesson",
    learningObjective: "Learn what separates a Band 6 essay from a Band 8 essay on each of the four criteria.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Your overall Writing band is the average of four criterion bands, rounded. Understanding what changes between Band 6 and Band 8 on each one tells you exactly where to spend your practice time.",
      },
      {
        type: "comparison",
        content: "Task Response — Band 6 vs Band 8",
        before: "Band 6: Addresses the task but development is uneven; some ideas are not well supported.",
        after: "Band 8: Sufficiently addresses all parts; ideas are well extended and supported, with a clear position throughout.",
      },
      {
        type: "comparison",
        content: "Coherence & Cohesion — Band 6 vs Band 8",
        before: "Band 6: Uses cohesive devices, sometimes mechanically or with faulty referencing.",
        after: "Band 8: Sequences information logically; uses a range of cohesive devices flexibly, with occasional lapses only.",
      },
      {
        type: "comparison",
        content: "Lexical Resource — Band 6 vs Band 8",
        before: "Band 6: Adequate vocabulary for the task; some errors in word choice.",
        after: "Band 8: Wide vocabulary used fluently and flexibly, with only occasional inaccuracies.",
      },
      {
        type: "comparison",
        content: "Grammatical Range & Accuracy — Band 6 vs Band 8",
        before: "Band 6: A mix of simple and complex sentences, but errors are frequent.",
        after: "Band 8: A wide range of structures used with flexibility and accuracy; only occasional, non-systematic errors.",
      },
      {
        type: "callout",
        content:
          "Notice the pattern: Band 8 isn't about never making a mistake. It's about range (attempting more) combined with control (mostly getting it right).",
      },
    ],
    question: "Looking at the four comparisons above, which criterion do you think is currently your biggest gap between where you are and Band 8? Explain why in 2-3 sentences.",
    instructions: "Be honest with yourself here — this becomes your first entry in the app's understanding of your weaknesses.",
    minWords: 30,
    maxWords: 100,
  },
  {
    number: 3,
    title: "Identifying the Question Type",
    phase: 1,
    difficulty: "foundation",
    estimatedMinutes: 15,
    taskType: "task2",
    ieltsCriterion: ["task_response"],
    missionType: "lesson",
    learningObjective: "Correctly identify whether a Task 2 prompt is asking for opinion, discussion, problem/solution, or advantages/disadvantages.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "The single biggest Task Response mistake is answering the wrong question type. Every Task 2 prompt falls into one of four families, and each one requires a different essay structure.",
      },
      {
        type: "list",
        content: "The four families and their typical wording:",
        items: [
          "Opinion (\"Agree/Disagree\") — \"To what extent do you agree or disagree?\" / \"Do you agree or disagree?\"",
          "Discussion (\"Both views\") — \"Discuss both views and give your own opinion.\"",
          "Problem/Solution — \"What problems does this cause and what solutions can you suggest?\"",
          "Advantages/Disadvantages — \"Do the advantages outweigh the disadvantages?\"",
        ],
      },
      {
        type: "callout",
        content:
          "A discussion prompt (\"discuss both views\") is NOT the same as an opinion prompt, even though both ask for your opinion eventually. A discussion essay must genuinely explore both sides before you commit — jumping straight to one side loses Task Response marks.",
      },
      {
        type: "example",
        content:
          "\"Some people think the government should invest more in public transport rather than roads. To what extent do you agree or disagree?\" — This is an Opinion prompt: you argue for one side, generally throughout the whole essay.",
      },
    ],
    question:
      "Identify the question type of this prompt: \"Some believe social media has a positive effect on society, while others believe its effect is negative. Discuss both views and give your own opinion.\" Explain the two clues in the wording that tell you the type.",
    instructions: "Write your answer as a short paragraph identifying the type and quoting the exact words that gave it away.",
    minWords: 30,
    maxWords: 100,
  },
  {
    number: 4,
    title: "Understanding the Prompt",
    phase: 1,
    difficulty: "foundation",
    estimatedMinutes: 15,
    taskType: "task2",
    ieltsCriterion: ["task_response"],
    missionType: "lesson",
    learningObjective: "Break a prompt into its topic, its specific question(s), and every part that must be answered.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "Many Band 6 essays lose Task Response marks not because the writing is bad, but because part of the question was never actually answered. Before you plan, split every prompt into its parts.",
      },
      {
        type: "list",
        content: "Three things to extract from any prompt:",
        items: [
          "The topic — what general subject is this about?",
          "The specific claim or background statement — what viewpoint or situation is described?",
          "The exact task instruction(s) — often 1-2 sentences, sometimes containing two separate questions.",
        ],
      },
      {
        type: "example",
        content:
          "\"Many museums and historical sites are mainly visited by tourists, not local people. Why do you think this is the case? What can be done to encourage local people to visit these places?\" — Two separate questions here: a cause question AND a solution question. Both must be answered.",
      },
      {
        type: "callout",
        content: "If a prompt contains two question marks, it almost always contains two tasks. Answer both, ideally with roughly equal development.",
      },
    ],
    question:
      "Split this prompt into its topic, background statement, and exact task instruction(s): \"In many countries, more people now choose to live alone rather than with family or a partner. What are the reasons for this trend, and is it a positive or negative development?\"",
    instructions: "Write your breakdown as three short labelled parts: Topic / Background / Task instruction(s).",
    minWords: 30,
    maxWords: 120,
  },
  {
    number: 5,
    title: "Paraphrasing Basics",
    phase: 1,
    difficulty: "foundation",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "lexical_resource"],
    missionType: "paraphrase",
    learningObjective: "Paraphrase a prompt's topic sentence accurately without copying it word-for-word.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "A good introduction opens by paraphrasing the prompt, not repeating it. This shows the examiner you understood the question in your own words — and it's expected at every band above 5.",
      },
      {
        type: "list",
        content: "Three safe paraphrasing techniques:",
        items: [
          "Synonym swap — replace key content words with accurate synonyms (\"increase\" → \"rise\").",
          "Change word class — turn a verb into a noun or vice versa (\"pollution is increasing\" → \"the increase in pollution\").",
          "Reorder clauses — move the cause/effect or time clause to a different position in the sentence.",
        ],
      },
      {
        type: "example",
        content: "Original: \"Nowadays, more people prefer to work from home rather than commute to an office.\" → Paraphrase: \"An increasing number of employees today favour remote working over a daily commute.\"",
      },
      {
        type: "callout",
        content: "Never paraphrase specific data, named places, or numbers in a Task 1 report — only Task 2 topic sentences are paraphrased this way.",
      },
    ],
    question: "Paraphrase this sentence: \"Many young people leave their hometown to study or work in big cities.\"",
    instructions: "Write one paraphrased sentence. Do not simply reorder the same three or four words — change at least two content words.",
    minWords: 10,
    maxWords: 40,
  },
  {
    number: 6,
    title: "Avoiding Bad Paraphrasing",
    phase: 1,
    difficulty: "foundation",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["lexical_resource"],
    missionType: "paraphrase",
    learningObjective: "Recognise and avoid the three most common paraphrasing mistakes.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "Paraphrasing badly is often worse than not paraphrasing at all, because it can introduce errors or distort the original meaning.",
      },
      {
        type: "list",
        content: "Three common paraphrasing mistakes:",
        items: [
          "Meaning shift — the paraphrase says something subtly different from the original.",
          "Thesaurus abuse — swapping a word for an obscure synonym that doesn't fit naturally (\"big\" → \"copious\").",
          "Over-paraphrasing — changing so much that a reader would struggle to see it's the same topic.",
        ],
      },
      {
        type: "comparison",
        content: "Meaning shift example",
        before: "Original: \"Some people think universities should be free.\" Bad paraphrase: \"Some people think universities are already free.\"",
        after: "Good paraphrase: \"Some believe that university education ought to have no tuition cost.\"",
      },
      {
        type: "callout",
        content: "Rule of thumb: read your paraphrase back and ask \"does this mean exactly the same thing as the original?\" If you're not sure, simplify rather than reach for a fancier word.",
      },
    ],
    question:
      "Here is a paraphrase with a meaning-shift error: Original: \"Governments should spend more money on public healthcare.\" Paraphrase: \"Governments currently spend a great deal of money on public healthcare.\" Identify the error and write a corrected paraphrase.",
    instructions: "Explain the mistake in one sentence, then give your corrected paraphrase.",
    minWords: 20,
    maxWords: 80,
  },
  {
    number: 7,
    title: "Writing a Clear Position",
    phase: 1,
    difficulty: "foundation",
    estimatedMinutes: 15,
    taskType: "task2",
    ieltsCriterion: ["task_response"],
    missionType: "introduction",
    learningObjective: "State a clear, specific position that a reader could not mistake for the opposite view.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "For every band above 6, your introduction needs a position statement — a sentence that leaves no doubt what you actually think, not a vague gesture toward \"both sides have points.\"",
      },
      {
        type: "comparison",
        content: "Vague vs clear position",
        before: "Vague: \"There are advantages and disadvantages to this issue.\"",
        after: "Clear: \"This essay argues that the disadvantages of social media for teenagers substantially outweigh its benefits.\"",
      },
      {
        type: "list",
        content: "A strong position statement usually:",
        items: [
          "Names the specific side you are taking, not just \"I agree\" or \"I disagree.\"",
          "Uses confident language (\"I firmly believe\", \"this essay argues\") rather than hedging on every point.",
          "Stays consistent with the stance you take in every body paragraph that follows.",
        ],
      },
    ],
    question:
      "Write one clear position statement for this prompt: \"Some people think that the best way to reduce crime is to give longer prison sentences. Others, however, believe there are better alternative ways of reducing crime. Discuss both views and give your own opinion.\"",
    instructions: "Write exactly one sentence that clearly states your own opinion, in a form you could use in your introduction.",
    minWords: 15,
    maxWords: 50,
  },
  {
    number: 8,
    title: "Thesis Statements",
    phase: 1,
    difficulty: "foundation",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "introduction",
    learningObjective: "Write a thesis statement that previews your essay's main supporting ideas, not just your opinion.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content:
          "A thesis statement goes one step further than a position statement: it tells the reader, in outline, what your body paragraphs will actually argue. This is what lets an examiner predict your essay's structure from the introduction alone — a strong Coherence signal.",
      },
      {
        type: "example",
        content:
          "Position only: \"This essay argues that remote work benefits both employees and employers.\" Full thesis: \"This essay argues that remote work benefits both employees and employers, as it improves work-life balance while reducing overhead costs for companies.\"",
      },
      {
        type: "callout",
        content:
          "Your thesis previews reasons, not examples. Save the specific example (a company, a statistic, a personal case) for the body paragraphs.",
      },
    ],
    question:
      "Write a full thesis statement (position + the 2 reasons your essay will develop) for: \"Some people believe that unpaid community service should be a compulsory part of high school programmes. To what extent do you agree or disagree?\"",
    instructions: "One or two sentences: your position, plus the two reasons you would develop in your body paragraphs.",
    minWords: 20,
    maxWords: 60,
  },
  {
    number: 9,
    title: "Strong Introductions",
    phase: 1,
    difficulty: "developing",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion"],
    missionType: "introduction",
    learningObjective: "Combine paraphrase, position, and thesis into one complete, well-formed introduction.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "You now have all three ingredients from missions 5, 7, and 8. A complete Task 2 introduction is simply: paraphrase + position + thesis, in that order, in 2-4 sentences.",
      },
      {
        type: "list",
        content: "Checklist for a complete introduction:",
        items: [
          "Sentence 1: paraphrases the prompt's topic — never copies it word for word.",
          "Sentence 2 (or combined with sentence 1): states your clear position.",
          "Final sentence: previews the 1-2 main reasons/ideas your body paragraphs will develop.",
          "Total length: roughly 40-60 words — long enough to do the job, short enough to leave room for development.",
        ],
      },
      {
        type: "example",
        content:
          "\"An increasing number of countries are choosing to make community service compulsory during secondary education. While some argue this places an unfair burden on students, this essay contends that mandatory service is a valuable requirement, as it builds practical life skills and strengthens ties between young people and their local communities.\"",
      },
    ],
    question:
      "Write a complete introduction (paraphrase + position + thesis) for: \"Some people believe that unpaid community service should be a compulsory part of high school programmes. To what extent do you agree or disagree?\"",
    instructions: "Aim for 40-60 words. This mission is scored primarily on Task Response and Coherence & Cohesion.",
    minWords: 40,
    maxWords: 70,
  },
  {
    number: 10,
    title: "Introduction Rewrite",
    phase: 1,
    difficulty: "developing",
    estimatedMinutes: 20,
    taskType: "task2",
    ieltsCriterion: ["task_response", "coherence_cohesion", "lexical_resource"],
    missionType: "rewrite",
    learningObjective: "Diagnose and fix the specific weaknesses in a Band 6 introduction.",
    hasFullContent: true,
    isPublished: true,
    lessonContent: [
      {
        type: "paragraph",
        content: "Below is a real-style Band 6 introduction. It has three specific weaknesses. Your job is to identify and fix them, not to rewrite it from scratch in your own words.",
      },
      {
        type: "example",
        content:
          "Weak introduction (Band 6): \"Nowadays technology is very important in our life. Some people think technology is good for education but others think it is bad. In this essay I will talk about both side and my opinion.\"",
      },
      {
        type: "list",
        content: "The three weaknesses to find:",
        items: [
          "The paraphrase is too generic (\"technology is very important in our life\" says almost nothing specific).",
          "There's a grammar slip (\"both side\" — missing plural).",
          "The thesis doesn't preview any actual reasons — \"I will talk about both side and my opinion\" is a plan, not a thesis.",
        ],
      },
    ],
    question:
      "Rewrite the weak introduction above so that it: (1) paraphrases the topic specifically, (2) fixes the grammar error, and (3) previews real reasons in the thesis. The original prompt was: \"Some people think technology has improved education, while others think it has created new problems. Discuss both views and give your own opinion.\"",
    instructions: "Write your improved introduction only. Keep it 40-70 words.",
    minWords: 40,
    maxWords: 80,
  },
];

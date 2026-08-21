export interface AnatomySegment {
  id: string;
  label: string;
  text: string;
  explanation: string;
}

export interface AnatomyExample {
  id: string;
  title: string;
  segments: AnatomySegment[];
}

/** Product spec section 20 — clicking a part of the essay explains its purpose. */
export const ESSAY_ANATOMY_EXAMPLE: AnatomyExample = {
  id: "community-service",
  title: "Some believe unpaid community service should be compulsory in high school. Discuss.",
  segments: [
    {
      id: "context",
      label: "Context / Paraphrase",
      text: "An increasing number of countries are choosing to make community service compulsory during secondary education.",
      explanation: "Paraphrases the prompt's topic in different words, showing the examiner you understood the question without copying it.",
    },
    {
      id: "position",
      label: "Position",
      text: "While some argue this places an unfair burden on students,",
      explanation: "Briefly acknowledges the opposing view before the writer's own stance — useful for discussion-type prompts.",
    },
    {
      id: "thesis",
      label: "Thesis",
      text: "this essay contends that mandatory service is a valuable requirement, as it builds practical life skills and strengthens ties between young people and their local communities.",
      explanation: "States the writer's position clearly and previews the two reasons the body paragraphs will develop.",
    },
    {
      id: "topic-sentence",
      label: "Topic Sentence",
      text: "Firstly, requiring students to perform community service helps them develop practical skills that are not taught in a traditional classroom.",
      explanation: "Announces the one controlling idea for this paragraph — practical skill-building.",
    },
    {
      id: "explanation",
      label: "Explanation",
      text: "Tasks such as organising events or assisting vulnerable groups require communication, planning, and problem-solving under real conditions.",
      explanation: "Explains the mechanism behind the topic sentence's claim — why or how it is true.",
    },
    {
      id: "evidence",
      label: "Evidence / Example",
      text: "For instance, a student who helps coordinate a local food bank must manage logistics and communicate with diverse volunteers.",
      explanation: "A specific, concrete example that makes the abstract claim believable and countable as evidence.",
    },
    {
      id: "result",
      label: "Result",
      text: "As a result, students graduate with tangible, transferable skills that benefit them in future employment.",
      explanation: "States the consequence or outcome of the point just made — closing the logical loop.",
    },
    {
      id: "link",
      label: "Link",
      text: "This benefit alone justifies making such programmes a standard part of secondary education.",
      explanation: "Connects the paragraph's point back to the essay's overall thesis.",
    },
    {
      id: "restated-position",
      label: "Restated Position",
      text: "In conclusion, although mandatory service requires students' time,",
      explanation: "Briefly re-acknowledges the concession before restating the final position — mirrors the introduction's structure.",
    },
    {
      id: "summary",
      label: "Summary",
      text: "its benefits in skill-building and community connection make it a worthwhile requirement for secondary education.",
      explanation: "Summarises the reasoning that led to the position, without introducing any new argument.",
    },
  ],
};

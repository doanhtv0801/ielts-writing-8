export interface WritingPromptSeed {
  id: string;
  taskType: "task1" | "task2";
  chartType?: "line" | "bar" | "pie" | "table" | "mixed" | "process" | "map";
  topic: string;
  prompt: string;
  minWords: number;
  recommendedMinutes: number;
}

/** Reusable prompt bank for free practice and the Exam Simulator. */
export const WRITING_PROMPTS: WritingPromptSeed[] = [
  {
    id: "t2-remote-work",
    taskType: "task2",
    topic: "Work",
    prompt:
      "In many countries, more employees are working from home rather than in a traditional office. Do the advantages of this trend outweigh the disadvantages?",
    minWords: 250,
    recommendedMinutes: 40,
  },
  {
    id: "t2-social-media",
    taskType: "task2",
    topic: "Media",
    prompt:
      "Some people believe social media has a positive effect on society, while others believe its effect is negative. Discuss both views and give your own opinion.",
    minWords: 250,
    recommendedMinutes: 40,
  },
  {
    id: "t2-university-tuition",
    taskType: "task2",
    topic: "Education",
    prompt: "Some people believe university education should be free for all students. To what extent do you agree or disagree?",
    minWords: 250,
    recommendedMinutes: 40,
  },
  {
    id: "t2-city-housing",
    taskType: "task2",
    topic: "Urbanisation",
    prompt:
      "In many major cities, housing has become increasingly unaffordable for average earners. What are the causes of this problem, and what measures could be taken to address it?",
    minWords: 250,
    recommendedMinutes: 40,
  },
  {
    id: "t2-tourism-impact",
    taskType: "task2",
    topic: "Tourism",
    prompt:
      "Tourism brings significant economic benefits to many countries, but it can also cause serious problems. Do the advantages of tourism outweigh the disadvantages?",
    minWords: 250,
    recommendedMinutes: 40,
  },
  {
    id: "t1-internet-usage-line",
    taskType: "task1",
    chartType: "line",
    topic: "Technology",
    prompt:
      "The line graph below shows internet usage rates in three countries between 2000 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    minWords: 150,
    recommendedMinutes: 20,
  },
  {
    id: "t1-energy-sources-pie",
    taskType: "task1",
    chartType: "pie",
    topic: "Environment",
    prompt:
      "The pie charts below show the proportion of electricity generated from different sources in a country in 2000 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    minWords: 150,
    recommendedMinutes: 20,
  },
  {
    id: "t1-employment-bar",
    taskType: "task1",
    chartType: "bar",
    topic: "Work",
    prompt:
      "The bar chart below shows employment rates by sector in four countries in 2022. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    minWords: 150,
    recommendedMinutes: 20,
  },
  {
    id: "t1-glass-recycling-process",
    taskType: "task1",
    chartType: "process",
    topic: "Environment",
    prompt: "The diagram below shows the process of recycling glass bottles. Summarise the information by describing the main stages of the process.",
    minWords: 150,
    recommendedMinutes: 20,
  },
  {
    id: "t1-town-map-change",
    taskType: "task1",
    chartType: "map",
    topic: "Urbanisation",
    prompt: "The maps below show the town of Ashford in 1990 and in 2020. Summarise the information by describing the main changes.",
    minWords: 150,
    recommendedMinutes: 20,
  },
];

export function randomTask1Prompt(): WritingPromptSeed {
  const options = WRITING_PROMPTS.filter((p) => p.taskType === "task1");
  return options[Math.floor(Math.random() * options.length)];
}

export function randomTask2Prompt(): WritingPromptSeed {
  const options = WRITING_PROMPTS.filter((p) => p.taskType === "task2");
  return options[Math.floor(Math.random() * options.length)];
}

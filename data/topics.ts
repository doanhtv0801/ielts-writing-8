export interface Topic {
  slug: string;
  name: string;
  description: string;
}

/** Mirrors supabase/migrations/0002_seed_reference_data.sql (topics table). */
export const TOPICS: Topic[] = [
  { slug: "education", name: "Education", description: "Schooling, universities, learning outcomes, access to education." },
  { slug: "technology", name: "Technology", description: "Digital tools, automation, the internet, AI." },
  { slug: "environment", name: "Environment", description: "Climate change, conservation, pollution, sustainability." },
  { slug: "health", name: "Health", description: "Public health, healthcare systems, lifestyle, nutrition." },
  { slug: "crime", name: "Crime", description: "Crime prevention, punishment, the justice system." },
  { slug: "government", name: "Government", description: "Public policy, funding priorities, regulation." },
  { slug: "work", name: "Work", description: "Employment, careers, workplace culture, remote work." },
  { slug: "globalisation", name: "Globalisation", description: "International trade, cultural exchange, global interdependence." },
  { slug: "transportation", name: "Transportation", description: "Public transport, cars, infrastructure, urban mobility." },
  { slug: "culture", name: "Culture", description: "Traditions, heritage, cultural identity and change." },
  { slug: "media", name: "Media", description: "News, journalism, social media, information consumption." },
  { slug: "advertising", name: "Advertising", description: "Marketing, consumerism, persuasion techniques." },
  { slug: "tourism", name: "Tourism", description: "Travel, the tourism industry, its impact on destinations." },
  { slug: "urbanisation", name: "Urbanisation", description: "City growth, housing, infrastructure pressure." },
  { slug: "family", name: "Family", description: "Family structure, parenting, generational change." },
  { slug: "science", name: "Science", description: "Scientific research, funding, innovation." },
  { slug: "economy", name: "Economy", description: "Economic growth, inequality, trade, taxation." },
];

export function getTopicBySlug(slug: string): Topic | undefined {
  return TOPICS.find((t) => t.slug === slug);
}

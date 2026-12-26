export const categories = ["CTF write-up", "Networking tutorial", "Security research", "Python security script", "Vulnerability analysis", "Practical project"] as const;

export type Article = {
  slug: string; title: string; category: (typeof categories)[number];
  date: string; // YYYY-MM-DD
  summary: string; body: { heading?: string; text?: string; code?: string }[];
};

/** Add an object here to publish. It appears on /blog, /lab and the sitemap. */
export const articles: Article[] = [];

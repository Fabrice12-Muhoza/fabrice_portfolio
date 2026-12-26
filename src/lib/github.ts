import { site } from "@/content/site";

export type Repo = { id: number; name: string; html_url: string; description: string | null; language: string | null; pushed_at: string; fork: boolean; private: boolean };
type Event = { id: string; type: string; created_at: string; repo: { name: string } };

async function get<T>(url: string, init: RequestInit = {}): Promise<T | null> {
  const token = process.env.GITHUB_TOKEN;
  try {
    const res = await fetch(url, {
      ...init,
      headers: { Accept: "application/vnd.github+json", "User-Agent": "portfolio", ...(token && { Authorization: `Bearer ${token}` }) },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8000),
    });
    return res.ok ? ((await res.json()) as T) : null;
  } catch { return null; }
}

export async function getGitHub() {
  const base = `https://api.github.com/users/${site.githubUser}`;
  const [repos, events, graph] = await Promise.all([
    get<Repo[]>(`${base}/repos?per_page=100&sort=pushed`),
    get<Event[]>(`${base}/events/public?per_page=8`),
    process.env.GITHUB_TOKEN
      ? get<{ data?: { user?: { contributionsCollection: { contributionCalendar: { totalContributions: number } } } } }>("https://api.github.com/graphql", {
          method: "POST",
          body: JSON.stringify({ query: "query($l:String!){user(login:$l){contributionsCollection{contributionCalendar{totalContributions}}}}", variables: { l: site.githubUser } }),
        })
      : null,
  ]);
  return {
    repos: Array.isArray(repos) ? repos.filter((r) => !r.private) : null,
    events: Array.isArray(events) ? events : null,
    contributions: graph?.data?.user?.contributionsCollection.contributionCalendar.totalContributions ?? null,
  };
}

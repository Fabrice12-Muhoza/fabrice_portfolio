import { getGitHub } from "@/lib/github";
import { site } from "@/content/site";

const date = (s: string) => new Date(s).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Africa/Kigali" });

export default async function GitHubFeed() {
  const { repos, events, contributions } = await getGitHub();
  const profile = <a className="text-cyan underline" href={site.github} rel="noopener noreferrer" target="_blank">View the GitHub profile</a>;
  if (!repos) return <div className="card text-muted">Live GitHub data is unavailable right now. {profile}.</div>;
  const languages = [...new Set(repos.map((r) => r.language).filter(Boolean))];
  return (
    <div className="space-y-5">
      <p className="text-sm text-muted">{repos.length} public repositories{languages.length > 0 && ` · ${languages.join(", ")}`}{contributions !== null && ` · ${contributions} contributions in the past year`} · {profile}</p>
      <ul className="grid gap-4 sm:grid-cols-2">{repos.slice(0, 6).map((r) => (
        <li key={r.id} className="card">
          <a href={r.html_url} target="_blank" rel="noopener noreferrer" className="font-semibold break-words hover:text-cyan">{r.name}</a>
          <p className="my-2 text-sm text-muted">{r.description || "No description provided."}</p>
          <p className="font-mono text-xs text-muted">{r.language || "—"} · updated {date(r.pushed_at)}{r.fork && " · fork"}</p>
        </li>
      ))}</ul>
      {events && events.length > 0 && (
        <div className="card"><h3 className="mb-2 font-semibold">Recent public activity</h3>
          <ul className="space-y-1 text-sm text-muted">{events.map((e) => <li key={e.id} className="break-words">{e.type.replace(/Event$/, "")} · {e.repo.name} · {date(e.created_at)}</li>)}</ul>
        </div>
      )}
    </div>
  );
}

import { Suspense } from "react";
import GitHubFeed from "@/components/GitHubFeed";
import ProjectCard from "@/components/ProjectCard";
import { PageHeader, Section } from "@/components/ui";
import { projects } from "@/content/projects";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Projects", "Independent and Mildev technology projects.", "/projects");
export const revalidate = 3600;

export default function Projects() {
  return (
    <>
      <PageHeader eyebrow="Projects" title="Projects and case studies">My independent work, and Mildev initiatives I represent. Each shows its real status.</PageHeader>
      <Section><div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{projects.map((p) => <ProjectCard key={p.slug} p={p} />)}</div></Section>
      <Section title="Live from GitHub"><Suspense fallback={<p className="card animate-pulse text-muted">Loading repositories…</p>}><GitHubFeed /></Suspense></Section>
    </>
  );
}

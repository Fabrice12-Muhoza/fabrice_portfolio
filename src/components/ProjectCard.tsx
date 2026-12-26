import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";

export default function ProjectCard({ p }: { p: Project }) {
  return (
    <Link href={`/projects/${p.slug}`} className="card group flex h-full flex-col gap-3 transition hover:border-cyan">
      <div className="flex flex-wrap gap-2">{p.org && <span className="chip !text-violet">{p.org}</span>}<span className="chip">{p.status}</span></div>
      <h3 className="flex items-start justify-between gap-3 text-xl font-semibold">{p.title}<ArrowUpRight className="size-5 shrink-0 text-muted group-hover:text-cyan" aria-hidden /></h3>
      <p className="text-sm text-muted">{p.summary}</p>
    </Link>
  );
}

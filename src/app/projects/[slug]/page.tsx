import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ExternalLink } from "lucide-react";
import { PageHeader, Section, List } from "@/components/ui";
import { projects } from "@/content/projects";
import { pageMeta } from "@/lib/meta";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? pageMeta(p.title, p.summary, `/projects/${p.slug}`) : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <>
      <PageHeader eyebrow={`${p.org ?? "Independent project"} · ${p.status}`} title={p.title}>{p.summary}</PageHeader>
      <Section title="Overview"><div className="max-w-3xl space-y-4 text-muted">{p.overview.map((t) => <p key={t}>{t}</p>)}<p><strong className="text-ink">Role:</strong> {p.role}</p></div>
        {p.repo ? <a className="btn mt-5" href={p.repo} target="_blank" rel="noopener noreferrer">GitHub repository <ExternalLink className="size-4" aria-hidden /></a>
          : <p className="mt-5 text-sm text-muted">No public repository linked.</p>}
      </Section>
      {p.contributions && <Section title="My contribution"><List items={p.contributions} /></Section>}
      {p.why && <Section title="Why it matters"><p className="max-w-3xl text-muted">{p.why}</p></Section>}
      {p.architecture.length > 0 && <Section title="Technical architecture">
        <ol className="flex flex-col items-stretch gap-3 lg:flex-row lg:items-center">{p.architecture.map((a, i) => (
          <li key={a} className="flex flex-1 flex-col items-center gap-3 lg:flex-row">
            <div className="card w-full flex-1 !p-4 text-center font-mono text-xs">{a}</div>
            {i < p.architecture.length - 1 && <ArrowRight className="size-4 shrink-0 rotate-90 text-cyan lg:rotate-0" aria-hidden />}
          </li>))}</ol>
        {p.org && <p className="mt-3 text-xs text-muted">Component overview; it does not describe exact data flows.</p>}
      </Section>}
      {p.stack.length > 0 && <Section title="Technologies"><div className="flex flex-wrap gap-2">{p.stack.map((s) => <span key={s} className="chip">{s}</span>)}</div></Section>}
      <Section title="Development status">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="card"><h3 className="mb-3 font-semibold">Implemented</h3>{p.implemented.length ? <List items={p.implemented} /> : <p className="text-muted">No features confirmed for publication yet.</p>}</div>
          <div className="card"><h3 className="mb-3 font-semibold">Proposed or pending</h3><List items={p.planned} /></div>
        </div>
      </Section>
      <Section title="Screenshots">
        {p.screenshots.length ? <div className="grid gap-4 md:grid-cols-2">{p.screenshots.map((s) => <Image key={s.src} {...s} alt={s.alt} className="rounded-xl border border-line" />)}</div>
          : <div className="card border-dashed text-muted">Screenshots will be added when available.</div>}
        {p.output && <figure className="mt-4"><pre className="card overflow-x-auto font-mono text-xs">{p.output}</pre><figcaption className="mt-2 text-xs text-muted">Result for the repository&apos;s 4-packet sample file.</figcaption></figure>}
      </Section>
      {p.lessons.length > 0 && <Section title="Lessons learned"><List items={p.lessons} /></Section>}
      <Section><Link href="/projects" className="btn">Back to projects</Link></Section>
    </>
  );
}

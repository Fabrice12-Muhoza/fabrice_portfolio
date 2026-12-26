import { PageHeader, Section } from "@/components/ui";
import { experience } from "@/content/experience";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Experience", "Professional experience and initiatives.", "/experience");

export default function Experience() {
  return (
    <>
      <PageHeader eyebrow="Involvement" title="Professional experience and initiatives" />
      <Section><ol className="space-y-5 border-l border-line pl-5">{experience.map((e) => (
        <li key={e.org} className="card">
          <p className="font-mono text-xs text-cyan">{e.type}</p>
          <h2 className="mt-1 text-2xl font-semibold">{e.org}</h2>
          <p className="text-sm">{e.role}</p>
          <p className="my-3 text-muted">{e.description}</p>
          <div className="flex flex-wrap gap-2">{e.areas.map((a) => <span key={a} className="chip">{a}</span>)}</div>
        </li>))}</ol>
      </Section>
    </>
  );
}

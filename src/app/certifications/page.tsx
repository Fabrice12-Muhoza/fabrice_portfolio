import { Award, ExternalLink } from "lucide-react";
import { PageHeader, Section } from "@/components/ui";
import { certifications, pending } from "@/content/certifications";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Certifications", "Cisco Networking Academy and Digital Talent Program completions.", "/certifications");

export default function Certifications() {
  return (
    <>
      <PageHeader eyebrow="Credentials" title="Certifications and training">Completed courses and exams, with verification links where available.</PageHeader>
      {(["Cisco Networking Academy", "Digital Talent Program"] as const).map((group) => (
        <Section key={group} title={group}>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{certifications.filter((c) => c.group === group).map((c) => (
            <article key={c.title} className="card flex flex-col gap-3 bg-gradient-to-b from-violet/10 to-surface">
              <Award className="size-8 text-cyan" aria-hidden />
              <h3 className="text-xl font-semibold">{c.title}</h3>
              <p className="text-sm">{c.provider}</p>
              {c.date && <p className="font-mono text-xs text-cyan">Completed {c.date}</p>}
              {c.signatory && <p className="text-xs text-muted">{c.signatory}</p>}
              <p className="text-sm text-muted">{c.description}</p>
              {c.certId && <p className="break-all font-mono text-xs text-muted">ID {c.certId}</p>}
              <p className="mt-auto pt-2 text-sm">{c.verifyUrl
                ? <a className="inline-flex items-center gap-1 text-cyan underline" href={c.verifyUrl} target="_blank" rel="noopener noreferrer">{c.verifyLabel ?? "Verify credential"} <ExternalLink className="size-3.5" aria-hidden /></a>
                : <span className="text-muted">Certificate available on request</span>}</p>
            </article>
          ))}</div>
        </Section>
      ))}
      <Section title="Learn-A-Thon courses not yet completed"><div className="flex flex-wrap gap-2">{pending.map((m) => <span key={m} className="chip">{m}</span>)}</div></Section>
    </>
  );
}

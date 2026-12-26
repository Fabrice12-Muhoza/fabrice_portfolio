import Link from "next/link";
import { PageHeader, Section } from "@/components/ui";
import { articles } from "@/content/articles";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Blog", "Cybersecurity and networking articles.", "/blog");

export default function Blog() {
  return (
    <>
      <PageHeader eyebrow="Blog" title="Notes on networking and security" />
      <Section>{articles.length === 0
        ? <div className="card border-dashed text-muted">No articles published yet. The first write-up will appear here.</div>
        : <ul className="space-y-4">{[...articles].sort((a, b) => b.date.localeCompare(a.date)).map((a) => (
          <li key={a.slug} className="card"><p className="font-mono text-xs text-cyan">{a.category} · {a.date}</p><h2 className="text-xl font-semibold"><Link href={`/blog/${a.slug}`}>{a.title}</Link></h2><p className="text-muted">{a.summary}</p></li>))}</ul>}
      </Section>
    </>
  );
}

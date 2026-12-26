import Link from "next/link";
import Lab from "@/components/Lab";
import { PageHeader, Section } from "@/components/ui";
import { articles, categories } from "@/content/articles";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Cybersecurity Lab", "Educational demonstrations of networking and security workflows.", "/lab");

export default function LabPage() {
  return (
    <>
      <PageHeader eyebrow="Cybersecurity Lab" title="Explore how it works">Educational demonstrations using sample or invented data. They are not live monitoring or a real security assessment.</PageHeader>
      <Section><Lab /></Section>
      <Section title="Write-ups and research">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{categories.map((c) => {
          const found = articles.filter((a) => a.category === c);
          return <div key={c} className="card"><h3 className="font-semibold">{c}</h3>
            {found.length ? found.map((a) => <Link key={a.slug} className="mt-2 block text-sm text-cyan" href={`/blog/${a.slug}`}>{a.title}</Link>) : <p className="mt-2 text-sm text-muted">Nothing published yet.</p>}</div>;
        })}</div>
      </Section>
    </>
  );
}

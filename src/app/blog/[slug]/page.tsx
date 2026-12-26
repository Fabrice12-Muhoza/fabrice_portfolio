import { notFound } from "next/navigation";
import { PageHeader, Section } from "@/components/ui";
import { articles } from "@/content/articles";
import { pageMeta } from "@/lib/meta";

type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => articles.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  return a ? pageMeta(a.title, a.summary, `/blog/${a.slug}`) : {};
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  if (!a) notFound();
  return (
    <article>
      <PageHeader eyebrow={`${a.category} · ${a.date}`} title={a.title}>{a.summary}</PageHeader>
      <Section><div className="max-w-3xl space-y-4">{a.body.map((b, i) => (
        <div key={i}>{b.heading && <h2 className="mb-2 text-2xl font-semibold">{b.heading}</h2>}{b.text && <p className="text-muted">{b.text}</p>}{b.code && <pre className="card overflow-x-auto font-mono text-sm">{b.code}</pre>}</div>
      ))}</div></Section>
    </article>
  );
}

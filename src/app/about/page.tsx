import Image from "next/image";
import { site } from "@/content/site";
import { PageHeader, Section, List } from "@/components/ui";
import { bio, careerDirections, education, earlierEducation } from "@/content/profile";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("About", "Biography and education of Fabrice MUHOZA.", "/about");

export default function About() {
  return (
    <>
      <PageHeader eyebrow="About" title="Learning by building secure systems">From packet analysis and network troubleshooting to security tooling and software, I turn theory into practical systems.</PageHeader>
      <Section>
        <div className="grid items-start gap-10 md:grid-cols-[1fr_2fr]">
          <Image {...site.photo} alt={site.photo.alt} sizes="(min-width: 768px) 360px, 80vw" className="w-full max-w-sm rounded-2xl border border-line" />
          <div className="space-y-5 text-lg text-muted">{bio.map((p) => <p key={p}>{p}</p>)}</div>
        </div>
      </Section>
      <Section title="Education">
        <div className="card max-w-3xl"><h3 className="text-xl font-semibold">{education.school}</h3>
          <p className="mt-2">{education.program} · {education.level}</p><p className="text-muted">{education.period}</p></div>
        {earlierEducation.map(([what, where, when]) => <div key={what} className="card mt-4 max-w-3xl"><h3 className="font-semibold">{what}</h3><p>{where}</p><p className="text-muted">{when}</p></div>)}
      </Section>
      <Section title="Career direction"><List items={careerDirections} /></Section>
    </>
  );
}

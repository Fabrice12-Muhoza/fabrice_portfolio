import SkillsExplorer from "@/components/SkillsExplorer";
import { PageHeader, Section } from "@/components/ui";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Skills", "Networking, cybersecurity, programming and systems skills.", "/skills");

export default function Skills() {
  return (
    <>
      <PageHeader eyebrow="Skills" title="Technical capabilities">Labels describe where I am now: Learning, Developing, or Practical Experience.</PageHeader>
      <Section><SkillsExplorer /></Section>
    </>
  );
}

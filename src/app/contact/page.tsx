import { Code2, Mail, Link2 } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { PageHeader, Section } from "@/components/ui";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Contact", "Get in touch with Fabrice MUHOZA.", "/contact");

export default function Contact() {
  return (
    <>
      <PageHeader eyebrow="Contact" title="Let's talk">Questions, collaboration and learning opportunities are welcome.</PageHeader>
      <Section>
        <div className="grid gap-6 lg:grid-cols-[1fr_1.6fr]">
          <ul className="space-y-4">
            <li className="card flex gap-3"><Code2 className="text-cyan" aria-hidden /><a className="break-all" href={site.github} target="_blank" rel="noopener noreferrer">github.com/{site.githubUser}</a></li>
            <li className="card flex gap-3"><Mail className="text-cyan" aria-hidden />{site.email ? <a className="break-all" href={`mailto:${site.email}`}>{site.email}</a> : <span className="text-muted">Email address coming soon</span>}</li>
            <li className="card flex gap-3"><Link2 className="text-cyan" aria-hidden />{site.linkedin ? <a href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a> : <span className="text-muted">LinkedIn profile coming soon</span>}</li>
          </ul>
          <ContactForm />
        </div>
      </Section>
    </>
  );
}

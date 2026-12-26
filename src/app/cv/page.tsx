import Link from "next/link";
import { Download, FileText } from "lucide-react";
import { PageHeader, Section } from "@/components/ui";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("CV", "Curriculum vitae of Fabrice MUHOZA.", "/cv");

export default function CV() {
  return (
    <>
      <PageHeader eyebrow="Curriculum vitae" title="Download CV" />
      <Section>
        <div className="card max-w-xl space-y-4"><FileText className="size-8 text-cyan" aria-hidden />
          {site.cvFile ? <a className="btn btn-primary" href={site.cvFile} download><Download className="size-4" aria-hidden />Download PDF</a>
            : <><p className="text-muted">The CV is being prepared and will be available here.</p><Link className="btn" href="/contact">Request it by message</Link></>}
        </div>
      </Section>
    </>
  );
}

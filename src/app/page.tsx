import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download, Mail, CheckCircle2 } from "lucide-react";
import NetworkCanvas from "@/components/NetworkCanvas";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import { Section } from "@/components/ui";
import { site } from "@/content/site";
import { focus } from "@/content/profile";
import { projects } from "@/content/projects";

export default function Home() {
  return (
    <>
      <div className="relative overflow-hidden border-b border-line">
        <NetworkCanvas />
        <div className="wrap relative grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-[1.7fr_1fr]">
          <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan">{site.title}</p>
          <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/5 px-3 py-1.5 text-xs text-ink">
            <CheckCircle2 className="size-4 text-cyan" aria-hidden />
            {site.availability}
          </p>
          <h1 className="mt-5 max-w-3xl text-5xl font-semibold sm:text-6xl">{site.headline}</h1>
          <p className="mt-6 max-w-2xl text-lg text-muted">{site.intro}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link className="btn btn-primary" href="/projects">View My Work <ArrowRight className="size-4" aria-hidden /></Link>
            <Link className="btn glass" href="/cv"><Download className="size-4" aria-hidden />Download CV</Link>
            <Link className="btn glass" href="/contact"><Mail className="size-4" aria-hidden />Contact Me</Link>
          </div>
          <div className="mt-10 grid max-w-2xl grid-cols-3 gap-3 border-t border-line pt-6">
            <div><strong className="block text-2xl text-cyan">2</strong><span className="text-xs text-muted">Technical internships</span></div>
            <div><strong className="block text-2xl text-cyan">5</strong><span className="text-xs text-muted">Projects and initiatives</span></div>
            <div><strong className="block text-2xl text-cyan">4</strong><span className="text-xs text-muted">Core focus areas</span></div>
          </div>
          </div>
          <Image {...site.photo} alt={site.photo.alt} preload sizes="(min-width: 1024px) 380px, 80vw" className="mx-auto w-full max-w-sm rounded-2xl border border-line shadow-[0_0_60px_-15px_rgba(56,217,255,0.45)]" />
        </div>
      </div>
      <Section title="Where I focus">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{focus.map(([t, d], i) => <Reveal key={t} delay={i * .07}><div className="card h-full"><h3 className="mb-2 font-semibold">{t}</h3><p className="text-sm text-muted">{d}</p></div></Reveal>)}</div>
      </Section>
      <Section title="Selected projects">
        <div className="grid gap-4 md:grid-cols-3">{projects.slice(0, 3).map((p) => <ProjectCard key={p.slug} p={p} />)}</div>
        <Link className="btn mt-6" href="/projects">All projects</Link>
      </Section>
    </>
  );
}

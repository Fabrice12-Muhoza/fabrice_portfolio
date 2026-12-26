import type { ReactNode } from "react";

export function PageHeader({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <header className="wrap pt-16 pb-10">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">{eyebrow}</p>
      <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">{title}</h1>
      {children && <p className="mt-4 max-w-2xl text-muted">{children}</p>}
    </header>
  );
}
export function Section({ title, children }: { title?: string; children: ReactNode }) {
  return <section className="wrap py-10">{title && <h2 className="mb-6 text-2xl font-semibold sm:text-3xl">{title}</h2>}{children}</section>;
}
export function List({ items }: { items: string[] }) {
  return <ul className="space-y-1.5 text-muted">{items.map((i) => <li key={i} className="flex gap-2"><span aria-hidden className="text-cyan">▹</span>{i}</li>)}</ul>;
}

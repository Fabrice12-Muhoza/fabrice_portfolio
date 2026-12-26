"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, ShieldCheck, X } from "lucide-react";
import { nav, site } from "@/content/site";

export default function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const links = nav.map(([href, label]) => {
    const active = href === "/" ? path === "/" : path.startsWith(href);
    return (
      <li key={href}>
        <Link href={href} onClick={() => setOpen(false)} aria-current={active ? "page" : undefined}
          className={`block rounded px-2.5 py-2 text-sm ${active ? "text-cyan" : "text-muted hover:text-ink"}`}>{label}</Link>
      </li>
    );
  });
  return (
    <nav aria-label="Main" className="glass sticky top-0 z-40 border-b border-line">
      <div className="wrap flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-display font-semibold"><ShieldCheck className="size-5 text-cyan" aria-hidden />{site.name}</Link>
        <ul className="hidden lg:flex">{links}</ul>
        <button className="p-2 lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
      </div>
      {open && <ul id="mobile-menu" className="wrap border-t border-line py-3 lg:hidden">{links}</ul>}
    </nav>
  );
}

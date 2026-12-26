"use client";
import { useState } from "react";
import { skillGroups } from "@/content/skills";

const width = { Learning: "33%", Developing: "62%", "Practical Experience": "88%" } as const;

export default function SkillsExplorer() {
  const [active, setActive] = useState("All");
  const groups = skillGroups.filter((g) => active === "All" || g.name === active);
  return (
    <>
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter skills">
        {["All", ...skillGroups.map((g) => g.name)].map((n) => (
          <button key={n} onClick={() => setActive(n)} aria-pressed={active === n} className={`btn ${active === n ? "btn-primary" : ""}`}>{n}</button>
        ))}
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        {groups.map((g) => (
          <section key={g.name} className="card">
            <h2 className="mb-4 text-xl font-semibold">{g.name}</h2>
            <ul className="space-y-4">{g.skills.map((s) => (
              <li key={s.name}>
                <div className="flex justify-between gap-3 text-sm"><span>{s.name}</span><span className="font-mono text-xs text-muted">{s.level}</span></div>
                <div className="mt-1.5 h-1 rounded bg-line" aria-hidden><div className="h-1 rounded bg-gradient-to-r from-cyan to-violet" style={{ width: width[s.level] }} /></div>
                {s.evidence && <p className="mt-1 text-xs text-muted">{s.evidence}</p>}
              </li>
            ))}</ul>
          </section>
        ))}
      </div>
    </>
  );
}

"use client";
import { useState, type FormEvent } from "react";

// Sample data copied from samples/traffic.csv in the public repository.
const packets = [
  { src: "192.168.1.10", dst: "8.8.8.8", proto: "DNS", len: 78, ports: "UDP dst 53" },
  { src: "192.168.1.10", dst: "142.250.190.14", proto: "TCP", len: 150, ports: "TCP 51520 → 443" },
  { src: "192.168.1.11", dst: "192.168.1.1", proto: "DNS", len: 72, ports: "UDP dst 53" },
  { src: "192.168.1.10", dst: "142.250.190.14", proto: "TCP", len: 120, ports: "TCP 51520 → 443" },
];

function Traffic() {
  const [i, setI] = useState(0);
  const bytes: Record<string, number> = {};
  packets.forEach((p) => (bytes[p.src] = (bytes[p.src] ?? 0) + p.len));
  const p = packets[i];
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <div className="card">
        <h3 className="mb-3 font-semibold">Packet inspection</h3>
        <ul className="space-y-2 font-mono text-xs">{packets.map((x, n) => (
          <li key={n}><button onClick={() => setI(n)} aria-pressed={n === i} className={`w-full rounded border p-2 text-left ${n === i ? "border-cyan" : "border-line"}`}>#{n + 1} {x.proto} {x.src} → {x.dst}</button></li>
        ))}</ul>
        <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 font-mono text-xs">
          {[["Source", p.src], ["Destination", p.dst], ["Protocol", p.proto], ["Length", `${p.len} bytes`], ["Ports", p.ports]].map(([k, v]) => <div key={k} className="contents"><dt className="text-muted">{k}</dt><dd>{v}</dd></div>)}
        </dl>
      </div>
      <div className="card">
        <h3 className="mb-3 font-semibold">Traffic analysis: bytes by source</h3>
        {Object.entries(bytes).map(([ip, b]) => (
          <div key={ip} className="mb-3 font-mono text-xs"><div className="flex justify-between"><span>{ip}</span><span>{b} B</span></div>
            <div className="mt-1 h-2 rounded bg-line"><div className="h-2 rounded bg-cyan" style={{ width: `${(b / 420) * 100}%` }} /></div></div>
        ))}
        <p className="text-xs text-muted">4 sample packets, 420 bytes in total.</p>
      </div>
    </div>
  );
}

const nodes = [
  { id: "Internet", x: 300, y: 35, note: "Untrusted network. Assume hostile input." },
  { id: "Firewall", x: 300, y: 110, note: "Filters traffic between zones according to policy." },
  { id: "Switch", x: 300, y: 185, note: "Connects internal segments; VLANs separate them." },
  { id: "Server", x: 110, y: 265, note: "Hosts services. Patch, harden and log." },
  { id: "Clients", x: 300, y: 265, note: "User endpoints. Protected with endpoint security." },
  { id: "Monitor", x: 490, y: 265, note: "Collects mirrored traffic and logs for review." },
];
const edges = [[0, 1], [1, 2], [2, 3], [2, 4], [2, 5]];

function Topology() {
  const [sel, setSel] = useState(1);
  return (
    <div className="card">
      <svg viewBox="0 0 600 300" className="w-full" role="group" aria-label="Example network topology">
        {edges.map(([a, b]) => <line key={`${a}${b}`} x1={nodes[a].x} y1={nodes[a].y} x2={nodes[b].x} y2={nodes[b].y} stroke="#38d9ff" strokeOpacity=".4" strokeDasharray="5 5" />)}
        {nodes.map((n, i) => (
          <g key={n.id} role="button" tabIndex={0} aria-pressed={i === sel} className="cursor-pointer" onClick={() => setSel(i)} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setSel(i))}>
            <rect x={n.x - 55} y={n.y - 20} width="110" height="40" rx="8" fill="#0b1020" stroke={i === sel ? "#38d9ff" : "#1c2740"} strokeWidth="2" />
            <text x={n.x} y={n.y + 5} textAnchor="middle" fill="#e8eefc" fontSize="14">{n.id}</text>
          </g>
        ))}
      </svg>
      <p className="mt-3 text-sm text-muted" aria-live="polite"><strong className="text-ink">{nodes[sel].id}:</strong> {nodes[sel].note}</p>
    </div>
  );
}

const flows: Record<string, [string, string][]> = {
  monitoring: [["Collect", "Gather logs, flow records and packet data."], ["Normalise", "Put events into a consistent format."], ["Correlate", "Link related events across sources."], ["Alert", "Raise items that match a rule or baseline."], ["Review", "A person decides what the alert means."]],
  detection: [["Baseline", "Learn what normal looks like."], ["Detect", "Notice a deviation, such as an unusual traffic volume."], ["Triage", "Check context and rule out benign causes."], ["Contain", "Limit impact if it is confirmed."], ["Learn", "Improve rules and document the case."]],
  assessment: [["Authorise", "Get written permission and agree the scope."], ["Reconnaissance", "Identify what is in scope."], ["Assess", "Check for weaknesses without causing harm."], ["Report", "Explain findings, risk and remediation."], ["Retest", "Confirm that fixes work."]],
};

function Flow({ name }: { name: keyof typeof flows }) {
  const [i, setI] = useState(0);
  return (
    <div className="card">
      <ol className="flex flex-wrap gap-2">{flows[name].map(([t], n) => <li key={t}><button onClick={() => setI(n)} aria-pressed={n === i} className={`btn ${n === i ? "btn-primary" : ""}`}>{n + 1}. {t}</button></li>)}</ol>
      <p className="mt-4 text-muted" aria-live="polite">{flows[name][i][1]}</p>
    </div>
  );
}

const commands: Record<string, string> = {
  help: "Commands: help, pwd, ls, whoami, ip, ss, clear",
  pwd: "/home/student/lab",
  ls: "captures/  notes/  scripts/",
  whoami: "student",
  ip: "eth0  192.168.1.10/24  (example address)",
  ss: "LISTEN 0.0.0.0:22  (example output)",
};

function Terminal() {
  const [lines, setLines] = useState(["Simulated Linux shell. Nothing runs on any real system. Type help."]);
  const run = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget, cmd = String(new FormData(form).get("cmd")).trim();
    if (!cmd) return;
    setLines(cmd === "clear" ? [] : [...lines, `$ ${cmd}`, Object.hasOwn(commands, cmd) ? commands[cmd] : "command not available in this demo"].slice(-14));
    form.reset();
  };
  return (
    <div className="card font-mono text-sm">
      <div aria-live="polite" className="min-h-40 whitespace-pre-wrap break-words text-muted">{lines.map((l, i) => <div key={i}>{l}</div>)}</div>
      <form onSubmit={run} className="mt-3 flex items-center gap-2"><span aria-hidden className="text-cyan">$</span><input name="cmd" aria-label="Terminal command" autoComplete="off" spellCheck={false} className="field" /></form>
    </div>
  );
}

const tabs = { "Traffic and packets": <Traffic />, Topology: <Topology />, Monitoring: <Flow key="m" name="monitoring" />, "Threat detection": <Flow key="d" name="detection" />, Linux: <Terminal />, Assessment: <Flow key="a" name="assessment" /> };

export default function Lab() {
  const [tab, setTab] = useState<keyof typeof tabs>("Traffic and packets");
  return (
    <>
      <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label="Lab demonstrations">
        {(Object.keys(tabs) as (keyof typeof tabs)[]).map((t) => <button key={t} onClick={() => setTab(t)} aria-pressed={t === tab} className={`btn ${t === tab ? "btn-primary" : ""}`}>{t}</button>)}
      </div>
      {tabs[tab]}
    </>
  );
}

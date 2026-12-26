"use client";
import { useRef, useState, type FormEvent } from "react";
import { Send } from "lucide-react";

export default function ContactForm() {
  const [state, setState] = useState<{ status: "idle" | "sending" | "ok" | "error"; message?: string }>({ status: "idle" });
  const started = useRef<number | null>(null);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState({ status: "sending" });
    try {
      const body = { ...Object.fromEntries(new FormData(form)), elapsed: started.current ? Date.now() - started.current : 0 };
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) return setState({ status: "error", message: data.error || "Message not sent. Please try again." });
      form.reset();
      setState({ status: "ok", message: "Thank you. Your message was sent." });
    } catch {
      setState({ status: "error", message: "Network problem. Your message was not sent." });
    }
  }

  return (
    <form onSubmit={submit} onFocus={() => (started.current ??= Date.now())} className="card space-y-4">
      {([["name", "Name", "text", 80], ["email", "Email", "email", 120], ["subject", "Subject", "text", 120]] as const).map(([n, label, type, max]) => (
        <label key={n} className="block text-sm">{label}<input className="field mt-1" name={n} type={type} required minLength={2} maxLength={max} autoComplete={n === "subject" ? "off" : n} /></label>
      ))}
      <label className="block text-sm">Message<textarea className="field mt-1" name="message" rows={6} required minLength={10} maxLength={4000} /></label>
      {/* Honeypot: hidden from people, often filled in by bots. */}
      <div aria-hidden className="hidden"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <button className="btn btn-primary" disabled={state.status === "sending"}><Send className="size-4" aria-hidden />{state.status === "sending" ? "Sending…" : "Send message"}</button>
      <p role="status" className={state.status === "error" ? "text-red-300" : "text-cyan"}>{state.message}</p>
      <p className="text-xs text-muted">Your details are used only to reply to you. This site does not store them in a database.</p>
    </form>
  );
}

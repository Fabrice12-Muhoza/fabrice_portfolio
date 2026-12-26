import { NextResponse } from "next/server";
import { z } from "zod";

const oneLine = (min: number, max: number) => z.string().trim().min(min).max(max).regex(/^[^\r\n]*$/);
const schema = z.object({
  name: oneLine(2, 80), email: z.email().max(120), subject: oneLine(2, 120),
  message: z.string().trim().min(10).max(4000),
  website: z.string().max(200).optional(), elapsed: z.number().nonnegative(),
});

// Best effort only: each serverless instance has its own memory.
// Add a Vercel Firewall rate-limit rule on /api/contact for a firm limit.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 600_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const reply = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function POST(req: Request) {
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  let originHost = "";
  try { originHost = new URL(origin ?? "").host; } catch {}
  if (!origin || originHost !== host) return reply("Request not allowed.", 403);
  if (!req.headers.get("content-type")?.startsWith("application/json")) return reply("Unsupported content type.", 415);
  const ip = req.headers.get("x-real-ip") ?? req.headers.get("x-forwarded-for")?.split(",")[0] ?? "unknown";
  if (limited(ip)) return reply("Too many messages. Please try again in a few minutes.", 429);

  const raw = await req.text();
  if (raw.length > 20_000) return reply("Message too large.", 413);
  let json: unknown;
  try { json = JSON.parse(raw); } catch { return reply("Invalid request.", 400); }
  const parsed = schema.safeParse(json);
  if (!parsed.success) return reply("Please check the form fields and try again.", 400);
  const { name, email, subject, message, website, elapsed } = parsed.data;
  if (website) return NextResponse.json({ ok: true }); // silently drop bots
  if (elapsed < 3000) return reply("That was very quick. Please wait a moment and send again.", 400);

  const { RESEND_API_KEY: key, CONTACT_TO_EMAIL: to, CONTACT_FROM_EMAIL: from } = process.env;
  if (!key || !to) return reply("The contact form is not configured yet. Please reach out on GitHub.", 503);

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: from || "Portfolio <onboarding@resend.dev>", to: [to], reply_to: email, subject: `[Portfolio] ${subject}`, text: `From: ${name} <${email}>\n\n${message}` }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) { console.error("Email provider returned", res.status); return reply("The message could not be delivered. Please try again later.", 502); }
  } catch {
    return reply("The message could not be delivered. Please try again later.", 502);
  }
  return NextResponse.json({ ok: true });
}

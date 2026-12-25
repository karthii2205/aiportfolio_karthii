import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(req: Request) {
  let body: { name?: string; email?: string; message?: string; company?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  // Honeypot: real users never fill this hidden field.
  if (body?.company) return NextResponse.json({ ok: true });

  const clean = (value: unknown, max: number) =>
    typeof value === "string" ? value.trim().slice(0, max) : "";
  const name = clean(body?.name, 100).replace(/[\r\n]+/g, " ");
  const email = clean(body?.email, 200);
  const message = clean(body?.message, 4000);

  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false, error: "Please fill in all fields." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    // Not configured: client falls back to a mailto link.
    return NextResponse.json({ ok: false, fallback: true }, { status: 501 });
  }

  let res: Response;
  try {
    res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
      to: [to],
      reply_to: email,
      subject: `Portfolio message from ${name}`,
      text: `${message}\n\n— ${name} (${email})`,
    }),
  });
  } catch {
    return NextResponse.json({ ok: false, error: "Could not send. Try again." }, { status: 502 });
  }

  if (!res.ok) {
    return NextResponse.json({ ok: false, error: "Could not send. Try again." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}

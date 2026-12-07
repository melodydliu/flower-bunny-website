import { NextResponse } from "next/server";

/*
 * Contact form → email, via Resend's REST API (no SDK needed).
 *
 * Env (see .env.example):
 *   RESEND_API_KEY      Resend API key
 *   CONTACT_TO_EMAIL    where enquiries go
 *   CONTACT_FROM_EMAIL  verified sender; until the domain is verified in
 *                       Resend, "Flower Bunny <onboarding@resend.dev>" works
 *                       but can only deliver to the Resend account's email.
 */

const MAX = { name: 120, email: 200, phone: 40, date: 40, short: 200, url: 500, message: 5000 };

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function escape(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // Honeypot: real visitors never see or fill this field.
  if (clean(body.website, 200)) return NextResponse.json({ ok: true });

  const name = clean(body.name, MAX.name);
  const email = clean(body.email, MAX.email);
  const phone = clean(body.phone, MAX.phone);
  const date = clean(body.date, MAX.date);
  const destination = clean(body.destination, MAX.short);
  const investment = clean(body.investment, MAX.short);
  const pinterest = clean(body.pinterest, MAX.url);
  const source = clean(body.source, MAX.short);
  const message = clean(body.message, MAX.message);

  // Required, as on her current form: full name, email, phone number.
  if (!name || !phone || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Please add your full name, a valid email and a phone number." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL ?? "Flower Bunny <onboarding@resend.dev>";
  if (!apiKey || !to) {
    console.error("[contact] RESEND_API_KEY or CONTACT_TO_EMAIL is not set");
    return NextResponse.json({ error: "Email is not configured yet." }, { status: 503 });
  }

  const rows: [string, string][] = [
    ["Full Name", name],
    ["Email", email],
    ["Phone Number", phone],
    ["Event Date", date],
    ["Event Destination", destination],
    ["Estimated Investment", investment],
    ["Pinterest Link", pinterest],
    ["How Did You Find Us?", source],
  ];
  const html = `
    <table cellpadding="6" style="font-family:sans-serif;font-size:14px">
      ${rows.filter(([, v]) => v).map(([k, v]) => `<tr><td style="color:#7A6F6A">${k}</td><td>${escape(v)}</td></tr>`).join("")}
    </table>
    ${message ? `<p style="font-family:sans-serif;font-size:14px;white-space:pre-wrap">${escape(message)}</p>` : ""}`;
  const text = `${rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n")}${message ? `\n\n${message}` : ""}`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `New enquiry from ${name}`,
      html,
      text,
    }),
  });

  if (!res.ok) {
    console.error("[contact] Resend error", res.status, await res.text());
    return NextResponse.json({ error: "Could not send" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}

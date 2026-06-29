import { Resend } from "resend";
import type { ContactInput } from "./validation";

/**
 * Sends a new-lead notification email via Resend.
 *
 * Returns { ok: false, reason: "not_configured" } if RESEND_API_KEY is absent
 * so the API route can degrade gracefully (the UI still points users to
 * WhatsApp / email) instead of throwing.
 */
export async function sendLeadEmail(data: ContactInput, meta: { ip: string }) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return { ok: false as const, reason: "not_configured" as const };
  }

  const from = process.env.CONTACT_FROM_EMAIL ?? "Webby <onboarding@resend.dev>";
  const to = (process.env.CONTACT_TO_EMAILS ??
    "bhaveshsolanki26112004@gmail.com,webbymanagementofficial@gmail.com")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const resend = new Resend(apiKey);

  const safe = (v: string) =>
    v.replace(/[<>&]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;" }[c] ?? c));

  const html = `
  <div style="font-family:Inter,Arial,sans-serif;background:#060710;padding:32px;color:#f4f6ff">
    <div style="max-width:560px;margin:0 auto;background:#0c0e1b;border:1px solid rgba(255,255,255,.1);border-radius:16px;overflow:hidden">
      <div style="background:linear-gradient(120deg,#22d3ee,#4f7cff,#a855f7,#f472b6);padding:20px 28px">
        <h1 style="margin:0;font-size:18px;color:#060710">✨ New Webby lead</h1>
      </div>
      <div style="padding:28px">
        <p style="margin:0 0 16px;color:#9aa3bd">You have a new website enquiry.</p>
        <table style="width:100%;border-collapse:collapse;font-size:14px">
          <tr><td style="padding:8px 0;color:#9aa3bd;width:120px">Name</td><td style="padding:8px 0"><strong>${safe(data.name)}</strong></td></tr>
          <tr><td style="padding:8px 0;color:#9aa3bd">Email</td><td style="padding:8px 0"><a style="color:#22d3ee" href="mailto:${safe(data.email)}">${safe(data.email)}</a></td></tr>
          <tr><td style="padding:8px 0;color:#9aa3bd">Business</td><td style="padding:8px 0">${safe(data.business || "—")}</td></tr>
          <tr><td style="padding:8px 0;color:#9aa3bd">Budget</td><td style="padding:8px 0">${safe(data.budget || "—")}</td></tr>
        </table>
        <div style="margin-top:16px;padding:16px;background:#111426;border-radius:12px;border:1px solid rgba(255,255,255,.08)">
          <div style="color:#9aa3bd;font-size:12px;margin-bottom:6px">Message</div>
          <div style="white-space:pre-wrap;line-height:1.6">${safe(data.message)}</div>
        </div>
        <p style="margin:20px 0 0;color:#5b6377;font-size:12px">Sent from webby.dev · IP ${safe(meta.ip)}</p>
      </div>
    </div>
  </div>`;

  const { error } = await resend.emails.send({
    from,
    to,
    replyTo: data.email,
    subject: `New Webby lead — ${data.name}${data.business ? ` (${data.business})` : ""}`,
    html,
  });

  if (error) {
    return { ok: false as const, reason: "send_failed" as const, error };
  }
  return { ok: true as const };
}

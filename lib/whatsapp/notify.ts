/**
 * Sends the owner a "lead / handoff" alert by email (Resend — already used by
 * the website's contact form, same RESEND_* variables).
 */
export type Handoff = {
  reason: string;
  priority: "hot" | "normal" | "urgent";
  summary: string;
  client_name?: string;
  practice?: string;
};

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function notifyTeam(h: Handoff, waId: string, profileName?: string) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.WHATSAPP_ALERT_EMAIL || process.env.CONTACT_TO_EMAIL || "regconline@gmail.com";
  const from = process.env.RESEND_FROM_EMAIL || "REGC Digital Website <onboarding@resend.dev>";
  const who = h.client_name || profileName || "Unknown";
  const tag = h.priority === "urgent" ? "🔴 URGENT" : h.priority === "hot" ? "🔥 HOT LEAD" : "💬 Follow-up";
  const subject = `${tag} — WhatsApp: ${who}${h.practice ? ` (${h.practice})` : ""} — ${h.reason}`;

  console.log("[whatsapp] handoff", waId, subject);
  if (!key) return;

  const html = `
    <h2 style="font-family:sans-serif">${esc(tag)}: ${esc(h.reason)}</h2>
    <p style="font-family:sans-serif"><b>Client:</b> ${esc(who)}<br/>
    <b>Practice:</b> ${esc(h.practice || "—")}<br/>
    <b>WhatsApp:</b> +${esc(waId)} — <a href="https://wa.me/${esc(waId)}">open chat</a></p>
    <p style="font-family:sans-serif;white-space:pre-wrap">${esc(h.summary)}</p>
    <p style="font-family:sans-serif;color:#777">Reply from the WhatsApp Business app and the AI will step back from this chat automatically.</p>`;

  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [to], subject, html }),
  });
  if (!r.ok) console.error("[whatsapp] alert email failed", r.status, await r.text());
}

import crypto from "crypto";

const GRAPH = `https://graph.facebook.com/${process.env.WHATSAPP_GRAPH_VERSION || "v23.0"}`;

/** Checks Meta's X-Hub-Signature-256 header. Skipped only if WHATSAPP_APP_SECRET is not set. */
export function validSignature(rawBody: string, header: string | null): boolean {
  const secret = process.env.WHATSAPP_APP_SECRET;
  if (!secret) return true;
  if (!header?.startsWith("sha256=")) return false;
  const expected = crypto.createHmac("sha256", secret).update(rawBody).digest("hex");
  const given = header.slice(7);
  return given.length === expected.length && crypto.timingSafeEqual(Buffer.from(given), Buffer.from(expected));
}

async function graph(phoneNumberId: string, body: unknown) {
  const r = await fetch(`${GRAPH}/${phoneNumberId}/messages`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.WHATSAPP_ACCESS_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
  if (!r.ok) console.error("[whatsapp] graph error", r.status, await r.text());
  return r.ok;
}

/** Marks the message read (blue ticks) and shows "typing…" while the AI thinks. */
export function markReadAndTyping(phoneNumberId: string, messageId: string) {
  return graph(phoneNumberId, {
    messaging_product: "whatsapp",
    status: "read",
    message_id: messageId,
    typing_indicator: { type: "text" },
  });
}

export function sendText(phoneNumberId: string, to: string, text: string) {
  return graph(phoneNumberId, {
    messaging_product: "whatsapp",
    recipient_type: "individual",
    to,
    type: "text",
    text: { body: text.slice(0, 4000), preview_url: true },
  });
}

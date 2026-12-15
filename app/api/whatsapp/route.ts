import { NextResponse, after } from "next/server";
import { respond } from "@/lib/whatsapp/ai";
import { markReadAndTyping, sendText, validSignature } from "@/lib/whatsapp/meta";
import { notifyTeam } from "@/lib/whatsapp/notify";
import { getHistory, isPaused, kvOnce, pauseAi, saveHistory } from "@/lib/whatsapp/store";

/**
 * REGC Digital — 24/7 WhatsApp AI assistant (Meta WhatsApp Cloud API webhook).
 *
 * Webhook URL for Meta:  https://www.regcdigital.co.za/api/whatsapp/
 *
 * Environment variables (Vercel → Project → Settings → Environment Variables):
 *   WHATSAPP_VERIFY_TOKEN    any secret phrase; type the same phrase in Meta's webhook setup
 *   WHATSAPP_ACCESS_TOKEN    permanent System User token from Meta Business Settings
 *   WHATSAPP_APP_SECRET      Meta app secret (verifies requests really come from Meta)
 *   ANTHROPIC_API_KEY        Claude API key (console.anthropic.com)
 *   WHATSAPP_AI_ENABLED      set to "false" to switch the AI off instantly
 * Optional:
 *   KV_REST_API_URL / KV_REST_API_TOKEN  Upstash Redis (chat memory across restarts)
 *   WHATSAPP_ALERT_EMAIL     where lead alerts go (default CONTACT_TO_EMAIL / regconline@gmail.com)
 *   WHATSAPP_AI_MODEL        default claude-haiku-5-5
 *   WHATSAPP_TAKEOVER_HOURS  how long the AI stays quiet after you reply yourself (default 12)
 *   RESEND_API_KEY / RESEND_FROM_EMAIL  already used by the contact form
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

// Meta calls this once to confirm the webhook.
export async function GET(req: Request) {
  const p = new URL(req.url).searchParams;
  if (p.get("hub.mode") === "subscribe" && p.get("hub.verify_token") === process.env.WHATSAPP_VERIFY_TOKEN) {
    return new Response(p.get("hub.challenge") ?? "", { status: 200 });
  }
  return new Response("Forbidden", { status: 403 });
}

type WaMessage = { from: string; id: string; type: string; text?: { body: string }; button?: { text: string }; interactive?: { button_reply?: { title: string }; list_reply?: { title: string } } };
type WaValue = {
  metadata?: { phone_number_id: string };
  contacts?: { wa_id: string; profile?: { name?: string } }[];
  messages?: WaMessage[];
  message_echoes?: { to: string }[]; // replies you send from the WhatsApp Business app (coexistence)
};

export async function POST(req: Request) {
  const raw = await req.text();
  if (!validSignature(raw, req.headers.get("x-hub-signature-256"))) {
    return new Response("Bad signature", { status: 401 });
  }

  let body: { entry?: { changes?: { field?: string; value?: WaValue }[] }[] };
  try {
    body = JSON.parse(raw);
  } catch {
    return new Response("Bad JSON", { status: 400 });
  }

  // Answer Meta immediately; do the AI work after the response is sent.
  after(async () => {
    for (const entry of body.entry ?? []) {
      for (const change of entry.changes ?? []) {
        try {
          await handleChange(change.value ?? {});
        } catch (e) {
          console.error("[whatsapp] handler error", e);
        }
      }
    }
  });

  return NextResponse.json({ ok: true });
}

async function handleChange(v: WaValue) {
  // You replied yourself from the phone → the AI steps back from that chat.
  for (const echo of v.message_echoes ?? []) await pauseAi(echo.to);

  const phoneNumberId = v.metadata?.phone_number_id;
  if (!phoneNumberId) return;

  for (const m of v.messages ?? []) {
    if (!(await kvOnce(`wa:seen:${m.id}`, 60 * 60 * 24))) continue; // Meta retries; never answer twice
    if (process.env.WHATSAPP_AI_ENABLED === "false") continue;
    if (await isPaused(m.from)) continue;

    const profileName = v.contacts?.find((c) => c.wa_id === m.from)?.profile?.name;
    const text =
      m.text?.body ||
      m.button?.text ||
      m.interactive?.button_reply?.title ||
      m.interactive?.list_reply?.title ||
      `[The client sent a ${m.type} message (not text). Acknowledge it, say the team will review attachments, and ask how we can help.]`;

    await markReadAndTyping(phoneNumberId, m.id);

    const history = await getHistory(m.from);
    const userText = history.length === 0 && profileName ? `[WhatsApp profile name: ${profileName}]\n${text}` : text;

    let reply: string;
    try {
      const out = await respond(history, userText);
      reply = out.reply;
      for (const h of out.handoffs) await notifyTeam(h, m.from, profileName);
    } catch (e) {
      console.error("[whatsapp] AI error", e);
      reply = "Thank you for contacting REGC Digital. Our team has received your message and will get back to you shortly.";
      await notifyTeam(
        { reason: "AI could not answer — please reply", priority: "normal", summary: `Client message: ${text}` },
        m.from,
        profileName,
      );
    }

    if (!reply) continue;
    await sendText(phoneNumberId, m.from, reply);
    await saveHistory(m.from, [...history, { role: "user", content: userText }, { role: "assistant", content: reply }]);
  }
}

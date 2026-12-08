import { SYSTEM_PROMPT, buildKnowledge } from "./knowledge";
import type { Turn } from "./store";
import type { Handoff } from "./notify";

const MODEL = process.env.WHATSAPP_AI_MODEL || "claude-haiku-5-5";

const TOOLS = [
  {
    name: "handoff_to_team",
    description:
      "Alert the REGC Digital team to follow up personally. Use when the client is ready to proceed, wants a quote/call/meeting, wants to pay, is an existing client with a request, has a complaint, asks for a human, or asks something not covered by the knowledge.",
    input_schema: {
      type: "object",
      properties: {
        reason: { type: "string", description: "Short label, e.g. 'Wants a website quote'" },
        priority: { type: "string", enum: ["hot", "normal", "urgent"] },
        summary: {
          type: "string",
          description: "What the client needs, everything they shared (practice, town, services, budget, timeline), and what they were told.",
        },
        client_name: { type: "string" },
        practice: { type: "string" },
      },
      required: ["reason", "priority", "summary"],
    },
  },
];

type Block =
  | { type: "text"; text: string }
  | { type: "tool_use"; id: string; name: string; input: Handoff }
  | { type: "tool_result"; tool_use_id: string; content: string };
type Msg = { role: "user" | "assistant"; content: string | Block[] };

async function callClaude(messages: Msg[]) {
  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "x-api-key": process.env.ANTHROPIC_API_KEY || "",
      "anthropic-version": "2023-06-01",
      "content-type": "application/json",
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: 700,
      system: [{ type: "text", text: SYSTEM_PROMPT + buildKnowledge(), cache_control: { type: "ephemeral" } }],
      tools: TOOLS,
      messages,
    }),
  });
  if (!r.ok) throw new Error(`Anthropic ${r.status}: ${await r.text()}`);
  return (await r.json()) as { content: Block[]; stop_reason: string };
}

/** Runs one client message through the assistant. Returns the reply and any handoffs it raised. */
export async function respond(history: Turn[], userText: string): Promise<{ reply: string; handoffs: Handoff[] }> {
  const messages: Msg[] = [...history, { role: "user", content: userText }];
  const handoffs: Handoff[] = [];

  for (let i = 0; i < 3; i++) {
    const res = await callClaude(messages);
    const uses = res.content.filter((b): b is Extract<Block, { type: "tool_use" }> => b.type === "tool_use");
    if (res.stop_reason !== "tool_use" || uses.length === 0) {
      const reply = res.content
        .filter((b): b is Extract<Block, { type: "text" }> => b.type === "text")
        .map((b) => b.text)
        .join("\n")
        .trim();
      return { reply, handoffs };
    }
    messages.push({ role: "assistant", content: res.content });
    messages.push({
      role: "user",
      content: uses.map((u) => {
        handoffs.push(u.input);
        return { type: "tool_result" as const, tool_use_id: u.id, content: "Team alerted. Now reply to the client." };
      }),
    });
  }
  return { reply: "Thank you. Our team has your message and will get back to you shortly.", handoffs };
}

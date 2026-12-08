/**
 * Small key-value store for conversation history, duplicate-message protection
 * and "human takeover" pauses.
 *
 * Uses Upstash Redis over REST when configured (Vercel → Storage → Upstash Redis
 * sets KV_REST_API_URL / KV_REST_API_TOKEN automatically). Without it, falls back
 * to in-memory storage, which works but forgets between serverless restarts.
 */

const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

const mem = new Map<string, { v: string; exp: number }>();

async function redis(cmd: (string | number)[]): Promise<unknown> {
  const r = await fetch(URL_!, {
    method: "POST",
    headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(cmd),
    cache: "no-store",
  });
  const data = (await r.json()) as { result?: unknown; error?: string };
  if (data.error) throw new Error(data.error);
  return data.result;
}

export async function kvGet(key: string): Promise<string | null> {
  if (URL_ && TOKEN) return ((await redis(["GET", key])) as string | null) ?? null;
  const e = mem.get(key);
  if (!e || e.exp < Date.now()) return null;
  return e.v;
}

export async function kvSet(key: string, value: string, ttlSeconds: number): Promise<void> {
  if (URL_ && TOKEN) {
    await redis(["SET", key, value, "EX", ttlSeconds]);
    return;
  }
  mem.set(key, { v: value, exp: Date.now() + ttlSeconds * 1000 });
}

/** Returns true the first time a key is seen (SET NX). */
export async function kvOnce(key: string, ttlSeconds: number): Promise<boolean> {
  if (URL_ && TOKEN) return (await redis(["SET", key, "1", "EX", ttlSeconds, "NX"])) === "OK";
  if ((await kvGet(key)) !== null) return false;
  await kvSet(key, "1", ttlSeconds);
  return true;
}

export type Turn = { role: "user" | "assistant"; content: string };

const HISTORY_TTL = 60 * 60 * 24 * 14; // two weeks
const MAX_TURNS = 20;

export async function getHistory(waId: string): Promise<Turn[]> {
  const raw = await kvGet(`wa:hist:${waId}`);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as Turn[];
  } catch {
    return [];
  }
}

export async function saveHistory(waId: string, turns: Turn[]): Promise<void> {
  await kvSet(`wa:hist:${waId}`, JSON.stringify(turns.slice(-MAX_TURNS)), HISTORY_TTL);
}

/** When you reply yourself from the WhatsApp Business app, the AI steps back for this long. */
const TAKEOVER_HOURS = Number(process.env.WHATSAPP_TAKEOVER_HOURS || 12);

export async function pauseAi(waId: string): Promise<void> {
  await kvSet(`wa:pause:${waId}`, "1", TAKEOVER_HOURS * 3600);
}

export async function isPaused(waId: string): Promise<boolean> {
  return (await kvGet(`wa:pause:${waId}`)) !== null;
}

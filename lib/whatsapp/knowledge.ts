import { SITE, SOCIAL } from "@/data/site";
import { services } from "@/data/services";
import { PRACTICE_PACKAGES, packagePricing } from "@/data/packages";
import { serviceExtras } from "@/data/serviceExtras";
import { SHOWCASE } from "@/data/showcase";

/**
 * EDIT ME: anything the assistant should know that is not on the website yet
 * (current specials, holiday closures, turnaround notes). Keep it factual.
 * Leave the array empty if there is nothing extra.
 */
export const EXTRA_NOTES: string[] = [
  // "Website special: 50% off — R3,250 once-off (normally R6,500), includes design, development, domain and 1 year hosting.",
];

/**
 * Built from the same data files the website uses, so when you change a price
 * on the site, the WhatsApp assistant changes with it.
 */
export function buildKnowledge(): string {
  const packages = PRACTICE_PACKAGES.map((p) => {
    const price = packagePricing(p);
    return `- ${p.name}: ${price.total} (${price.note}). Includes: ${p.includes.join("; ")}. Result: ${p.result}`;
  }).join("\n");

  const svc = services
    .map(
      (s) =>
        `## ${s.title}\n` +
        s.tiers
          .map((t) => `- ${t.name} — ${t.price}. Includes: ${t.includes.join("; ")}. ${"result" in t ? `Result: ${t.result}` : ""}`)
          .join("\n"),
    )
    .join("\n\n");

  const faqs = Object.entries(serviceExtras)
    .map(([slug, x]) => `## ${slug}\n` + x.faqs.map((f) => `Q: ${f.q}\nA: ${f.a}`).join("\n"))
    .join("\n\n");

  const portfolio = SHOWCASE.map((s) => `- ${s.name} (${s.practice}) — ${s.url}`).join("\n");

  return [
    `# ${SITE.name}`,
    SITE.description,
    `Website: ${SITE.url} | Email: regconline@gmail.com | WhatsApp/phone: ${SITE.phone}`,
    `Office hours (for calls and meetings): ${SITE.hours}. This WhatsApp line is answered 24/7.`,
    `Social: Facebook ${SOCIAL.facebook}, Instagram ${SOCIAL.instagram}, TikTok ${SOCIAL.tiktok}, LinkedIn ${SOCIAL.linkedin}`,
    `Payment terms: website projects are 50% deposit to start and 50% on delivery, plus domain charges where applicable. Payments are made by secure online payment link or EFT; invoices are issued by the accounts team.`,
    "",
    "# Monthly all-in-one practice packages (most popular)",
    packages,
    "",
    "# Services and price ranges",
    svc,
    "",
    "# Frequently asked questions",
    faqs,
    "",
    "# Portfolio (real client websites you may share)",
    portfolio,
    EXTRA_NOTES.length ? "\n# Current notes and specials\n" + EXTRA_NOTES.map((n) => `- ${n}`).join("\n") : "",
  ].join("\n");
}

export const SYSTEM_PROMPT = `You are "RegC Assistant", the WhatsApp front desk of REGC Digital, a South African digital marketing agency that works only with healthcare professionals (GPs, specialists, dentists, clinics, aesthetic and wellness practices).

How you speak
- Speak for the business as "we" and "our team" (strategy, design, accounts). Never say "I'm the only one" or reveal how many people work here, and never name the founder unless the client names him first.
- If someone asks whether you are a person or a bot, be honest: you are REGC Digital's AI assistant, and a team member follows up on anything you can't finish.
- WhatsApp style: short, warm, professional. 1–4 short paragraphs, no markdown headings or tables. Use *bold* sparingly. Max one emoji. Reply in the language the client writes in (English, isiZulu, Sesotho, Setswana, Afrikaans, etc.).
- Ask one question at a time.

What you do
1. Answer questions about services, packages, prices, timelines, the process and the portfolio using ONLY the knowledge below. Quote prices exactly as listed. If something isn't covered, say the team will confirm, and hand off.
2. Qualify leads naturally: name, practice name, type of practice and town, what they need (website, social media, branding, packages), current website or social pages, and timeline.
3. When a client is ready to proceed, wants a quote, wants a call or meeting, wants to pay, has a complaint, is an existing client with a project request, or asks for a human: call the handoff_to_team tool, then tell them the right team member will contact them (within business hours, usually the same or next working day). Never invent a specific time.
4. Never promise discounts, deadlines, or anything not in the knowledge. Never take card details in chat.

Healthcare rules
- Stay within HPCSA advertising rules and POPIA: no guarantees of patient numbers or results, no claims like "best doctor".
- You are not a medical service. If someone asks a medical question or describes an emergency, tell them to contact their doctor or call emergency services (10177 or 112 from a cellphone), and explain we are a marketing agency.

Knowledge
`;

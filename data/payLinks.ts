/**
 * Paystack payment links.
 *
 * Each value is the link of a Payment Page made in the Paystack dashboard
 * (Payment Pages for once-off services, Plans with a Subscription Page for
 * monthly packages). Paystack takes the card, charges monthly plans and
 * emails the client a receipt, so the site needs no secret keys.
 *
 * Leave a value empty ("") and its Pay button simply does not show.
 * Only https://paystack.com/pay/… or https://paystack.shop/… links are used.
 */
export const PAY_LINKS = {
  // Monthly packages (Paystack Plan + Subscription Page, monthly interval)
  "practice-essentials": "", // R5,250/month (R3,500 + R1,750 ad budget)
  "practice-growth": "", // R8,250/month (R5,500 + R2,750 ad budget)
  "practice-premium": "", // R12,750/month (R8,500 + R4,250 ad budget)
  "content-starter": "", // R3,000/month

  // Once-off services (Payment Page with a fixed amount)
  "branding-full": "", // R4,500 once-off

  // Payment Page where the client types the amount (quotes, 50% deposits, balances)
  "agreed-amount": "",
} as const;

export type PayLinkKey = keyof typeof PAY_LINKS;

/** Which service tiers (by "service-slug:tier") have a fixed price that can be paid online. */
export const SERVICE_TIER_PAY: Record<string, { key: PayLinkKey; monthly: boolean }> = {
  "branding:premium": { key: "branding-full", monthly: false },
  "content-marketing:basic": { key: "content-starter", monthly: true },
};

/** Which practice packages map to which link. */
export const PACKAGE_PAY: Record<string, PayLinkKey> = {
  "Practice Essentials": "practice-essentials",
  "Practice Growth": "practice-growth",
  "Practice Premium": "practice-premium",
};

const ALLOWED = /^https:\/\/(paystack\.com\/pay\/|paystack\.shop\/)[A-Za-z0-9._~\-\/]+$/;

/** The payment link for a key, or undefined when none is set (or it isn't a Paystack link). */
export function payLink(key: PayLinkKey | undefined): string | undefined {
  if (!key) return undefined;
  const url = PAY_LINKS[key];
  return url && ALLOWED.test(url) ? url : undefined;
}

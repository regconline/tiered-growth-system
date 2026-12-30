/**
 * Monthly practice packages. The price is RegC Digital's monthly management fee only.
 * Ad spend is separate: the practice pays Meta and Google directly from its own ad account,
 * at least the package fee each month (1.5x recommended).
 */
export interface PracticePackage {
  tier: "basic" | "standard" | "premium";
  slug: string;
  name: string;
  tagline: string;
  idealFor: string[];
  fee: number;
  includes: string[];
  result: string;
  term: string;
}

export const AD_SPEND_RECOMMENDED_MULTIPLE = 1.5;

export const PRACTICE_PACKAGES: PracticePackage[] = [
  {
    tier: "basic",
    slug: "practice-essentials",
    name: "Practice Essentials",
    tagline: "Get found on Google and social media, every month.",
    idealFor: [
      "Practices that are hard to find on Google",
      "Practices with few or old Google reviews",
      "Practices posting on social media rarely or not at all",
    ],
    fee: 5250,
    includes: [
      "Google Business Profile set up and managed, with weekly posts",
      "Review requests and replies",
      "12 branded posts a month on Facebook & Instagram",
      "Meta ads managed for you",
      "Monthly one-page report",
    ],
    result: "Get found",
    term: "Month to month",
  },
  {
    tier: "standard",
    slug: "practice-growth",
    name: "Practice Growth",
    tagline: "Turn people who find you into booked patients.",
    idealFor: [
      "Practices that are visible but want more bookings",
      "Practices ready for short videos and Google Search ads",
      "Practices that want their website hosted and kept up to date",
    ],
    fee: 8250,
    includes: [
      "Everything in Practice Essentials",
      "16 posts and 4 short videos a month on Facebook, Instagram & TikTok",
      "Website hosting and monthly updates",
      "WhatsApp booking link",
      "Google Search ads alongside Meta ads",
      "Monthly report with enquiries, bookings and cost per patient",
    ],
    result: "Get booked",
    term: "Month to month",
  },
  {
    tier: "premium",
    slug: "practice-premium",
    name: "Practice Premium",
    tagline: "A 12-month plan to become the practice people choose in your area.",
    idealFor: [
      "Established practices that want to lead their area",
      "Practices that need a new or rebuilt website and a brand refresh",
      "Practices that want a monthly strategy call with us",
    ],
    fee: 12750,
    includes: [
      "Everything in Practice Growth",
      "A new or rebuilt website as part of your 12-month plan",
      "Brand refresh",
      "20 posts and 8 short videos a month, including LinkedIn",
      "Monthly strategy call",
      "Quarterly patient-growth review",
    ],
    result: "Lead your area",
    term: "12-month plan",
  },
];

const rand = (n: number) => "R" + n.toLocaleString("en-US");

export function packagePricing(p: PracticePackage) {
  return {
    total: `${rand(p.fee)}/mo`,
    note: `Management fee · ${p.term}. Ad spend of at least ${rand(p.fee)}/mo is paid by you, directly to Meta and Google.`,
  };
}

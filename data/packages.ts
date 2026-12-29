/**
 * Monthly practice packages. The price is RegC Digital's monthly management fee only.
 * Ad spend is separate: the practice pays Meta and Google directly from its own ad account,
 * at least the package fee each month (1.5x recommended).
 */
export interface PracticePackage {
  tier: "basic" | "standard" | "premium";
  name: string;
  fee: number;
  includes: string[];
  result: string;
  term: string;
}

export const AD_SPEND_RECOMMENDED_MULTIPLE = 1.5;

export const PRACTICE_PACKAGES: PracticePackage[] = [
  {
    tier: "basic",
    name: "Practice Essentials",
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
    name: "Practice Growth",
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
    name: "Practice Premium",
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

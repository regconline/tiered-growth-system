/** Monthly all-in-one practice packages. Each includes a 50% ad budget for Facebook & Instagram ads. */
export interface PracticePackage {
  tier: "basic" | "standard" | "premium";
  name: string;
  fee: number;
  includes: string[];
  result: string;
}

export const AD_BUDGET_RATE = 0.5;

export const PRACTICE_PACKAGES: PracticePackage[] = [
  {
    tier: "basic",
    name: "Practice Essentials",
    fee: 3500,
    includes: [
      "Website care",
      "12 posts a month on Facebook & Instagram",
      "Paid ads on Facebook & Instagram",
      "Review monitoring",
    ],
    result: "A professional, active presence every month",
  },
  {
    tier: "standard",
    name: "Practice Growth",
    fee: 5500,
    includes: [
      "Everything in Practice Essentials",
      "3 social media platforms",
      "2 patient-education articles a month",
      "Review requests to your patients",
      "Monthly report",
    ],
    result: "More patients finding and trusting you",
  },
  {
    tier: "premium",
    name: "Practice Premium",
    fee: 8500,
    includes: [
      "Everything in Practice Growth",
      "Short videos (Reels)",
      "Google Business Profile management",
      "Priority turnaround",
    ],
    result: "Your practice, fully handled",
  },
];

const rand = (n: number) => "R" + n.toLocaleString("en-US");

export function packagePricing(p: PracticePackage) {
  const ads = Math.round(p.fee * AD_BUDGET_RATE);
  return {
    total: `${rand(p.fee + ads)}/mo`,
    note: `${rand(p.fee)} package + 50% ad budget (${rand(ads)})`,
  };
}

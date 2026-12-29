/** RegC PracticeDesk — practice management & telemedicine software. Figures match the Dec 2026 flyer and pricing sheet. */

export const PD = {
  name: "RegC PracticeDesk",
  path: "/practicedesk/",
  tagline: "Run your whole practice from one place.",
  summary:
    "Practice management and telemedicine software for South African doctors: bookings, patient files, video consults and invoicing in one system.",
  fromPrice: "R799",
};

export const PD_FEATURES = [
  { icon: "calendar", title: "Online bookings 24/7", text: "Website & booking page, after hours too" },
  { icon: "file", title: "Digital patient files", text: "Notes, allergies, medication, history" },
  { icon: "video", title: "Private video consults", text: "No app to install, never recorded" },
  { icon: "qr", title: "Scripts & sick notes", text: "Signed on your phone, QR-verified" },
  { icon: "receipt", title: "Invoices & payments", text: "Claim-ready invoices for medical aid" },
  { icon: "home", title: "Rooms, virtual or both", text: "Same price, wherever you consult" },
] as const;

export const PD_RULES = [
  { n: "1", html: "A consultation counts <strong>once</strong>, when its invoice is paid." },
  { n: "2", html: "Cancelled bookings, extra documents and corrections <strong>never count</strong>." },
  { n: "3", html: "A <strong>monthly cap</strong> means a busy month never surprises you." },
];

export interface PdPlan {
  key: "solo" | "practice";
  name: string;
  badge: string;
  from: boolean;
  price: string;
  lines: string[];
  highlight: string;
  cta: string;
}

export const PD_PLANS: PdPlan[] = [
  {
    key: "solo",
    name: "Solo",
    badge: "SOLO",
    from: false,
    price: "R799",
    lines: ["50 consultations included", "R45 per extra consultation", "Never more than R3,750/month"],
    highlight: "Guided walkthrough on a strategy call",
    cta: "Book a strategy call",
  },
  {
    key: "practice",
    name: "Practice",
    badge: "PRACTICE",
    from: true,
    price: "R2,299",
    lines: ["5 practitioners, up to 50 consultations", "R3,750 for 51–100, then R15 each", "Never more than R6,750/month", "Own domain, website & branding"],
    highlight: "Guided walkthrough on a strategy call",
    cta: "Book a strategy call",
  },
];

export const PD_TABLE: { label: string; solo: string; practice: string; strong?: boolean }[] = [
  { label: "Monthly fee", solo: "R799", practice: "from R2,299", strong: true },
  { label: "Consultations included", solo: "50", practice: "Up to 50" },
  { label: "More consultations", solo: "R45 each", practice: "R3,750 for 51–100, then R15 each" },
  { label: "Monthly cap", solo: "R3,750", practice: "R6,750", strong: true },
  { label: "Practitioners", solo: "1", practice: "5 included, more on quote" },
  { label: "Staff logins", solo: "1 receptionist", practice: "Unlimited" },
  { label: "Website", solo: "Website & booking page", practice: "Own domain, website & branding" },
  { label: "See it first", solo: "Guided walkthrough on a strategy call", practice: "Guided walkthrough on a strategy call" },
  { label: "Setup & training", solo: "Included in the monthly fee", practice: "Included in the monthly fee" },
];

export const PD_EXAMPLES = [
  { label: "Example · Solo", line: "80 consultations in a month:", calc: "R799 + 30 × R45 =", total: "R2,149" },
  { label: "Example · Practice", line: "150 consultations in a month:", calc: "R3,750 + 50 × R15 =", total: "R4,500" },
];

export const PD_CHIPS = [
  "Pay only for consultations done & paid",
  "Cancelled bookings never count",
  "No long contracts",
  "Setup & training included in the monthly fee",
];

export const PD_FAQ = [
  {
    q: "What counts as a consultation?",
    a: "A consultation counts once, when its invoice is paid. Cancelled bookings, extra documents and corrections never count.",
  },
  {
    q: "Is there a contract?",
    a: "No long contracts. Cancel with 30 days' written notice and keep access while you export your data.",
  },
  {
    q: "How is it billed?",
    a: "Billed monthly in advance; extra consultations are added to the next month's invoice. There are no setup fees.",
  },
  {
    q: "We have 20+ practitioners or several sites. Can we use it?",
    a: "Yes. Ask for a Group quote and we'll price it for your team and locations.",
  },
  {
    q: "Who sets it up and supports us?",
    a: "RegC Digital sets you up and trains your team as part of your monthly fee, and gives local support after you go live.",
  },
];

export const PD_FINE_PRINT =
  "No setup fees. 20+ practitioners or several sites: ask for a Group quote. T&Cs apply.";

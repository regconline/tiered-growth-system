/** Plain "how to start" steps shown on every service and package page. */
export interface StartStep { step: string; text: string }

const monthly = (access: string): StartStep[] => [
  { step: "Book a strategy call", text: "A short call about your practice, your goals and whether this is the right fit." },
  { step: "Sign and pay your first month", text: "You sign the agreement and pay the first month. Starting mid-month? You pay only for the days left in that month." },
  { step: "Give us access", text: access },
  { step: "We get to work", text: "You approve each month's content before anything is published. After that, you're invoiced on the 20th and pay by the 25th." },
];

export const HOW_TO_START: Record<string, StartStep[]> = {
  "practice-essentials": monthly("Manager access to your Google Business Profile, and partner access to your Facebook, Instagram and Meta ad account, with your own card on the ad account."),
  "practice-growth": monthly("Access to your Google Business Profile, Facebook, Instagram, TikTok, Meta and Google ad accounts (with your own card on each), and your website's domain."),
  "practice-premium": monthly("Access to your Google Business Profile, social pages and ad accounts, your website's domain, and your content for the new website."),
  "social-media": monthly("Admin access to your Facebook Page, Instagram and Google Business Profile, and your Meta ad account with your own card on it."),
  "website-services": [
    { step: "Book a strategy call", text: "We talk through your practice, your pages and what patients need to find." },
    { step: "Sign and pay the 50% deposit", text: "R3,250 secures your build slot." },
    { step: "Send your content", text: "Your practice details, logo, photos and notes for each page. We write the copy for you to approve." },
    { step: "Approve and launch", text: "You check the finished site, pay the R3,250 balance, and we put it live. Hosting is included for the first 12 months." },
  ],
  branding: [
    { step: "Book a strategy call", text: "We learn about your practice, your patients and the look you want." },
    { step: "Sign and pay the 50% deposit", text: "R2,250 starts your brand project." },
    { step: "Choose and refine", text: "We show at least two concepts. You pick one and we refine it with up to three rounds of changes." },
    { step: "Approve and receive your files", text: "Pay the R2,250 balance and receive your logo, guidelines, stationery and templates." },
  ],
  practicedesk: [
    { step: "Book a strategy call", text: "We show you PracticeDesk and help you choose Solo or Practice." },
    { step: "Sign up and pay your first month", text: "Billed monthly in advance, with no long contract." },
    { step: "We set it up with you", text: "Your practice details, hours, consultation types and team are loaded for you." },
    { step: "Start taking bookings", text: "Share your booking link and run your day from one place." },
  ],
};

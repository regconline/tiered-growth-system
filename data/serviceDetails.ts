export interface ServiceDetail {
  slug: string;
  icon: string;
  title: string;
  tagline: string;
  description: string;
  whyItMatters: string;
  features: string[];
  process: { step: string; description: string }[];
  tiers: {
    tier: "basic" | "standard" | "premium";
    name: string;
    price: string;
    /** small line under the price, e.g. how the total is made up */
    priceNote?: string;
    includes: string[];
    result?: string;
  }[];
}

export const serviceDetails: ServiceDetail[] = [
  {
    slug: "website-services",
    icon: "🌐",
    title: "Website Services",
    tagline: "Your digital front door — built to convert patients.",
    description:
      "Your website is the first impression most patients will have of your practice. We design and build modern, mobile-responsive healthcare websites that are optimized for local search, fast loading, and patient conversions. One complete medical website at one all-in price, with hosting included.",
    whyItMatters:
      "77% of patients search online before booking a healthcare appointment. A professional, fast, and conversion-optimized website is no longer optional — it's the foundation of your digital presence.",
    features: [
      "Mobile-first responsive design",
      "HPCSA & POPIA compliant",
      "WhatsApp click-to-chat integration",
      "Online booking systems",
      "Speed optimization (under 3s load time)",
      "Search-friendly structure built in",
      "WhatsApp chat widget",
      "Landing pages per service",
    ],
    process: [
      { step: "Discovery", description: "We learn about your practice, patients, and goals." },
      { step: "Design", description: "Custom wireframes and visual design tailored to healthcare." },
      { step: "Development", description: "Mobile-first build, optimised for speed and search." },
      { step: "Launch & Support", description: "Go live with ongoing support and updates." },
    ],
    tiers: [
      {
        tier: "premium",
        name: "Medical Website",
        price: "R6,500 once-off",
        priceNote: "One all-in price. Hosting included.",
        includes: [
          "Up to 5 pages (Home, About, Services, Blog, Contact)",
          "Patient-friendly, HPCSA-aware copy written for you",
          "Mobile-first design, fast on South African networks",
          "Online booking form and WhatsApp chat button",
          "Contact form with Google Maps",
          "Search-friendly structure and privacy notice",
          "Hosting, SSL and your .co.za domain for the first 12 months",
        ],
        result: "A complete medical website, live in 1–2 weeks once we have your content",
      },
    ],
  },
  {
    slug: "social-media",
    icon: "📱",
    title: "Social Media Management",
    tagline: "Build trust and grow your audience on social platforms.",
    description:
      "Social media is where patients discover, follow, and trust healthcare providers. We manage your Facebook Page, Instagram and Google Business Profile every month: branded posts, replies to comments, and your Meta ads, so your practice looks professional and stays visible wherever patients find it. Month to month, cancel any month.",
    whyItMatters:
      "Over 40% of consumers say information found on social media affects their health decisions. A consistent, professional social presence builds the trust patients need to choose your practice.",
    features: [
      "Facebook, Instagram & Google Business Profile",
      "Profiles set up and branded in your first month",
      "12 branded posts a month",
      "4 Google Business Profile posts a month",
      "Comments & enquiries handled",
      "Meta ads managed, spend paid by you",
      "Monthly report",
      "Month to month, cancel any month",
    ],
    process: [
      { step: "Brand Audit", description: "Evaluate your current social presence and audience." },
      { step: "Set up", description: "Set up or tidy and brand your Facebook, Instagram and Google Business Profile in your first month." },
      { step: "Create & Post", description: "Design, write, and publish engaging healthcare content." },
      { step: "Engage & Report", description: "Handle comments and enquiries, run your Meta ads and send a report every month." },
    ],
    tiers: [
      {
        tier: "premium",
        name: "Social Media Management",
        price: "R4,500/mo",
        priceNote: "Month to month. Fee only: ad spend is paid by you, directly to Meta.",
        includes: [
          "Facebook Page, Instagram and Google Business Profile set up or optimised in your first month",
          "12 branded posts a month on Facebook and Instagram",
          "4 posts a month on your Google Business Profile",
          "Comments replied to and booking enquiries passed to your team",
          "Meta ads planned, run and adjusted every month",
          "Monthly report: posts, reach, engagement, ad spend and results",
        ],
        result: "A professional, active presence on Facebook, Instagram and Google, every month",
      },
    ],
  },
  {
    slug: "branding",
    icon: "🧩",
    title: "Branding",
    tagline: "Create a memorable healthcare brand identity.",
    description:
      "A strong brand differentiates your practice and builds instant recognition and trust. We create complete brand identities for healthcare practices — from logos and color palettes to full brand guidelines and templates that ensure consistency across all touchpoints.",
    whyItMatters:
      "Consistent brand presentation increases revenue by up to 23%. Patients choose and stay loyal to practices with professional, recognizable brands.",
    features: [
      "Custom logo design",
      "Color palette development",
      "Typography selection",
      "Brand guidelines document",
      "Business card & letterhead design",
      "Social media templates",
      "Brand voice & messaging",
      "Stationery & collateral design",
    ],
    process: [
      { step: "Discover", description: "Understand your practice values, audience, and vision." },
      { step: "Concept", description: "Develop brand concepts and visual directions." },
      { step: "Refine", description: "Iterate on chosen direction until perfect." },
      { step: "Deliver", description: "Complete brand package with guidelines and templates." },
    ],
    tiers: [
      { tier: "premium", name: "Full Brand Identity", price: "R4,500", includes: ["Custom logo design", "Colour palette & typography", "Brand guidelines", "Business card & letterhead design", "Social media templates"], result: "A complete, professional brand" },
    ],
  },
];

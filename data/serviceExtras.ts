/**
 * Metadata and page extras for each service page.
 * Kept separate from serviceDetails.ts so pricing/features stay easy to edit.
 */
export interface ServiceExtra {
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  idealFor: string[];
  outcomes: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
  relatedPosts?: string[]; // blog slugs
  related: string[]; // other service slugs
}

export const serviceExtras: Record<string, ServiceExtra> = {
  "website-services": {
    metaTitle: "Medical Website Design South Africa — Doctor & Dental Websites",
    metaDescription:
      "Fast, mobile-first websites for South African doctors, dentists and clinics. Online booking, WhatsApp chat and secure enquiry forms. One all-in price of R6,500, hosting included.",
    keywords: ["medical website design South Africa", "doctor website design", "dental website design", "healthcare web design", "website for medical practice"],
    idealFor: [
      "New practices that need a professional online presence fast",
      "Practices with an outdated, slow or non-mobile website",
      "Specialists who want to rank for specific procedures",
      "Clinics that want online booking requests and WhatsApp enquiries",
    ],
    outcomes: [
      { title: "Loads fast on mobile", text: "Built for South African mobile networks and data costs." },
      { title: "Turns visitors into bookings", text: "Clear calls-to-action, click-to-call, WhatsApp and booking requests." },
      { title: "Found on Google", text: "Search-friendly structure, schema and service pages from day one." },
    ],
    faqs: [
      { q: "How long does a practice website take to build?", a: "Your website typically launches in 1–2 weeks once we have your content." },
      { q: "Do I own my website?", a: "Yes. Once the project is paid in full, the website, content and domain are yours. Hosting, SSL and your .co.za domain are included for the first 12 months." },
      { q: "Can you write the content for me?", a: "Yes. We write compliant, patient-friendly copy for every page — you simply review and approve it. We avoid superlatives, guarantees and anything that breaches HPCSA advertising rules." },
      { q: "Will my website work with online booking?", a: "Yes. We can add a request-based booking form, WhatsApp booking, or integrate the booking tool you already use." },
    ],
    relatedPosts: ["healthcare-website-must-haves", "fast-website-doubles-sales", "custom-vs-template-website-south-africa"],
    related: ["social-media", "branding"],
  },
  "social-media": {
    metaTitle: "Social Media Management for Medical Practices South Africa",
    metaDescription:
      "Professional, HPCSA-aligned social media for doctors, dentists and clinics. Facebook, Instagram and Google Business Profile managed every month for R4,500 a month, month to month.",
    keywords: ["social media for doctors", "healthcare social media management", "medical practice Instagram", "dental social media marketing South Africa"],
    idealFor: [
      "Practices posting inconsistently or not at all",
      "Clinics that want to educate their community",
      "New practices building awareness in their area",
      "Doctors who don't have time to create content",
    ],
    outcomes: [
      { title: "Consistent presence", text: "Branded posts every month on Facebook, Instagram and Google." },
      { title: "Patient trust", text: "Educational content that shows your expertise and personality." },
      { title: "Compliant by design", text: "No testimonials, before-and-afters or claims that breach council rules." },
    ],
    faqs: [
      { q: "Does the R4,500 include advertising?", a: "No. R4,500 a month is RegC Digital's fee for managing your Facebook, Instagram and Google Business Profile. Your ad spend is paid by you, directly to Meta from your own ad account, so you always see exactly what is spent." },
      { q: "Which platforms should my practice be on?", a: "For most South African practices, Facebook and Instagram deliver the best reach. TikTok works well for practices that are comfortable on video. We recommend platforms based on your patient demographic." },
      { q: "Can you post before-and-after photos or patient testimonials?", a: "Generally no. HPCSA rules restrict testimonials and before-and-after imagery used to promote services. We create educational and practice-culture content that builds trust compliantly." },
      { q: "Do I need to approve posts?", a: "Yes. You approve each month's content calendar before anything is published." },
      { q: "Is there a contract period?", a: "No. Social media management is month to month. You can cancel any month with written notice by the 20th, and it ends at the end of that month." },
      { q: "Do you reply to comments and messages?", a: "Yes. We reply to comments and pass booking enquiries to your team every month. We never give medical advice on your behalf." },
    ],
    relatedPosts: ["healthcare-social-media-content-ideas", "instagram-vs-facebook-ads-south-africa", "biggest-social-media-mistakes-businesses"],
    related: ["website-services", "branding"],
  },
  branding: {
    metaTitle: "Healthcare Branding & Logo Design for Medical Practices",
    metaDescription:
      "Professional logos, colour palettes, brand guidelines and stationery for South African doctors, dentists and clinics. Build a brand patients trust. Full brand identity for R4,500.",
    keywords: ["medical practice logo design", "healthcare branding South Africa", "dental practice branding", "doctor letterhead design"],
    idealFor: [
      "New practices launching their identity",
      "Established practices with a dated look",
      "Partnerships and group practices merging brands",
      "Practices that need consistent stationery and templates",
    ],
    outcomes: [
      { title: "Instant credibility", text: "A polished, professional identity across every touchpoint." },
      { title: "Consistency", text: "Guidelines and templates your team can use with confidence." },
      { title: "Memorability", text: "A brand patients recognise and recommend." },
    ],
    faqs: [
      { q: "How many logo concepts will I receive?", a: "Our branding packages include multiple initial concepts and refinement rounds until you're happy with the direction." },
      { q: "What files do I get?", a: "Print and web-ready files (SVG, PDF, PNG) in full colour, single colour and reversed versions, plus your colour and typography specifications." },
      { q: "Can you design letterheads, scripts and invoices?", a: "Yes — practice stationery such as letterheads, prescription pads, forms and invoice templates are part of our Full Brand Identity package." },
      { q: "Do I own the copyright?", a: "Yes. On final payment, full ownership of your brand assets transfers to you." },
    ],
    relatedPosts: ["marketing-new-medical-practice-launch", "dental-practice-marketing-south-africa"],
    related: ["website-services", "social-media"],
  },
};

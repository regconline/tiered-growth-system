import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, CreditCard } from "lucide-react";
import { serviceDetails } from "@/data/serviceDetails";
import { itemList, pageMetadata } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import AnimateIn from "@/components/AnimateIn";
import JsonLd from "@/components/JsonLd";
import PracticePackages from "@/components/PracticePackages";
import { ServiceIcon } from "@/components/ServiceIcon";
import { payLink } from "@/data/payLinks";

export const metadata: Metadata = pageMetadata({
  title: "Healthcare Marketing Services & Pricing",
  description:
    "Medical websites, social media management, content marketing, reputation management and branding for South African practices — with transparent rand pricing.",
  path: "/services/",
});

export default function ServicesPage() {
  const agreedAmountLink = payLink("agreed-amount");
  return (
    <>
      <JsonLd data={itemList(serviceDetails, (s) => ({ name: s.title, url: `/services/${s.slug}/`, description: s.tagline }))} />
      <PageHero
        crumbs={[{ name: "Home", path: "/" }, { name: "Services", path: "/services/" }]}
        eyebrow="Services"
        title={<>Healthcare marketing services, <span className="text-gradient-hero">done properly</span></>}
        subtitle="Pick a single service, or choose a monthly package that combines them. Every package is built for South African practices and priced transparently in rand."
      />

      <section className="py-16 md:py-24">
        <div className="container max-w-6xl px-4">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {serviceDetails.map((s, i) => {
              const from = s.tiers[0]?.price.split("–")[0].trim();
              return (
                <AnimateIn key={s.slug} delay={(i % 2) * 80} className="h-full">
                  <Link href={`/services/${s.slug}/`} className="card card-hover group flex h-full flex-col p-7">
                    <div className="flex items-start justify-between gap-4">
                      <span className="icon-tile h-12 w-12 text-secondary transition-transform group-hover:scale-110"><ServiceIcon slug={s.slug} className="h-6 w-6" /></span>
                      {from && <span className="chip">From {from}</span>}
                    </div>
                    <h2 className="mt-5 font-display text-xl font-bold text-foreground group-hover:text-secondary transition-colors">{s.title}</h2>
                    <p className="mt-2 text-muted-foreground">{s.tagline}</p>
                    <ul className="mt-5 grid flex-1 grid-cols-1 gap-2 sm:grid-cols-2">
                      {s.features.slice(0, 4).map((f) => (
                        <li key={f} className="flex items-start gap-2 text-sm text-foreground/80">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-secondary" /> {f}
                        </li>
                      ))}
                    </ul>
                    <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-secondary">
                      Details, pricing &amp; enquiry <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </AnimateIn>
              );
            })}
          </div>

          <AnimateIn className="mt-6">
            <Link href="/practicedesk/" className="card card-hover group flex flex-col gap-5 p-7 md:flex-row md:items-center md:justify-between">
              <div>
                <span className="chip">New · Practice software</span>
                <h2 className="mt-4 font-display text-xl font-bold text-foreground group-hover:text-secondary transition-colors">RegC PracticeDesk</h2>
                <p className="mt-2 max-w-2xl text-muted-foreground">Run your whole practice from one place: online bookings, digital patient files, private video consults, scripts &amp; sick notes, and claim-ready invoices. Solo from R799/month with a 30-day free trial.</p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-secondary">Features, pricing &amp; demo <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
            </Link>
          </AnimateIn>

          {agreedAmountLink && (
            <AnimateIn className="card mt-6 flex flex-col items-center justify-between gap-6 p-8 text-center md:flex-row md:text-left">
              <div>
                <h2 className="font-display text-2xl font-bold text-foreground">Already have a quote?</h2>
                <p className="mt-1 text-muted-foreground">Pay your deposit, balance or agreed amount securely by card. Paystack emails your receipt straight away.</p>
              </div>
              <a href={agreedAmountLink} target="_blank" rel="noopener noreferrer" className="btn-primary shrink-0">
                <CreditCard className="h-4 w-4" /> Pay online
              </a>
            </AnimateIn>
          )}

          <AnimateIn className="card mt-14 flex flex-col items-center justify-between gap-6 p-8 text-center md:flex-row md:text-left">
            <div>
              <h2 className="font-display text-2xl font-bold text-foreground">Not sure where to start?</h2>
              <p className="mt-1 text-muted-foreground">Book a free consultation and we&apos;ll recommend the right mix for your practice and budget.</p>
            </div>
            <Link href="/contact/" className="btn-primary shrink-0">Get a recommendation <ArrowRight className="h-4 w-4" /></Link>
          </AnimateIn>
                </div>
      </section>

      <section id="packages" className="section-tint scroll-mt-24 py-16 md:py-24">
        <div className="container max-w-6xl px-4">
          <AnimateIn className="mx-auto mb-14 max-w-2xl text-center">
            <span className="section-label">Monthly packages</span>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-foreground md:text-4xl">Prefer one monthly package?</h2>
            <p className="mt-4 text-muted-foreground">Website care, social media, ads, articles and reviews combined into one simple monthly fee.</p>
          </AnimateIn>
          <PracticePackages />
        </div>
      </section>
    </>
  );
}

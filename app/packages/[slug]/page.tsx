import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Wallet, CalendarDays, Target } from "lucide-react";
import PageHero from "@/components/PageHero";
import AnimateIn from "@/components/AnimateIn";
import HowToStart from "@/components/HowToStart";
import JsonLd from "@/components/JsonLd";
import { PRACTICE_PACKAGES, AD_SPEND_RECOMMENDED_MULTIPLE } from "@/data/packages";
import { HOW_TO_START } from "@/data/howToStart";
import { SITE } from "@/data/site";
import { abs, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return PRACTICE_PACKAGES.map((p) => ({ slug: p.slug }));
}

const rand = (n: number) => "R" + n.toLocaleString("en-US");

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = PRACTICE_PACKAGES.find((x) => x.slug === slug);
  if (!p) return {};
  return pageMetadata({
    title: `${p.name} package: ${rand(p.fee)} a month`,
    description: `${p.tagline} ${p.name} for South African medical practices: ${rand(p.fee)} a month, RegC Digital's management fee. Ad spend is paid by you, directly to Meta and Google.`,
    path: `/packages/${p.slug}/`,
  });
}

export default async function PackagePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = PRACTICE_PACKAGES.find((x) => x.slug === slug);
  if (!p) notFound();
  const path = `/packages/${p.slug}/`;
  const contact = `/contact/?service=${encodeURIComponent(`${p.name} package`)}`;
  const recommended = Math.round(p.fee * AD_SPEND_RECOMMENDED_MULTIPLE);
  const others = PRACTICE_PACKAGES.filter((x) => x.slug !== p.slug);
  const isPremium = p.tier === "premium";

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: p.name,
          description: p.tagline,
          provider: { "@id": SITE.url + "/#organization" },
          areaServed: { "@type": "Country", name: "South Africa" },
          url: abs(path),
          offers: { "@type": "Offer", price: String(p.fee), priceCurrency: "ZAR", description: "Monthly management fee. Ad spend paid separately by the practice." },
        }}
      />

      <PageHero
        crumbs={[{ name: "Home", path: "/" }, { name: "Services", path: "/services/" }, { name: p.name, path }]}
        eyebrow={<><Target className="h-3.5 w-3.5" /> Monthly package · {p.result}</>}
        title={p.name}
        subtitle={p.tagline}
      >
        <p className="mb-5 font-display text-3xl font-extrabold text-white">{rand(p.fee)}<span className="text-lg font-semibold text-white/70"> a month · {p.term}</span></p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href={contact} className="btn-primary !px-7 !py-3.5">Book a strategy call <ArrowRight className="h-4 w-4" /></Link>
          <a href="#included" className="btn-ghost !px-7 !py-3.5">See what&apos;s included</a>
        </div>
      </PageHero>

      {/* Who it's for */}
      <section className="py-16 md:py-20">
        <div className="container max-w-6xl px-4">
          <AnimateIn className="max-w-2xl">
            <span className="section-label">Who it&apos;s for</span>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-foreground md:text-4xl">Is {p.name} right for you?</h2>
          </AnimateIn>
          <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            {p.idealFor.map((i, n) => (
              <AnimateIn as="li" key={i} delay={n * 70} className="card flex items-start gap-3 p-5">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-secondary" />
                <span className="text-foreground/85">{i}</span>
              </AnimateIn>
            ))}
          </ul>
        </div>
      </section>

      {/* What's included */}
      <section id="included" className="section-tint scroll-mt-24 py-16 md:py-20">
        <div className="container max-w-6xl px-4">
          <AnimateIn className="max-w-2xl">
            <span className="section-label">What&apos;s included</span>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-foreground md:text-4xl">Every month, you get</h2>
          </AnimateIn>
          <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {p.includes.map((i, n) => (
              <AnimateIn as="li" key={i} delay={(n % 2) * 60} className="card flex items-start gap-3 p-5">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-secondary/10">
                  <CheckCircle2 className="h-4 w-4 text-secondary" />
                </span>
                <span className="font-medium text-foreground">{i}</span>
              </AnimateIn>
            ))}
          </ul>
        </div>
      </section>

      {/* Price */}
      <section className="py-16 md:py-20">
        <div className="container max-w-6xl px-4">
          <AnimateIn className="max-w-2xl">
            <span className="section-label">Price</span>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-foreground md:text-4xl">What it costs</h2>
          </AnimateIn>
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            <div className="card p-6">
              <Wallet className="h-6 w-6 text-secondary" />
              <p className="mt-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Our fee</p>
              <p className="mt-1 font-display text-3xl font-extrabold text-foreground">{rand(p.fee)}<span className="text-base font-semibold text-muted-foreground"> /month</span></p>
              <p className="mt-2 text-sm text-muted-foreground">One fixed price, the same for every practice.</p>
            </div>
            <div className="card p-6">
              <Target className="h-6 w-6 text-secondary" />
              <p className="mt-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Your ad spend</p>
              <p className="mt-1 font-display text-3xl font-extrabold text-foreground">{rand(p.fee)}+<span className="text-base font-semibold text-muted-foreground"> /month</span></p>
              <p className="mt-2 text-sm text-muted-foreground">Paid by you, directly to Meta{p.tier === "basic" ? "" : " and Google"} from your own ad account. At least {rand(p.fee)} a month; we recommend {rand(recommended)}.</p>
            </div>
            <div className="card p-6">
              <CalendarDays className="h-6 w-6 text-secondary" />
              <p className="mt-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Term &amp; billing</p>
              <p className="mt-1 font-display text-2xl font-extrabold text-foreground">{p.term}</p>
              <p className="mt-2 text-sm text-muted-foreground">
                {isPremium
                  ? "12 months, then month to month. Invoiced on the 20th, paid by the 25th."
                  : "Cancel with notice by the 20th of any month. Invoiced on the 20th, paid by the 25th."}
              </p>
            </div>
          </div>
          <p className="mt-6 text-xs text-muted-foreground">Prices exclude VAT where applicable.</p>
        </div>
      </section>

      <div className="section-tint">
        <HowToStart steps={HOW_TO_START[p.slug]} ctaHref={contact} />
      </div>

      {/* Compare */}
      <section className="py-16 md:py-20">
        <div className="container max-w-6xl px-4">
          <h2 className="font-display text-2xl font-extrabold text-foreground md:text-3xl">Compare the other packages</h2>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {others.map((o) => (
              <Link key={o.slug} href={`/packages/${o.slug}/`} className="card card-hover group flex items-center justify-between gap-4 p-6">
                <span>
                  <span className="block font-display text-lg font-bold text-foreground group-hover:text-secondary transition-colors">{o.name}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{o.tagline}</span>
                </span>
                <span className="chip shrink-0">{rand(o.fee)}/mo</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

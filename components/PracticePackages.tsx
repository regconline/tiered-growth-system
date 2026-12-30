import Link from "next/link";
import { ArrowRight, MonitorSmartphone } from "lucide-react";
import TierCard from "@/components/TierCard";
import AnimateIn from "@/components/AnimateIn";
import { PRACTICE_PACKAGES, packagePricing } from "@/data/packages";

export default function PracticePackages() {
  return (
    <>
      <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
        {PRACTICE_PACKAGES.map((p, i) => {
          const { total, note } = packagePricing(p);
          return (
            <AnimateIn key={p.name} delay={i * 90} className="h-full">
              <TierCard
                tier={p.tier}
                name={p.name}
                price={total}
                priceNote={note}
                includes={p.includes}
                result={p.result}
                ctaHref={`/packages/${p.slug}/`}
                ctaLabel={`See ${p.name}`}
              />
            </AnimateIn>
          );
        })}
      </div>
      <p className="mt-8 text-center text-xs text-muted-foreground">
        Package prices are RegC Digital&apos;s monthly management fee. Ad spend is separate and paid by you, directly to Meta and Google from your own ad account: at least the package fee each month, and we recommend 1.5 times the fee. Prices exclude VAT where applicable.
      </p>
      <AnimateIn className="mt-10">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#2a0a40] via-[#3d0b5c] to-[#6a2490] p-7 text-white shadow-xl md:p-9">
          <div aria-hidden className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gradient-to-br from-[#ff6f7d] to-[#c4317a] opacity-70" />
          <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/12"><MonitorSmartphone className="h-7 w-7" /></span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#ffb3cc]">Add to any package · New</p>
                <h3 className="mt-1 font-display text-2xl font-extrabold">RegC PracticeDesk</h3>
                <p className="mt-1 max-w-xl text-white/80">Practice software for bookings, patient files, video consults, scripts &amp; sick notes and invoicing. Solo from <strong className="text-white">R799/month</strong>; Practice from <strong className="text-white">R2,299/month</strong>.</p>
              </div>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Link href="/practicedesk/" className="btn border border-white/30 bg-white text-[#3d0b5c] hover:bg-white/90">See PracticeDesk <ArrowRight className="h-4 w-4" /></Link>
              <Link href="/practicedesk/#demo" className="btn border border-white/30 bg-white/10 text-white hover:bg-white/20">Book a strategy call</Link>
            </div>
          </div>
        </div>
      </AnimateIn>
    </>
  );
}

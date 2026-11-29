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
                ctaHref={`/contact/?service=${encodeURIComponent(`${p.name} package`)}`}
              />
            </AnimateIn>
          );
        })}
      </div>
      <p className="mt-8 text-center text-xs text-muted-foreground">
        Prices include the 50% ad budget for Facebook &amp; Instagram ads. Prices exclude VAT where applicable.
      </p>
    </>
  );
}

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AnimateIn from "@/components/AnimateIn";
import type { StartStep } from "@/data/howToStart";

export default function HowToStart({ steps, ctaHref, title = "How to start" }: { steps: StartStep[]; ctaHref: string; title?: string }) {
  return (
    <section id="start" className="scroll-mt-24 py-16 md:py-24">
      <div className="container max-w-6xl px-4">
        <AnimateIn className="mb-10 max-w-2xl">
          <span className="section-label">How to start</span>
          <h2 className="mt-4 font-display text-3xl font-extrabold text-foreground md:text-4xl">{title}</h2>
        </AnimateIn>
        <ol className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <AnimateIn as="li" key={s.step} delay={i * 80} className="card relative overflow-hidden p-6">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary/15 font-display font-extrabold text-secondary">{i + 1}</span>
              <h3 className="mt-4 font-display text-lg font-bold text-foreground">{s.step}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
            </AnimateIn>
          ))}
        </ol>
        <div className="mt-10">
          <Link href={ctaHref} className="btn-primary !px-7 !py-3.5">Book a strategy call <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </section>
  );
}

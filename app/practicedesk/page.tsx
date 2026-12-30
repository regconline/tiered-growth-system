import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarDays, FileText, Video, QrCode, Receipt, Home, CheckCircle2 } from "lucide-react";
import PageHero from "@/components/PageHero";
import AnimateIn from "@/components/AnimateIn";
import JsonLd from "@/components/JsonLd";
import PracticeDeskForm from "@/components/PracticeDeskForm";
import HowToStart from "@/components/HowToStart";
import { HOW_TO_START } from "@/data/howToStart";
import { pageMetadata, faqSchema } from "@/lib/seo";
import { SITE } from "@/data/site";
import { PD, PD_FEATURES, PD_RULES, PD_PLANS, PD_TABLE, PD_EXAMPLES, PD_CHIPS, PD_FAQ, PD_FINE_PRINT } from "@/data/practicedesk";

export const metadata: Metadata = pageMetadata({
  title: "RegC PracticeDesk — Practice Management & Telemedicine Software",
  description:
    "Bookings, digital patient files, private video consults, scripts & sick notes and claim-ready invoices in one system for South African doctors. Solo R799/month.",
  path: PD.path,
});

const ICONS = { calendar: CalendarDays, file: FileText, video: Video, qr: QrCode, receipt: Receipt, home: Home } as const;

export default function PracticeDeskPage() {
  return (
    <>
      <JsonLd data={faqSchema(PD_FAQ)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: PD.name,
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web",
          description: PD.summary,
          offers: [
            { "@type": "Offer", name: "Solo", price: "799", priceCurrency: "ZAR" },
            { "@type": "Offer", name: "Practice", price: "2299", priceCurrency: "ZAR" },
          ],
          provider: { "@type": "Organization", name: SITE.name, url: SITE.url },
        }}
      />

      <PageHero
        crumbs={[{ name: "Home", path: "/" }, { name: "PracticeDesk", path: PD.path }]}
        eyebrow="New from REGC Digital"
        title={<>Run your whole practice <span className="text-gradient-hero">from one place.</span></>}
        subtitle={<><strong className="text-white">RegC PracticeDesk</strong>: {PD.summary.charAt(0).toLowerCase() + PD.summary.slice(1)}</>}
      >
        <div className="flex flex-wrap gap-3">
          <a href="#demo" data-pd-plan="practice" className="btn-primary">Book a strategy call <ArrowRight className="h-4 w-4" /></a>
          <a href="#demo" data-pd-plan="solo" className="btn border border-white/25 bg-white/10 text-white hover:bg-white/20">See the Solo plan</a>
        </div>
        <p className="mt-4 text-sm text-white/60">Solo from {PD.fromPrice}/month · No long contracts · Local setup &amp; support</p>
      </PageHero>

      {/* Who it's for */}
      <section className="pt-16 md:pt-20">
        <div className="container max-w-6xl px-4">
          <span className="section-label">Who it&apos;s for</span>
          <ul className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              "Solo doctors who want bookings, files and invoices in one place",
              "Practices with reception staff and more than one practitioner",
              "Practices that want to offer private video consultations",
            ].map((t) => (
              <li key={t} className="card flex items-start gap-3 p-5">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-secondary" />
                <span className="text-foreground/85">{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 md:py-24">
        <div className="container max-w-6xl px-4">
          <AnimateIn className="mx-auto mb-12 max-w-2xl text-center">
            <span className="section-label">Everything in one system</span>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-foreground md:text-4xl">Bookings to billing, done in one place</h2>
          </AnimateIn>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PD_FEATURES.map((f, i) => {
              const Icon = ICONS[f.icon];
              return (
                <AnimateIn key={f.title} delay={(i % 3) * 70} className="h-full">
                  <div className="card flex h-full items-start gap-4 p-6">
                    <span className="icon-tile h-12 w-12 shrink-0 text-secondary"><Icon className="h-6 w-6" /></span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-foreground">{f.title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{f.text}</p>
                    </div>
                  </div>
                </AnimateIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="section-tint scroll-mt-24 py-16 md:py-24">
        <div className="container max-w-6xl px-4">
          <AnimateIn className="mx-auto mb-12 max-w-2xl text-center">
            <span className="section-label">Pricing</span>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-foreground md:text-4xl">Simple, fair pricing.</h2>
            <p className="mt-4 text-lg text-muted-foreground">Pay only for consultations that are done &amp; paid.</p>
          </AnimateIn>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {PD_RULES.map((r, i) => (
              <AnimateIn key={r.n} delay={i * 70} className="h-full">
                <div className="card h-full p-6">
                  <span className="font-display text-3xl font-extrabold text-secondary">{r.n}</span>
                  <p className="mt-2 text-foreground/85" dangerouslySetInnerHTML={{ __html: r.html }} />
                </div>
              </AnimateIn>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {PD_PLANS.map((p, i) => {
              const dark = p.key === "practice";
              return (
                <AnimateIn key={p.key} delay={i * 90} className="h-full">
                  <div className={`flex h-full flex-col rounded-3xl p-8 shadow-xl ${dark ? "bg-gradient-to-br from-[#6a2490] to-[#3d0b5c] text-white" : "card"}`}>
                    <span className={`inline-flex w-fit rounded-full px-4 py-1.5 text-xs font-extrabold tracking-[0.25em] ${dark ? "bg-white text-[#3d0b5c]" : "bg-gradient-to-r from-[#c4317a] to-[#e0456d] text-white"}`}>{p.badge}</span>
                    <div className="mt-5 flex items-baseline gap-2">
                      {p.from && <span className={dark ? "text-white/80" : "text-muted-foreground"}>from</span>}
                      <span className={`font-display text-5xl font-extrabold md:text-6xl ${dark ? "text-white" : "text-foreground"}`}>{p.price}</span>
                      <span className={dark ? "text-white/70" : "text-muted-foreground"}>/month</span>
                    </div>
                    <ul className="mt-6 flex-1 space-y-2.5">
                      {p.lines.map((l) => (
                        <li key={l} className={`flex items-start gap-2.5 ${dark ? "text-white/90" : "text-foreground/85"}`}>
                          <CheckCircle2 className={`mt-0.5 h-5 w-5 shrink-0 ${dark ? "text-[#ff9ec0]" : "text-secondary"}`} /> {l}
                        </li>
                      ))}
                    </ul>
                    <p className={`mt-5 font-bold ${dark ? "text-[#ffc2d9]" : "text-secondary"}`}>{p.highlight}</p>
                    <a href="#demo" data-pd-plan={p.key} className={`mt-6 ${dark ? "btn border border-white/30 bg-white text-[#3d0b5c] hover:bg-white/90" : "btn-primary"}`}>
                      {p.cta} <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </AnimateIn>
              );
            })}
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {PD_CHIPS.map((c) => <span key={c} className="chip">{c}</span>)}
          </div>

          {/* Comparison table */}
          <AnimateIn className="mt-12 overflow-hidden rounded-3xl border border-border bg-card">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-left">
                <thead>
                  <tr className="bg-muted">
                    <th className="px-6 py-4 text-sm font-bold tracking-widest text-muted-foreground">PLAN</th>
                    <th className="px-6 py-4 font-display text-xl font-extrabold text-secondary">Solo</th>
                    <th className="px-6 py-4 font-display text-xl font-extrabold text-[#7b2d9e] dark:text-[#c58ae6]">Practice</th>
                  </tr>
                </thead>
                <tbody>
                  {PD_TABLE.map((r) => (
                    <tr key={r.label} className={`border-t border-border ${r.label === "Monthly cap" ? "bg-secondary/5" : ""}`}>
                      <td className="px-6 py-4 text-muted-foreground">{r.label}</td>
                      <td className={`px-6 py-4 ${r.strong ? "font-bold text-foreground" : "text-foreground/85"} ${r.label === "Try it first" ? "font-bold !text-secondary" : ""}`}>{r.solo}</td>
                      <td className={`px-6 py-4 ${r.strong ? "font-bold text-foreground" : "text-foreground/85"}`}>{r.practice}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </AnimateIn>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            {PD_EXAMPLES.map((e, i) => (
              <div key={e.label} className={`rounded-3xl p-7 text-white ${i ? "bg-[#3d1458]" : "bg-[#1d0b30]"}`}>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#ff86ab]">{e.label}</p>
                <p className="mt-3 text-lg">{e.line}</p>
                <p className="mt-1 text-lg">{e.calc} <strong className="font-display text-2xl">{e.total}</strong></p>
              </div>
            ))}
          </div>

          <p className="mx-auto mt-8 max-w-3xl text-center text-sm text-muted-foreground">
            <strong className="text-foreground">Group:</strong> 20+ practitioners or several sites? Ask for a custom quote.{" "}
            <strong className="text-foreground">No long contracts:</strong> cancel with 30 days&apos; written notice and keep access while you export your data.
            Billed monthly in advance; extra consultations are added to the next month&apos;s invoice.
          </p>
          <p className="mx-auto mt-3 max-w-3xl text-center text-xs text-muted-foreground">{PD_FINE_PRINT}</p>
        </div>
      </section>

      <div className="section-tint">
        <HowToStart steps={HOW_TO_START.practicedesk} ctaHref="#demo" />
      </div>

      {/* FAQ + demo form */}
      <section id="demo" className="scroll-mt-24 py-16 md:py-24">
        <div className="container grid max-w-6xl grid-cols-1 gap-10 px-4 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <span className="section-label">Questions</span>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-foreground md:text-4xl">Good to know</h2>
            <div className="mt-8 space-y-3">
              {PD_FAQ.map((f) => (
                <details key={f.q} className="card group p-5">
                  <summary className="cursor-pointer list-none font-semibold text-foreground marker:hidden">
                    <span className="flex items-center justify-between gap-4">{f.q}<span className="text-secondary transition-transform group-open:rotate-45">+</span></span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
                </details>
              ))}
            </div>
            <p className="mt-8 text-sm text-muted-foreground">
              Looking for marketing instead? See our <Link href="/services/" className="font-semibold text-secondary hover:underline">services</Link> and{" "}
              <Link href="/services/#packages" className="font-semibold text-secondary hover:underline">monthly packages</Link>.
            </p>
          </div>
          <PracticeDeskForm />
        </div>
      </section>
    </>
  );
}

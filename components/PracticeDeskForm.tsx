"use client";

import { useState, useEffect, type FormEvent } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { Send, CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { SITE } from "@/data/site";
import { WhatsAppIcon } from "@/components/icons";

const ReCAPTCHA = dynamic(() => import("react-google-recaptcha"), { ssr: false });
const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || "";

export const PD_PLAN_OPTIONS = [
  "Solo — free trial (14 days or 10 consultations)",
  "Practice — free demo",
  "Group — 20+ practitioners or several sites",
  "Not sure — please advise",
];
const PRACTITIONERS = ["Just me", "2–5", "6–19", "20+"];
const CONSULT_MODES = ["In my rooms", "Virtual (video consults)", "Both"];
const CURRENT_SYSTEMS = ["Paper files", "Another practice system", "Spreadsheets / mixed", "Nothing yet — new practice"];
const DEMO_TIMES = ["Morning (08:00–12:00)", "Afternoon (12:00–17:00)", "After hours (17:00–19:00)", "Any time"];

type Status = "idle" | "submitting" | "success" | "error";

export default function PracticeDeskForm({ className = "" }: { className?: string }) {
  const [f, setF] = useState({
    name: "", practice: "", email: "", phone: "",
    plan: "", practitioners: "", consultMode: "", currentSystem: "", demoTime: "",
    message: "", consent: false, website: "",
  });
  const [token, setToken] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [fallback, setFallback] = useState(false);

  // Plan buttons on the page (data-pd-plan) and ?plan=solo|practice pre-select the plan.
  useEffect(() => {
    const pick = (k: string | null | undefined) => {
      if (!k) return;
      const m = PD_PLAN_OPTIONS.find((o) => o.toLowerCase().startsWith(k.toLowerCase()));
      if (m) setF((x) => ({ ...x, plan: m }));
    };
    pick(new URLSearchParams(window.location.search).get("plan"));
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement)?.closest?.("[data-pd-plan]") as HTMLElement | null;
      if (el) pick(el.dataset.pdPlan);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setF((x) => ({ ...x, [k]: e.target.type === "checkbox" ? (e.target as HTMLInputElement).checked : e.target.value }));

  const waText = () => {
    const lines = [
      "Hi REGC Digital, I'd like to know more about RegC PracticeDesk.",
      "",
      `*Name:* ${f.name}`,
      f.practice && `*Practice:* ${f.practice}`,
      f.email && `*Email:* ${f.email}`,
      f.phone && `*Phone:* ${f.phone}`,
      f.plan && `*Plan:* ${f.plan}`,
      f.practitioners && `*Practitioners:* ${f.practitioners}`,
      f.consultMode && `*Consults:* ${f.consultMode}`,
      f.currentSystem && `*Current system:* ${f.currentSystem}`,
      f.demoTime && `*Best time for a demo:* ${f.demoTime}`,
    ].filter(Boolean) as string[];
    if (f.message) lines.push("", f.message);
    return `${SITE.whatsappUrl}?text=${encodeURIComponent(lines.join("\n"))}`;
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(""); setFallback(false);
    if (!f.plan) { setError("Please choose the plan you're interested in."); setStatus("error"); return; }
    if (!f.consent) { setError("Please confirm we may contact you about your demo."); setStatus("error"); return; }
    if (RECAPTCHA_SITE_KEY && !token) { setError("Please complete the reCAPTCHA check."); setStatus("error"); return; }
    setStatus("submitting");
    try {
      const res = await fetch("/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: f.name, practice: f.practice, email: f.email, phone: f.phone,
          service: "RegC PracticeDesk", package: f.plan,
          practitioners: f.practitioners, consultMode: f.consultMode, currentSystem: f.currentSystem, demoTime: f.demoTime,
          message: f.message, website: f.website, consent: f.consent,
          source: "practicedesk-demo", page: window.location.pathname, recaptchaToken: token,
        }),
      });
      if (res.ok) {
        setStatus("success");
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ event: "generate_lead", form_source: "practicedesk-demo", form_service: "RegC PracticeDesk" });
        return;
      }
      const data = await res.json().catch(() => ({}));
      setError(data.error || "We couldn't send your request right now.");
      setFallback(true); setStatus("error");
    } catch {
      setError("We couldn't reach the server."); setFallback(true); setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className={`card p-8 text-center md:p-10 animate-fade-up ${className}`} role="status" aria-live="polite">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366]/12">
          <CheckCircle2 className="h-9 w-9 text-[#1fa855]" />
        </div>
        <h3 className="font-display text-2xl font-bold text-foreground">Thank you, {f.name.split(" ")[0] || "we've got it"}!</h3>
        <p className="mx-auto mt-2 max-w-md text-muted-foreground">
          Your PracticeDesk {f.plan.startsWith("Solo") ? "free trial" : "demo"} request has been received. We&apos;ll contact you within one business day to set it up.
        </p>
        <a href={SITE.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn mt-6 border border-[#25D366]/40 bg-[#25D366]/10 text-foreground hover:bg-[#25D366]/20">
          <WhatsAppIcon className="h-5 w-5 text-[#25D366]" /> Need it faster? WhatsApp us
        </a>
      </div>
    );
  }

  const id = (k: string) => `pd-${k}`;
  return (
    <form onSubmit={onSubmit} className={`card relative p-6 md:p-8 ${className}`}>
      <div className="mb-6">
        <h3 className="font-display text-xl font-bold text-foreground md:text-2xl">Book your free PracticeDesk demo</h3>
        <p className="mt-1.5 text-sm text-muted-foreground">Tell us about your practice and we&apos;ll show you PracticeDesk set up for the way you work.</p>
      </div>

      <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
        <label>Website <input type="text" name="website" tabIndex={-1} autoComplete="off" value={f.website} onChange={set("website")} /></label>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={id("name")} className="field-label">Full name <span className="text-secondary">*</span></label>
          <input id={id("name")} required minLength={2} maxLength={120} autoComplete="name" value={f.name} onChange={set("name")} className="field" placeholder="Dr Thandi Nkosi" />
        </div>
        <div>
          <label htmlFor={id("practice")} className="field-label">Practice name</label>
          <input id={id("practice")} maxLength={160} autoComplete="organization" value={f.practice} onChange={set("practice")} className="field" placeholder="Nkosi Family Practice" />
        </div>
        <div>
          <label htmlFor={id("email")} className="field-label">Email <span className="text-secondary">*</span></label>
          <input id={id("email")} required type="email" maxLength={200} autoComplete="email" value={f.email} onChange={set("email")} className="field" placeholder="you@practice.co.za" />
        </div>
        <div>
          <label htmlFor={id("phone")} className="field-label">Phone / WhatsApp <span className="text-secondary">*</span></label>
          <input id={id("phone")} required type="tel" maxLength={40} autoComplete="tel" value={f.phone} onChange={set("phone")} className="field" placeholder="082 000 0000" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={id("plan")} className="field-label">Plan <span className="text-secondary">*</span></label>
          <select id={id("plan")} required value={f.plan} onChange={set("plan")} className="field">
            <option value="">Select a plan…</option>
            {PD_PLAN_OPTIONS.map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor={id("practitioners")} className="field-label">Number of practitioners</label>
          <select id={id("practitioners")} value={f.practitioners} onChange={set("practitioners")} className="field">
            <option value="">Select…</option>
            {PRACTITIONERS.map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor={id("mode")} className="field-label">Where do you consult?</label>
          <select id={id("mode")} value={f.consultMode} onChange={set("consultMode")} className="field">
            <option value="">Select…</option>
            {CONSULT_MODES.map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor={id("system")} className="field-label">What do you use today?</label>
          <select id={id("system")} value={f.currentSystem} onChange={set("currentSystem")} className="field">
            <option value="">Select…</option>
            {CURRENT_SYSTEMS.map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor={id("time")} className="field-label">Best time for a demo</label>
          <select id={id("time")} value={f.demoTime} onChange={set("demoTime")} className="field">
            <option value="">Select…</option>
            {DEMO_TIMES.map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={id("message")} className="field-label">Anything we should know? (optional)</label>
          <textarea id={id("message")} rows={3} maxLength={1500} value={f.message} onChange={set("message")} className="field resize-y" placeholder="e.g. number of sites, medical aids you bill, features you need most…" />
        </div>
      </div>

      <label className="mt-4 flex items-start gap-3 text-xs leading-relaxed text-muted-foreground">
        <input type="checkbox" required checked={f.consent} onChange={set("consent")} className="mt-0.5 h-4 w-4 shrink-0 rounded accent-[#c4317a]" />
        <span>
          I agree that REGC Digital may contact me about PracticeDesk. My details are handled according to the{" "}
          <Link href="/privacy-policy/" className="font-medium text-secondary underline-offset-2 hover:underline">privacy policy</Link> (POPIA).
        </span>
      </label>

      {RECAPTCHA_SITE_KEY && (
        <div className="mt-4 flex justify-center"><ReCAPTCHA sitekey={RECAPTCHA_SITE_KEY} onChange={(t: string | null) => setToken(t)} /></div>
      )}

      {status === "error" && (
        <div role="alert" className="mt-4 rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm">
          <p className="flex items-start gap-2 text-destructive"><AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /> {error}</p>
          {fallback && (
            <a href={waText()} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 font-semibold text-foreground hover:text-[#1fa855]">
              <WhatsAppIcon className="h-5 w-5 text-[#25D366]" /> Send this request on WhatsApp instead →
            </a>
          )}
        </div>
      )}

      <button type="submit" disabled={status === "submitting"} className="btn-primary mt-6 w-full !py-3.5 text-[15px]">
        {status === "submitting" ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending…</> : <><Send className="h-4 w-4" /> Book my free demo</>}
      </button>
      <p className="mt-3 text-center text-xs text-muted-foreground">We reply within one business day · Setup, training &amp; local support by RegC Digital.</p>
    </form>
  );
}

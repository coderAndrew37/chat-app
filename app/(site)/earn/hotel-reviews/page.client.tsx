"use client";

import HotelsGrid, { HotelsGridCompact } from "@/app/components/HotelsGrid";
import { HOTELS } from "@/lib/hotels";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

// ─── Accordion ────────────────────────────────────────────────────────────────

function ObjAccordion({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="overflow-hidden rounded-2xl border border-border-brand bg-background shadow-sm">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between px-5 py-4 text-left transition-colors hover:bg-background-muted"
      >
        <span className="pr-4 text-sm font-semibold text-foreground sm:text-base">
          {q}
        </span>
        <span
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-all duration-200 ${
            open
              ? "rotate-45 bg-brand text-white"
              : "bg-background-muted text-foreground-subtle"
          }`}
        >
          <svg
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 4v16m8-8H4"
            />
          </svg>
        </span>
      </button>
      {open && (
        <div className="px-5 pb-5">
          <p className="text-sm leading-relaxed text-foreground-muted">{a}</p>
        </div>
      )}
    </div>
  );
}

// ─── Geo content ─────────────────────────────────────────────────────────────

interface LocalizationConfig {
  countryName: string;
  currency: string;
  payoutMethods: string;
  rateRange: string;
  heroSubText: string;
  hotWaterNote: string;
  payoutRailsDetail: string;
  legitimacyNote: string;
  howItWorks: { title: string; body: string }[];
  earningsTiers: { label: string; range: string; note: string }[];
  taskTypes: { icon: string; title: string; body: string }[];
  objections: { q: string; a: string }[];
}

const GEO_CONTENT: Record<"kenya" | "uganda" | "ghana", LocalizationConfig> = {
  kenya: {
    countryName: "Kenya",
    currency: "KES",
    payoutMethods: "M-Pesa",
    rateRange: "KES 250–800",
    heroSubText: "Instant M-Pesa payouts · No experience needed",
    hotWaterNote:
      "Whether you're reviewing a Nairobi boutique hotel or a Diani beach resort.",
    payoutRailsDetail:
      "M-Pesa alongside standard bank transfers, converting cleanly into KES",
    legitimacyNote:
      "Kenya's booming hospitality sector — from Nairobi business hotels to coastal resorts and Maasai Mara safari lodges — has created real, ongoing demand for verified human property reviews. Global travel platforms need local eyes on the ground, and Kenyan reviewers are well-positioned to fill that gap. All you need is a smartphone and a stable internet connection (Safaricom, Airtel, or Telkom).",
    howItWorks: [
      {
        title: "1. Create your account",
        body: "Sign up from your phone and verify it. No CV, no interview. Active within minutes.",
      },
      {
        title: "2. Browse hotel tasks",
        body: "See open review tasks listed with exact payouts and requirements — text-only, photo + text, or full video walkthrough.",
      },
      {
        title: "3. Complete the review",
        body: "Visit the property if the task requires it, or complete from public information for text-only tasks.",
      },
      {
        title: "4. Get reviewed and approved",
        body: "A quality check compares your submission against guidelines. Approved reviews trigger payment.",
      },
      {
        title: "5. Withdraw to M-Pesa",
        body: "Approved reviews hit your balance immediately. Withdraw to M-Pesa anytime.",
      },
    ],
    earningsTiers: [
      {
        label: "Casual (2–3 reviews/wk)",
        range: "KES 3,000 – 6,000",
        note: "/ month",
      },
      {
        label: "Active (8–12 reviews/wk)",
        range: "KES 9,000 – 18,000",
        note: "/ month",
      },
      {
        label: "Active + regional travel",
        range: "KES 20,000 – 40,000+",
        note: "/ month",
      },
    ],
    taskTypes: [
      {
        icon: "📝",
        title: "Text-only reviews",
        body: "Written review based on public information about the property. No visit required — fast and repeatable.",
      },
      {
        icon: "📸",
        title: "Photo + text reviews",
        body: "Visit the property, take clearly framed photos of key areas, and write an honest summary. Higher payout.",
      },
      {
        icon: "🎥",
        title: "Video walkthroughs",
        body: "Full walkthrough with spoken commentary. Highest payout per task.",
      },
    ],
    objections: [
      {
        q: "How much do paid hotel reviews pay in Kenya?",
        a: "Most hotel review tasks pay between KES 250 and KES 800 per approved review, depending on property tier and review type. Payouts are shown upfront on every listing.",
      },
      {
        q: "Do I need to physically visit the hotel?",
        a: "It depends on the task. Photo and video review tasks require a visit. Text-only tasks can be based on public information and online listings.",
      },
      {
        q: "Are hotel review jobs in Kenya legit?",
        a: "Fair question. We publish real payout amounts, never ask for financial data, and payments clear directly to M-Pesa once a review is approved.",
      },
      {
        q: "How quickly does M-Pesa payout after approval?",
        a: "Approved reviews trigger instant withdrawal access. M-Pesa payments typically land within 5–30 minutes depending on Safaricom's network load.",
      },
      {
        q: "What does a good hotel review look like?",
        a: "Honest, specific, and useful. Mention what worked, what didn't, and details only a real reviewer would catch.",
      },
      {
        q: "Can I review the same hotel more than once?",
        a: "No. Each hotel task is a single-claim assignment. New hotels are added to the queue daily.",
      },
    ],
  },
  uganda: {
    countryName: "Uganda",
    currency: "UGX",
    payoutMethods: "MTN MoMo & Airtel Money",
    rateRange: "UGX 8,000–28,000",
    heroSubText: "Instant Mobile Money payouts · No experience needed",
    hotWaterNote:
      "From Kampala business hotels to Lake Victoria lodges and safari camps in Murchison Falls.",
    payoutRailsDetail:
      "MTN Mobile Money and Airtel Money alongside standard bank transfers, converting cleanly into UGX",
    legitimacyNote:
      "Uganda's tourism and hospitality sector — from Kampala business hotels to safari lodges near Murchison Falls and Bwindi — is growing fast, and global travel platforms need verified local reviewers on the ground.",
    howItWorks: [
      {
        title: "1. Create your account",
        body: "Sign up from your phone and verify it. No CV, no interview. Active within minutes.",
      },
      {
        title: "2. Browse hotel tasks",
        body: "See open review tasks with exact payouts and requirements.",
      },
      {
        title: "3. Complete the review",
        body: "Visit the property if required, or complete from public information for text-only tasks.",
      },
      {
        title: "4. Get reviewed and approved",
        body: "A quality check compares your submission against guidelines.",
      },
      {
        title: "5. Withdraw to Mobile Money",
        body: "Approved reviews hit your balance immediately. Withdraw to MTN MoMo or Airtel Money anytime.",
      },
    ],
    earningsTiers: [
      {
        label: "Casual (2–3 reviews/wk)",
        range: "UGX 100,000 – 200,000",
        note: "/ month",
      },
      {
        label: "Active (8–12 reviews/wk)",
        range: "UGX 300,000 – 600,000",
        note: "/ month",
      },
      {
        label: "Active + regional travel",
        range: "UGX 700,000 – 1,400,000+",
        note: "/ month",
      },
    ],
    taskTypes: [
      {
        icon: "📝",
        title: "Text-only reviews",
        body: "Written review based on public information. No visit required.",
      },
      {
        icon: "📸",
        title: "Photo + text reviews",
        body: "Visit the property, capture key areas, and write an honest summary.",
      },
      {
        icon: "🎥",
        title: "Video walkthroughs",
        body: "Full walkthrough with commentary. Highest payout.",
      },
    ],
    objections: [
      {
        q: "How much do paid hotel reviews pay in Uganda?",
        a: "Most hotel review tasks pay between UGX 8,000 and UGX 28,000 per approved review, depending on the property tier and review type.",
      },
      {
        q: "Do I need to visit the hotel in person?",
        a: "Photo and video review tasks require a visit. Text-only tasks can be based on public listings.",
      },
      {
        q: "Are hotel review jobs in Uganda legit?",
        a: "Yes — we publish real payout figures, never request financial data, and payments clear to MTN MoMo or Airtel Money once a review is approved.",
      },
      {
        q: "How quickly does Mobile Money payout after approval?",
        a: "Approved reviews trigger instant withdrawal. Mobile Money payments typically land within 5–30 minutes.",
      },
      {
        q: "What makes a good hotel review?",
        a: "Specific, honest, and useful. Mention what worked, what didn't, and details a real visitor would care about.",
      },
      {
        q: "Can I review hotels outside my city?",
        a: "Text-only tasks can be completed for any property in Uganda. Photo and video tasks require an actual visit.",
      },
    ],
  },
  ghana: {
    countryName: "Ghana",
    currency: "GHS",
    payoutMethods: "MTN MoMo & Telecel Cash",
    rateRange: "GHS 30–100",
    heroSubText: "Instant Mobile Money payouts · No experience needed",
    hotWaterNote:
      "From Accra boutique hotels to Cape Coast resorts and northern safari camps.",
    payoutRailsDetail:
      "MTN Mobile Money (MoMo) and Telecel Cash alongside direct local bank routing, converting cleanly into GHS",
    legitimacyNote:
      "Ghana's hospitality and tourism sector — from Accra business hotels to Cape Coast heritage resorts and northern safari lodges — is expanding rapidly, and global travel platforms need verified local reviewers on the ground.",
    howItWorks: [
      {
        title: "1. Create your account",
        body: "Sign up from your phone and verify it. No CV, no interview.",
      },
      {
        title: "2. Browse hotel tasks",
        body: "See open review tasks with exact payouts and requirements.",
      },
      {
        title: "3. Complete the review",
        body: "Visit the property if required, or complete from public information for text-only tasks.",
      },
      {
        title: "4. Get reviewed and approved",
        body: "A quality check compares your submission against guidelines.",
      },
      {
        title: "5. Withdraw to Mobile Money",
        body: "Approved reviews hit your balance immediately. Withdraw to MTN MoMo or Telecel Cash anytime.",
      },
    ],
    earningsTiers: [
      {
        label: "Casual (2–3 reviews/wk)",
        range: "GHS 400 – 800",
        note: "/ month",
      },
      {
        label: "Active (8–12 reviews/wk)",
        range: "GHS 1,200 – 2,400",
        note: "/ month",
      },
      {
        label: "Active + regional travel",
        range: "GHS 2,800 – 5,500+",
        note: "/ month",
      },
    ],
    taskTypes: [
      {
        icon: "📝",
        title: "Text-only reviews",
        body: "Written review based on public information. No visit required.",
      },
      {
        icon: "📸",
        title: "Photo + text reviews",
        body: "Visit the property, capture key areas, and write an honest summary.",
      },
      {
        icon: "🎥",
        title: "Video walkthroughs",
        body: "Full walkthrough with commentary. Highest payout.",
      },
    ],
    objections: [
      {
        q: "How much do paid hotel reviews pay in Ghana?",
        a: "Most hotel review tasks pay between GHS 30 and GHS 100 per approved review, depending on property tier and review type.",
      },
      {
        q: "Do I need to visit the hotel in person?",
        a: "Photo and video review tasks require a visit. Text-only tasks can be completed from public information.",
      },
      {
        q: "Are hotel review jobs in Ghana legit?",
        a: "Yes — we publish real payout figures, never request financial data, and payments clear to MTN MoMo or Telecel Cash once approved.",
      },
      {
        q: "How quickly does Mobile Money payout after approval?",
        a: "Approved reviews trigger instant withdrawal. Payments typically clear within 5–30 minutes.",
      },
      {
        q: "What makes a good hotel review?",
        a: "Honest, specific, and useful. Mention what worked, what didn't, and details a real guest would care about.",
      },
      {
        q: "Can I review hotels outside my region?",
        a: "Text-only tasks work for any Ghanaian property. Photo and video reviews require an actual visit.",
      },
    ],
  },
};

// ─── Main component ──────────────────────────────────────────────────────────

interface HotelReviewsClientProps {
  countryTarget: "kenya" | "uganda" | "ghana";
}

export default function HotelReviewsClient({
  countryTarget,
}: HotelReviewsClientProps) {
  const geo = GEO_CONTENT[countryTarget];

  return (
    <main className="min-h-screen bg-background-muted">
      {/* ── 1. HERO ─────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background-muted via-background to-background-muted pb-16 pt-12 sm:pb-20 sm:pt-20">
        <div className="pointer-events-none absolute right-0 top-0 h-[500px] w-[500px] -translate-y-1/2 translate-x-1/3 rounded-full bg-brand-light/40 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-8">
            <div>
              <Link
                href="/"
                className="mb-6 inline-flex items-center gap-1.5 text-sm text-foreground-subtle transition hover:text-foreground sm:mb-8"
              >
                <svg
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
                Back to VelloEarn
              </Link>

              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border-brand bg-background px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-brand">
                🏨 Hotel Reviews · Fast growing
              </div>

              <h1 className="font-heading mb-5 text-3xl font-black leading-tight tracking-tight text-foreground sm:text-4xl md:text-5xl">
                Get paid to review hotels —<br />
                <span className="text-accent">from your phone.</span>
              </h1>

              <p className="mb-3 max-w-lg text-base leading-relaxed text-foreground-muted sm:text-lg">
                Real hotels, lodges, and resorts need honest reviews from real
                people. Pick a task, complete the review, earn {geo.rateRange}{" "}
                per approved submission.
              </p>
              <p className="mb-8 max-w-lg text-sm text-foreground-subtle sm:text-base">
                {geo.heroSubText} · {geo.payoutMethods}
              </p>

              <div className="mb-10 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/go/hotel-reviews-account"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-cta px-8 py-4 text-base font-extrabold text-white shadow-lg shadow-cta/25 transition-all hover:scale-105 hover:bg-cta-hover active:scale-95"
                >
                  Browse open reviews <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/blog/is-hotel-review-work-legit"
                  className="inline-flex items-center justify-center rounded-full border border-border-brand bg-background px-8 py-4 text-base font-bold text-brand shadow-sm transition-all hover:scale-105 hover:bg-brand-light active:scale-95"
                >
                  Is this legit? Read first →
                </Link>
              </div>

              <div className="flex gap-8">
                {[
                  { v: geo.rateRange, l: "Per review" },
                  { v: "No minimum", l: "Withdrawal" },
                  { v: "Easy", l: "To start" },
                ].map((s) => (
                  <div key={s.l}>
                    <div className="font-heading text-lg font-black text-foreground">
                      {s.v}
                    </div>
                    <div className="mt-0.5 text-xs text-foreground-subtle">
                      {s.l}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right side — reuse compact HotelsGrid */}
            <div className="mt-8 lg:mt-0">
              <HotelsGridCompact />
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. WHAT YOU ACTUALLY DO ─────────────────────────────────────── */}
      <section className="bg-background py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="mb-12 text-center">
            <span className="text-sm font-extrabold uppercase tracking-widest text-brand">
              What you actually do
            </span>
            <h2 className="font-heading mb-4 mt-2 text-3xl font-black text-foreground sm:text-4xl">
              Three types of review tasks. One entry point.
            </h2>
            <p className="mx-auto max-w-lg text-foreground-muted">
              Pick the review format that fits your time and travel. All three
              pay, just at different rates.
            </p>
          </div>

          <div className="mb-10 grid gap-5 sm:grid-cols-3">
            {geo.taskTypes.map((t) => (
              <div
                key={t.title}
                className="rounded-2xl border border-border-brand bg-background-muted p-6 transition-transform hover:-translate-y-1"
              >
                <div className="mb-3 text-2xl">{t.icon}</div>
                <h3 className="mb-2 text-base font-bold text-foreground">
                  {t.title}
                </h3>
                <p className="text-sm leading-relaxed text-foreground-muted">
                  {t.body}
                </p>
              </div>
            ))}
          </div>

          <div className="flex items-start gap-4 rounded-2xl border border-border-brand bg-brand-light/50 p-6">
            <span className="shrink-0 text-2xl">📍</span>
            <div>
              <p className="mb-1 font-bold text-foreground">
                You don&apos;t need a laptop or office
              </p>
              <p className="text-sm leading-relaxed text-foreground-muted">
                Everything runs on your phone. {geo.hotWaterNote} Whether you do
                a text-only task from home or a photo review during travel, it
                all works from a mobile browser.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. OPEN HOTELS GRID ─────────────────────────────────────────── */}
      <section
        id="hotels"
        className="border-t border-border-brand bg-background py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-2 text-xs font-extrabold uppercase tracking-widest text-brand">
                Live in {geo.countryName}
              </p>
              <h2 className="font-heading text-2xl font-black tracking-tight text-foreground sm:text-3xl">
                Hotels waiting to be reviewed
              </h2>
              <p className="mt-2 max-w-xl text-sm text-foreground-muted">
                Each property needs a real review from a real reviewer. Pick
                one, submit your findings, get paid to {geo.payoutMethods}.
              </p>
            </div>
            <div className="shrink-0 text-sm text-foreground-muted">
              <span className="font-semibold text-foreground">
                {HOTELS.length}
              </span>{" "}
              open tasks
            </div>
          </div>

          <HotelsGrid />

          <div className="mt-8 flex flex-col items-center justify-between gap-3 text-xs text-foreground-subtle sm:flex-row">
            <p>Payouts are per completed review. Tasks refresh daily.</p>
            <Link
              href="/go/hotel-reviews-account"
              className="font-semibold text-brand hover:underline"
            >
              See all open tasks →
            </Link>
          </div>
        </div>
      </section>

      {/* ── 4. HOW IT WORKS ─────────────────────────────────────────────── */}
      <section className="border-t border-border-brand bg-background py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="mb-12 text-center">
            <span className="text-sm font-extrabold uppercase tracking-widest text-brand">
              From application to payout
            </span>
            <h2 className="font-heading mb-4 mt-2 text-3xl font-black text-foreground sm:text-4xl">
              How it actually works, step by step.
            </h2>
          </div>
          <div className="space-y-4">
            {geo.howItWorks.map((step) => (
              <div
                key={step.title}
                className="rounded-2xl border border-border-brand bg-background-muted p-6"
              >
                <h3 className="mb-2 text-base font-bold text-foreground">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-foreground-muted">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/go/hotel-reviews-account"
              className="inline-block rounded-full bg-cta px-10 py-4 text-base font-extrabold text-white shadow-lg shadow-cta/25 transition-all hover:scale-105 hover:bg-cta-hover active:scale-95"
            >
              Start reviewing →
            </Link>
          </div>
        </div>
      </section>

      {/* ── 5. DEEP CONTEXT ─────────────────────────────────────────────── */}
      <section className="border-t border-border-brand bg-background py-16">
        <div className="mx-auto max-w-3xl px-4 text-left sm:px-6">
          <h2 className="font-heading mb-6 text-2xl font-black text-foreground sm:text-3xl">
            Why global travel platforms hire remote hotel reviewers in{" "}
            {geo.countryName}
          </h2>
          <p className="mb-4 leading-relaxed text-foreground-muted">
            Travel research and hospitality intelligence companies can&apos;t
            verify thousands of properties on their own. They rely on local
            reviewers who can visit a property, take real photos, describe what
            they saw, and submit a structured review that gets scored against
            quality guidelines.
          </p>
          <p className="mb-8 leading-relaxed text-foreground-muted">
            VelloEarn is the onramp to those tasks. Instead of applying to a
            dozen global review platforms individually, you browse one queue of
            open hotel tasks with clear payouts and submit through one
            interface.
          </p>

          <h3 className="mb-3 text-xl font-bold text-foreground">
            Does hotel review work in {geo.countryName}?
          </h3>
          <p className="mb-8 leading-relaxed text-foreground-muted">
            {geo.legitimacyNote}
          </p>

          <h3 className="mb-3 text-xl font-bold text-foreground">
            How payouts actually work
          </h3>
          <p className="leading-relaxed text-foreground-muted">
            Every review is scored against a quality checklist before it&apos;s
            approved. Approved tasks hit your balance instantly, and withdrawals
            route through {geo.payoutRailsDetail}.
          </p>
        </div>
      </section>

      {/* ── 6. EARNINGS TIERS ───────────────────────────────────────────── */}
      <section className="border-t border-border-brand bg-background py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="font-heading mb-3 text-3xl font-black text-foreground">
            Monthly earnings overview ({geo.currency})
          </h2>
          <p className="mx-auto mb-8 max-w-xl text-foreground-muted">
            Based on actual reviewer output. What you make depends on how many
            reviews you claim and complete each week.
          </p>
          <div className="grid gap-4 sm:grid-cols-3">
            {geo.earningsTiers.map((tier, i) => (
              <div
                key={i}
                className={`rounded-2xl border p-6 ${
                  i === 2
                    ? "border-brand bg-gradient-to-br from-brand-dark to-brand text-white shadow-xl shadow-brand/25"
                    : "border-border-brand bg-background-muted"
                }`}
              >
                <p
                  className={`mb-3 text-xs font-semibold uppercase tracking-wider ${i === 2 ? "text-brand-light" : "text-foreground-subtle"}`}
                >
                  {tier.label}
                </p>
                <p
                  className={`font-heading mb-1 text-2xl font-black ${i === 2 ? "text-white" : "text-foreground"}`}
                >
                  {tier.range}
                </p>
                <p
                  className={`text-xs ${i === 2 ? "text-brand-light/80" : "text-foreground-subtle"}`}
                >
                  {tier.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 7. FAQ ──────────────────────────────────────────────────────── */}
      <section className="border-t border-border-brand bg-background-muted py-20">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <div className="mb-12 text-center">
            <span className="text-sm font-extrabold uppercase tracking-widest text-brand">
              Real talk
            </span>
            <h2 className="font-heading mb-3 mt-2 text-3xl font-black text-foreground sm:text-4xl">
              Common questions
            </h2>
          </div>
          <div className="space-y-4">
            {geo.objections.map((o, i) => (
              <ObjAccordion key={i} q={o.q} a={o.a} />
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/tracks"
              className="inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline"
            >
              Explore other tracks →
            </Link>
          </div>
        </div>
      </section>

      {/* ── 8. CROSS-FUNNEL BRIDGE ──────────────────────────────────────── */}
      <section className="border-t border-border-brand bg-background py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <p className="mb-6 text-center text-sm font-semibold uppercase tracking-wider text-foreground-subtle">
            Also earning on VelloEarn
          </p>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              {
                icon: "💬",
                title: "Chatting with Foreigners",
                desc: "Reply to real people abroad and get paid per chat.",
                href: "/go/chatting-with-foreigners",
                tag: "Popular",
              },
              {
                icon: "🤖",
                title: "Data Labelling",
                desc: "Rate AI responses, label data, test chatbots.",
                href: "/go/data-labelling-account",
                tag: "Fast growing",
              },
              {
                icon: "📋",
                title: "Paid Surveys",
                desc: "Share opinions on products and brands. Quick tasks, quick pay.",
                href: "/go/surveys-account",
                tag: "Quick start",
              },
            ].map((m) => (
              <Link
                key={m.href}
                href={m.href}
                className="group rounded-2xl border border-border-brand bg-background-muted p-5 transition-all hover:border-brand/40"
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-2xl">{m.icon}</span>
                  <span className="rounded-full border border-border bg-background px-2 py-0.5 text-xs font-medium text-foreground-muted">
                    {m.tag}
                  </span>
                </div>
                <h3 className="mb-1 text-sm font-bold text-foreground transition-colors group-hover:text-brand">
                  {m.title}
                </h3>
                <p className="text-xs leading-relaxed text-foreground-muted">
                  {m.desc}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── 9. FINAL CTA ────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-dark to-brand py-20 text-center">
        <div className="pointer-events-none absolute right-0 top-0 h-[500px] w-[500px] translate-x-1/3 -translate-y-1/2 rounded-full bg-white/10" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 -translate-x-1/3 translate-y-1/3 rounded-full bg-white/10" />

        <div className="relative z-10 mx-auto max-w-xl px-4">
          <h2 className="font-heading mb-4 text-3xl font-black text-white sm:text-4xl">
            Start your first review this week.
          </h2>
          <p className="mb-8 text-sm text-brand-light/90">
            Instant {geo.payoutMethods} payouts · No experience needed
          </p>
          <Link
            href="/go/hotel-reviews-account"
            className="inline-block rounded-full bg-cta px-10 py-4 font-extrabold text-white shadow-xl transition-all hover:scale-105 hover:bg-cta-hover active:scale-95"
          >
            Start reviewing →
          </Link>
          <p className="mt-4 text-xs text-brand-light/70">
            Real hotels · Real payouts · Real reviewers
          </p>
        </div>
      </section>
    </main>
  );
}

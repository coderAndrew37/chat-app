import { BASE_URL } from "@/lib/config";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About VelloEarn — Earn Online in Kenya | 5 Remote Tracks",
  description:
    "VelloEarn connects Kenyans with remote earning tracks: chat with foreigners, moderate chats, label data for AI, take surveys, and review hotels. Instant M-Pesa payouts.",
  alternates: { canonical: `${BASE_URL}/about` },
  openGraph: {
    title: "About VelloEarn — Earn Online in Kenya",
    description:
      "Five remote earning tracks — chatting, moderation, data labelling, surveys, and hotel reviews. Instant M-Pesa payouts.",
    type: "website",
    locale: "en_KE",
    siteName: "VelloEarn",
    url: `${BASE_URL}/about`,
  },
  twitter: {
    card: "summary_large_image",
    title: "About VelloEarn — Earn Online in Kenya",
    description:
      "Five remote earning tracks — chatting, moderation, data labelling, surveys, and hotel reviews. Instant M-Pesa payouts.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About VelloEarn",
  description:
    "VelloEarn connects Kenyans with remote earning tracks including chatting, moderation, data labelling, surveys, and hotel reviews. Payouts clear directly to M-Pesa.",
  url: `${BASE_URL}/about`,
  mainEntity: {
    "@type": "Organization",
    name: "VelloEarn",
    url: BASE_URL,
    foundingLocation: { "@type": "Place", name: "Nairobi, Kenya" },
    areaServed: ["Kenya"],
    knowsAbout: [
      "Remote work Kenya",
      "Paid chatting",
      "Chat moderation",
      "Data labelling",
      "Paid surveys",
      "Hotel reviews",
      "M-Pesa payouts",
    ],
  },
};

const IMG = {
  heroMain:
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80",
  heroSide:
    "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=600&q=80",
  problem:
    "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80",
  solution:
    "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=800&q=80",
  tracksStrip: [
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=500&q=80",
  ],
  trustCollage: [
    "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=600&q=80",
  ],
  finalCta:
    "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1600&q=80",
};

const STATS = [
  { value: "61K+", label: "Active earners" },
  { value: "KES 1.2M+", label: "Paid this month" },
  { value: "< 30 min", label: "Avg. payout" },
  { value: "5", label: "Tracks to choose from" },
];

const PROBLEM_SOLUTION = [
  {
    side: "problem" as const,
    eyebrow: "The problem",
    headline:
      "Millions of people worldwide are looking for real connection and help.",
    body: "In today's digital economy, demand for genuine human interaction, trustworthy feedback, and small remote tasks is larger than ever. People in Western countries want real conversation, verified opinions, and reliable human input for AI.",
    points: [
      "Global loneliness crisis drives demand for real conversation",
      "Companies need human-labeled data for AI systems",
      "Brands pay for honest consumer opinions",
      "Hotels and resorts need genuine guest feedback",
    ],
  },
  {
    side: "solution" as const,
    eyebrow: "The VelloEarn model",
    headline:
      "We connect Kenyans with real remote earning tracks. Everyone benefits.",
    body: "VelloEarn gives Kenyan members access to five distinct remote earning tracks. Each track has its own payout structure and workflow, but all earnings land in the same M-Pesa wallet.",
    points: [
      "Five tracks under one account",
      "Work from any phone browser",
      "Every task shows its payout upfront",
      "Withdraw to M-Pesa anytime",
    ],
  },
];

const TRUST_FLOW = [
  {
    step: "01",
    title: "Create your account",
    body: "Pick your track and complete a short sign-up from your phone.",
  },
  {
    step: "02",
    title: "Browse live work",
    body: "See active profiles, moderation cases, labelling batches, surveys, or hotels ready for review.",
  },
  {
    step: "03",
    title: "Complete real work",
    body: "Chat, moderate, label, answer surveys, or write reviews. Every task shows its payout upfront.",
  },
  {
    step: "04",
    title: "Withdraw to M-Pesa",
    body: "Approved work adds to your balance. Withdraw anytime — payouts usually clear in minutes.",
  },
];

const TRACKS = [
  {
    icon: "💬",
    title: "Chat with Foreigners",
    description:
      "One-on-one conversations with foreigners looking for genuine connection. Earn per message or per session.",
    demand: "Highest volume",
  },
  {
    icon: "🛡️",
    title: "Chat Moderation",
    description:
      "Review flagged chats, apply safety rules, and keep communities clean. Highest payout tier.",
    demand: "Premium pay",
  },
  {
    icon: "🤖",
    title: "Data Labelling",
    description:
      "Tag images, text, and short audio clips that train AI systems. Simple, steady tasks.",
    demand: "Steady work",
  },
  {
    icon: "📋",
    title: "Paid Surveys",
    description:
      "Quick consumer surveys about brands, apps, and daily habits. Short 3–6 minute sessions.",
    demand: "Quickest",
  },
  {
    icon: "🏨",
    title: "Hotel Reviews",
    description:
      "Write honest reviews of hotels, lodges, and resorts from across the region. Simple templates included.",
    demand: "New track",
  },
];

const FAQS = [
  {
    q: "How do I join VelloEarn?",
    a: "Create your account in under two minutes from your phone. Choose the track you want to start with, follow the starter guide, and begin your first task straight away.",
  },
  {
    q: "Do I need a bank account to receive payments?",
    a: "No. All earnings are paid directly to your M-Pesa wallet. You don't need a bank account, PayPal, or any international payment processor — just a phone with M-Pesa.",
  },
  {
    q: "Who will I be working with?",
    a: "Depending on your track, you'll interact with foreigners seeking real conversation, review flagged chats to protect communities, label data that trains AI systems, take brand surveys, or review hotels across the region.",
  },
  {
    q: "How long does it take to start earning?",
    a: "Immediately. After signing up, you can browse live work for your track and complete your first task within minutes. Most members earn their first payout in their first session.",
  },
  {
    q: "Is this available outside Kenya?",
    a: "Currently VelloEarn operates primarily in Kenya. We're planning expansion to other African countries soon. Kenyan members are the most active on the platform.",
  },
  {
    q: "Do I need experience or perfect English?",
    a: "No. Every track comes with a starter guide. You just need conversational English and a willingness to follow clear rules. No degrees, CV, or prior experience needed.",
  },
];

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="min-h-screen bg-background">
        {/* ── HERO ─────────────────────────────────────────────────────── */}
        <section className="relative overflow-hidden bg-gradient-to-br from-background-muted via-background to-background-muted pt-24 pb-20">
          <div className="pointer-events-none absolute left-1/2 top-0 h-[400px] w-[800px] -translate-x-1/2 rounded-full bg-brand-light/40 blur-3xl" />

          <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div>
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border-brand bg-background px-4 py-2 text-sm text-foreground-muted shadow-sm">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
                  About VelloEarn
                </div>

                <h1 className="font-heading mb-6 text-4xl font-black leading-[1.06] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                  Five ways to earn{" "}
                  <span className="text-accent">from your phone.</span>
                </h1>

                <p className="mb-6 max-w-lg text-lg leading-relaxed text-foreground-muted">
                  VelloEarn gives Kenyan members access to five remote earning
                  tracks — chatting, moderation, data labelling, surveys, and
                  hotel reviews. All from your phone, all paid via M-Pesa.
                </p>

                <div className="mb-8 flex flex-wrap gap-3">
                  <Link
                    href="/go/chatting-with-foreigners"
                    className="inline-flex items-center gap-2 rounded-full bg-cta px-7 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-cta/25 transition hover:bg-cta-hover"
                  >
                    Start earning now →
                  </Link>
                  <Link
                    href="/tracks"
                    className="inline-flex items-center gap-2 rounded-full border border-border-brand bg-background px-6 py-3.5 text-sm font-bold text-brand hover:bg-brand-light"
                  >
                    See all tracks
                  </Link>
                </div>

                <div className="flex flex-wrap gap-3">
                  {["M-Pesa payouts", "24/7 work", "Five earning tracks"].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-border-brand bg-background px-3.5 py-1 text-xs font-medium text-foreground-muted"
                      >
                        {tag}
                      </span>
                    ),
                  )}
                </div>
              </div>

              <div className="relative h-[440px]">
                <div className="absolute right-0 top-0 h-[320px] w-[240px] rotate-2 overflow-hidden rounded-3xl shadow-2xl shadow-brand/20">
                  <img
                    src={IMG.heroMain}
                    alt="Working remotely from a phone"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="absolute bottom-0 left-0 h-[240px] w-[200px] -rotate-3 overflow-hidden rounded-3xl border-4 border-white shadow-2xl">
                  <img
                    src={IMG.heroSide}
                    alt="Earning via M-Pesa"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="absolute bottom-8 right-8 w-[180px] rounded-2xl border border-border-brand bg-background p-4 shadow-xl">
                  <div className="mb-1 flex items-center gap-2">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
                    <span className="text-[10px] font-bold uppercase tracking-wider text-foreground">
                      M-Pesa received
                    </span>
                  </div>
                  <p className="font-heading text-2xl font-black text-foreground">
                    +KES 450
                  </p>
                  <p className="text-[11px] text-foreground-subtle">just now</p>
                </div>
              </div>
            </div>

            <div className="mt-16 grid grid-cols-2 gap-3 rounded-2xl bg-gradient-to-r from-brand-dark to-brand p-6 text-white shadow-xl sm:grid-cols-4">
              {STATS.map((s) => (
                <div key={s.label} className="text-center">
                  <p className="font-heading text-2xl font-black sm:text-3xl">
                    {s.value}
                  </p>
                  <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-brand-light/80">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── PROBLEM & SOLUTION ───────────────────────────────────────── */}
        <section className="border-t border-border-brand bg-background-muted py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-14 text-center">
              <p className="text-xs font-extrabold uppercase tracking-widest text-brand">
                The opportunity
              </p>
              <h2 className="font-heading mt-2 text-3xl font-black tracking-tight text-foreground sm:text-4xl">
                Real global demand. Real local income.
              </h2>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              {PROBLEM_SOLUTION.map((item) => (
                <div
                  key={item.side}
                  className={`overflow-hidden rounded-3xl border bg-background shadow-sm ${
                    item.side === "problem"
                      ? "border-border"
                      : "border-brand/40"
                  }`}
                >
                  <div className="relative h-48 w-full">
                    <img
                      src={item.side === "problem" ? IMG.problem : IMG.solution}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    <span
                      className={`absolute left-4 top-4 rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider ${
                        item.side === "problem"
                          ? "bg-background text-foreground-muted"
                          : "bg-cta text-white"
                      }`}
                    >
                      {item.eyebrow}
                    </span>
                    <p className="absolute bottom-4 left-4 right-4 font-heading text-lg font-bold text-white">
                      {item.headline}
                    </p>
                  </div>

                  <div className="p-6 sm:p-7">
                    <p className="mb-5 text-sm leading-relaxed text-foreground-muted">
                      {item.body}
                    </p>
                    <ul className="space-y-2">
                      {item.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm"
                        >
                          <span
                            className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[10px] ${
                              item.side === "problem"
                                ? "bg-border text-foreground-subtle"
                                : "bg-accent-light text-accent"
                            }`}
                          >
                            {item.side === "problem" ? "−" : "✓"}
                          </span>
                          <span className="text-foreground">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── HOW IT WORKS ─────────────────────────────────────────────── */}
        <section className="border-t border-border-brand bg-background py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-14 text-center">
              <p className="text-xs font-extrabold uppercase tracking-widest text-brand">
                How it works
              </p>
              <h2 className="font-heading mt-2 text-3xl font-black tracking-tight text-foreground sm:text-4xl">
                From your phone to your{" "}
                <span className="text-accent">M-Pesa</span> in 4 steps.
              </h2>
            </div>

            <div className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <div className="absolute left-1/2 top-6 hidden h-px w-full -translate-x-1/2 bg-border-brand lg:block" />

              {TRUST_FLOW.map((step) => (
                <div key={step.step} className="relative">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand font-heading text-base font-black text-white shadow-lg shadow-brand/25">
                    {step.step}
                  </div>
                  <div className="rounded-2xl border border-border-brand bg-background-muted p-5 text-center">
                    <h3 className="font-heading text-base font-bold text-foreground">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-foreground-muted">
                      {step.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-col items-center gap-4 rounded-2xl border border-accent/30 bg-accent-light p-6 sm:flex-row">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent text-lg font-black text-white">
                M
              </div>
              <div className="text-center sm:text-left">
                <p className="font-heading text-base font-bold text-accent">
                  Instant M-Pesa payout
                </p>
                <p className="mt-0.5 text-sm text-foreground-muted">
                  Direct to your mobile wallet · Typically within 30 minutes
                </p>
              </div>
              <div className="ml-auto text-center sm:text-right">
                <p className="font-heading text-2xl font-black text-accent">
                  +KES 2,400
                </p>
                <p className="text-[11px] text-foreground-subtle">
                  example earnings
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── FIVE TRACKS ──────────────────────────────────────────────── */}
        <section className="border-t border-border-brand bg-background-muted py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 text-center">
              <p className="text-xs font-extrabold uppercase tracking-widest text-brand">
                Pick your track
              </p>
              <h2 className="font-heading mt-2 text-3xl font-black tracking-tight text-foreground sm:text-4xl">
                Five tracks. One account.
              </h2>
              <p className="mx-auto mt-2 max-w-xl text-sm text-foreground-muted">
                Every payout lands in the same wallet, no matter which track you
                work on.
              </p>
            </div>

            <div className="mb-10 grid gap-3 sm:grid-cols-3">
              {IMG.tracksStrip.map((src) => (
                <div
                  key={src}
                  className="relative h-56 overflow-hidden rounded-2xl"
                >
                  <img
                    src={src}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                </div>
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {TRACKS.map((t) => (
                <div
                  key={t.title}
                  className="rounded-2xl border border-border-brand bg-background p-5 transition hover:border-brand/40 hover:shadow-md"
                >
                  <div className="mb-3 flex items-start justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-light text-xl">
                      {t.icon}
                    </span>
                    <span className="rounded-full border border-border bg-background-muted px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-foreground-muted">
                      {t.demand}
                    </span>
                  </div>
                  <h3 className="font-heading text-base font-bold text-foreground">
                    {t.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-foreground-muted">
                    {t.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── WHY VELLOEARN ────────────────────────────────────────────── */}
        <section className="border-t border-border-brand bg-background py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-widest text-brand">
                  Why VelloEarn
                </p>
                <h2 className="font-heading mt-2 mb-5 text-3xl font-black tracking-tight text-foreground sm:text-4xl">
                  Built for Kenyans, by Kenyans.
                </h2>
                <p className="mb-4 leading-relaxed text-foreground-muted">
                  VelloEarn was designed for the Kenyan context — mobile-first
                  work, M-Pesa as the dominant financial infrastructure, and
                  real global demand for Kenyan voices across five different
                  earning categories.
                </p>
                <p className="leading-relaxed text-foreground-muted">
                  The chat types, task workflows, and payout rails are built
                  specifically for this context — because that specificity
                  produces the quality that gets approved and paid.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {IMG.trustCollage.map((src, i) => (
                  <div
                    key={src}
                    className={`relative overflow-hidden rounded-2xl ${
                      i === 1 ? "translate-y-6" : ""
                    }`}
                  >
                    <img
                      src={src}
                      alt=""
                      className="h-48 w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── FAQ ──────────────────────────────────────────────────────── */}
        <section className="border-t border-border-brand bg-background-muted py-20">
          <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.2fr] lg:px-8">
            <div className="self-start lg:sticky lg:top-24">
              <p className="text-xs font-extrabold uppercase tracking-widest text-brand">
                Common questions
              </p>
              <h2 className="font-heading mt-2 text-3xl font-black tracking-tight text-foreground sm:text-4xl">
                Everything you need to know
              </h2>
              <p className="mt-3 text-foreground-muted">
                Transparent answers to the questions we hear most.
              </p>

              <a
                href="https://wa.me/2547107445114?text=Hi%2C%20I%20want%20to%20know%20more%20about%20VelloEarn.%20How%20do%20I%20get%20started%3F"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-border-brand bg-background px-5 py-3 text-sm font-bold text-foreground shadow-sm transition hover:bg-background-muted"
              >
                <svg
                  className="h-4 w-4 text-[#25D366]"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Ask us on WhatsApp
              </a>
            </div>

            <div className="space-y-3">
              {FAQS.map((faq, i) => (
                <details
                  key={i}
                  className="group rounded-2xl border border-border-brand bg-background transition-colors hover:border-brand/40"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between p-5">
                    <span className="pr-4 text-sm font-bold text-foreground sm:text-base">
                      {faq.q}
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-background-muted text-foreground-subtle transition-all group-open:bg-accent-light group-open:text-accent">
                      <svg
                        className="h-4 w-4 transition-transform duration-200 group-open:rotate-45"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2.5}
                          d="M12 4v16m8-8H4"
                        />
                      </svg>
                    </span>
                  </summary>
                  <div className="px-5 pb-5">
                    <p className="text-sm leading-relaxed text-foreground-muted">
                      {faq.a}
                    </p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ── FINAL CTA ────────────────────────────────────────────────── */}
        <section className="relative overflow-hidden">
          <img
            src={IMG.finalCta}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-brand-dark/95 via-brand-dark/90 to-brand/85" />

          <div className="relative mx-auto max-w-4xl px-4 py-20 text-center text-white sm:px-6">
            <p className="text-xs font-extrabold uppercase tracking-widest text-brand-light/80">
              Ready to start
            </p>
            <h2 className="font-heading mt-3 mb-5 text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">
              Your phone is already capable of this.
              <br />
              <span className="text-accent">Pick your track today.</span>
            </h2>
            <p className="mx-auto mb-8 max-w-xl text-brand-light/90">
              Choose the track that fits your schedule. Complete your first task
              and get paid via M-Pesa.
            </p>

            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/go/chatting-with-foreigners"
                className="inline-flex items-center gap-2 rounded-full bg-cta px-9 py-4 text-base font-extrabold text-white shadow-2xl shadow-cta/40 transition hover:scale-105 hover:bg-cta-hover active:scale-95"
              >
                Start earning now →
              </Link>
              <Link
                href="/tracks"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-7 py-4 text-base font-bold text-white backdrop-blur transition hover:bg-white/20"
              >
                Explore tracks
              </Link>
            </div>
          </div>
        </section>

        {/* ── NAV LINKS ────────────────────────────────────────────────── */}
        <div className="border-t border-border-brand bg-background py-6">
          <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-5 px-4 text-xs text-foreground-subtle sm:px-6 lg:px-8">
            <Link href="/" className="transition-colors hover:text-foreground">
              ← Home
            </Link>
            <Link
              href="/chat"
              className="transition-colors hover:text-foreground"
            >
              Chatting
            </Link>
            <Link
              href="/chat-moderation"
              className="transition-colors hover:text-foreground"
            >
              Moderation
            </Link>
            <Link
              href="/data-labelling"
              className="transition-colors hover:text-foreground"
            >
              Data Labelling
            </Link>
            <Link
              href="/surveys"
              className="transition-colors hover:text-foreground"
            >
              Surveys
            </Link>
            <Link
              href="/hotel-reviews"
              className="transition-colors hover:text-foreground"
            >
              Hotel Reviews
            </Link>
            <Link
              href="/tracks"
              className="transition-colors hover:text-foreground"
            >
              All tracks
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}

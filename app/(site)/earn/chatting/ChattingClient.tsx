"use client";

import { ProfilesGrid } from "@/app/components";
import Requirements from "@/app/components/Requirements";
import TrainingChannelBanner from "@/app/components/TrainingChannelBanner";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import LiveForeignersOnline from "@/app/components/LiveForeignersOnline";

// ─── SmartImage ───────────────────────────────────────────────────────────────

function SmartImage({
  src,
  fallback,
  alt,
  fill,
  width,
  height,
  className,
  sizes,
  priority,
}: {
  src: string;
  fallback: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const [imgSrc, setImgSrc] = useState(src);
  const shared = {
    src: imgSrc,
    alt,
    className,
    sizes,
    priority,
    onError: () => setImgSrc(fallback),
  };
  return fill ? (
    <Image {...shared} fill unoptimized />
  ) : (
    <Image
      {...shared}
      width={width ?? 400}
      height={height ?? 300}
      unoptimized
    />
  );
}

// ─── Accordion ────────────────────────────────────────────────────────────────

function ObjAccordion({ q, a }: { q: string; a: string | React.ReactNode }) {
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
          <div className="text-sm leading-relaxed text-foreground-muted">
            {a}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Geo content ──────────────────────────────────────────────────────────────

interface GeoContent {
  wallet: string;
  locationContext: string;
  earnings: { label: string; range: string; note: string }[];
  stories: {
    name: string;
    location: string;
    earned: string;
    story: string;
    initials: string;
    img: string;
    fallback: string;
  }[];
  objections: { q: string; a: string }[];
}

const GEO_CONTENT: Record<"kenya" | "uganda" | "ghana", GeoContent> = {
  kenya: {
    wallet: "M-Pesa",
    locationContext: "a matatu stage, or a café in Westlands",
    earnings: [
      {
        label: "Part-time (2–3 hrs/day)",
        range: "KES 6,000 – 12,000",
        note: "/ month",
      },
      {
        label: "Full shifts (5–6 hrs/day)",
        range: "KES 18,000 – 28,000",
        note: "/ month",
      },
      {
        label: "Full shifts + team income",
        range: "KES 35,000 – 60,000+",
        note: "/ month",
      },
    ],
    stories: [
      {
        name: "Zawadi T.",
        location: "Nairobi, Embakasi",
        earned: "KES 22,500 / month",
        story:
          "I work the evening shift — 6pm to 11pm — while my husband watches the kids. By the time I sleep, M-Pesa has moved. It took me three days to figure out the platform. Now it's just routine.",
        initials: "ZT",
        img: "/testimonials/zawadi.jpg",
        fallback:
          "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=200&h=200&fit=crop&crop=face&auto=format",
      },
      {
        name: "Kelvin O.",
        location: "Kisumu",
        earned: "KES 41,000 / month",
        story:
          "I started solo. After two months I brought in three friends. Now their shifts contribute to my team income on top of mine.",
        initials: "KO",
        img: "/testimonials/kelvin.jpg",
        fallback:
          "https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?w=200&h=200&fit=crop&crop=face&auto=format",
      },
    ],
    objections: [
      {
        q: "How is this different from other 'chat and earn' platforms?",
        a: "VelloEarn publishes payout rates upfront, requires no hidden charges, and clears earnings directly to M-Pesa. Real tasks, real payouts.",
      },
      {
        q: "When exactly does M-Pesa come?",
        a: "You request a withdrawal from your dashboard. No minimum balance. Most payments clear within 5–30 minutes depending on M-Pesa traffic.",
      },
      {
        q: "Can I really earn KES 35,000+ per month?",
        a: "Yes — but not from chatting alone. Bigger earners combine shift income with team commissions. When you bring active people onto the platform and they earn, you earn a percentage of their output too.",
      },
    ],
  },
  uganda: {
    wallet: "MTN MoMo / Airtel Money",
    locationContext: "a taxi park, or a café in Kampala",
    earnings: [
      {
        label: "Part-time (2–3 hrs/day)",
        range: "UGX 180,000 – 360,000",
        note: "/ month",
      },
      {
        label: "Full shifts (5–6 hrs/day)",
        range: "UGX 540,000 – 840,000",
        note: "/ month",
      },
      {
        label: "Full shifts + team income",
        range: "UGX 1,000,000 – 1,800,000+",
        note: "/ month",
      },
    ],
    stories: [
      {
        name: "Florence N.",
        location: "Kampala, Ntinda",
        earned: "UGX 680,000 / month",
        story:
          "I manage the evening shifts from my phone after university lectures. The mobile money payouts clear to my MTN line before midnight.",
        initials: "FN",
        img: "/testimonials/florence.jpg",
        fallback:
          "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=200&h=200&fit=crop&crop=face&auto=format",
      },
      {
        name: "Derrick B.",
        location: "Gulu",
        earned: "UGX 1,200,000 / month",
        story:
          "Building a small network of remote task friends here amplified my balance significantly.",
        initials: "DB",
        img: "/testimonials/derrick.jpg",
        fallback:
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face&auto=format",
      },
    ],
    objections: [
      {
        q: "How is this different from other earn-online platforms?",
        a: "Real tasks, real payouts. You withdraw directly to your MTN MoMo or Airtel Money number.",
      },
      {
        q: "When exactly does Mobile Money arrive?",
        a: "Once you initiate a withdrawal, payments process to your MTN MoMo or Airtel line within 5–30 minutes.",
      },
      {
        q: "Can I really clear over 1 million UGX monthly?",
        a: "Yes. Top earners combine their own shift income with referral commissions from their team.",
      },
    ],
  },
  ghana: {
    wallet: "MTN MoMo / Telecel / Vodafone",
    locationContext: "a trotro station, or a spot in Osu",
    earnings: [
      {
        label: "Part-time (2–3 hrs/day)",
        range: "GHS 700 – 1,400",
        note: "/ month",
      },
      {
        label: "Full shifts (5–6 hrs/day)",
        range: "GHS 2,100 – 3,200",
        note: "/ month",
      },
      {
        label: "Full shifts + team income",
        range: "GHS 4,000 – 7,000+",
        note: "/ month",
      },
    ],
    stories: [
      {
        name: "Abena A.",
        location: "Accra, Madina",
        earned: "GHS 2,450 / month",
        story:
          "The shift structure fits perfectly with my side business routines. I trigger daily payouts directly to my Telecel Cash account.",
        initials: "AA",
        img: "/testimonials/abena.jpg",
        fallback:
          "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop&crop=face&auto=format",
      },
      {
        name: "Emmanuel K.",
        location: "Kumasi",
        earned: "GHS 4,800 / month",
        story:
          "I onboarded four course mates. As they complete tasks, my referral bonuses stack into my wallet.",
        initials: "EK",
        img: "/testimonials/emmanuel.jpg",
        fallback:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face&auto=format",
      },
    ],
    objections: [
      {
        q: "How is this different from other earn-online platforms?",
        a: "Real tasks, real payouts. You complete tasks and withdraw directly to your MTN MoMo, Telecel, or Vodafone wallet.",
      },
      {
        q: "When exactly does my wallet update?",
        a: "Withdrawals process to your registered mobile wallet within 30 minutes.",
      },
      {
        q: "Can I really secure GHS 4,000+ every month?",
        a: "Yes — consistent chatters who build a team of active referrals regularly reach this figure.",
      },
    ],
  },
};

const BASE_OBJECTIONS = [
  {
    q: "Do I need experience in customer service?",
    a: "No. Every channel comes with a briefing document, approved response templates, and a support channel where you can ask questions. If you can hold a decent conversation on WhatsApp, you can do this.",
  },
  {
    q: "What if I miss a shift or can't show up?",
    a: "Life happens. You're not fired for missing a shift — you simply don't earn for that time. There's no salary at risk. Consistent earners show up consistently.",
  },
];

const TASK_TYPES = [
  {
    icon: "🎧",
    title: "Customer support chat",
    body: "Answer questions for brands via their web or app chat. 'Where's my order?' 'How do I reset my account?' You get approved answers — you type them.",
  },
  {
    icon: "🛡️",
    title: "Community moderation",
    body: "Keep forums, groups, and comment sections on-brand and clean. You follow a moderation guide.",
  },
  {
    icon: "💬",
    title: "Engagement tasks",
    body: "Respond to comments, generate activity, support social presence for brands. Structured tasks assigned per shift — not random posting.",
  },
];

// ─── Main ─────────────────────────────────────────────────────────────────────

interface ChattingClientProps {
  countryTarget: "kenya" | "uganda" | "ghana";
}

export default function ChattingClient({ countryTarget }: ChattingClientProps) {
  const geo = GEO_CONTENT[countryTarget];
  const fullObjections = [
    geo.objections[0],
    BASE_OBJECTIONS[0],
    BASE_OBJECTIONS[1],
    geo.objections[1],
    geo.objections[2],
  ];

  const HOW_IT_WORKS = [
    {
      step: "01",
      title: "Create your account — 2 minutes",
      body: "Sign up from your phone and verify it. No CV, no interview. Active immediately.",
    },
    {
      step: "02",
      title: "Browse live profiles",
      body: "See who's online right now. Browse profiles of foreigners from USA, UK, Canada, Europe, and more.",
    },
    {
      step: "03",
      title: "Start chatting",
      body: "Tap any profile and start talking. Every conversation earns you money.",
    },
    {
      step: "04",
      title: `Withdraw to ${geo.wallet}`,
      body: `Your earnings grow with every chat. Withdraw to ${geo.wallet} anytime.`,
    },
  ];

  return (
    <main className="min-h-screen bg-background-muted">
      {/* ── 1. HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background-muted via-background to-background-muted pb-16 pt-12 sm:pb-20 sm:pt-20">
        <div className="pointer-events-none absolute right-0 top-0 h-[500px] w-[500px] -translate-y-1/2 translate-x-1/3 rounded-full bg-brand-light/40 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-96 w-96 -translate-x-1/4 translate-y-1/3 rounded-full bg-accent-light/50 blur-3xl" />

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
                💬 Remote Chatting · Most popular
              </div>

              <h1 className="font-heading mb-5 text-3xl font-black leading-tight tracking-tight text-foreground sm:text-4xl md:text-5xl">
                Get paid to chat with foreigners —{" "}
                <span className="text-accent">from your phone.</span>
              </h1>

              <p className="mb-3 max-w-lg text-base leading-relaxed text-foreground-muted sm:text-lg">
                Chat with foreigners looking for conversation. Make friends,
                share your culture, and earn money instantly. No experience
                needed.
              </p>

              <p className="mb-8 max-w-lg text-sm text-foreground-subtle sm:text-base">
                Instant {geo.wallet} payouts · 50,000+ active chatters
              </p>

              <div className="mb-10 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/go/chatting-with-foreigners"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-cta px-8 py-4 text-base font-extrabold text-white shadow-lg shadow-cta/25 transition-all hover:scale-105 hover:bg-cta-hover active:scale-95"
                >
                  Start chatting now <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/blog/is-ai-training-a-scam-kenya"
                  className="inline-flex items-center justify-center rounded-full border border-border-brand bg-background px-8 py-4 text-base font-bold text-brand shadow-sm transition-all hover:scale-105 hover:bg-brand-light active:scale-95"
                >
                  Is this legit? Read first →
                </Link>
              </div>

              <div className="flex gap-8">
                {[
                  { v: "24/7", l: "Chat anytime" },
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

            {/* Right side — reuse LiveForeignersOnline */}
            <div className="relative hidden lg:block">
              <LiveForeignersOnline compact />
            </div>
          </div>
        </div>
      </section>

      <TrainingChannelBanner />

      {/* ── 2. WHAT THE WORK IS ─────────────────────────────────────────────── */}
      <section className="bg-background py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="mb-12 text-center">
            <span className="text-sm font-extrabold uppercase tracking-widest text-brand">
              What it actually is
            </span>
            <h2 className="font-heading mb-4 mt-2 text-3xl font-black text-foreground sm:text-4xl">
              What remote chatting work actually involves
            </h2>
            <p className="mx-auto max-w-lg text-foreground-muted">
              Not random chatting. Real conversations with real people looking
              for connection.
            </p>
          </div>

          <div className="mb-10 grid gap-5 sm:grid-cols-3">
            {TASK_TYPES.map((c) => (
              <div
                key={c.title}
                className="rounded-2xl border border-border-brand bg-background-muted p-6"
              >
                <div className="mb-3 text-2xl">{c.icon}</div>
                <h3 className="mb-2 text-base font-bold text-foreground">
                  {c.title}
                </h3>
                <p className="text-sm leading-relaxed text-foreground-muted">
                  {c.body}
                </p>
              </div>
            ))}
          </div>

          <div className="flex items-start gap-4 rounded-2xl border border-border-brand bg-brand-light/50 p-6">
            <span className="shrink-0 text-2xl">📱</span>
            <div>
              <p className="mb-1 font-bold text-foreground">
                Everything runs on your phone
              </p>
              <p className="text-sm leading-relaxed text-foreground-muted">
                No laptop needed. No office. No commute. Log in, browse
                profiles, start chatting. You can do this from your house,{" "}
                {geo.locationContext}. The platform is fully mobile.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. PROFILES GRID ────────────────────────────────────────────────── */}
      <ProfilesGrid />

      {/* ── 4. HOW IT WORKS ─────────────────────────────────────────────────── */}
      <section className="bg-background-muted py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="mb-14 text-center">
            <span className="text-sm font-extrabold uppercase tracking-widest text-brand">
              How it works
            </span>
            <h2 className="font-heading mb-3 mt-2 text-3xl font-black text-foreground sm:text-4xl">
              From curious to earning in minutes
            </h2>
            <p className="text-foreground-muted">
              Four simple steps. No tech skills.
            </p>
          </div>

          <div className="space-y-5">
            {HOW_IT_WORKS.map((step) => (
              <div
                key={step.step}
                className="flex items-start gap-5 rounded-2xl border border-border-brand bg-background p-6 shadow-sm"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand text-sm font-extrabold text-white">
                  {step.step}
                </div>
                <div>
                  <h3 className="mb-1 text-base font-bold text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-foreground-muted">
                    {step.body}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/go/chatting-with-foreigners"
              className="inline-block rounded-full bg-cta px-10 py-4 text-base font-extrabold text-white shadow-lg shadow-cta/25 transition-all hover:scale-105 hover:bg-cta-hover active:scale-95"
            >
              Start chatting now →
            </Link>
          </div>
        </div>
      </section>

      {/* ── 5. EARNINGS ─────────────────────────────────────────────────────── */}
      <section className="bg-background py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="mb-12 text-center">
            <span className="text-sm font-extrabold uppercase tracking-widest text-brand">
              Earning potential
            </span>
            <h2 className="font-heading mb-3 mt-2 text-3xl font-black text-foreground sm:text-4xl">
              Real numbers. No fluff.
            </h2>
            <p className="mx-auto max-w-xl text-foreground-muted">
              Based on actual team earnings. What you make depends on how much
              you chat.
            </p>
          </div>

          <div className="mb-10 grid gap-4 sm:grid-cols-3">
            {geo.earnings.map((tier, i) => (
              <div
                key={i}
                className={`rounded-2xl border p-6 text-center ${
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
                {i === 2 && (
                  <p className="mt-2 text-xs text-brand-light/90">
                    Includes team commission income
                  </p>
                )}
              </div>
            ))}
          </div>

          <Requirements />

          <h3 className="mb-5 mt-14 font-heading text-xl font-black text-foreground">
            From people already doing it
          </h3>
          <div className="grid gap-5 sm:grid-cols-2">
            {geo.stories.map((s) => (
              <div
                key={s.name}
                className="rounded-2xl border border-border-brand bg-background-muted p-6"
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-brand-light">
                    <SmartImage
                      src={s.img}
                      fallback={s.fallback}
                      alt={`${s.name} — VelloEarn earner from ${s.location}`}
                      fill
                      className="object-cover"
                      sizes="44px"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-foreground">
                      {s.name}
                    </p>
                    <p className="text-xs text-foreground-subtle">
                      {s.location}
                    </p>
                  </div>
                  <span className="shrink-0 text-sm font-bold text-accent">
                    {s.earned}
                  </span>
                </div>
                <p className="text-sm italic leading-relaxed text-foreground-muted">
                  &ldquo;{s.story}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. OBJECTIONS ───────────────────────────────────────────────────── */}
      <section className="bg-background-muted py-20">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <div className="mb-12 text-center">
            <span className="text-sm font-extrabold uppercase tracking-widest text-brand">
              Real talk
            </span>
            <h2 className="font-heading mb-3 mt-2 text-3xl font-black text-foreground sm:text-4xl">
              The questions you&apos;re already thinking
            </h2>
          </div>
          <div className="space-y-4">
            {fullObjections.map((o, i) => (
              <ObjAccordion key={i} q={o.q} a={o.a} />
            ))}
          </div>
        </div>
      </section>

      {/* ── 7. CROSS-FUNNEL BRIDGE ──────────────────────────────────────────── */}
      <section className="bg-background py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <p className="mb-6 text-center text-sm font-semibold uppercase tracking-wider text-foreground-subtle">
            Also earning on VelloEarn
          </p>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              {
                icon: "🤖",
                title: "Data Labelling",
                desc: "Rate AI responses, label data, test chatbots. No tech background needed.",
                href: "/go/data-labelling-account",
                tag: "Fast growing",
              },
              {
                icon: "🛡️",
                title: "Chat Moderation",
                desc: "Review flagged chats. Highest payout tier.",
                href: "/go/chat-moderation-account",
                tag: "Highest payout",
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

      {/* ── 8. FINAL CTA ────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden py-16">
        <div className="absolute inset-0">
          <SmartImage
            src="/cta/background.jpg"
            fallback="https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1600&h=600&fit=crop&auto=format"
            alt="VelloEarn remote chatting team earning from their phones"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-brand-dark/95 via-brand-dark/90 to-brand/90" />
        </div>
        <div className="relative z-10 mx-auto max-w-xl px-4 text-center sm:px-6">
          <h2 className="font-heading mb-4 text-3xl font-black text-white sm:text-4xl">
            Ready to start chatting and earning?
          </h2>
          <p className="mb-8 leading-relaxed text-brand-light/90">
            No experience needed. Your first conversation could be your first
            payout.
          </p>
          <Link
            href="/go/chatting-with-foreigners"
            className="inline-block rounded-full bg-cta px-10 py-4 text-base font-extrabold text-white shadow-xl transition-all hover:scale-105 hover:bg-cta-hover active:scale-95"
          >
            Start chatting now →
          </Link>
          <p className="mt-4 text-xs text-brand-light/70">
            Instant {geo.wallet} payouts · 50,000+ active chatters
          </p>
        </div>
      </section>
    </main>
  );
}

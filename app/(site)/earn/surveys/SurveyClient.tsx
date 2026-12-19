"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import LiveSurveys from "@/app/components/LiveSurveys";
import TrainingChannelBanner from "@/app/components/TrainingChannelBanner";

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
  const props = {
    src: imgSrc,
    alt,
    className,
    onError: () => setImgSrc(fallback),
    sizes,
    priority,
  };
  return fill ? (
    <Image {...props} fill unoptimized />
  ) : (
    <Image {...props} width={width ?? 400} height={height ?? 300} unoptimized />
  );
}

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

// ─── Regional data (trimmed) ──────────────────────────────────────────────────

interface GeoConfig {
  marketName: string;
  marketDesc: string;
  paymentMethod: string;
  currency: string;
  heroStats: { v: string; l: string }[];
  taskTypes: {
    icon: string;
    title: string;
    time: string;
    pay: string;
    body: string;
  }[];
  earnings: { label: string; range: string; note: string }[];
  stories: {
    name: string;
    location: string;
    earned: string;
    story: string;
    img: string;
    fallback: string;
  }[];
  appObjection: string;
  qualifyObjection: string;
}

const REGIONAL_DATA: Record<"kenya" | "uganda" | "ghana", GeoConfig> = {
  kenya: {
    marketName: "Kenyan consumer",
    marketDesc:
      "Kenya is one of the fastest-growing consumer markets in Africa. International brands launching here, or studying African market behaviour, specifically need Kenyan respondents.",
    paymentMethod: "M-Pesa",
    currency: "KES",
    heroStats: [
      { v: "KES 80+", l: "Per survey" },
      { v: "KES 3,000+", l: "Focus groups" },
      { v: "Easy", l: "To start" },
    ],
    taskTypes: [
      {
        icon: "📋",
        title: "Paid surveys",
        time: "5–20 min",
        pay: "KES 80–350 each",
        body: "Answer structured questions from global brands. Topics range from consumer habits to product feedback. Your Kenyan perspective is specifically what they're paying for.",
      },
      {
        icon: "📦",
        title: "Product testing",
        time: "30–90 min",
        pay: "KES 400–1,500 each",
        body: "You receive a product (physical or digital), use it, then fill in a detailed feedback form or record a short video review.",
      },
      {
        icon: "💻",
        title: "Website & app testing",
        time: "15–45 min",
        pay: "KES 300–800 each",
        body: "You're given a website or app and a set of tasks to complete while narrating your experience. Companies use this to find friction points before launch.",
      },
      {
        icon: "🎙️",
        title: "Focus groups",
        time: "60–90 min",
        pay: "KES 1,200–3,000 each",
        body: "Live video sessions with a small group of researchers. You discuss a product, ad campaign, or social issue.",
      },
    ],
    earnings: [
      {
        label: "Casual (5–10 surveys/week)",
        range: "KES 3,000 – 7,000",
        note: "/ month",
      },
      {
        label: "Active (daily tasks + testing)",
        range: "KES 12,000 – 20,000",
        note: "/ month",
      },
      {
        label: "Active + focus groups + team",
        range: "KES 25,000 – 45,000+",
        note: "/ month",
      },
    ],
    stories: [
      {
        name: "Sylvia K.",
        location: "Nairobi, Karen",
        earned: "KES 14,800 / month",
        story:
          "I do surveys while watching TV in the evening. It's the most painless income I've ever made. I only do tasks that take under 20 minutes — I just stack them up across the week.",
        img: "/testimonials/sylvia.jpg",
        fallback:
          "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=200&h=200&fit=crop&crop=face&auto=format",
      },
      {
        name: "Daniel M.",
        location: "Eldoret",
        earned: "KES 29,000 / month",
        story:
          "I prioritise the product testing and focus groups — they pay the most per hour. When a focus group drops, I clear my schedule and show up. KES 2,500 for 90 minutes is not something I pass on.",
        img: "/testimonials/daniel.jpg",
        fallback:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face&auto=format",
      },
    ],
    appObjection:
      "Those apps exist, and they're a waste of time. What's different here: the tasks are sourced from actual market research firms and global brands with real budgets. The minimum survey payout on our platform is KES 80 — and most pay more. Product tests and focus groups pay multiples of that.",
    qualifyObjection:
      "Qualification is based on your profile. Kenyans aged 18–40 in urban areas qualify for the majority of our available tasks. The more complete your profile, the wider your task eligibility.",
  },
  uganda: {
    marketName: "Ugandan consumer",
    marketDesc:
      "Uganda represents an emerging market frontier across East Africa. International enterprises expanding services or studying consumer habits specifically require local Ugandan feedback.",
    paymentMethod: "Mobile Money",
    currency: "UGX",
    heroStats: [
      { v: "UGX 2,500+", l: "Per survey" },
      { v: "UGX 90,000+", l: "Focus groups" },
      { v: "Easy", l: "To start" },
    ],
    taskTypes: [
      {
        icon: "📋",
        title: "Paid surveys",
        time: "5–20 min",
        pay: "UGX 2,500–10,000 each",
        body: "Answer structured questions from global brands. Your Ugandan perspective is specifically what they're paying for.",
      },
      {
        icon: "📦",
        title: "Product testing",
        time: "30–90 min",
        pay: "UGX 12,000–45,000 each",
        body: "You receive a product (physical or digital), use it, then fill in a detailed feedback form.",
      },
      {
        icon: "💻",
        title: "Website & app testing",
        time: "15–45 min",
        pay: "UGX 9,000–25,000 each",
        body: "You're given a website or app and a set of tasks to complete while narrating your experience.",
      },
      {
        icon: "🎙️",
        title: "Focus groups",
        time: "60–90 min",
        pay: "UGX 35,000–90,000 each",
        body: "Live video sessions with a small group of researchers. High pay, lower frequency.",
      },
    ],
    earnings: [
      {
        label: "Casual (5–10 surveys/week)",
        range: "UGX 90k – 200k",
        note: "/ month",
      },
      {
        label: "Active (daily tasks + testing)",
        range: "UGX 350k – 600k",
        note: "/ month",
      },
      {
        label: "Active + focus groups + team",
        range: "UGX 750k – 1.3M+",
        note: "/ month",
      },
    ],
    stories: [
      {
        name: "Grace A.",
        location: "Kampala",
        earned: "UGX 440,000 / month",
        story:
          "Filling research slots between regular schedules gives clear side income. Selecting localized studies yields fast clearing queues directly into Mobile Money.",
        img: "/testimonials/sylvia.jpg",
        fallback:
          "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=200&h=200&fit=crop&crop=face&auto=format",
      },
      {
        name: "Derrick B.",
        location: "Gulu",
        earned: "UGX 820,000 / month",
        story:
          "Focusing heavily on UI application benchmarks pays best. Bringing clean, descriptive feedback checks out seamlessly.",
        img: "/testimonials/daniel.jpg",
        fallback:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face&auto=format",
      },
    ],
    appObjection:
      "Those apps exist, and they're a waste of time. What's different here: the tasks are sourced from actual market research firms and global brands with real budgets. The infrastructure is built to bring quality work, not filler tasks.",
    qualifyObjection:
      "Qualification is based on your profile. Regional users aged 18–40 in urban centers qualify for the majority of available tasks.",
  },
  ghana: {
    marketName: "Ghanaian consumer",
    marketDesc:
      "Ghana is a major focal consumer hub across West Africa. Global entities launching brands or tracking retail trends look to verified local feedback to evaluate product viability.",
    paymentMethod: "Mobile Money",
    currency: "GHS",
    heroStats: [
      { v: "GHS 10+", l: "Per survey" },
      { v: "GHS 350+", l: "Focus groups" },
      { v: "Easy", l: "To start" },
    ],
    taskTypes: [
      {
        icon: "📋",
        title: "Paid surveys",
        time: "5–20 min",
        pay: "GHS 10–40 each",
        body: "Answer structured questions from global brands. Your Ghanaian perspective is specifically what they're paying for.",
      },
      {
        icon: "📦",
        title: "Product testing",
        time: "30–90 min",
        pay: "GHS 50–180 each",
        body: "You receive a product (physical or digital), use it, then fill in a detailed feedback form.",
      },
      {
        icon: "💻",
        title: "Website & app testing",
        time: "15–45 min",
        pay: "GHS 35–100 each",
        body: "You're given a website or app and a set of tasks to complete while narrating your experience.",
      },
      {
        icon: "🎙️",
        title: "Focus groups",
        time: "60–90 min",
        pay: "GHS 150–350 each",
        body: "Live video sessions with a small group of researchers. High pay, lower frequency.",
      },
    ],
    earnings: [
      {
        label: "Casual (5–10 surveys/week)",
        range: "GHS 350 – 800",
        note: "/ month",
      },
      {
        label: "Active (daily tasks + testing)",
        range: "GHS 1,400 – 2,500",
        note: "/ month",
      },
      {
        label: "Active + focus groups + team",
        range: "GHS 3,000 – 5,000+",
        note: "/ month",
      },
    ],
    stories: [
      {
        name: "Kofi O.",
        location: "Accra",
        earned: "GHS 1,850 / month",
        story:
          "Running consumer review tracks on my phone during down-times is highly reliable. The system is straightforward and fits into standard schedules.",
        img: "/testimonials/sylvia.jpg",
        fallback:
          "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=200&h=200&fit=crop&crop=face&auto=format",
      },
      {
        name: "Ama A.",
        location: "Kumasi",
        earned: "GHS 3,200 / month",
        story:
          "The application parameters pull accurate focus segments. Collecting clean, straightforward feedback drops directly to Mobile Money fast.",
        img: "/testimonials/daniel.jpg",
        fallback:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face&auto=format",
      },
    ],
    appObjection:
      "Those apps exist, and they're a waste of time. What's different here: the tasks are sourced from actual market research firms and global brands with real budgets. The infrastructure is built to bring quality work, not filler tasks.",
    qualifyObjection:
      "Qualification is based on your profile. West African users aged 18–40 in metropolitan locations match standard consumer criteria.",
  },
};

// ─── Main ─────────────────────────────────────────────────────────────────────

interface SurveysClientProps {
  countryTarget: "kenya" | "uganda" | "ghana";
}

export default function SurveysClient({ countryTarget }: SurveysClientProps) {
  const config = REGIONAL_DATA[countryTarget] || REGIONAL_DATA.kenya;

  const HOW_IT_WORKS = [
    {
      step: "01",
      title: "Create your account",
      body: "Sign up in 2 minutes and verify your phone. No CV, no interview. Complete your profile to start getting matched.",
    },
    {
      step: "02",
      title: "Get matched to tasks",
      body: "You're notified when a task you qualify for becomes available. First come, first served — most tasks have limited slots.",
    },
    {
      step: "03",
      title: "Complete the task honestly",
      body: "Quality checks flag inconsistent or rushed responses. Answer genuinely — your demographic data is why brands chose you.",
    },
    {
      step: "04",
      title: `Get paid to ${config.paymentMethod}`,
      body: `Payment releases after your response passes quality review — usually within 24 hours. Withdraw to ${config.paymentMethod} on your schedule.`,
    },
  ];

  const OBJECTIONS = [
    {
      q: "Isn't this like those survey apps that pay next to nothing?",
      a: config.appObjection,
    },
    {
      q: "How do I know I'll qualify for enough tasks?",
      a: config.qualifyObjection,
    },
    {
      q: "What if my response is rejected?",
      a: "Responses are flagged if they're too fast (rushing through), inconsistent (contradicting yourself), or off-topic. If you answer honestly and at a normal pace, rejection is rare. If a response is rejected, you're notified with the reason. It doesn't affect your account unless it becomes a pattern.",
    },
    {
      q: "Can I do surveys alongside other VelloEarn tracks?",
      a: "Yes. Surveys are the most stackable track — they're async, short, and don't require a shift or a session. Most members combine surveys with chatting or data labelling.",
    },
    {
      q: "Is my personal data shared with brands?",
      a: "Your responses are shared in aggregated, anonymised form. Brands see consumer profiles matching location and demographics — not your name or number. Your contact details are never passed to brands.",
    },
  ];

  return (
    <main className="min-h-screen bg-background-muted">
      {/* ── 1. HERO ─────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background-muted via-background to-background-muted pb-16 pt-12 sm:pb-20 sm:pt-16">
        <div className="pointer-events-none absolute right-0 top-0 h-[500px] w-[500px] -translate-y-1/2 translate-x-1/3 rounded-full bg-brand-light/40 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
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
                📋 Surveys &amp; Research · Quick start
              </div>

              <h1 className="font-heading mb-4 text-3xl font-black leading-tight tracking-tight text-foreground sm:text-4xl md:text-5xl">
                Global brands are paying for{" "}
                <span className="text-accent">your opinion.</span>
              </h1>

              <p className="mb-4 max-w-lg text-base leading-relaxed text-foreground-muted sm:text-lg">
                Every product you buy, every app you use, every ad you scroll
                past — someone researched whether you&apos;d respond to it. That
                research pays. And it specifically needs real{" "}
                {config.marketName}s, with real opinions.
              </p>

              <p className="mb-8 max-w-lg text-sm text-foreground-subtle sm:text-base">
                Instant {config.paymentMethod} payouts · No experience needed
              </p>

              <div className="mb-10 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/go/surveys-account"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-cta px-8 py-4 text-base font-extrabold text-white shadow-lg shadow-cta/25 transition-all hover:scale-105 hover:bg-cta-hover active:scale-95"
                >
                  Start earning <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="#how-it-works"
                  className="inline-flex items-center justify-center rounded-full border border-border-brand bg-background px-8 py-4 text-base font-bold text-brand shadow-sm transition-all hover:scale-105 hover:bg-brand-light active:scale-95"
                >
                  See how it works
                </Link>
              </div>

              <div className="flex gap-8">
                {config.heroStats.map((s) => (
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

            {/* Right side — reuse LiveSurveys */}
            <div className="mt-8 lg:mt-0">
              <LiveSurveys />
            </div>
          </div>
        </div>
      </section>

      <TrainingChannelBanner />

      {/* ── 2. TASK TYPES ───────────────────────────────────────────────── */}
      <section className="bg-background py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="mb-12 text-center">
            <span className="text-sm font-extrabold uppercase tracking-widest text-brand">
              What you&apos;ll do
            </span>
            <h2 className="font-heading mb-4 mt-2 text-3xl font-black text-foreground sm:text-4xl">
              Four types of research tasks. All pay real money.
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {config.taskTypes.map((t) => (
              <div
                key={t.title}
                className="rounded-2xl border border-border-brand bg-background-muted p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="mb-3 flex items-start justify-between">
                  <span className="text-2xl">{t.icon}</span>
                  <div className="text-right">
                    <p className="text-xs text-foreground-subtle">{t.time}</p>
                    <p className="text-xs font-bold text-accent">{t.pay}</p>
                  </div>
                </div>
                <h3 className="mb-2 text-base font-bold text-foreground">
                  {t.title}
                </h3>
                <p className="text-sm leading-relaxed text-foreground-muted">
                  {t.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex items-start gap-4 rounded-2xl border border-border-brand bg-brand-light/50 p-6">
            <span className="shrink-0 text-2xl">🎯</span>
            <div>
              <p className="mb-1 font-bold text-foreground">
                Your {config.marketName} profile is in high demand
              </p>
              <p className="text-sm leading-relaxed text-foreground-muted">
                {config.marketDesc}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. HOW IT WORKS ─────────────────────────────────────────────── */}
      <section id="how-it-works" className="bg-background-muted py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="mb-14 text-center">
            <span className="text-sm font-extrabold uppercase tracking-widest text-brand">
              How it works
            </span>
            <h2 className="font-heading mt-2 text-3xl font-black text-foreground sm:text-4xl">
              From sign-up to {config.paymentMethod}.
            </h2>
            <p className="mt-2 text-foreground-muted">Start earning today.</p>
          </div>

          <div className="space-y-5">
            {HOW_IT_WORKS.map((step) => (
              <div
                key={step.step}
                className="flex items-start gap-5 rounded-2xl border border-border-brand bg-background p-6 shadow-sm transition-colors hover:border-brand/40"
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
              href="/go/surveys-account"
              className="inline-block rounded-full bg-cta px-10 py-4 text-base font-extrabold text-white shadow-lg shadow-cta/25 transition-all hover:scale-105 hover:bg-cta-hover active:scale-95"
            >
              Start earning →
            </Link>
          </div>
        </div>
      </section>

      {/* ── 4. EARNINGS ─────────────────────────────────────────────────── */}
      <section className="bg-background py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="mb-12 text-center">
            <span className="text-sm font-extrabold uppercase tracking-widest text-brand">
              Earning potential
            </span>
            <h2 className="font-heading mb-3 mt-2 text-3xl font-black text-foreground sm:text-4xl">
              Stack surveys. Stack income.
            </h2>
            <p className="text-foreground-muted">
              Real earnings from real members. What you make depends on how many
              tasks you complete.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {config.earnings.map((tier, i) => (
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
                    🏆 Top earners combine methods
                  </p>
                )}
              </div>
            ))}
          </div>

          <h3 className="mb-5 mt-14 font-heading text-xl font-black text-foreground">
            From people already doing it
          </h3>
          <div className="grid gap-5 sm:grid-cols-2">
            {config.stories.map((s) => (
              <div
                key={s.name}
                className="rounded-2xl border border-border-brand bg-background-muted p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-brand-light">
                    <SmartImage
                      src={s.img}
                      fallback={s.fallback}
                      alt={s.name}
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

      {/* ── 5. OBJECTIONS ───────────────────────────────────────────────── */}
      <section className="bg-background py-16">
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
            {OBJECTIONS.map((o, i) => (
              <ObjAccordion key={i} q={o.q} a={o.a} />
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. CROSS-FUNNEL BRIDGE ──────────────────────────────────────── */}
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
                icon: "🛡️",
                title: "Chat Moderation",
                desc: "Review flagged chats. Highest payout tier.",
                href: "/go/chat-moderation-account",
                tag: "Highest payout",
              },
              {
                icon: "🏨",
                title: "Hotel Reviews",
                desc: "Honest reviews of hotels, lodges and resorts.",
                href: "/go/hotel-reviews-account",
                tag: "New track",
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

      {/* ── 7. FINAL CTA ────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-dark to-brand py-20">
        <div className="pointer-events-none absolute right-0 top-0 h-[500px] w-[500px] translate-x-1/3 -translate-y-1/2 rounded-full bg-white/10" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 -translate-x-1/3 translate-y-1/3 rounded-full bg-white/10" />

        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 text-sm font-semibold text-white backdrop-blur-sm">
            📋 Join 5,000+ survey takers
          </div>

          <h2 className="font-heading mb-4 text-3xl font-black leading-tight text-white sm:text-4xl md:text-5xl">
            Your opinion is worth{" "}
            <span className="text-accent">real money.</span>
          </h2>

          <p className="mx-auto mb-8 max-w-xl text-lg text-brand-light/90">
            Complete surveys, test products, join focus groups. No experience
            needed. Get paid instantly to {config.paymentMethod}.
          </p>

          <div className="mb-8 flex flex-wrap justify-center gap-6 text-sm text-brand-light/80">
            <span>📱 Complete from your phone</span>
            <span>⚡ Instant {config.paymentMethod} payouts</span>
            <span>🎯 Quality tasks only</span>
          </div>

          <Link
            href="/go/surveys-account"
            className="inline-block rounded-full bg-cta px-12 py-5 text-xl font-extrabold text-white shadow-2xl transition-all hover:scale-105 hover:bg-cta-hover active:scale-95"
          >
            Start earning →
          </Link>
        </div>
      </section>
    </main>
  );
}

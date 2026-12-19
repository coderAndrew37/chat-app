"use client";

import { ArrowRight, CheckCircle2, Star, Zap } from "lucide-react";
import Link from "next/link";
import DeepDiveAccordion from "./DeepDiveAccordion";
import Requirements from "./Requirements";
import SmartImage from "./SmartImage";
import TestimonialSlider from "./TestimonialSlider";
import { VELLOEARN_REGISTER_URL } from "@/lib/constants";

export const TESTIMONIALS = [
  {
    id: 1,
    initials: "WM",
    name: "Wanjiru M.",
    location: "Nairobi, Westlands",
    quote:
      "I mix chatting and survey tasks during my lunch breaks. The M-Pesa hits my phone before I finish my coffee.",
    lifestyle: "School fees covered",
    earned: "KES 18,400 / month",
    image: "/testimonials/wanjiru.jpg",
    unsplashFallback:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=200&h=200&fit=crop&crop=face&auto=format",
  },
  {
    id: 2,
    initials: "BK",
    name: "Brian K.",
    location: "Mombasa",
    quote:
      "I moderate chats in the evening and review hotels on weekends. Between the two I've doubled my monthly income.",
    lifestyle: "Coastal holiday, stress-free",
    earned: "KES 24,000 / month",
    image: "/testimonials/brian.jpg",
    unsplashFallback:
      "https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?w=200&h=200&fit=crop&crop=face&auto=format",
  },
  {
    id: 3,
    initials: "AO",
    name: "Akinyi O.",
    location: "Kisumu",
    quote:
      "I do data labelling between lectures. It's simple work and I'm sorted every semester. My campus friends keep asking how.",
    lifestyle: "Always sorted at campus",
    earned: "KES 11,200 / month",
    image: "/testimonials/akinyi.jpg",
    unsplashFallback:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop&crop=face&auto=format",
  },
  {
    id: 4,
    initials: "FM",
    name: "Fatuma A.",
    location: "Eldoret",
    quote:
      "I chat with foreigners in the evenings and take surveys on weekends. I upgraded my phone and restocked my business.",
    lifestyle: "Business + lifestyle upgrade",
    earned: "KES 15,000 / month",
    image: "/testimonials/fatuma.jpg",
    unsplashFallback:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop&crop=face&auto=format",
  },
];

const EARNING_METHODS = [
  {
    icon: "💬",
    title: "Chat with Foreigners",
    tagline: "KES 6,000 – 28,000 / month",
    detail:
      "Message real people from the US, UK, Europe and Australia. No experience or laptop needed.",
    href: "/go/chatting-with-foreigners",
    badge: "Most popular",
    preferred: true,
    image: "/earn/chatting.jpg",
    unsplashFallback:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=360&fit=crop&auto=format",
  },
  {
    icon: "🛡️",
    title: "Chat Moderation",
    tagline: "KES 1,500 – 3,500 / week",
    detail:
      "Review flagged chats, apply safety rules, and keep communities clean. Highest payout track.",
    href: "/go/chat-moderation-account",
    badge: "Highest payout",
    image: "/earn/moderation.jpg",
    unsplashFallback:
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&h=360&fit=crop&auto=format",
  },
  {
    icon: "🤖",
    title: "Data Labelling",
    tagline: "KES 90 – 200 / task",
    detail:
      "Tag images, text, and short datasets that train AI systems. Simple, steady tasks from your phone.",
    href: "/go/data-labelling-account",
    badge: "Steady work",
    image: "/earn/labelling.jpg",
    unsplashFallback:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=360&fit=crop&auto=format",
  },
  {
    icon: "📋",
    title: "Paid Surveys",
    tagline: "KES 80 – 350 / survey",
    detail:
      "Quick consumer surveys about brands, apps, and daily habits. Short 3–6 minute sessions.",
    href: "/go/surveys-account",
    badge: "Quickest",
    image: "/earn/surveys.jpg",
    unsplashFallback:
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&h=360&fit=crop&auto=format",
  },
  {
    icon: "🏨",
    title: "Hotel Reviews",
    tagline: "KES 250 – 800 / review",
    detail:
      "Honest reviews of hotels, lodges, and resorts from across the region. Simple templates included.",
    href: "/go/hotel-reviews-account",
    badge: "New track",
    image: "/earn/hotel-reviews.jpg",
    unsplashFallback:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=360&fit=crop&auto=format",
  },
];

export default function LandingInteractive() {
  return (
    <main className="min-h-screen bg-background-muted">
      {/* ── 1. HERO ──────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background-muted via-background to-background-muted pt-12 pb-16 sm:pt-20 sm:pb-24">
        <div className="pointer-events-none absolute right-0 top-0 h-[500px] w-[500px] -translate-y-1/2 translate-x-1/3 rounded-full bg-brand-light/40 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-96 w-96 -translate-x-1/4 translate-y-1/3 rounded-full bg-accent-light/50 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="text-center lg:text-left">
              <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border-brand bg-background px-4 py-1.5 text-sm font-medium text-foreground shadow-sm">
                <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
                Tasks open now · Paid instantly to M-Pesa
              </div>

              <h1 className="font-heading mb-5 text-4xl font-black leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                Real work.
                <br />
                Real payouts.
                <br />
                <span className="text-accent">From your phone.</span>
              </h1>

              <p className="mx-auto mb-4 max-w-xl text-lg leading-relaxed text-foreground-muted sm:text-xl lg:mx-0">
                Chat with foreigners, moderate communities, label data for AI,
                take surveys, or review hotels. Five earning tracks, one M-Pesa
                wallet.
              </p>

              <p className="mx-auto mb-10 max-w-lg text-base text-foreground-subtle lg:mx-0">
                No experience needed · Instant M-Pesa payouts · Work from any
                phone
              </p>

              <div className="flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
                <Link
                  href={VELLOEARN_REGISTER_URL}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-cta px-8 py-4 text-base font-extrabold text-white shadow-lg shadow-cta/25 transition hover:scale-105 hover:bg-cta-hover active:scale-95"
                >
                  Browse open tracks <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="#ways-to-earn"
                  className="inline-flex items-center justify-center rounded-full border border-border-brand bg-background px-8 py-4 text-base font-bold text-brand shadow-sm transition hover:scale-105 hover:bg-brand-light active:scale-95"
                >
                  See all ways to earn
                </a>
              </div>

              <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs text-foreground-muted lg:justify-start">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-accent" />
                  Instant M-Pesa
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-accent" />
                  Phone-only work
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-accent" />
                  Five tracks
                </span>
              </div>
            </div>

            {/* Image collage */}
            <div className="hidden h-[500px] flex-col gap-3 lg:flex">
              <div className="flex min-h-0 flex-1 gap-3">
                <div className="relative w-[56%] overflow-hidden rounded-3xl shadow-xl">
                  <SmartImage
                    src="/hero/hotel-main.jpg"
                    fallback="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=900&fit=crop&auto=format"
                    alt="Hotel exterior being reviewed"
                    fill
                    priority
                    className="object-cover"
                    sizes="25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-3 right-3 flex items-center gap-2.5 rounded-2xl bg-background/95 px-3 py-2.5 backdrop-blur-sm">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent-light text-sm">
                      💸
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="mb-0.5 text-[10px] leading-none text-foreground-subtle">
                        M-Pesa received
                      </p>
                      <p className="font-heading text-sm font-extrabold leading-none text-foreground">
                        +KES 450
                      </p>
                    </div>
                    <span className="whitespace-nowrap rounded-full bg-accent-light px-2 py-0.5 text-[10px] font-semibold text-accent">
                      just now
                    </span>
                  </div>
                </div>

                <div className="flex min-w-0 flex-1 flex-col gap-3">
                  <div className="relative flex-1 overflow-hidden rounded-2xl shadow-lg">
                    <SmartImage
                      src="/hero/reviewer.jpg"
                      fallback="https://images.unsplash.com/photo-1587560699334-cc4ff634909a?w=400&h=300&fit=crop&auto=format"
                      alt="Reviewer photographing a hotel room"
                      fill
                      className="object-cover"
                      sizes="15vw"
                    />
                  </div>
                  <div className="relative flex-1 overflow-hidden rounded-2xl shadow-lg">
                    <SmartImage
                      src="/hero/lifestyle.jpg"
                      fallback="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=300&fit=crop&auto=format"
                      alt="Remote worker completing tasks on phone"
                      fill
                      className="object-cover"
                      sizes="15vw"
                    />
                  </div>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-4 rounded-2xl border border-border-brand bg-background px-5 py-3.5 shadow-md">
                <div className="flex shrink-0 -space-x-2">
                  {TESTIMONIALS.map((t) => (
                    <div
                      key={t.id}
                      className="relative h-8 w-8 overflow-hidden rounded-full border-2 border-background shadow-sm"
                    >
                      <SmartImage
                        src={t.image}
                        fallback={t.unsplashFallback}
                        alt={t.name}
                        fill
                        className="object-cover"
                        sizes="32px"
                      />
                    </div>
                  ))}
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-background bg-brand-light text-[10px] font-bold text-brand shadow-sm">
                    +1k
                  </div>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-foreground">
                    Active earners this week
                  </p>
                  <p className="truncate text-[10px] text-foreground-subtle">
                    Nairobi · Mombasa · Kisumu · Eldoret
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. EARNING METHODS ───────────────────────────────────────────── */}
      <section
        id="ways-to-earn"
        className="border-t border-border-brand bg-background py-20"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="mb-12 text-center">
            <span className="text-sm font-extrabold uppercase tracking-widest text-brand">
              Ways to earn
            </span>
            <h2 className="font-heading mt-2 mb-3 text-3xl font-black text-foreground sm:text-4xl">
              Five tracks. One account.
            </h2>
            <p className="mx-auto max-w-xl text-foreground-muted">
              Pick what fits your schedule and skills — or stack them. Every
              track pays to M-Pesa.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {EARNING_METHODS.map((method) => (
              <Link
                key={method.title}
                href={method.href}
                className={`group flex flex-col overflow-hidden rounded-2xl border bg-background shadow-sm transition-all hover:shadow-xl ${
                  method.preferred
                    ? "border-brand ring-2 ring-brand/15"
                    : "border-border-brand hover:border-brand/40"
                }`}
              >
                <div className="relative h-40 w-full overflow-hidden bg-brand-light">
                  <SmartImage
                    src={method.image}
                    fallback={method.unsplashFallback}
                    alt={method.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                  <span className="absolute right-3 top-3 rounded-full bg-background/95 px-2.5 py-1 text-[10px] font-semibold text-foreground shadow-sm backdrop-blur-sm">
                    {method.badge}
                  </span>
                  <span className="absolute bottom-3 left-3 text-2xl drop-shadow">
                    {method.icon}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-heading mb-1 text-base font-bold text-foreground transition-colors group-hover:text-brand">
                    {method.title}
                  </h3>
                  <p className="mb-2 text-sm font-semibold text-accent">
                    {method.tagline}
                  </p>
                  <p className="mb-4 flex-1 text-sm leading-relaxed text-foreground-muted">
                    {method.detail}
                  </p>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-brand group-hover:underline">
                    Explore track
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. WHY IT WORKS ──────────────────────────────────────────────── */}
      <section className="border-t border-border-brand bg-background-muted py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <span className="text-sm font-extrabold uppercase tracking-widest text-brand">
                Why it works
              </span>
              <h2 className="font-heading mt-2 mb-5 text-3xl font-black text-foreground sm:text-4xl">
                Real tasks from real clients. Nothing made up.
              </h2>
              <p className="mb-5 leading-relaxed text-foreground-muted">
                VelloEarn is the onramp to real remote work. Hotels need
                verified reviews. AI companies need human feedback. Brands need
                chat support and survey answers. You complete the task, we clear
                the payout.
              </p>
              <ul className="space-y-3 text-sm text-foreground-muted">
                {[
                  "Every task shows the exact payout before you claim it",
                  "No minimum balance — withdraw the moment a task is approved",
                  "Straight to M-Pesa. No payroll cycles, no waiting weeks",
                  "One account covers all five tracks",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative h-[400px] overflow-hidden rounded-3xl shadow-xl">
              <SmartImage
                src="/about/reviewer.jpg"
                fallback="https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&h=800&fit=crop&auto=format"
                alt="Contributor completing a task"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/60 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5">
                <div className="rounded-2xl bg-background/95 p-4 backdrop-blur-sm">
                  <div className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-accent">
                    Average active earner
                  </div>
                  <div className="font-heading text-xl font-extrabold text-foreground">
                    KES 15,000
                    <span className="text-xs font-normal text-foreground-muted">
                      {" "}
                      /month
                    </span>
                  </div>
                  <div className="mt-0.5 text-[11px] text-foreground-subtle">
                    combining chatting + surveys
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. REQUIREMENTS ──────────────────────────────────────────────── */}
      <Requirements />

      {/* ── 5. MORE WAYS TO EARN ─────────────────────────────────────────── */}
      <section className="border-t border-border-brand bg-background-muted py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="mb-8 text-center">
            <span className="text-xs font-extrabold uppercase tracking-widest text-brand">
              Not what you&apos;re looking for?
            </span>
            <h2 className="font-heading mt-2 text-2xl font-black text-foreground sm:text-3xl">
              Explore the other tracks.
            </h2>
            <p className="mx-auto mt-2 max-w-lg text-sm text-foreground-muted">
              Each track has its own task queue, payout structure, and schedule.
              Mix them or stick to one.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              {
                icon: "💬",
                label: "Chatting",
                sub: "KES 900–2,500 / wk",
                href: "/go/chatting-with-foreigners",
              },
              {
                icon: "🛡️",
                label: "Moderation",
                sub: "KES 1,500–3,500 / wk",
                href: "/go/chat-moderation-account",
              },
              {
                icon: "🤖",
                label: "Data labelling",
                sub: "KES 600–1,500 / wk",
                href: "/go/data-labelling-account",
              },
              {
                icon: "📋",
                label: "Surveys",
                sub: "KES 300–900 / wk",
                href: "/go/surveys-account",
              },
            ].map((track) => (
              <Link
                key={track.href}
                href={track.href}
                className="group rounded-xl border border-border-brand bg-background p-4 text-center transition-all hover:border-brand/40 hover:shadow-md"
              >
                <div className="mb-2 text-2xl">{track.icon}</div>
                <div className="text-sm font-bold text-foreground transition-colors group-hover:text-brand">
                  {track.label}
                </div>
                <div className="mt-1 text-[11px] text-foreground-subtle">
                  {track.sub}
                </div>
              </Link>
            ))}
          </div>

          <p className="mt-6 text-center text-xs text-foreground-subtle">
            Also on VelloEarn:{" "}
            <Link
              href="/go/hotel-reviews-account"
              className="font-medium text-brand hover:underline"
            >
              hotel reviews
            </Link>
          </p>
        </div>
      </section>

      {/* ── 6. TESTIMONIALS ──────────────────────────────────────────────── */}
      <section className="border-t border-border-brand bg-background py-20">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <div className="mb-12 text-center">
            <span className="text-sm font-extrabold uppercase tracking-widest text-brand">
              Real people, real payouts
            </span>
            <h2 className="font-heading mt-2 mb-3 text-3xl font-black text-foreground sm:text-4xl">
              From people already doing it
            </h2>
            <p className="text-foreground-muted">
              Not influencers. Regular people who signed up and showed up.
            </p>
          </div>
          <TestimonialSlider testimonials={TESTIMONIALS} />
          <p className="mt-5 text-center text-xs text-foreground-subtle">
            ✅ Real contributors · Real M-Pesa recipients
          </p>
        </div>
      </section>

      {/* ── 7. FAQ ───────────────────────────────────────────────────────── */}
      <section className="border-t border-border-brand bg-background-muted py-20">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <div className="mb-12 text-center">
            <span className="text-sm font-extrabold uppercase tracking-widest text-brand">
              Straight answers
            </span>
            <h2 className="font-heading mt-2 mb-3 text-3xl font-black text-foreground sm:text-4xl">
              The questions you&apos;re already asking
            </h2>
            <p className="text-foreground-muted">
              Transparent answers before you sign up — nothing hidden.
            </p>
          </div>
          <DeepDiveAccordion />
        </div>
      </section>

      {/* ── 8. FINAL CTA ─────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-dark to-brand py-20">
        <div className="pointer-events-none absolute right-0 top-0 h-[500px] w-[500px] translate-x-1/3 -translate-y-1/2 rounded-full bg-white/10" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 -translate-x-1/3 translate-y-1/3 rounded-full bg-white/10" />

        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 text-sm font-semibold text-white backdrop-blur-sm">
            🚀 Tasks open now across Kenya
          </div>

          <h2 className="font-heading mb-4 text-3xl font-black leading-tight text-white sm:text-4xl md:text-5xl">
            Pick a track. Start earning{" "}
            <span className="text-accent">this week.</span>
          </h2>

          <p className="mx-auto mb-8 max-w-xl text-lg text-brand-light/90">
            Every task shows its payout upfront — the money hits your M-Pesa as
            soon as it&apos;s approved.
          </p>

          <div className="mb-8 flex flex-wrap justify-center gap-6 text-sm text-brand-light/80">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-accent" /> Instant M-Pesa
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Zap className="h-4 w-4 text-accent" /> Phone-only tasks
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Star className="h-4 w-4 text-accent" /> Five tracks
            </span>
          </div>

          <Link
            href={VELLOEARN_REGISTER_URL}
            className="inline-block rounded-full bg-cta px-10 py-4 text-lg font-extrabold text-white shadow-2xl transition-all hover:scale-105 hover:bg-cta-hover active:scale-95 sm:px-12 sm:py-5 sm:text-xl"
          >
            Browse Open Tracks →
          </Link>
        </div>
      </section>

      {/* ── 9. BLOG LINKS ────────────────────────────────────────────────── */}
      <section className="border-t border-border-brand bg-background py-14">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <p className="mb-6 text-center text-sm font-semibold uppercase tracking-wider text-foreground-subtle">
            Learn more
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { label: "Chatting with Foreigners", href: "/chat" },
              { label: "Chat Moderation", href: "/chat-moderation" },
              { label: "Data Labelling", href: "/data-labelling" },
              { label: "Paid Surveys", href: "/surveys" },
              { label: "Hotel Reviews", href: "/hotel-reviews" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full border border-border-brand bg-background-muted px-4 py-2 text-sm text-foreground-muted shadow-sm transition-all hover:border-brand/40 hover:text-brand"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

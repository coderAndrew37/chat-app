"use client";

import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  HeartHandshake,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { FaqAccordion } from "./FaqAccordion";
import ProofOfPayout from "./ProofOfPayout";
import SmartImage from "./SmartImage";
import Testimonials from "./Testimonials";
import TrainingChannelBanner from "./TrainingChannelBanner";
import VideoTestimonials from "./VideoTestimonials";
import LiveForeignersOnline from "./LiveForeignersOnline";
import LiveModerationQueue from "./LiveModerationQueue";
import LiveLabellingTasks from "./LiveLabellingTasks";
import LiveSurveys from "./LiveSurveys";
import { VELLOEARN_REGISTER_URL } from "@/lib/constants";

const TRACKS = [
  {
    slug: "chatting-with-foreigners",
    name: "Chat with Foreigners",
    payout: "KES 6,000 – 28,000 / month",
    pitch: "Message real people abroad. No experience or laptop needed.",
    icon: "💬",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
    preferred: true,
    badge: "Most popular",
  },
  {
    slug: "hotel-reviews-account",
    name: "Review Hotels",
    payout: "KES 250 – 800 / review",
    pitch: "Honest reviews of hotels, lodges, and resorts across the region.",
    icon: "🏨",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "data-labelling-account",
    name: "Train AI Models",
    payout: "KES 90 – 200 / task",
    pitch: "Label images, text, and datasets. Simple, steady tasks.",
    icon: "🤖",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "surveys-account",
    name: "Paid Surveys",
    payout: "KES 80 – 350 / survey",
    pitch: "Quick consumer surveys about brands, apps, and daily habits.",
    icon: "📋",
    image:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "chat-moderation-account",
    name: "Chat Moderation",
    payout: "KES 1,500 – 3,500 / week",
    pitch: "Review flagged chats and keep communities safe. Highest payout.",
    icon: "🛡️",
    image:
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "funza-wazungu-kiswahili",
    name: "Funza Wazungu Kiswahili",
    payout: "KES 6,000 – 28,000 / month",
    pitch: "Message real people abroad. No experience or laptop needed.",
    icon: "💬",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
    preferred: true,
    badge: "Hot",
  },
];

const STEPS = [
  {
    n: "1",
    title: "Sign up",
    body: "Choose your country and complete registration.",
  },
  {
    n: "2",
    title: "Work / Chat",
    body: "Chat respectfully or complete tasks from your phone.",
  },
  {
    n: "3",
    title: "Withdraw",
    body: "Request a withdrawal to M-Pesa once approved.",
  },
];

const EXPECT = [
  { icon: Wallet, text: "Withdrawal requests to M-Pesa and other methods" },
  { icon: HeartHandshake, text: "Respectful conversations & clear rules" },
  { icon: ShieldCheck, text: "24/7 support when you need help" },
  { icon: Clock, text: "Flexible hours — work whenever you are free" },
];

const FAQ_ITEMS = [
  {
    question: "How much can I earn on VelloEarn?",
    answer:
      "Earnings depend on the track you choose, your activity, and consistency. Chatting and moderation typically pay the highest weekly ceilings, while surveys and data labelling are steady lower-effort entry points. Earnings are not guaranteed.",
  },
  {
    question: "Is VelloEarn a get-rich-quick scheme?",
    answer:
      "No. VelloEarn provides access to legitimate remote-work tasks and live foreigner chat queues. You are paid for actual approved work and conversations.",
  },
  {
    question: "Is VelloEarn legit?",
    answer:
      "Yes. We show transparent payout ranges upfront, charge a one-time account unlock fee via M-Pesa, and support withdrawals directly to M-Pesa.",
  },
  {
    question: "Do I need experience or a laptop?",
    answer:
      "No. Every track works on a modern smartphone. You receive starter scripts/guidelines immediately after unlocking.",
  },
  {
    question: "How do withdrawals work?",
    answer:
      "Approved earnings are cashed out to your M-Pesa number. Once you hit the minimum threshold, withdrawals are processed quickly.",
  },
  {
    question: "Is my data safe?",
    answer:
      "Yes. We do not ask for financial data or M-Pesa PINs. Payouts are sent directly to your registered mobile money number.",
  },
];

const DO_IT_FROM = [
  {
    src: "cafe.jpg",
    fallback:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=500&h=650&fit=crop&q=80",
    alt: "Woman earning from her phone during a lunch break",
    caption: "From a café in Westlands",
  },
  {
    src: "matatu.jpg",
    fallback:
      "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=500&h=650&fit=crop&q=80",
    alt: "Person completing tasks on their phone while commuting",
    caption: "From the matatu on your way home",
  },
  {
    src: "couch.jpg",
    fallback:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&h=650&fit=crop&q=80",
    alt: "Working from home at your own pace",
    caption: "From your couch after work",
  },
];

export default function HomePageClient() {
  return (
    <main className="min-h-screen bg-background-muted font-sans text-foreground">
      {/* ── TOP BAR ───────────────────────────────────────────────────── */}
      <div className="border-b border-border-brand/60 bg-background/80 px-4 py-2 text-xs backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div className="flex items-center gap-2 font-heading font-bold text-brand-dark">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-brand text-[11px] font-black text-white">
              V
            </span>
            <span>
              Vello<span className="text-accent">Earn</span>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-1.5 rounded-full border border-accent/30 bg-accent-light px-2.5 py-0.5 font-semibold text-accent sm:inline-flex">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
              1,629 online
            </span>
            <a
              href={VELLOEARN_REGISTER_URL}
              className="rounded-full bg-cta px-3.5 py-1 text-xs font-extrabold text-white shadow-sm transition hover:bg-cta-hover"
            >
              Start Earning
            </a>
          </div>
        </div>
      </div>

      {/* ── HERO ──────────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-4xl px-4 pt-12 pb-10 text-center sm:pt-16">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border-brand bg-background px-3 py-1 text-[11px] font-bold text-brand shadow-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          For members across Africa
        </span>

        <h1 className="font-heading mt-4 text-3xl font-black leading-[1.1] tracking-tight text-foreground sm:text-5xl">
          Get Paid to Chat with{" "}
          <span className="text-accent">Lonely Foreigners</span>
        </h1>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-foreground-muted sm:text-base">
          Learn how VelloEarn works, choose your track below, and start earning
          from your phone. Earnings depend on your activity — no income is
          guaranteed.
        </p>

        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#tracks"
            className="inline-flex items-center gap-2 rounded-full bg-cta px-7 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-cta/25 transition hover:bg-cta-hover"
          >
            START CHAT &amp; EARN <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="#live-profiles"
            className="inline-flex items-center gap-2 rounded-full border border-border-brand bg-background px-6 py-3.5 text-sm font-bold text-brand hover:bg-brand-light"
          >
            See live profiles
          </a>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-foreground-muted">
          <span className="flex items-center gap-1">
            <CheckCircle2 className="h-3.5 w-3.5 text-accent" /> M-Pesa &amp;
            mobile money
          </span>
          <span className="flex items-center gap-1">
            <CheckCircle2 className="h-3.5 w-3.5 text-accent" /> 24/7 support
          </span>
          <span className="flex items-center gap-1">
            <CheckCircle2 className="h-3.5 w-3.5 text-accent" /> No experience
            needed
          </span>
        </div>
      </section>

      {/* ── TRAINING CHANNEL BANNER ───────────────────────────────────── */}
      <section className="mx-auto max-w-4xl px-4 pb-8">
        <TrainingChannelBanner />
      </section>

      {/* ── VALUE PROP ────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-4xl px-4 pb-12">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-2xl font-black text-foreground sm:text-3xl">
            Discover Real Opportunities to Earn by Chatting
          </h2>
          <p className="mt-2 text-sm text-foreground-muted">
            VelloEarn is a pay-to-chat and remote task platform for members in
            Kenya and across Africa. Whether you are in Accra, Lagos, or
            Kampala, register and take part from your phone.
          </p>
        </div>

        <div className="mx-auto mt-6 grid max-w-2xl gap-2 text-sm font-medium text-foreground sm:grid-cols-2">
          {[
            "Chat at your own pace",
            "Earn from qualifying chats & tasks",
            "Request withdrawals to M-Pesa, MoMo, PayPal or bank",
            "No experience needed — just be friendly and engaging",
          ].map((line) => (
            <div
              key={line}
              className="flex items-center gap-2 rounded-xl border border-border-brand bg-background px-3.5 py-2.5"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" />
              <span>{line}</span>
            </div>
          ))}
        </div>

        <p className="mx-auto mt-5 max-w-2xl text-center text-xs text-foreground-subtle">
          VelloEarn is not a get-rich-quick scheme. Results depend on your
          skills, consistency, and activity, and no income is guaranteed.
        </p>
      </section>

      {/* ── TRACKS ────────────────────────────────────────────────────── */}
      <section id="tracks" className="bg-background py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-widest text-brand">
              Choose your track
            </p>
            <h2 className="font-heading mt-2 text-3xl font-black tracking-tight text-foreground sm:text-4xl">
              One account. Multiple ways to earn.
            </h2>
            <p className="mt-2 text-sm text-foreground-muted">
              Pick the track that fits your schedule. Every payout lands in the
              same wallet.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {TRACKS.map((t) => (
              <Link
                key={t.slug}
                href={`/go/${t.slug}`}
                className={`group flex flex-col overflow-hidden rounded-3xl border bg-background shadow-sm transition-all hover:shadow-xl ${
                  t.preferred
                    ? "border-brand ring-2 ring-brand/15"
                    : "border-border-brand hover:border-brand/50"
                }`}
              >
                {/* Image with payout overlay */}
                <div className="relative h-44 w-full overflow-hidden bg-brand-light">
                  <img
                    src={t.image}
                    alt={t.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  {t.badge ? (
                    <span className="absolute left-3 top-3 rounded-full bg-background px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-brand shadow-sm">
                      {t.badge}
                    </span>
                  ) : null}
                  <span className="absolute bottom-3 left-3 right-3 text-xs font-bold text-white">
                    {t.payout}
                  </span>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-2">
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-light text-lg">
                      {t.icon}
                    </span>
                    <h3 className="font-heading text-lg font-extrabold text-foreground group-hover:text-brand">
                      {t.name}
                    </h3>
                  </div>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-foreground-muted">
                    {t.pitch}
                  </p>

                  {/* Big full-width CTA button */}
                  <span
                    className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-extrabold transition ${
                      t.preferred
                        ? "bg-cta text-white shadow-lg shadow-cta/25 group-hover:bg-cta-hover"
                        : "bg-brand text-white group-hover:bg-brand-hover"
                    }`}
                  >
                    Open track <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── LIVE TEASERS ──────────────────────────────────────────────── */}
      <section id="live-profiles" className="space-y-4 py-8">
        <LiveForeignersOnline />
        <LiveModerationQueue />
        <LiveLabellingTasks />
        <LiveSurveys />
      </section>

      <ProofOfPayout />

      {/* ── WORK FROM ANYWHERE ────────────────────────────────────────── */}
      <section className="bg-background-muted py-16">
        <div className="mx-auto max-w-5xl px-4">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-widest text-brand">
              No office required
            </p>
            <h2 className="font-heading mt-2 text-3xl font-black tracking-tight text-foreground sm:text-4xl">
              Work from wherever you are
            </h2>
            <p className="mt-2 text-sm text-foreground-muted">
              All tracks run in your phone&apos;s browser. Between classes,
              after work, or on the matatu.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {DO_IT_FROM.map((img) => (
              <div
                key={img.caption}
                className="relative aspect-[3/4] overflow-hidden rounded-2xl shadow-sm"
              >
                <SmartImage
                  src={img.src}
                  fallback={img.fallback}
                  alt={img.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 300px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <p className="absolute bottom-3 left-3 right-3 text-xs font-bold text-white">
                  {img.caption}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ──────────────────────────────────────────────── */}
      <section className="bg-background py-16">
        <div className="mx-auto max-w-4xl px-4">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-2xl font-black text-foreground sm:text-3xl">
              How VelloEarn Works — Simple &amp; Transparent
            </h2>
            <p className="mt-2 text-sm text-foreground-muted">
              Choose your track, follow the registration steps, then sign in to
              your account. Earnings come from qualifying activity and are shown
              in your dashboard.
            </p>
          </div>

          <h3 className="mt-10 text-center text-sm font-bold uppercase tracking-wider text-foreground-subtle">
            It works in 3 steps
          </h3>

          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {STEPS.map((s) => (
              <div
                key={s.n}
                className="rounded-2xl border border-border-brand bg-background-muted p-5"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand text-xs font-black text-white">
                  {s.n}
                </span>
                <h4 className="font-heading mt-4 text-base font-bold text-foreground">
                  {s.title}
                </h4>
                <p className="mt-1 text-sm text-foreground-muted">{s.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 rounded-2xl bg-gradient-to-r from-brand-dark to-brand p-6 text-white shadow-xl sm:grid-cols-4">
            {[
              { val: "80,432", label: "USERS" },
              { val: "$1,284,902", label: "PAID OUT" },
              { val: "1,627", label: "ONLINE NOW" },
              { val: "4.9★", label: "RATING" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-heading text-2xl font-black sm:text-3xl">
                  {stat.val}
                </p>
                <p className="mt-1 text-[11px] font-semibold tracking-wider text-brand-light/80">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHAT MEMBERS CAN EXPECT ───────────────────────────────────── */}
      <section className="bg-background-muted py-16">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="font-heading text-2xl font-black text-foreground sm:text-3xl">
            What Members Can Expect
          </h2>
          <p className="mt-1 text-sm text-foreground-muted">
            VelloEarn is built for members in Kenya and across Africa who want
            flexible, phone-based remote work.
          </p>

          <div className="mt-6 rounded-2xl border border-border-brand bg-background p-6 shadow-sm">
            <p className="font-bold text-foreground">What VelloEarn offers:</p>
            <ul className="mt-3 space-y-2 text-sm text-foreground">
              {EXPECT.map((e) => {
                const Icon = e.icon;
                return (
                  <li key={e.text} className="flex items-center gap-2">
                    <Icon className="h-4 w-4 text-accent" /> {e.text}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS + VIDEO ──────────────────────────────────────── */}
      <Testimonials />
      <VideoTestimonials />

      {/* ── READY CTA ─────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-4xl px-4 py-12">
        <div className="rounded-3xl bg-gradient-to-br from-brand-dark to-brand px-6 py-12 text-center text-white shadow-xl">
          <h2 className="font-heading text-2xl font-black sm:text-3xl">
            Ready to get started?
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-brand-light/85">
            Choose your track and follow the registration steps to get started.
          </p>
          <Link
            href="/go/chatting-with-foreigners"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-cta px-7 py-3.5 text-sm font-extrabold text-white shadow-lg transition hover:bg-cta-hover"
          >
            CREATE YOUR CHATTING ACCOUNT <ArrowRight className="h-4 w-4" />
          </Link>
          <p className="mt-3 text-[11px] text-brand-light/70">
            Secure sign-up · M-Pesa and mobile money · Earnings not guaranteed
          </p>
        </div>
      </section>

      {/* ── FAQ ───────────────────────────────────────────────────────── */}
      <section className="bg-background py-16">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="font-heading text-2xl font-black text-foreground sm:text-3xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-1 text-sm text-foreground-subtle">
            Everything you need to know before you start earning on VelloEarn.
          </p>

          <div className="mt-6">
            <FaqAccordion items={FAQ_ITEMS} />
          </div>
        </div>
      </section>

      {/* ── FOOTER STRIP ──────────────────────────────────────────────── */}
      <footer className="border-t border-border-brand bg-background py-8 text-xs text-foreground-subtle">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 sm:flex-row">
          <div className="flex items-center gap-2">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-brand text-[10px] font-black text-white">
              V
            </span>
            <span className="font-bold text-foreground">
              Vello<span className="text-accent">Earn</span>
            </span>
            <span>· velloearn.co.ke</span>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link href="/terms" className="hover:text-foreground">
              Terms
            </Link>
            <Link href="/privacy" className="hover:text-foreground">
              Privacy
            </Link>
            <Link href="/refund" className="hover:text-foreground">
              Refunds
            </Link>
            <Link href="/contact" className="hover:text-foreground">
              Contact
            </Link>
          </div>
          <p>© {new Date().getFullYear()} VelloEarn. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}

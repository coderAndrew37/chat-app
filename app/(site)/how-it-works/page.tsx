import { BASE_URL } from "@/lib/config";
import { VELLOEARN_REGISTER_URL } from "@/lib/constants";
import {
  Award,
  Bot,
  ClipboardList,
  Clock,
  Hotel,
  Layers,
  MessageCircle,
  Shield,
  UserPlus,
  Users,
  Zap,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How It Works — Earn M-Pesa from Home | VelloEarn",
  description:
    "Four ways to earn M-Pesa from your phone: hotel reviews, chatting with foreigners, AI training, and surveys. Instant M-Pesa payouts. No experience needed.",
  alternates: {
    canonical: `${BASE_URL}/how-it-works`,
  },
  openGraph: {
    title: "How It Works — Earn M-Pesa from Home | VelloEarn",
    description:
      "Four ways to earn on VelloEarn: hotel reviews, chatting, AI training, surveys. Instant M-Pesa payouts. No experience needed.",
    type: "website",
    locale: "en_KE",
    siteName: "VelloEarn",
    url: `${BASE_URL}/how-it-works`,
  },
  twitter: {
    card: "summary_large_image",
    title: "How It Works — Earn M-Pesa from Home | VelloEarn",
    description:
      "Four ways to earn on VelloEarn: hotel reviews, chatting, AI training, surveys. Instant M-Pesa payouts.",
  },
};

// ─── JSON-LD schema ───────────────────────────────────────────────────────────

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to earn money on VelloEarn",
  description:
    "A step-by-step guide to earning money on VelloEarn through four task types: hotel reviews, chatting with foreigners, AI training, and surveys. Instant M-Pesa payouts.",
  totalTime: "PT30M",
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Create your account",
      text: "Sign up in 2 minutes with your phone number. No CV, no interview. Your account is active immediately after a one-time registration fee.",
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "Pick your earning track",
      text: "Choose from hotel reviews, chatting with foreigners, AI training, or surveys. Try all four — most members run more than one.",
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Complete tasks and earn",
      text: "Each track pays per approved submission. Hotel reviews verify in about a minute, chatting earns per message, AI tasks pay per completed task, surveys pay per completion.",
    },
    {
      "@type": "HowToStep",
      position: 4,
      name: "Withdraw to M-Pesa instantly",
      text: "Earnings credit as tasks are approved. Withdraw to M-Pesa anytime with no minimum balance. Most payouts clear within 30 minutes.",
    },
  ],
};

// ─── Static data ──────────────────────────────────────────────────────────────

interface Track {
  emoji: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  earning: string;
  href: string;
  accentBg: string;
  accentText: string;
  accentBorder: string;
}

const TRACKS: Track[] = [
  {
    emoji: "🏨",
    icon: <Hotel className="w-6 h-6" />,
    title: "Hotel Reviews",
    description:
      "Review hotels across Kenya. Rate five areas, write what you know. Verified in about a minute.",
    earning: "KES 250–800 per review",
    href: VELLOEARN_REGISTER_URL,
    accentBg: "bg-rose-50",
    accentText: "text-rose-600",
    accentBorder: "hover:border-rose-300",
  },
  {
    emoji: "💬",
    icon: <MessageCircle className="w-6 h-6" />,
    title: "Chat with Foreigners",
    description:
      "Real conversations with lonely foreigners from the USA, UK, Europe. No scripts — just be yourself.",
    earning: "Paid per message",
    href: VELLOEARN_REGISTER_URL,
    accentBg: "bg-pink-50",
    accentText: "text-pink-600",
    accentBorder: "hover:border-pink-300",
  },
  {
    emoji: "🤖",
    icon: <Bot className="w-6 h-6" />,
    title: "AI Training",
    description:
      "Rate AI responses, label images, verify academic answers. No tech background needed — just judgment.",
    earning: "KES 90–200 per task",
    href: VELLOEARN_REGISTER_URL,
    accentBg: "bg-violet-50",
    accentText: "text-violet-600",
    accentBorder: "hover:border-violet-300",
  },
  {
    emoji: "📋",
    icon: <ClipboardList className="w-6 h-6" />,
    title: "Surveys",
    description:
      "Share opinions on products and brands. Short surveys, quick payouts, flexible timing.",
    earning: "Paid per survey",
    href: VELLOEARN_REGISTER_URL,
    accentBg: "bg-amber-50",
    accentText: "text-amber-600",
    accentBorder: "hover:border-amber-300",
  },
];

interface Step {
  number: number;
  icon: React.ReactNode;
  title: string;
  description: string;
  detail: string;
}

const STEPS: Step[] = [
  {
    number: 1,
    icon: <UserPlus className="w-6 h-6" />,
    title: "Sign Up",
    description: "Create your account in 2 minutes",
    detail:
      "No CV. No interview. Provide your phone number, set a password, and your account is active immediately. One-time registration fee, no hidden charges.",
  },
  {
    number: 2,
    icon: <Layers className="w-6 h-6" />,
    title: "Pick Your Track",
    description: "Four tracks, one wallet",
    detail:
      "Choose from hotel reviews, chatting with foreigners, AI training, or surveys. Try one or all four — most members run more than one to stack income.",
  },
  {
    number: 3,
    icon: <Zap className="w-6 h-6" />,
    title: "Do the Work",
    description: "Earn from every approved task",
    detail:
      "Complete tasks at your own pace. Each track pays per approved submission — no schedules, no minimums, no manager checking in.",
  },
  {
    number: 4,
    icon: <Award className="w-6 h-6" />,
    title: "Withdraw to M-Pesa",
    description: "Instant payouts, no minimum",
    detail:
      "Earnings credit as tasks are approved. Withdraw to M-Pesa anytime with no minimum balance. Most payouts clear within 30 minutes.",
  },
];

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const FEATURES: Feature[] = [
  {
    icon: <Shield className="w-6 h-6 text-emerald-500" />,
    title: "One-time fee, no surprises",
    description:
      "One-time registration fee. No monthly subscriptions. No hidden charges. Ever.",
  },
  {
    icon: <Clock className="w-6 h-6 text-rose-500" />,
    title: "Instant M-Pesa Payouts",
    description:
      "Withdraw your earnings anytime. No minimum balance. Most payouts clear within 30 minutes.",
  },
  {
    icon: <Users className="w-6 h-6 text-blue-500" />,
    title: "61,000+ Active Members",
    description:
      "Join a thriving community of Kenyans earning across all four tracks.",
  },
  {
    icon: <Zap className="w-6 h-6 text-amber-500" />,
    title: "Tasks Anytime, Anywhere",
    description:
      "Work from your phone. No office, no schedule. Open the app whenever you have a spare moment.",
  },
];

interface Testimonial {
  name: string;
  age: number;
  location: string;
  quote: string;
  earnings: string;
  avatar: string;
  track: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    name: "Grace M.",
    age: 24,
    location: "Nairobi",
    quote:
      "I run chat sessions during my lunch break. I've made KES 8,400 this month — it pays my transport and a little extra.",
    earnings: "KES 8,400/month",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&h=200&q=80",
    track: "Chatting",
  },
  {
    name: "David O.",
    age: 31,
    location: "Mombasa",
    quote:
      "I review hotels I already know in Mombasa. Twelve reviews this month so far — the M-Pesa hits my phone within minutes of approval.",
    earnings: "KES 9,600/month",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&h=200&q=80",
    track: "Hotel reviews",
  },
  {
    name: "Sarah K.",
    age: 27,
    location: "Kisumu",
    quote:
      "I do AI training tasks between classes. Rating responses is easy — it's basically reading and judging quality. I cleared KES 11,200 last month.",
    earnings: "KES 11,200/month",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&h=200&q=80",
    track: "AI training",
  },
];

// ─── Page component ───────────────────────────────────────────────────────────

export default function HowItWorks() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="bg-white min-h-screen">
        {/* ── HERO ─────────────────────────────────────────────────────────── */}
        <section className="relative pt-28 pb-16 overflow-hidden bg-gradient-to-br from-rose-50 via-white to-pink-50">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-rose-200/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute top-20 left-0 w-64 h-64 bg-rose-100/30 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute top-20 right-0 w-64 h-64 bg-pink-100/30 rounded-full blur-3xl pointer-events-none" />

          <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 bg-white border border-gray-100 shadow-sm rounded-full px-4 py-2 mb-8 text-sm text-gray-600">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              How VelloEarn Works
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight text-gray-900 mb-6">
              Earn M-Pesa from home.
              <br />
              <span className="text-rose-500">Four proven ways.</span>
            </h1>

            <p className="text-lg text-gray-500 leading-relaxed max-w-2xl mx-auto mb-10">
              Hotel reviews. Chatting. AI training. Surveys. Pick what fits your
              schedule — or run all four. One-time registration fee, no hidden
              charges. Instant M-Pesa payouts.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href={VELLOEARN_REGISTER_URL}
                className="bg-rose-500 hover:bg-rose-600 text-white font-bold text-base px-8 py-4 rounded-full shadow-lg shadow-rose-200 transition-all hover:scale-105 active:scale-95"
              >
                Start Earning Now
              </Link>
              <Link
                href="#tracks"
                className="bg-white hover:bg-gray-50 text-gray-700 font-semibold text-base px-8 py-4 rounded-full border border-gray-200 shadow-sm transition-all hover:scale-105 active:scale-95"
              >
                See the four tracks ↓
              </Link>
            </div>
          </div>
        </section>

        {/* ── QUICK STATS ───────────────────────────────────────────────────── */}
        <section className="py-8 bg-white border-t border-gray-100">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { label: "Ways to earn", value: "4" },
                { label: "M-Pesa payout time", value: "< 30 min" },
                { label: "Active members", value: "61,000+" },
                { label: "Task availability", value: "24/7" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-2xl font-bold text-rose-500">
                    {stat.value}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FOUR WAYS TO EARN ─────────────────────────────────────────────── */}
        <section
          id="tracks"
          className="py-20 bg-gray-50 border-t border-gray-100"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <p className="text-xs font-mono text-rose-400 uppercase tracking-widest mb-3">
                Four ways to earn
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900">
                Pick one track. Or run all four.
              </h2>
              <p className="text-gray-500 max-w-xl mx-auto mt-2">
                Each track is independent — your earnings from all four land in
                the same wallet. Most members start with one and add more as
                they get comfortable.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {TRACKS.map((track) => (
                <Link
                  key={track.href}
                  href={track.href}
                  className={`group bg-white border border-gray-100 ${track.accentBorder} rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className={`w-12 h-12 rounded-2xl ${track.accentBg} ${track.accentText} flex items-center justify-center group-hover:scale-110 transition-transform`}
                    >
                      {track.icon}
                    </div>
                    <span className="text-3xl">{track.emoji}</span>
                  </div>
                  <h3 className="font-bold text-gray-900 text-base mb-2 group-hover:text-rose-500 transition-colors">
                    {track.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed mb-4 flex-1">
                    {track.description}
                  </p>
                  <div className={`text-xs font-bold ${track.accentText} mb-3`}>
                    {track.earning}
                  </div>
                  <div className="text-xs font-semibold text-gray-700 group-hover:text-rose-500 transition-colors inline-flex items-center gap-1">
                    Open track →
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ── STEPS ─────────────────────────────────────────────────────────── */}
        <section id="steps" className="py-20 bg-white border-t border-gray-100">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <p className="text-xs font-mono text-rose-400 uppercase tracking-widest mb-3">
                Four simple steps
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900">
                How to start earning today
              </h2>
              <p className="text-gray-500 max-w-lg mx-auto mt-2">
                From sign up to your first M-Pesa payout in hours, not days — on
                any track.
              </p>
            </div>

            <div className="space-y-8">
              {STEPS.map((step, index) => (
                <div
                  key={step.number}
                  className={`flex flex-col ${
                    index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                  } gap-8 lg:gap-12 items-center bg-gray-50 border border-gray-100 rounded-3xl p-8 shadow-sm hover:shadow-md transition-shadow`}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-500 flex items-center justify-center">
                        {step.icon}
                      </div>
                      <span className="text-sm font-mono text-gray-400">
                        Step {step.number}/4
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-rose-500 font-medium mb-2">
                      {step.description}
                    </p>
                    <p className="text-gray-500 leading-relaxed">
                      {step.detail}
                    </p>
                  </div>
                  <div className="flex-shrink-0">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-rose-100 to-pink-100 flex items-center justify-center text-4xl font-bold text-rose-500">
                      {step.number}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <Link
                href={VELLOEARN_REGISTER_URL}
                className="inline-block bg-rose-500 hover:bg-rose-600 text-white font-bold text-base px-10 py-4 rounded-full transition-all hover:scale-105 active:scale-95 shadow-lg shadow-rose-200"
              >
                Start Your Account →
              </Link>
              <p className="text-gray-400 text-sm mt-3">
                One-time registration fee · No hidden charges · Instant M-Pesa
                payouts
              </p>
            </div>
          </div>
        </section>

        {/* ── FEATURES ──────────────────────────────────────────────────────── */}
        <section className="py-20 bg-gray-50 border-t border-gray-100">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <p className="text-xs font-mono text-rose-400 uppercase tracking-widest mb-3">
                Why VelloEarn
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900">
                What makes VelloEarn different
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {FEATURES.map((feature) => (
                <div
                  key={feature.title}
                  className="bg-white border border-gray-100 rounded-2xl p-6 text-center hover:border-rose-200 transition-colors group"
                >
                  <div className="w-14 h-14 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    {feature.icon}
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── TESTIMONIALS ──────────────────────────────────────────────────── */}
        <section className="py-20 bg-white border-t border-gray-100">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <p className="text-xs font-mono text-rose-400 uppercase tracking-widest mb-3">
                Real stories
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900">
                What Kenyan earners are saying
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {TESTIMONIALS.map((t) => (
                <div
                  key={t.name}
                  className="bg-gray-50 border border-gray-100 rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <div className="font-semibold text-gray-900 text-sm">
                        {t.name}, {t.age}
                      </div>
                      <div className="text-xs text-gray-400">
                        {t.location} ·{" "}
                        <span className="text-rose-500">{t.track}</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4 italic">
                    &quot;{t.quote}&quot;
                  </p>
                  <div className="inline-block bg-emerald-50 text-emerald-700 text-xs font-semibold px-3 py-1 rounded-full">
                    Earns {t.earnings}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FAQ ───────────────────────────────────────────────────────────── */}
        <section className="py-20 bg-gray-50 border-t border-gray-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <p className="text-xs font-mono text-rose-400 uppercase tracking-widest mb-3">
                Common questions
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900">
                Quick answers
              </h2>
            </div>

            <div className="space-y-3">
              {[
                {
                  q: "How much does it cost to join VelloEarn?",
                  a: "There's a one-time registration fee — no monthly subscriptions, no hidden charges. You pay once to join and earn from your first approved task on any track.",
                },
                {
                  q: "What kinds of tasks are on VelloEarn?",
                  a: "Four tracks: hotel reviews (rate hotels you know), chatting with foreigners (paid conversations), AI training (rate AI responses, label data), and surveys (share opinions on products and brands). Most members run more than one.",
                },
                {
                  q: "Do I need a bank account to receive payments?",
                  a: "No. All earnings are paid directly to your M-Pesa wallet. No bank account, PayPal, or international payment processor is required.",
                },
                {
                  q: "How long does it take to start earning?",
                  a: "Immediately. After signing up, pick a track and start your first task. Hotel reviews verify in about a minute; chat earnings accumulate per message; AI tasks pay per approved submission; surveys pay on completion.",
                },
                {
                  q: "Do I need experience or perfect English?",
                  a: "No. All four tracks are open to anyone with a phone and conversational English. No degrees, no CV, no prior experience required.",
                },
                {
                  q: "Do I need a laptop?",
                  a: "No. Everything runs on a smartphone. A stable internet connection and a M-Pesa-enabled phone number are all you need.",
                },
              ].map((faq, index) => (
                <details
                  key={index}
                  className="group bg-white border border-gray-200 hover:border-rose-200 rounded-2xl transition-colors duration-200"
                >
                  <summary className="flex items-center justify-between cursor-pointer list-none p-6">
                    <span className="font-semibold text-gray-900 text-sm sm:text-base pr-4">
                      {faq.q}
                    </span>
                    <span className="shrink-0 w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 group-open:bg-rose-100 group-open:text-rose-500 transition-all">
                      <svg
                        className="w-4 h-4 transition-transform duration-200 group-open:rotate-45"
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
                  <div className="px-6 pb-6">
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ── FINAL CTA ────────────────────────────────────────────────────── */}
        <section className="py-20 bg-gradient-to-br from-rose-500 to-pink-600 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-72 h-72 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full translate-x-1/3 translate-y-1/3 pointer-events-none" />

          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
            <div className="text-5xl mb-5">🇰🇪</div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
              Ready to start earning on your own terms?
            </h2>
            <p className="text-rose-100 text-lg mb-10 leading-relaxed max-w-xl mx-auto">
              Four tracks, one wallet. Pick what fits your schedule — or run
              them all. Your first M-Pesa payout could be today.
            </p>
            <Link
              href={VELLOEARN_REGISTER_URL}
              className="inline-block bg-white hover:bg-rose-50 text-rose-500 font-bold text-base px-10 py-4 rounded-full shadow-xl transition-all hover:scale-105 active:scale-95"
            >
              Start Earning Now →
            </Link>
            <p className="text-rose-200 text-xs mt-5">
              One-time registration fee · Instant M-Pesa payouts · 61,000+
              active members
            </p>
          </div>
        </section>

        {/* ── NAV LINKS ─────────────────────────────────────────────────────── */}
        <div className="border-t border-gray-100 py-6 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap justify-center gap-5 text-xs text-gray-400">
            <Link href="/" className="hover:text-gray-600 transition-colors">
              ← Home
            </Link>
            <Link
              href="/about"
              className="hover:text-gray-600 transition-colors"
            >
              About
            </Link>
            <Link href="/faq" className="hover:text-gray-600 transition-colors">
              FAQ
            </Link>
            <Link
              href={VELLOEARN_REGISTER_URL}
              className="hover:text-gray-600 transition-colors"
            >
              Start earning
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}

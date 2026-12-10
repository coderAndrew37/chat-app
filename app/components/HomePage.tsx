// app/components/HomePageClient.tsx
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import DiscoveryGateway from "./DiscoveryGateway";
import { FaqAccordion } from "./FaqAccordion";
import ProofOfPayout from "./ProofOfPayout";
import SmartImage from "./SmartImage"; // Ensure this path is correct based on your folder structure
import Testimonials from "./Testimonials";
import { TRACKS } from "./tracks";
import TrainingChannelBanner from "./TrainingChannelBanner";
import VideoTestimonials from "./VideoTestimonials";
import { VELLOEARN_REGISTER_URL } from "@/lib/constants";

// ─── Static content ─────────────────────────────────────────────────────

const FEATURES = [
  {
    icon: "💸",
    title: "Instant M-Pesa payouts",
    body: "Withdraw the moment a task is approved. No monthly payroll cycle, no waiting for payday.",
  },
  {
    icon: "📱",
    title: "Phone-only work",
    body: "No laptop, no office, no commute. Everything runs in your phone's browser.",
  },
  {
    icon: "🪪",
    title: "Free to join",
    body: "No CV, no interview. Pick a track and start earning in under two minutes.",
  },
];

const STEPS = [
  {
    n: "01",
    title: "Pick a track",
    body: "Four tracks, one wallet. Earnings from any track land in the same balance.",
  },
  {
    n: "02",
    title: "Complete tasks",
    body: "Chat, review, train AI, or answer surveys. Every task shows its payout upfront.",
  },
  {
    n: "03",
    title: "Withdraw to M-Pesa",
    body: "Approved tasks hit your balance instantly. Withdraw anytime — no minimum.",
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

const FAQ_ITEMS = [
  {
    question: "Is VelloEarn legit?",
    answer:
      "Yes. We publish every task's payout upfront, never ask for financial data, and payments clear directly to M-Pesa once a task is approved. Our structure matches how legitimate global research and hospitality companies source human feedback — through verified submissions, not investment schemes.",
  },
  {
    question: "How quickly do I actually get paid?",
    answer:
      "Approved tasks land in your wallet instantly. Once you request a withdrawal, mobile-money payments typically clear within 5–30 minutes depending on network traffic. No monthly payroll cycle, no minimum balance.",
  },
  {
    question: "Do I need a laptop or special skills?",
    answer:
      "No. Everything runs in your phone's browser. Chatting, surveys, and hotel reviews need basic English and good judgment. AI training tasks come with a short guide. No coding, no prior experience required.",
  },
  {
    question: "Can I combine multiple tracks?",
    answer:
      "Yes — and most active earners do. Chatting at night, surveys during lunch, hotel reviews on weekend trips, AI tasks in spare minutes. All earnings flow into the same wallet, and you withdraw once.",
  },
  {
    question: "Is there a registration fee?",
    answer:
      "You can explore every track for free. Account activation is required before your first withdrawal — that's the only gate. You never pay for tasks, and we don't charge per-payout fees.",
  },
  {
    question: "How much can I realistically earn?",
    answer:
      "Depends on time and track. Chatting: KES 6,000–28,000/month depending on hours. Hotel reviews: KES 250–800 per approved review. Surveys: KES 80–350 each. AI training: KES 90–200 per task. Most active earners mix tracks and cross KES 20,000/month.",
  },
];

// ─── Page ───────────────────────────────────────────────────────────────

export default function HomePageClient() {
  const [gatewayOpen, setGatewayOpen] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("vello_visited") === "true") return;
    const t = window.setTimeout(() => setGatewayOpen(true), 600);
    return () => window.clearTimeout(t);
  }, []);

  const handleChoice = () => {
    sessionStorage.setItem("vello_visited", "true");
    setGatewayOpen(false);
  };

  return (
    <>
      <DiscoveryGateway isOpen={gatewayOpen} onChoice={handleChoice} />

      <main className="bg-white">
        {/* ── 1. HERO ────────────────────────────────────────────────────── */}
        <section className="relative overflow-hidden bg-gradient-to-br from-rose-50 via-white to-violet-50">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-rose-200/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-violet-200/20 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4 pointer-events-none" />

          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-20 relative">
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
              <div className="text-center lg:text-left">
                <p className="inline-flex items-center gap-2 bg-white border border-gray-100 shadow-sm text-gray-700 text-xs sm:text-sm font-medium px-4 py-1.5 rounded-full mb-6">
                  <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                  Tasks open now · Paid instantly to M-Pesa
                </p>

                <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 leading-[1.05] tracking-tight mb-5">
                  Real work.
                  <br />
                  Real payouts.
                  <br />
                  <span className="text-rose-500">From your phone.</span>
                </h1>

                <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-4 max-w-xl mx-auto lg:mx-0">
                  Chat with foreigners, review hotels, train AI models, or
                  complete surveys. Four tracks, one wallet, and instant M-Pesa
                  payouts — no laptop, no office, no experience needed.
                </p>
                <p className="text-sm text-gray-400 mb-8 max-w-lg mx-auto lg:mx-0">
                  Free to join · No experience needed · Instant M-Pesa
                </p>

                <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start mb-8">
                  <a
                    href="#tracks"
                    className="bg-rose-500 hover:bg-rose-600 text-white font-bold text-base px-8 py-4 rounded-full shadow-lg shadow-rose-200 transition-all hover:scale-105 active:scale-95 text-center"
                  >
                    See all tracks ↓
                  </a>
                  <a
                    href="#how-it-works"
                    className="bg-white hover:bg-gray-50 text-gray-700 font-semibold text-base px-8 py-4 rounded-full border border-gray-200 shadow-sm transition-all hover:scale-105 active:scale-95 text-center"
                  >
                    How it works
                  </a>
                </div>

                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-3 text-xs text-gray-500">
                  {[
                    "Free to join",
                    "Instant M-Pesa",
                    "1,200+ active earners",
                  ].map((t) => (
                    <span key={t} className="inline-flex items-center gap-1.5">
                      <svg
                        className="w-4 h-4 text-emerald-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Image collage */}
              <div className="hidden lg:block relative h-[480px]">
                <div className="absolute top-0 right-0 w-[280px] h-[380px] rounded-3xl overflow-hidden shadow-2xl shadow-rose-200/40 rotate-2">
                  <SmartImage
                    src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=800&fit=crop&q=80"
                    fallback="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=800&fit=crop&q=80"
                    alt="Woman using her phone to earn money online"
                    fill
                    className="object-cover"
                    sizes="280px"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                </div>

                <div className="absolute bottom-0 left-0 w-[240px] h-[280px] rounded-3xl overflow-hidden shadow-2xl shadow-rose-200/40 -rotate-3 border-4 border-white">
                  <SmartImage
                    src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&h=600&fit=crop&q=80"
                    fallback="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&h=600&fit=crop&q=80"
                    alt="Hotel exterior being reviewed"
                    fill
                    className="object-cover"
                    sizes="240px"
                    priority
                  />
                </div>

                <div className="absolute bottom-8 right-4 bg-white rounded-2xl shadow-xl p-4 border border-gray-100 w-[200px]">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                    <span className="text-[10px] font-semibold text-gray-900 uppercase tracking-wider">
                      M-Pesa received
                    </span>
                  </div>
                  <div className="text-2xl font-extrabold text-gray-900">
                    +KES 450
                  </div>
                  <div className="text-[11px] text-gray-400">just now</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 2. FOUR TRACKS ─────────────────────────────────────────────── */}
        <section
          id="tracks"
          className="py-16 sm:py-20 bg-white border-t border-gray-100"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-10 sm:mb-14">
              <span className="text-rose-500 font-semibold text-sm uppercase tracking-wider">
                Pick your track
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-2 mb-3">
                Four tracks. One account.
              </h2>
              <p className="text-gray-500 max-w-lg mx-auto">
                Each pays differently. Mix them or focus on one — every shilling
                lands in the same wallet.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-5 sm:gap-6">
              {TRACKS.map((t) => (
                <Link
                  key={t.key}
                  href={t.href}
                  className={`group flex flex-col rounded-2xl bg-white border border-gray-200 ${t.accentBorder} shadow-sm hover:shadow-xl transition-all p-5 sm:p-6`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className={`grid h-12 w-12 place-items-center rounded-xl text-2xl ${t.accentIconBg}`}
                    >
                      {t.emoji}
                    </div>
                    <span className="rounded-full bg-gray-100 px-2.5 py-1 text-[11px] font-bold text-gray-600">
                      Live
                    </span>
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg mb-1 group-hover:text-rose-600 transition-colors">
                    {t.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed mb-4 flex-1">
                    {t.description}
                  </p>
                  <div className="border-t border-gray-100 pt-3 flex items-center justify-between">
                    <span className={`text-sm font-semibold ${t.accentText}`}>
                      {t.earnings}
                    </span>
                    <span className="text-sm font-semibold text-rose-500 group-hover:underline inline-flex items-center gap-1">
                      Learn more
                      <svg
                        className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <ProofOfPayout />

        {/* ── 3. DO IT FROM ANYWHERE ─────────────────────────────────────── */}
        <section className="py-16 sm:py-20 bg-gray-50 border-t border-gray-100">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-10">
              <span className="text-rose-500 font-semibold text-sm uppercase tracking-wider">
                No office required
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-2 mb-3">
                Work from wherever you are
              </h2>
              <p className="text-gray-500 max-w-xl mx-auto">
                All four tracks run in your phone&apos;s browser. Between
                classes, during your commute, after the kids sleep — whenever
                you have a few minutes.
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-4 sm:gap-5">
              {DO_IT_FROM.map((img) => (
                <Link
                  key={img.caption}
                  href={VELLOEARN_REGISTER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block rounded-2xl overflow-hidden shadow-lg aspect-[3/4] transition-transform hover:scale-[1.02]"
                >
                  <SmartImage
                    src={img.src}
                    fallback={img.fallback}
                    alt={img.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, 300px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <p className="absolute bottom-4 left-4 right-4 text-white text-sm font-semibold group-hover:text-rose-200 transition-colors">
                    {img.caption}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ── 4. HOW IT WORKS ────────────────────────────────────────────── */}
        <section
          id="how-it-works"
          className="py-16 sm:py-20 bg-white border-t border-gray-100"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-10">
              <span className="text-rose-500 font-semibold text-sm uppercase tracking-wider">
                How it works
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-2 mb-3">
                From curious to earning in minutes
              </h2>
              <p className="text-gray-500 max-w-lg mx-auto">
                One wallet. Every completed task — from any track — adds to the
                same balance.
              </p>
            </div>
            <div className="grid sm:grid-cols-3 gap-5">
              {STEPS.map((s) => (
                <div
                  key={s.n}
                  className="bg-gray-50 rounded-2xl p-6 border border-gray-100"
                >
                  <div className="w-10 h-10 rounded-xl bg-rose-500 text-white font-extrabold text-sm flex items-center justify-center mb-3">
                    {s.n}
                  </div>
                  <h3 className="font-bold text-gray-900 text-base mb-1">
                    {s.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {s.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 5. WHY VELLOEARN ───────────────────────────────────────────── */}
        <section className="py-16 sm:py-20 bg-gray-50 border-t border-gray-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-10">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3">
                Why VelloEarn
              </h2>
              <p className="text-gray-500 max-w-lg mx-auto">
                Built for how people actually earn in Kenya — not for Silicon
                Valley productivity gurus.
              </p>
            </div>
            <div className="grid sm:grid-cols-3 gap-5">
              {FEATURES.map((f) => (
                <div
                  key={f.title}
                  className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
                >
                  <div className="text-2xl mb-3">{f.icon}</div>
                  <h3 className="font-bold text-gray-900 text-base mb-2">
                    {f.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {f.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 6. TESTIMONIALS ────────────────────────────────────────────── */}
        <Testimonials />
        <VideoTestimonials />

        {/* ── 7. FAQ ─────────────────────────────────────────────────────── */}
        <section className="py-16 sm:py-20 bg-gray-50 border-t border-gray-100">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-10">
              <span className="text-rose-500 font-semibold text-sm uppercase tracking-wider">
                Straight answers
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-2 mb-3">
                The questions you&apos;re already asking
              </h2>
              <p className="text-gray-500">
                Transparent answers before you sign up — nothing hidden.
              </p>
            </div>
            <FaqAccordion items={FAQ_ITEMS} />
          </div>
        </section>

        {/* ── 8. WHATSAPP CHANNEL ────────────────────────────────────────── */}
        <section className="py-12 sm:py-16 bg-white border-t border-gray-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <TrainingChannelBanner />
          </div>
        </section>

        {/* ── 9. FINAL CTA ───────────────────────────────────────────────── */}
        <section className="relative py-20 overflow-hidden bg-gradient-to-br from-rose-500 to-pink-600">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/10 rounded-full translate-x-1/3 -translate-y-1/2 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/10 rounded-full -translate-x-1/3 translate-y-1/3 pointer-events-none" />

          <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white text-sm font-semibold px-4 py-2 rounded-full mb-6">
              🚀 Tasks open now across Kenya
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight mb-4">
              Pick a track. Start earning this week.
            </h2>

            <p className="text-rose-100 text-lg mb-8 max-w-xl mx-auto">
              Free to join. No experience needed. Every task shows its payout
              upfront — the money hits your M-Pesa as soon as it&apos;s
              approved.
            </p>

            <div className="flex flex-wrap justify-center gap-6 mb-8 text-white/80 text-sm">
              <span>✅ Free to join</span>
              <span>💸 No fees ever</span>
              <span>📱 Phone-only tasks</span>
              <span>⚡ Instant M-Pesa payouts</span>
            </div>

            <Link
              href="/earn/chatting"
              className="inline-block bg-white text-rose-500 hover:bg-rose-50 font-extrabold text-lg sm:text-xl px-10 sm:px-12 py-4 sm:py-5 rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all"
            >
              Start with chatting →
            </Link>

            <p className="text-rose-200/80 text-sm mt-4">
              Or{" "}
              <Link
                href="/earn/hotel-reviews"
                className="underline underline-offset-2 hover:text-white"
              >
                review hotels
              </Link>
              ,{" "}
              <Link
                href="/earn/ai-training"
                className="underline underline-offset-2 hover:text-white"
              >
                train AI
              </Link>
              , or{" "}
              <Link
                href="/earn/surveys"
                className="underline underline-offset-2 hover:text-white"
              >
                take surveys
              </Link>
            </p>
          </div>
        </section>
      </main>
    </>
  );
}

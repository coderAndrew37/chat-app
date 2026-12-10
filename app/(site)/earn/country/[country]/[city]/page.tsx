// app/earn/country/[country]/[city]/page.tsx
import { notFound } from "next/navigation";
import {
  JOB_TYPES,
  LIVE_JOB_TYPES,
  getAllCityParams,
  getMarket,
} from "@/lib/seo/keyword-matrix";
import {
  breadcrumbSchema,
  cityPageMetadata,
  faqSchema,
} from "@/lib/seo/metadata";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Script from "next/script";
import LiveForeignersOnline from "@/app/components/LiveForeignersOnline";
import { VELLOEARN_REGISTER_URL } from "@/lib/constants";

interface PageProps {
  params: Promise<{ country: string; city: string }>;
}

export function generateStaticParams() {
  return getAllCityParams().map(({ market, city }) => ({
    country: market.slug,
    city: city.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const market = getMarket(resolvedParams.country);
  if (!market) return {};

  const city = market.cities.find((c) => c.slug === resolvedParams.city);
  if (!city) return {};

  return cityPageMetadata(market, city);
}

export default async function CityPage({ params }: PageProps) {
  const resolvedParams = await params;

  if (!resolvedParams?.country || !resolvedParams?.city) {
    notFound();
  }

  const market = getMarket(resolvedParams.country);
  if (!market) notFound();

  const city = market.cities.find((c) => c.slug === resolvedParams.city);
  if (!city) notFound();

  const { country, payment, currency, mobileOperator, topEarning, avgEarning } =
    market;
  const liveTracks = LIVE_JOB_TYPES;

  const faqs = [
    {
      question: `What are the best online jobs in ${city.name} right now?`,
      answer: `The top earners in ${city.name} are: 1) Chatting with foreigners, 2) AI training, 3) Paid surveys, and 4) Hotel reviews. Each pays directly to your ${payment}.`,
    },
    {
      question: `Can I do online jobs from ${city.name} without experience?`,
      answer: `Absolutely. VelloEarn provides onboarding and structured tasks. If you have a smartphone and good communication skills, you can start within 24 hours. No experience needed.`,
    },
    {
      question: `How much can I earn in ${city.name}?`,
      answer: `New members typically earn ${avgEarning}/month within their first 30 days. Top performers consistently earn ${topEarning}/month combining multiple tracks.`,
    },
    {
      question: `How do I get paid if I'm in ${city.name}?`,
      answer: `Payouts go directly to your ${payment} number — the same number you use in ${city.name} every day. Most withdrawals complete within 30 minutes.`,
    },
    {
      question: `Is VelloEarn easy to join in ${city.name}?`,
      answer: `Yes! VelloEarn is 100% easy to join. One-time registration fee, no hidden charges, no monthly subscriptions. You earn from your first conversation and withdraw instantly.`,
    },
  ];

  const schemas = [
    breadcrumbSchema([
      { name: "Home", href: "/" },
      {
        name: `Online Jobs in ${country}`,
        href: `/earn/country/${market.slug}`,
      },
      {
        name: `Online Jobs in ${city.name}`,
        href: `/earn/country/${market.slug}/${city.slug}`,
      },
    ]),
    faqSchema(faqs),
  ];

  const chatImage =
    "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&h=600&fit=crop&crop=face&auto=format";
  const aiImage =
    "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&h=600&fit=crop&auto=format";

  return (
    <>
      {schemas.map((schema, i) => (
        <Script
          key={i}
          id={`schema-city-${i}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <main className="bg-gray-50 min-h-screen">
        <nav
          aria-label="breadcrumb"
          className="bg-white border-b border-gray-100 px-4 py-2 text-xs text-gray-400"
        >
          <ol className="flex items-center gap-1 max-w-6xl mx-auto flex-wrap">
            <li>
              <Link href="/" className="hover:text-rose-500">
                Home
              </Link>
            </li>
            <li>/</li>
            <li>
              <Link
                href={`/earn/country/${market.slug}`}
                className="hover:text-rose-500"
              >
                Online Jobs in {country}
              </Link>
            </li>
            <li>/</li>
            <li className="text-gray-600">Online Jobs in {city.name}</li>
          </ol>
        </nav>

        <section className="relative pt-12 pb-16 sm:pt-16 sm:pb-20 overflow-hidden bg-gradient-to-br from-rose-50 via-white to-pink-50">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-rose-200/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />

          <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 bg-rose-100 text-rose-600 text-xs font-bold px-3 py-1.5 rounded-full mb-4 uppercase tracking-wider">
                  🔥 #1 in {city.name}
                </div>

                <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight tracking-tight mb-4">
                  Online Jobs in {city.name} — <br />
                  <span className="text-rose-500">Get Paid {payment}</span>
                </h1>

                <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-4 max-w-lg">
                  Work from home in {city.name}. Complete remote tasks. No
                  experience needed. One-time registration fee to join.{" "}
                  {payment} payouts daily.
                </p>

                <div className="flex flex-wrap gap-6 mb-6">
                  <div>
                    <div className="text-2xl font-extrabold text-gray-900">
                      61K+
                    </div>
                    <div className="text-xs text-gray-400">Active earners</div>
                  </div>
                  <div>
                    <div className="text-2xl font-extrabold text-gray-900">
                      {topEarning}
                    </div>
                    <div className="text-xs text-gray-400">Top earner</div>
                  </div>
                  <div>
                    <div className="text-2xl font-extrabold text-gray-900">
                      One-time fee
                    </div>
                    <div className="text-xs text-gray-400">To join</div>
                  </div>
                  <div>
                    <div className="text-2xl font-extrabold text-gray-900">
                      30 min
                    </div>
                    <div className="text-xs text-gray-400">
                      {payment} payout
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Link
                    href={VELLOEARN_REGISTER_URL}
                    className="bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white font-bold text-base px-8 py-4 rounded-full shadow-lg shadow-rose-200 transition-all hover:scale-105 active:scale-95 text-center"
                  >
                    Start Earning Now →
                  </Link>
                  <Link
                    href="#how-it-works"
                    className="bg-white hover:bg-gray-50 text-gray-600 font-semibold text-base px-8 py-4 rounded-full border border-gray-200 shadow-sm transition-all hover:scale-105 active:scale-95 text-center"
                  >
                    See how it works
                  </Link>
                </div>

                <div className="flex flex-wrap gap-4 mt-6 text-xs text-gray-400">
                  <span>✅ One-time registration fee</span>
                  <span>💸 No ongoing fees</span>
                  <span>📱 Work from your phone</span>
                  <span>🌍 61K+ active earners</span>
                </div>
              </div>

              <div className="relative grid grid-cols-2 gap-3">
                <div className="col-span-2 relative rounded-2xl overflow-hidden h-48 sm:h-56 shadow-xl">
                  <Image
                    src={chatImage}
                    alt={`${city.name} residents chatting online and earning money`}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                    <p className="text-white font-bold text-sm">
                      💬 Chat with foreigners
                    </p>
                    <p className="text-white/70 text-xs">
                      Earn from every conversation
                    </p>
                  </div>
                </div>
                <div className="relative rounded-2xl overflow-hidden h-40 shadow-xl">
                  <Image
                    src={aiImage}
                    alt={`AI training jobs in ${city.name}`}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3">
                    <p className="text-white font-bold text-xs">🤖 Train AI</p>
                    <p className="text-white/60 text-[10px]">Earn per task</p>
                  </div>
                </div>
                <div className="relative rounded-2xl overflow-hidden h-40 bg-gradient-to-br from-rose-500 to-pink-600 flex items-center justify-center shadow-xl">
                  <div className="text-center text-white p-4">
                    <div className="text-3xl font-extrabold">61K+</div>
                    <div className="text-sm text-rose-100">Active earners</div>
                    <div className="text-xs text-rose-200 mt-1">
                      Join them today
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-10">
              <span className="text-rose-500 font-semibold text-sm uppercase tracking-wider">
                Live right now
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-2 mb-3">
                Real people waiting to chat with you
              </h2>
              <p className="text-gray-500 max-w-xl mx-auto">
                These are real users looking for conversation right now. Start
                chatting and earning instantly.
              </p>
            </div>
            <LiveForeignersOnline />
          </div>
        </section>

        {/* ── DYNAMIC 4-TRACK GRID ── */}
        <section id="how-it-works" className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-12">
              <span className="text-rose-500 font-semibold text-sm uppercase tracking-wider">
                Ways to earn
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-2 mb-3">
                The 4 biggest earners in {city.name}
              </h2>
              <p className="text-gray-500 max-w-xl mx-auto">
                Pick a track. Every shilling lands in the same {payment} wallet.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {liveTracks.map((job) => (
                <div
                  key={job.slug}
                  className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-sm relative overflow-hidden flex flex-col justify-between"
                >
                  <div className="relative">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-4xl">{job.icon}</span>
                      <span className="bg-rose-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                        {job.badge}
                      </span>
                    </div>
                    <h3 className="text-xl font-extrabold text-gray-900 mb-2">
                      {job.title}
                    </h3>
                    <p className="text-sm text-gray-600 mb-6">
                      {job.description}
                    </p>
                  </div>

                  <Link
                    href={job.dashboardRoute || VELLOEARN_REGISTER_URL}
                    className="inline-block bg-rose-500 hover:bg-rose-600 text-white font-bold px-6 py-3 rounded-full transition-all hover:scale-105 text-sm w-full text-center"
                  >
                    Start {job.shortTitle} →
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl font-extrabold text-gray-900 mb-2 text-center">
              More {payment} jobs available in {city.name}
            </h2>
            <p className="text-gray-500 text-sm text-center mb-10">
              All positions are remote. All pay to {payment}. All available to{" "}
              {city.name} residents.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {JOB_TYPES.map((job) => (
                <Link
                  key={job.slug}
                  href={`/earn/job/${job.slug}/${market.slug}`}
                  className="group bg-gray-50 hover:bg-rose-50 border border-gray-100 hover:border-rose-200 rounded-2xl p-5 transition-all"
                >
                  <div className="flex items-start gap-3">
                    <span className="text-2xl shrink-0">{job.icon}</span>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-bold text-gray-900 text-sm">
                          {job.title}
                        </h3>
                        <span className="text-[10px] bg-rose-100 text-rose-600 font-semibold px-2 py-0.5 rounded-full">
                          {job.status === "coming-soon"
                            ? "Waitlist"
                            : job.badge}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 leading-relaxed">
                        {job.tagline}
                      </p>
                      <p className="text-xs text-rose-500 font-medium mt-2 group-hover:underline">
                        View {job.shortTitle} jobs →
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
            <h2 className="text-2xl font-extrabold text-gray-900 mb-3">
              Who can apply from {city.name}?
            </h2>
            <p className="text-gray-500 text-sm mb-8">
              Simple requirements. Big results.
            </p>
            <div className="grid sm:grid-cols-2 gap-3 text-left">
              {[
                {
                  icon: "📱",
                  text: `A smartphone (any ${mobileOperator}-compatible phone)`,
                },
                { icon: "💬", text: "Good communication skills in English" },
                {
                  icon: "📶",
                  text: `Stable internet in ${city.name} — Wi-Fi or data`,
                },
                { icon: "🎯", text: "Willingness to complete tasks and earn" },
              ].map((req) => (
                <div
                  key={req.text}
                  className="flex items-center gap-3 bg-white rounded-xl p-4 border border-gray-100 shadow-sm hover:border-rose-200 transition-colors"
                >
                  <span className="text-xl shrink-0">{req.icon}</span>
                  <span className="text-sm text-gray-700">{req.text}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl font-extrabold text-gray-900 mb-8 text-center">
              Questions about online jobs in {city.name}
            </h2>
            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <div
                  key={i}
                  className="bg-gray-50 rounded-2xl border border-gray-100 p-5 hover:shadow-md transition-shadow"
                >
                  <h3 className="font-semibold text-gray-900 text-sm sm:text-base mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative py-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-rose-500 to-pink-600" />
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/10 rounded-full translate-x-1/3 -translate-y-1/2 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/10 rounded-full -translate-x-1/3 translate-y-1/3 pointer-events-none" />

          <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white text-sm font-semibold px-4 py-2 rounded-full mb-6">
              🚀 Join 61,000+ active earners
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight mb-4">
              Your first {payment} payout from {city.name} <br />
              <span className="text-rose-200">could be today.</span>
            </h2>

            <p className="text-rose-100 text-lg mb-8 max-w-xl mx-auto">
              One-time registration fee to join. Complete remote tasks. No
              experience needed. No ongoing fees. Start earning immediately from{" "}
              {city.name}.
            </p>

            <div className="flex flex-wrap justify-center gap-6 mb-8 text-white/80 text-sm">
              <span>✅ One-time registration fee</span>
              <span>💸 No ongoing fees</span>
              <span>📱 Work from your phone</span>
              <span>⚡ Instant {payment} payouts</span>
            </div>

            <Link
              href={VELLOEARN_REGISTER_URL}
              className="inline-block bg-white text-rose-500 hover:bg-rose-50 font-extrabold text-xl px-12 py-5 rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all"
            >
              Start Earning Now →
            </Link>

            <p className="text-rose-200/70 text-sm mt-4">
              No credit card · No payment required · Start earning instantly
            </p>
          </div>
        </section>

        <section className="py-10 bg-gray-50 border-t border-gray-100">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <p className="text-xs text-gray-400 mb-4 font-medium uppercase tracking-wider">
              Other cities in {country}
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {market.cities
                .filter((c) => c.slug !== city.slug)
                .map((c) => (
                  <Link
                    key={c.slug}
                    href={`/earn/country/${market.slug}/${c.slug}`}
                    className="text-sm text-gray-600 bg-white border border-gray-100 px-4 py-2 rounded-full hover:border-rose-200 hover:text-rose-600 transition-all shadow-sm"
                  >
                    Online jobs in {c.name}
                  </Link>
                ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

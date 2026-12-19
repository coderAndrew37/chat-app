import {
  ALL_COUNTRY_SLUGS,
  JOB_TYPES,
  LIVE_JOB_TYPES,
  MARKETS,
  Market,
} from "@/lib/seo/keyword-matrix";
import {
  breadcrumbSchema,
  countryPageMetadata,
  faqSchema,
  jobPostingSchema,
} from "@/lib/seo/metadata";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import Script from "next/script";
import TrainingChannelBanner from "@/app/components/TrainingChannelBanner";
import LiveForeignersOnline from "@/app/components/LiveForeignersOnline";

interface PageProps {
  params: Promise<{ country: string }>;
}

function getMarketData(countrySlug: string): Market | null {
  return MARKETS.find((m) => m.slug === countrySlug) || null;
}

export function generateStaticParams() {
  return ALL_COUNTRY_SLUGS.map((country) => ({ country }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const market = getMarketData(resolvedParams.country);
  if (!market) return {};
  return countryPageMetadata(market);
}

function getMarketFAQs(market: Market) {
  const { country, demonym, payment, avgEarning, topEarning, mobileOperator } =
    market;

  return [
    {
      question: `What are the best ways to earn online in ${country} right now?`,
      answer: `The biggest earners on VelloEarn are: 1) Chatting with foreigners, 2) Chat moderation, 3) Data labelling, 4) Paid surveys, and 5) Hotel reviews. Each pays directly to your ${payment}.`,
    },
    {
      question: `How much can I realistically earn from online jobs in ${country}?`,
      answer: `New members typically earn ${avgEarning}/month within their first 30 days. Top performers consistently earn ${topEarning}/month combining multiple tracks. The more tasks you complete, the more you earn.`,
    },
    {
      question: `How do I get started on VelloEarn in ${country}?`,
      answer: `Create your account from your phone, pick a track, and follow the starter guide. Your earnings clear directly to your ${payment} number. No hidden charges, no monthly subscriptions.`,
    },
    {
      question: `Do I need a laptop to work with VelloEarn in ${country}?`,
      answer: `No. All VelloEarn tasks are optimized for smartphone use. A stable internet connection and a ${payment}-enabled phone number are all you need to start.`,
    },
    {
      question: `How does ${payment} payout work for ${demonym}?`,
      answer: `Earnings accumulate in real-time on your VelloEarn dashboard. When you request a payout, the amount is sent directly to your registered ${payment} number via ${mobileOperator}. Most withdrawals complete within 30 minutes — no bank account required.`,
    },
    {
      question: `Is VelloEarn a legitimate opportunity for ${demonym}?`,
      answer: `Yes. VelloEarn is a verified remote work platform with active members across ${country}. All tasks are legitimate, and all payout channels clear directly to ${payment}.`,
    },
  ];
}

export default async function CountryPage({ params }: PageProps) {
  const resolvedParams = await params;
  if (!resolvedParams?.country) notFound();

  const market = getMarketData(resolvedParams.country);
  if (!market) notFound();

  const { slug, country, demonym, payment, currency, avgEarning, topEarning } =
    market;

  const faqs = getMarketFAQs(market);
  const liveTracks = LIVE_JOB_TYPES;

  const avgNumeric = parseInt(avgEarning.replace(/[^0-9]/g, ""), 10) || 0;
  const topNumeric = parseInt(topEarning.replace(/[^0-9]/g, ""), 10) || 0;

  const schemas = [
    breadcrumbSchema([
      { name: "Home", href: "/" },
      { name: `Online Jobs in ${country}`, href: `/earn/country/${slug}` },
    ]),
    faqSchema(faqs),
    jobPostingSchema({
      title: `Remote Online Jobs in ${country} | VelloEarn`,
      description: `Earn ${avgEarning}/mo by chatting with foreigners, moderating chats, labelling data, taking surveys, and reviewing hotels. Payouts via ${payment}.`,
      country,
      payment,
      minSalary: avgNumeric,
      maxSalary: topNumeric,
      currency,
    }),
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
          id={`schema-${i}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <main className="min-h-screen bg-background-muted">
        <nav
          aria-label="breadcrumb"
          className="border-b border-border-brand bg-background px-4 py-2 text-xs text-foreground-subtle"
        >
          <ol className="mx-auto flex max-w-6xl items-center gap-1">
            <li>
              <Link href="/" className="hover:text-brand">
                Home
              </Link>
            </li>
            <li>/</li>
            <li className="text-foreground-muted">Earn Online in {country}</li>
          </ol>
        </nav>

        <section className="relative overflow-hidden bg-gradient-to-br from-background-muted via-background to-background-muted pb-16 pt-12 sm:pb-20 sm:pt-16">
          <div className="pointer-events-none absolute right-0 top-0 h-[500px] w-[500px] -translate-y-1/2 translate-x-1/3 rounded-full bg-brand-light/40 blur-3xl" />

          <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
              <div>
                <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-brand-light px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-brand">
                  🔥 #1 Earning Method in {country}
                </div>

                <h1 className="font-heading mb-4 text-3xl font-black leading-tight tracking-tight text-foreground sm:text-4xl md:text-5xl">
                  Get paid online. <br />
                  <span className="text-accent">From your phone.</span>
                </h1>

                <p className="mb-4 max-w-lg text-base leading-relaxed text-foreground-muted sm:text-lg">
                  Thousands of {demonym} are already earning by completing
                  remote tasks. {payment} payouts daily.
                </p>

                <div className="mb-6 flex flex-wrap gap-6">
                  <div>
                    <div className="font-heading text-2xl font-black text-foreground">
                      61K+
                    </div>
                    <div className="text-xs text-foreground-subtle">
                      Active earners
                    </div>
                  </div>
                  <div>
                    <div className="font-heading text-2xl font-black text-foreground">
                      {topEarning}
                    </div>
                    <div className="text-xs text-foreground-subtle">
                      Top earner this month
                    </div>
                  </div>
                  <div>
                    <div className="font-heading text-2xl font-black text-foreground">
                      5
                    </div>
                    <div className="text-xs text-foreground-subtle">
                      Tracks available
                    </div>
                  </div>
                  <div>
                    <div className="font-heading text-2xl font-black text-foreground">
                      30 min
                    </div>
                    <div className="text-xs text-foreground-subtle">
                      {payment} payout
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <Link
                    href="/go/chatting-with-foreigners"
                    className="rounded-full bg-cta px-8 py-4 text-center text-base font-extrabold text-white shadow-lg shadow-cta/25 transition-all hover:scale-105 hover:bg-cta-hover active:scale-95"
                  >
                    Start Earning Now →
                  </Link>
                  <Link
                    href="#how-it-works"
                    className="rounded-full border border-border-brand bg-background px-8 py-4 text-center text-base font-bold text-brand shadow-sm transition-all hover:scale-105 hover:bg-brand-light active:scale-95"
                  >
                    See how it works
                  </Link>
                </div>

                <div className="mt-6 flex flex-wrap gap-4 text-xs text-foreground-subtle">
                  <span>✅ Instant {payment} payouts</span>
                  <span>📱 Phone-only tasks</span>
                  <span>🌍 61K+ active earners</span>
                  <span>💸 No monthly fees</span>
                </div>
              </div>

              <div className="relative grid grid-cols-2 gap-3">
                <div className="relative col-span-2 h-48 overflow-hidden rounded-2xl shadow-xl sm:h-56">
                  <Image
                    src={chatImage}
                    alt={`${demonym} chatting online and earning money`}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                    <p className="text-sm font-bold text-white">
                      💬 Chat with foreigners
                    </p>
                    <p className="text-xs text-white/70">
                      Earn from every conversation
                    </p>
                  </div>
                </div>
                <div className="relative h-40 overflow-hidden rounded-2xl shadow-xl">
                  <Image
                    src={aiImage}
                    alt={`Data labelling jobs in ${country}`}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-3">
                    <p className="text-xs font-bold text-white">
                      🤖 Data labelling
                    </p>
                    <p className="text-[10px] text-white/60">
                      Flexible micro-tasks
                    </p>
                  </div>
                </div>
                <div className="relative flex h-40 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-brand-dark to-brand shadow-xl">
                  <div className="p-4 text-center text-white">
                    <div className="font-heading text-3xl font-black">61K+</div>
                    <div className="text-sm text-brand-light">
                      Active earners
                    </div>
                    <div className="mt-1 text-xs text-brand-light/70">
                      Join them today
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <LiveForeignersOnline />
        <TrainingChannelBanner />

        {/* ── 5-TRACK GRID ── */}
        <section id="how-it-works" className="bg-background py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-12 text-center">
              <span className="text-sm font-extrabold uppercase tracking-widest text-brand">
                Ways to earn
              </span>
              <h2 className="font-heading mb-3 mt-2 text-3xl font-black text-foreground sm:text-4xl">
                The 5 biggest earners in {country}
              </h2>
              <p className="mx-auto max-w-xl text-foreground-muted">
                Pick a track. Every shilling lands in the same {payment} wallet.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              {liveTracks.map((job) => (
                <div
                  key={job.slug}
                  className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border-brand bg-background-muted p-6 shadow-sm sm:p-8"
                >
                  <div className="relative">
                    <div className="mb-4 flex items-center gap-3">
                      <span className="text-4xl">{job.icon}</span>
                      <span className="rounded-full bg-brand px-3 py-1 text-xs font-bold text-white">
                        {job.badge}
                      </span>
                    </div>
                    <h3 className="font-heading mb-2 text-xl font-black text-foreground">
                      {job.title}
                    </h3>
                    <p className="mb-6 text-sm text-foreground-muted">
                      {job.description}
                    </p>
                  </div>

                  <Link
                    href={job.dashboardRoute || "/tracks"}
                    className="inline-block w-full rounded-full bg-cta px-6 py-3 text-center text-sm font-bold text-white transition-all hover:scale-105 hover:bg-cta-hover"
                  >
                    Start {job.shortTitle} →
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-background-muted py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <div className="mb-12 text-center">
              <span className="text-sm font-extrabold uppercase tracking-widest text-brand">
                3 simple steps
              </span>
              <h2 className="font-heading mb-3 mt-2 text-3xl font-black text-foreground sm:text-4xl">
                Start earning today — it&apos;s that easy
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {[
                {
                  icon: "📝",
                  title: "Sign up",
                  description:
                    "Create your account in 2 minutes. No CV, no interview.",
                },
                {
                  icon: "💬",
                  title: "Start earning",
                  description:
                    "Choose a track, complete tasks, and watch your balance grow.",
                },
                {
                  icon: "💸",
                  title: `Withdraw to ${payment}`,
                  description: `Your earnings accumulate instantly. Withdraw to ${payment} anytime.`,
                },
              ].map((step, i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-border-brand bg-background p-6 text-center shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-brand-light">
                    <span className="text-3xl">{step.icon}</span>
                  </div>
                  <div className="font-mono mb-1 text-sm text-brand">
                    Step {i + 1}
                  </div>
                  <h3 className="font-heading mb-2 text-lg font-bold text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-sm text-foreground-muted">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-background py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <h2 className="font-heading mb-2 text-center text-2xl font-black text-foreground sm:text-3xl">
              More ways to earn in {country}
            </h2>
            <p className="mb-10 text-center text-foreground-muted">
              Choose one or combine multiple. All pay directly to {payment}.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              {JOB_TYPES.map((job) => (
                <Link
                  key={job.slug}
                  href={
                    job.status === "live"
                      ? job.dashboardRoute || "/tracks"
                      : "/tracks"
                  }
                  className="group rounded-2xl border border-border-brand bg-background-muted p-5 transition-all hover:border-brand/40"
                >
                  <div className="flex items-start gap-3">
                    <span className="shrink-0 text-2xl">{job.icon}</span>
                    <div>
                      <div className="mb-1 flex items-center gap-2">
                        <h3 className="text-sm font-bold text-foreground">
                          {job.title}
                        </h3>
                        <span className="rounded-full bg-brand-light px-2 py-0.5 text-[10px] font-semibold text-brand">
                          {job.status === "coming-soon"
                            ? "Waitlist"
                            : job.badge}
                        </span>
                      </div>
                      <p className="text-xs leading-relaxed text-foreground-muted">
                        {job.tagline}
                      </p>
                      <p className="mt-2 text-xs font-medium text-brand group-hover:underline">
                        Learn more →
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-background-muted py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <h2 className="font-heading mb-8 text-center text-2xl font-black text-foreground">
              Why {demonym} choose VelloEarn
            </h2>
            <div className="grid gap-5 sm:grid-cols-3">
              {[
                {
                  icon: "✅",
                  title: "Easy to start",
                  body: "Create your account in two minutes and start your first task straight away.",
                },
                {
                  icon: "📱",
                  title: "Work from your phone",
                  body: "Everything is designed for smartphone use. No laptop required.",
                },
                {
                  icon: "💸",
                  title: `Instant ${payment} payouts`,
                  body: `Earnings go straight to your ${payment} number. Most withdrawals complete in under 30 minutes.`,
                },
                {
                  icon: "🌍",
                  title: "Chat with real people",
                  body: "Real conversations with people from USA, UK and Europe.",
                },
                {
                  icon: "🤖",
                  title: "Multiple earning tracks",
                  body: "Chat, moderate, label data, take surveys, or review hotels — all under one account.",
                },
                {
                  icon: "🏆",
                  title: "Thriving community",
                  body: `Join thousands of ${demonym} earning money online. You're not alone.`,
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="rounded-2xl border border-border-brand bg-background p-5 transition-colors hover:border-brand/40"
                >
                  <div className="mb-2 text-2xl">{card.icon}</div>
                  <h3 className="mb-1 text-sm font-bold text-foreground">
                    {card.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-foreground-muted">
                    {card.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-background py-16">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <h2 className="font-heading mb-8 text-center text-2xl font-black text-foreground">
              Questions? We&apos;ve got answers.
            </h2>
            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-border-brand bg-background-muted p-5 shadow-sm transition-shadow hover:shadow-md"
                >
                  <h3 className="mb-2 text-sm font-semibold text-foreground sm:text-base">
                    {faq.question}
                  </h3>
                  <p className="text-sm leading-relaxed text-foreground-muted">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-gradient-to-br from-brand-dark to-brand py-20">
          <div className="pointer-events-none absolute right-0 top-0 h-[500px] w-[500px] translate-x-1/3 -translate-y-1/2 rounded-full bg-white/10" />
          <div className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 -translate-x-1/3 translate-y-1/3 rounded-full bg-white/10" />

          <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 text-sm font-semibold text-white backdrop-blur-sm">
              🚀 Thousands of {demonym} already earning
            </div>

            <h2 className="font-heading mb-4 text-3xl font-black leading-tight text-white sm:text-4xl md:text-5xl">
              Your first {payment} payout could be <br />
              <span className="text-accent">today.</span>
            </h2>

            <p className="mx-auto mb-8 max-w-xl text-lg text-brand-light/90">
              Choose a track. Complete real tasks. Withdraw to {payment} when
              approved.
            </p>

            <div className="mb-8 flex flex-wrap justify-center gap-6 text-sm text-brand-light/80">
              <span>📱 Work from your phone</span>
              <span>⚡ Instant {payment} payouts</span>
              <span>🌍 61K+ active earners</span>
            </div>

            <Link
              href="/go/chatting-with-foreigners"
              className="inline-block rounded-full bg-cta px-12 py-5 text-xl font-extrabold text-white shadow-2xl transition-all hover:scale-105 hover:bg-cta-hover active:scale-95"
            >
              Start Earning Now →
            </Link>
          </div>
        </section>

        <section className="border-t border-border-brand bg-background-muted py-10">
          <div className="mx-auto max-w-3xl px-4 text-center">
            <p className="mb-4 text-xs font-medium uppercase tracking-wider text-foreground-subtle">
              Also available in
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {MARKETS.filter((m) => m.slug !== slug).map((m) => (
                <Link
                  key={m.slug}
                  href={`/earn/country/${m.slug}`}
                  className="rounded-full border border-border-brand bg-background px-4 py-2 text-sm text-foreground-muted shadow-sm transition-all hover:border-brand/40 hover:text-brand"
                >
                  Earn in {m.country} →
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

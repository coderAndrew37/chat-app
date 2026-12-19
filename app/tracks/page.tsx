import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  CheckCircle2,
  Clock,
  HeartHandshake,
  Lock,
  MessageCircle,
  Play,
  ShieldCheck,
  Smartphone,
  Star,
  Users,
  Wallet,
  Zap,
} from "lucide-react";
import TrainingChannelBanner from "@/app/components/TrainingChannelBanner";
import LiveForeignersOnline from "@/app/components/LiveForeignersOnline";

export const metadata: Metadata = {
  title: "VelloEarn — Get Paid to Chat with Foreigners",
  description:
    "Choose your VelloEarn account, pay once via M-Pesa, and start chatting, labelling or moderating from your phone.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false },
  },
};

const CHECKOUT_BASE =
  process.env.NEXT_PUBLIC_CHECKOUT_BASE_URL ?? "https://www.lipwahub.site";

const ACCOUNTS = [
  {
    id: "data-labelling",
    slug: "data-labelling-account",
    name: "Data Labelling",
    price: 150,
    badge: "Lowest Entry",
    payout: "KES 600 – 1,500 / wk",
    pitch: "Tag images & text for AI. Simple, steady tasks.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    features: [
      "Instant account access",
      "Beginner task guide included",
      "Works on phone browser",
      "M-Pesa withdrawals",
    ],
    preferred: false,
  },
  {
    id: "chatting",
    slug: "chatting-with-foreigners",
    name: "Chatting with Foreigners",
    price: 200,
    badge: "Most Popular · Easiest Start",
    payout: "KES 900 – 2,500 / wk",
    pitch: "Reply to messages from real people abroad and get paid per chat.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
    features: [
      "Instant account access",
      "Starter reply scripts included",
      "No laptop or experience needed",
      "Fast M-Pesa withdrawals",
      "80% of beginners start here",
    ],
    preferred: true,
  },
  {
    id: "moderation",
    slug: "chat-moderation-account",
    name: "Chat Moderation",
    price: 250,
    badge: "Highest Payout",
    payout: "KES 1,500 – 3,500 / wk",
    pitch: "Review chats, flag bad behaviour, and keep communities safe.",
    image:
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=800&q=80",
    features: [
      "Premium moderation account access",
      "Rules & escalation cheat-sheet",
      "Priority onboarding",
      "Highest daily task limit",
    ],
    preferred: false,
  },
] as const;

const TESTIMONIALS = [
  {
    initials: "KO",
    name: "Kelvin O.",
    meta: "Nairobi",
    amount: "KES 1,350 last week",
    quote: "Cleared my first withdrawal in 9 days. M-Pesa hits in seconds.",
    color: "bg-teal-700",
  },
  {
    initials: "AN",
    name: "Amina N.",
    meta: "Mombasa",
    amount: "KES 8,800 this month",
    quote:
      "Best side hustle I've ever had. Foreigners are kind and respectful.",
    color: "bg-rose-600",
  },
  {
    initials: "WM",
    name: "Wanjiku M.",
    meta: "Nakuru",
    amount: "KES 4,200 this week",
    quote: "M-Pesa withdrawal came through in 14 seconds. Wild.",
    color: "bg-emerald-600",
  },
  {
    initials: "KD",
    name: "Kevin D.",
    meta: "Kisumu",
    amount: "KES 11,500 this month",
    quote: "I quit my night job. VelloEarn pays better for my time.",
    color: "bg-purple-700",
  },
];

const FAQS = [
  {
    q: "How much can I earn on VelloEarn?",
    a: "Earnings depend on your chosen account, activity and consistency. Chatting with Foreigners typically pays per message or hourly session; Moderation and Data Labelling pay per approved task. Earnings are not guaranteed.",
  },
  {
    q: "Is VelloEarn a get-rich-quick scheme?",
    a: "No. VelloEarn gives you access to legitimate remote-work tasks and real foreigner chat queues. You are paid for actual approved work and conversations.",
  },
  {
    q: "Is VelloEarn legit?",
    a: "Yes. We charge a one-time account unlock fee via M-Pesa on LipwaHub, show transparent pricing, and support withdrawals directly to M-Pesa.",
  },
  {
    q: "Do I need experience or a laptop?",
    a: "No. Every account works on a modern smartphone. You receive starter scripts/guidelines immediately after unlocking.",
  },
  {
    q: "How do withdrawals work?",
    a: "Approved earnings are cashed out to your M-Pesa number. Once you hit the minimum threshold, withdrawals are processed quickly.",
  },
  {
    q: "Why do I pay to unlock an account?",
    a: "The one-time fee (KES 150, 200 or 250) covers account verification, queue onboarding, and training guides. It is not a monthly subscription.",
  },
];

export default function VelloEarnLandingPage() {
  return (
    <div className="min-h-screen bg-[#f3fbf8] font-sans text-slate-900">
      {/* Top Live Strip */}
      <div className="border-b border-teal-900/10 bg-white/80 px-4 py-2 text-xs backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-teal-900">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-teal-700 text-[11px] font-black text-white">
              V
            </span>
            <span>
              Vello<span className="text-emerald-500">Earn</span>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-semibold text-emerald-700 sm:inline-flex">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
              1,659 online
            </span>
            <a
              href="#accounts"
              className="rounded-full bg-[#ff5a4e] px-3.5 py-1 text-xs font-extrabold text-white shadow-sm transition hover:bg-[#e6483c]"
            >
              Start Earning
            </a>
          </div>
        </div>
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden pt-10 pb-12 sm:pt-16">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-white px-3 py-1 text-[11px] font-bold text-teal-800 shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            For members across Africa
          </span>

          <h1 className="font-heading mt-4 text-3xl font-black leading-[1.1] tracking-tight text-slate-900 sm:text-5xl">
            Get Paid to Chat with{" "}
            <span className="text-emerald-500">Lonely Foreigners</span>
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Learn how VelloEarn works, unlock your account below, and start
            earning from your phone. Earnings depend on your activity — no
            income is guaranteed.
          </p>

          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#accounts"
              className="inline-flex items-center gap-2 rounded-full bg-[#ff5a4e] px-7 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-[#ff5a4e]/25 transition hover:bg-[#e6483c]"
            >
              START CHAT & EARN <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#live-profiles"
              className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white px-6 py-3.5 text-sm font-bold text-teal-900 hover:bg-teal-50"
            >
              See live profiles
            </a>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-slate-500">
            <span className="flex items-center gap-1">
              <Check className="h-3.5 w-3.5 text-emerald-500" /> M-Pesa & mobile
              money
            </span>
            <span className="flex items-center gap-1">
              <Check className="h-3.5 w-3.5 text-emerald-500" /> 24/7 support
            </span>
            <span className="flex items-center gap-1">
              <Check className="h-3.5 w-3.5 text-emerald-500" /> No experience
              needed
            </span>
          </div>
        </div>
      </section>

      {/* Reusable WhatsApp Training Channel Banner */}
      <section className="mx-auto max-w-4xl px-4 pb-6">
        <TrainingChannelBanner />
      </section>

      {/* Live Payout Toast */}
      <div className="mx-auto mb-10 max-w-4xl px-4">
        <div className="flex items-center justify-between rounded-full border border-teal-100 bg-white px-4 py-2 text-xs shadow-sm">
          <span className="flex items-center gap-2 truncate text-slate-600">
            <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-500 text-[10px] font-bold text-white">
              ✓
            </span>
            <span className="truncate">
              <strong>Eric from Nairobi</strong> withdrew{" "}
              <span className="font-bold text-emerald-600">KES 8,700</span> via
              M-Pesa just now
            </span>
          </span>
          <span className="hidden shrink-0 font-semibold text-emerald-600 sm:inline">
            live
          </span>
        </div>
      </div>

      {/* Discover / Value Prop */}
      <section className="mx-auto max-w-4xl px-4 pb-12">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-2xl font-black text-slate-900 sm:text-3xl">
            Discover Real Opportunities to Earn by Chatting
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            VelloEarn is a pay-to-chat and remote task platform for members in
            Kenya and across Africa. Whether you are in Accra, Lagos or Kampala,
            unlock an account and start from your phone.
          </p>
        </div>

        <div className="mx-auto mt-6 grid max-w-2xl gap-2 text-sm font-medium text-slate-700 sm:grid-cols-2">
          {[
            "Chat at your own pace",
            "Earn from qualifying chats & tasks",
            "Request withdrawals to M-Pesa, MoMo, PayPal or bank",
            "No experience needed — just be friendly and engaging",
          ].map((line) => (
            <div
              key={line}
              className="flex items-center gap-2 rounded-xl border border-teal-100 bg-white px-3.5 py-2.5"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
              <span>{line}</span>
            </div>
          ))}
        </div>

        <p className="mx-auto mt-5 max-w-2xl text-center text-xs text-slate-500">
          VelloEarn is not a get-rich-quick scheme. Results depend on your
          skills, consistency and activity, and no income is guaranteed.
        </p>
      </section>

      {/* 3-ACCOUNT TIERS — CORE SELL */}
      <section id="accounts" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-widest text-teal-700">
              Choose your account
            </p>
            <h2 className="font-heading mt-2 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
              Pick a track. Pay once. Start today.
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              One-time M-Pesa unlock. Instant access guide. No monthly fees.
            </p>
          </div>

          <div className="mt-12 grid items-center gap-6 lg:grid-cols-3 lg:gap-5">
            {ACCOUNTS.map((account) => {
              const url = `${CHECKOUT_BASE}/signup?product=${account.slug}`;
              const preferred = account.preferred;

              return (
                <div
                  key={account.id}
                  className={`relative flex flex-col overflow-hidden rounded-3xl bg-white transition-all ${
                    preferred
                      ? "order-first border-2 border-teal-600 shadow-2xl shadow-teal-900/15 lg:order-none lg:-my-4 lg:scale-[1.04]"
                      : "border border-slate-200 shadow-sm hover:border-teal-200 hover:shadow-md"
                  }`}
                >
                  <div
                    className={`px-4 py-1.5 text-center text-[11px] font-extrabold uppercase tracking-wider ${
                      preferred
                        ? "bg-teal-700 text-white"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {account.badge}
                  </div>

                  <div className="relative h-44 w-full overflow-hidden bg-slate-100">
                    <img
                      src={account.image}
                      alt={account.name}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-3 rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
                      {account.payout}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-heading text-xl font-extrabold text-slate-900">
                      {account.name}
                    </h3>

                    <div className="mt-2 flex items-baseline gap-1.5">
                      <span className="font-heading text-3xl font-black text-slate-900">
                        KES {account.price}
                      </span>
                      <span className="text-xs font-medium text-slate-500">
                        one-time unlock
                      </span>
                    </div>

                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {account.pitch}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-4 text-sm">
                      {account.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-slate-700"
                        >
                          <Check
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              preferred ? "text-teal-600" : "text-emerald-600"
                            }`}
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 pt-2">
                      <a
                        href={url}
                        className={`flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-extrabold transition ${
                          preferred
                            ? "bg-[#ff5a4e] text-white shadow-lg shadow-[#ff5a4e]/25 hover:bg-[#e6483c]"
                            : "bg-teal-800 text-white hover:bg-teal-900"
                        }`}
                      >
                        <Lock className="h-4 w-4" />
                        Unlock for KES {account.price}{" "}
                        <ArrowRight className="h-4 w-4" />
                      </a>
                      <p className="mt-2 text-center text-[11px] text-slate-400">
                        Pay with M-Pesa · Instant account guide
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* LIVE FOREIGNERS ONLINE (Reusable Component) */}
      <div id="live-profiles">
        <LiveForeignersOnline />
      </div>

      {/* Earnings Ticker Strip */}
      <div className="border-y border-teal-100 bg-white py-3 text-xs text-emerald-700">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-x-5 gap-y-1 px-4 font-medium">
          <span>
            <strong>Akosua</strong> just earned{" "}
            <span className="font-bold">$0.90</span>
          </span>
          <span>·</span>
          <span>
            <strong>Sipho</strong> just earned{" "}
            <span className="font-bold">$2.12</span>
          </span>
          <span>·</span>
          <span>
            <strong>Lerato</strong> just earned{" "}
            <span className="font-bold">$9.84</span>
          </span>
          <span>·</span>
          <span>
            <strong>Akinyi</strong> just earned{" "}
            <span className="font-bold">$6.58</span>
          </span>
          <span>·</span>
          <span>
            <strong>Kofi</strong> just earned{" "}
            <span className="font-bold">$5.00</span>
          </span>
        </div>
      </div>

      {/* How VelloEarn Works + Stats */}
      <section className="py-16">
        <div className="mx-auto max-w-5xl px-4">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-2xl font-black text-slate-900 sm:text-3xl">
              How VelloEarn Works — Simple &amp; Transparent
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Choose your account, unlock via M-Pesa, and follow the starter
              guide. Earnings come from qualifying chats and tasks shown inside
              your account.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              {
                step: "1. Unlock",
                desc: "Pick your account (KES 150, 200 or 250) and complete one-time M-Pesa payment.",
              },
              {
                step: "2. Chat / Work",
                desc: "Chat respectfully or complete tasks from your phone. Qualifying activity adds to your balance.",
              },
              {
                step: "3. Withdraw",
                desc: "Request a withdrawal to M-Pesa, MoMo, PayPal or bank once you hit the minimum.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-teal-100 bg-white p-6 shadow-sm"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-teal-50 text-teal-700 font-bold">
                  ✓
                </span>
                <h3 className="font-heading mt-4 text-base font-bold text-slate-900">
                  {item.step}
                </h3>
                <p className="mt-1 text-sm text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Stats Bar */}
          <div className="mt-10 grid grid-cols-2 gap-3 rounded-2xl bg-gradient-to-r from-[#0b4f4a] to-[#0f766e] p-6 text-white shadow-xl sm:grid-cols-4">
            {[
              { val: "80,453", label: "USERS" },
              { val: "$1,285,303", label: "PAID OUT" },
              { val: "1,765", label: "ONLINE NOW" },
              { val: "4.9★", label: "RATING" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-heading text-2xl font-black sm:text-3xl">
                  {stat.val}
                </p>
                <p className="mt-1 text-[11px] font-semibold tracking-wider text-teal-100/80">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* YouTube Guide Placeholder */}
      <section className="bg-white py-14">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="font-heading text-xl font-black text-slate-900">
            YouTube Guide
          </h2>
          <div className="mt-4 aspect-video w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-teal-900 via-teal-800 to-emerald-800 p-6 text-center text-white">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-white/20 backdrop-blur">
                <Play className="h-6 w-6 fill-white text-white" />
              </span>
              <p className="font-heading text-lg font-bold">
                How to Unlock &amp; Start on VelloEarn
              </p>
              <p className="max-w-sm text-xs text-white/75">
                Replace this block with your YouTube iframe embed ID when ready.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What Members Can Expect */}
      <section className="py-14">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="font-heading text-2xl font-black text-slate-900">
            What Members Can Expect
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Built for members in Kenya and across Africa who want flexible,
            phone-based remote work.
          </p>

          <div className="mt-6 rounded-2xl border border-teal-100 bg-white p-6 shadow-sm">
            <p className="font-bold text-slate-900">
              What VelloEarn accounts offer:
            </p>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              <li className="flex items-center gap-2">
                <Wallet className="h-4 w-4 text-emerald-600" /> Withdrawal
                requests to M-Pesa and other methods
              </li>
              <li className="flex items-center gap-2">
                <HeartHandshake className="h-4 w-4 text-emerald-600" />{" "}
                Respectful conversations &amp; clear rules
              </li>
              <li className="flex items-center gap-2">
                <Smartphone className="h-4 w-4 text-emerald-600" /> 24/7 support
                when you need help
              </li>
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-emerald-600" /> Flexible hours —
                work whenever you are free
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-4">
          <div className="text-center">
            <h2 className="font-heading text-2xl font-black text-slate-900 sm:text-3xl">
              Real members. Real money.
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              What our top earners have to say.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className={`grid h-10 w-10 place-items-center rounded-full font-bold text-white ${t.color}`}
                    >
                      {t.initials}
                    </span>
                    <div>
                      <p className="flex items-center gap-1 font-bold text-slate-900">
                        {t.name}{" "}
                        <BadgeCheck className="h-4 w-4 text-emerald-500" />
                      </p>
                      <p className="text-xs text-slate-500">{t.meta}</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">
                    {t.amount}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate-700">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="mx-auto max-w-4xl px-4 py-12">
        <div className="rounded-3xl bg-gradient-to-br from-[#0b4f4a] to-[#0f766e] px-6 py-12 text-center text-white shadow-xl">
          <h2 className="font-heading text-2xl font-black sm:text-3xl">
            Ready to get started?
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-teal-100/85">
            Choose your account and unlock your starter guide via M-Pesa today.
          </p>
          <a
            href={`${CHECKOUT_BASE}/signup?product=chatting-with-foreigners`}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#ff5a4e] px-7 py-3.5 text-sm font-extrabold text-white shadow-lg transition hover:bg-[#e6483c]"
          >
            CREATE YOUR CHATTING ACCOUNT — KES 200{" "}
            <ArrowRight className="h-4 w-4" />
          </a>
          <p className="mt-3 text-[11px] text-teal-100/70">
            Secure sign-up · M-Pesa and mobile money · Earnings not guaranteed
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="font-heading text-2xl font-black text-slate-900 sm:text-3xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Everything you need to know before unlocking your account.
          </p>

          <div className="mt-6 space-y-3">
            {FAQS.map((item) => (
              <details
                key={item.q}
                className="group rounded-xl border border-slate-200 bg-white p-4 [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="flex cursor-pointer items-center justify-between font-bold text-slate-900">
                  {item.q}
                  <span className="text-teal-700 transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-8 text-xs text-slate-500">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 sm:flex-row">
          <div className="flex items-center gap-2">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-teal-700 text-[10px] font-black text-white">
              V
            </span>
            <span className="font-bold text-slate-900">
              Vello<span className="text-emerald-500">Earn</span>
            </span>
            <span>· velloearn.co.ke</span>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link href="/terms" className="hover:text-slate-900">
              Terms
            </Link>
            <Link href="/privacy" className="hover:text-slate-900">
              Privacy
            </Link>
            <Link href="/refund" className="hover:text-slate-900">
              Refunds
            </Link>
            <Link href="/contact" className="hover:text-slate-900">
              Contact
            </Link>
          </div>
          <p>© {new Date().getFullYear()} VelloEarn. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

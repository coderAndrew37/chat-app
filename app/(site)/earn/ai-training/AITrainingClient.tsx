"use client";

import { ArrowRight, Lock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import LiveAITraining from "@/app/components/LiveAITraining";

// ─── Accordion ───────────────────────────────────────────────────────────────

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

// ─── Types & data ────────────────────────────────────────────────────────────

interface AITask {
  id: string;
  client: string;
  category: string;
  title: string;
  description: string;
  payPerTask: number;
  estMinutes: number;
  difficulty: "Beginner" | "Intermediate" | "Language";
  urgency: "Open" | "Urgent" | "High demand" | "New" | "Premium" | "Consistent";
  thumbnail: string;
}

interface LocalizationConfig {
  countryName: string;
  currency: string;
  wallet: string;
  fxFromKES: number;
  heroSubText: string;
  legitimacyNote: string;
  payoutRailsDetail: string;
  howItWorks: { title: string; body: string }[];
  earningsTiers: { label: string; range: string; note: string }[];
  objections: { q: string; a: string }[];
}

const THUMBS = {
  rate: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=250&fit=crop&q=80",
  label:
    "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=400&h=250&fit=crop&q=80",
  chat: "https://images.unsplash.com/photo-1587560699334-cc4ff634909a?w=400&h=250&fit=crop&q=80",
  lang: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=400&h=250&fit=crop&q=80",
  mod: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&h=250&fit=crop&q=80",
  verify:
    "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400&h=250&fit=crop&q=80",
};

const BASE_TASKS: AITask[] = [
  {
    id: "rate-english",
    client: "Global AI Lab",
    category: "Response rating",
    title: "Rate AI answers for accuracy",
    description:
      "Read an AI-generated answer and score it on accuracy, helpfulness and naturalness against a rubric.",
    payPerTask: 120,
    estMinutes: 4,
    difficulty: "Beginner",
    urgency: "Urgent",
    thumbnail: THUMBS.rate,
  },
  {
    id: "label-image",
    client: "Vision Research",
    category: "Data labelling",
    title: "Image classification labels",
    description:
      "Tag images with object categories and attributes. Clear instructions, simple interface.",
    payPerTask: 150,
    estMinutes: 5,
    difficulty: "Beginner",
    urgency: "High demand",
    thumbnail: THUMBS.label,
  },
  {
    id: "chatbot-train",
    client: "Tech Startup",
    category: "Conversational training",
    title: "Probe a chatbot's responses",
    description:
      "Chat with a model using normal questions. Flag inconsistencies, note weak spots.",
    payPerTask: 100,
    estMinutes: 6,
    difficulty: "Beginner",
    urgency: "New",
    thumbnail: THUMBS.chat,
  },
  {
    id: "swahili-rewrite",
    client: "Language AI",
    category: "Local language",
    title: "Rewrite outputs in Swahili",
    description:
      "When an AI response sounds unnatural in Swahili, rewrite it the way a native speaker would actually say it.",
    payPerTask: 200,
    estMinutes: 8,
    difficulty: "Language",
    urgency: "Premium",
    thumbnail: THUMBS.lang,
  },
  {
    id: "content-mod",
    client: "Social Platform",
    category: "Content moderation",
    title: "Flag policy-violating content",
    description:
      "Review user-generated content against a policy playbook. Tag violations, escalate edge cases.",
    payPerTask: 90,
    estMinutes: 3,
    difficulty: "Beginner",
    urgency: "Consistent",
    thumbnail: THUMBS.mod,
  },
  {
    id: "academic-verify",
    client: "EdTech",
    category: "Verification",
    title: "Verify academic answer correctness",
    description:
      "Verify factual accuracy of a model's answer against source documents.",
    payPerTask: 180,
    estMinutes: 8,
    difficulty: "Intermediate",
    urgency: "Open",
    thumbnail: THUMBS.verify,
  },
];

const LANGUAGE_TASK: Record<"kenya" | "uganda" | "ghana", Partial<AITask>> = {
  kenya: {
    client: "Language AI",
    title: "Rewrite outputs in Swahili",
    description:
      "Correct unnatural Swahili phrasing in AI outputs. Match native tone, idioms, and local speech patterns.",
    payPerTask: 200,
    urgency: "Premium",
  },
  uganda: {
    client: "Language AI",
    title: "Rewrite outputs in Luganda",
    description:
      "Correct unnatural Luganda phrasing in AI outputs. Match native tone, idioms, and local speech patterns.",
    payPerTask: 180,
    urgency: "Premium",
  },
  ghana: {
    client: "Language AI",
    title: "Rewrite outputs in Twi",
    description:
      "Correct unnatural Twi phrasing in AI outputs. Match native tone, idioms, and local speech patterns.",
    payPerTask: 160,
    urgency: "Premium",
  },
};

const GEO_CONTENT: Record<"kenya" | "uganda" | "ghana", LocalizationConfig> = {
  kenya: {
    countryName: "Kenya",
    currency: "KES",
    wallet: "M-Pesa",
    fxFromKES: 1,
    heroSubText: "Instant M-Pesa payouts · No experience needed",
    legitimacyNote:
      "Kenya's fast-growing digital economy and high English proficiency make Kenyan contributors prime candidates for training global AI models. All you need is a stable connection (Safaricom, Airtel, or Telkom) and a modern browser — no coding required.",
    payoutRailsDetail:
      "M-Pesa alongside standard bank transfers, converting cleanly into KES",
    howItWorks: [
      {
        title: "1. Create your account",
        body: "Sign up from your phone and verify it — no CV, no interview.",
      },
      {
        title: "2. Complete the starter module",
        body: "A short guided module (under an hour) walks through rating, rewriting, and labelling.",
      },
      {
        title: "3. Pick tasks from the queue",
        body: "Live queue: rate AI answers, rewrite weak ones, label content, or probe a model. 3–10 min per task.",
      },
      {
        title: "4. Quality review loop",
        body: "A sample of your work is checked against guidelines. Feedback helps recalibrate — a learning loop, not a one-strike system.",
      },
      {
        title: "5. Withdraw to M-Pesa",
        body: "Approved tasks hit your balance instantly. Withdraw on your schedule.",
      },
    ],
    earningsTiers: [
      {
        label: "Casual (5–10 tasks/day)",
        range: "KES 4,000 – 9,000",
        note: "/ month",
      },
      {
        label: "Active (20–30 tasks/day)",
        range: "KES 14,000 – 22,000",
        note: "/ month",
      },
      {
        label: "Active + team commissions",
        range: "KES 28,000 – 50,000+",
        note: "/ month",
      },
    ],
    objections: [
      {
        q: "Is data labelling available in Kenya?",
        a: "Yes — 100% available across Nairobi, Mombasa, Kisumu, and every county in between. No VPN required.",
      },
      {
        q: "How do data labelling jobs work from home in Kenya?",
        a: "Fully remote and flexible around UoN or JKUAT classes, or other freelance work. Tasks run on laptop or smartphone with low-data modes for Safaricom, Airtel, or Telkom.",
      },
      {
        q: "How do I get paid in KES?",
        a: "Once onboarded, earnings withdraw instantly to M-Pesa in Kenyan Shillings.",
      },
      {
        q: "This sounds too good to be true — how do I know it's not a scam?",
        a: "Fair question. We publish real payout amounts, keep everything clearly stated upfront, and our task structure matches how legitimate global AI companies actually source human feedback — through verified micro-tasks, not investment schemes.",
      },
      {
        q: "Do I need a degree or prior tech experience?",
        a: "No. Read carefully, think clearly, write plain English. Most contributors have no AI background — your everyday judgment is the actual skill.",
      },
      {
        q: "Can I do this alongside school or a full-time job?",
        a: "Yes. No fixed shifts — tasks sit in the queue and you complete them whenever you have time.",
      },
    ],
  },
  uganda: {
    countryName: "Uganda",
    currency: "UGX",
    wallet: "MTN MoMo & Airtel Money",
    fxFromKES: 28,
    heroSubText:
      "Easy to join · Instant Mobile Money payouts · No experience needed",
    legitimacyNote:
      "Uganda's expanding digital transformation and strong English education make Ugandan contributors well-positioned to train AI models. All you need is a reliable connection (MTN or Airtel) and a standard browser.",
    payoutRailsDetail:
      "MTN Mobile Money and Airtel Money alongside standard bank transfers, converting cleanly into UGX",
    howItWorks: [
      {
        title: "1. Create your account",
        body: "Sign up from your phone and verify it — no CV, no interview.",
      },
      {
        title: "2. Complete the starter module",
        body: "A short guided module covers rating, rewriting, and labelling before you touch live tasks.",
      },
      {
        title: "3. Pick tasks from the queue",
        body: "Live queue: rate AI answers, rewrite weak ones, label content, or probe a model. 3–10 min per task.",
      },
      {
        title: "4. Quality review loop",
        body: "Samples of your work are checked against guidelines. Feedback helps recalibrate.",
      },
      {
        title: "5. Withdraw to Mobile Money",
        body: "Approved tasks hit your balance instantly. Withdraw to MTN or Airtel on your schedule.",
      },
    ],
    earningsTiers: [
      {
        label: "Casual (5–10 tasks/day)",
        range: "UGX 120,000 – 270,000",
        note: "/ month",
      },
      {
        label: "Active (20–30 tasks/day)",
        range: "UGX 420,000 – 660,000",
        note: "/ month",
      },
      {
        label: "Active + team commissions",
        range: "UGX 840,000 – 1,500,000+",
        note: "/ month",
      },
    ],
    objections: [
      {
        q: "Is data labelling available in Uganda?",
        a: "Fully available across Kampala, Mbarara, Gulu, and the rest of the country. No VPN needed.",
      },
      {
        q: "How do data labelling jobs work from home in Uganda?",
        a: "Fully remote and flexible around Makerere or MUBS lectures. Low-data modes for MTN and Airtel networks.",
      },
      {
        q: "How do I get paid in UGX?",
        a: "Earnings withdraw instantly to MTN MoMo or Airtel Money in UGX.",
      },
      {
        q: "This sounds too good to be true — how do I know it's not a scam?",
        a: "Fair question. Real payouts, clear structure, verified micro-task work — not personal data requests or investment schemes.",
      },
      {
        q: "Do I need a degree or prior tech experience?",
        a: "No. Read carefully and respond in clear English. No programming background needed.",
      },
      {
        q: "Can I do this alongside school or a full-time job?",
        a: "Yes. No fixed shifts — tasks sit in the queue and you complete them when you have time.",
      },
    ],
  },
  ghana: {
    countryName: "Ghana",
    currency: "GHS",
    wallet: "MTN MoMo & Telecel Cash",
    fxFromKES: 0.11,
    heroSubText:
      "Easy to join · Instant Mobile Money payouts · No experience needed",
    legitimacyNote:
      "Ghana's digital transformation, reliable fintech, and high English fluency make Ghanaian students and young professionals premier candidates for training AI. All you need is a smartphone or laptop and an active MTN, Telecel, or AT connection.",
    payoutRailsDetail:
      "MTN Mobile Money and Telecel Cash alongside direct local bank routing, converting cleanly into GHS",
    howItWorks: [
      {
        title: "1. Create your account",
        body: "Sign up from your phone and verify it — no CV, no interview.",
      },
      {
        title: "2. Complete the starter module",
        body: "A guided module (under an hour) explains text rating and content labelling.",
      },
      {
        title: "3. Pick tasks from the queue",
        body: "Live queue: score AI accuracy, rewrite unnatural outputs, or stress-test response boundaries. 2–5 min per task.",
      },
      {
        title: "4. Quality review loop",
        body: "Samples checked against guidelines. If output drifts, you get feedback to realign.",
      },
      {
        title: "5. Withdraw to Mobile Money",
        body: "Approved tasks hit your balance instantly. Withdraw to MoMo or Telecel Cash on your own schedule.",
      },
    ],
    earningsTiers: [
      {
        label: "Casual (5–10 tasks/day)",
        range: "GHS 500 – 1,100",
        note: "/ month",
      },
      {
        label: "Active (20–30 tasks/day)",
        range: "GHS 1,800 – 2,800",
        note: "/ month",
      },
      {
        label: "Active + team commissions",
        range: "GHS 3,500 – 6,000+",
        note: "/ month",
      },
    ],
    objections: [
      {
        q: "Is data labelling available in Ghana?",
        a: "100% available across Accra, Kumasi, Tamale, Cape Coast, and all regions. No VPN required.",
      },
      {
        q: "How do data labelling jobs work from home in Ghana?",
        a: "Work from home or campus — flexible around UG Legon or KNUST classes. Low-data modes conserve MTN or Telecel bundles.",
      },
      {
        q: "How do I get paid in GHS?",
        a: "Withdraw earnings to MTN MoMo or Telecel Cash in GHS.",
      },
      {
        q: "This sounds too good to be true — how do I know it's not a scam?",
        a: "Fair question. Transparent structure, real earner data, verified micro-tasks — never tracking private keys or demanding investment tiers.",
      },
      {
        q: "Do I need a degree or prior tech experience?",
        a: "No degree or software experience needed. The core skill is comprehension and clear English responses.",
      },
      {
        q: "Can I do this alongside school or a full-time job?",
        a: "Absolutely. No mandatory shifts — task queue runs 24/7.",
      },
    ],
  },
};

function formatPayout(kes: number, geo: LocalizationConfig): string {
  const local = kes * geo.fxFromKES;
  if (geo.currency === "KES") return `KES ${Math.round(local)}`;
  if (geo.currency === "UGX")
    return `UGX ${Math.round(local).toLocaleString()}`;
  return `GHS ${Math.round(local)}`;
}

const URGENCY_STYLES: Record<AITask["urgency"], string> = {
  Urgent: "bg-rose-100 text-rose-700",
  "High demand": "bg-amber-100 text-amber-700",
  New: "bg-sky-100 text-sky-700",
  Consistent: "bg-accent-light text-accent",
  Premium: "bg-violet-100 text-violet-700",
  Open: "bg-background-muted text-foreground-muted",
};

const DIFFICULTY_STYLES: Record<AITask["difficulty"], string> = {
  Beginner: "text-accent",
  Intermediate: "text-sky-600",
  Language: "text-violet-600",
};

// ─── Task card ───────────────────────────────────────────────────────────────

function TaskCard({ task, geo }: { task: AITask; geo: LocalizationConfig }) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-border-brand bg-background transition-all hover:border-brand/40 hover:shadow-xl">
      <div className="relative h-36 overflow-hidden bg-brand-light">
        <Image
          src={task.thumbnail}
          alt={`${task.category} — ${task.title}`}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        <span className="absolute left-2.5 top-2.5 rounded-full bg-black/50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
          {task.category}
        </span>
        <span
          className={`absolute right-2.5 top-2.5 rounded-full px-2 py-0.5 text-[10px] font-semibold ${URGENCY_STYLES[task.urgency]}`}
        >
          {task.urgency}
        </span>
        <div className="absolute bottom-2.5 left-2.5 rounded-md bg-background/95 px-2 py-1 shadow-sm backdrop-blur-sm">
          <div className="text-[9px] font-medium leading-none text-foreground-subtle">
            Payout
          </div>
          <div className="text-sm font-extrabold leading-tight text-accent">
            {formatPayout(task.payPerTask, geo)}
            <span className="text-[9px] font-normal text-foreground-subtle">
              {" "}
              /task
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="mb-1 text-sm font-bold leading-snug text-foreground transition-colors group-hover:text-brand">
          {task.title}
        </h3>
        <p className="mb-2 text-[11px] text-foreground-subtle">{task.client}</p>
        <p className="mb-3 line-clamp-2 flex-1 text-xs leading-relaxed text-foreground-muted">
          {task.description}
        </p>
        <div className="mb-3 flex items-center justify-between border-t border-border-brand pt-3 text-[11px]">
          <span className="inline-flex items-center gap-1 text-foreground-subtle">
            <svg
              className="h-3 w-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            ~{task.estMinutes} min
          </span>
          <span
            className={`font-semibold ${DIFFICULTY_STYLES[task.difficulty]}`}
          >
            {task.difficulty}
          </span>
        </div>
        <Link
          href="/go/data-labelling-account"
          className="block rounded-lg bg-brand py-2.5 text-center text-xs font-bold text-white transition-colors hover:bg-brand-hover"
        >
          Start this task
        </Link>
      </div>
    </div>
  );
}

// ─── Reviewer avatars ────────────────────────────────────────────────────────

function ReviewerAvatars() {
  const faces = [
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face&q=80",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face&q=80",
    "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=80&h=80&fit=crop&crop=face&q=80",
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face&q=80",
    "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop&crop=face&q=80",
  ];
  return (
    <div className="flex items-center gap-3">
      <div className="flex -space-x-2">
        {faces.map((src, i) => (
          <div
            key={i}
            className="relative h-9 w-9 overflow-hidden rounded-full border-2 border-background bg-brand-light"
          >
            <Image
              src={src}
              alt={`Contributor ${i + 1}`}
              fill
              className="object-cover"
              sizes="36px"
            />
          </div>
        ))}
      </div>
      <div className="text-xs">
        <div className="font-semibold text-foreground">1,200+ contributors</div>
        <div className="text-foreground-subtle">active this week</div>
      </div>
    </div>
  );
}

// ─── Main ────────────────────────────────────────────────────────────────────

interface AITrainingClientProps {
  countryTarget: "kenya" | "uganda" | "ghana";
}

export default function AITrainingClient({
  countryTarget,
}: AITrainingClientProps) {
  const geo = GEO_CONTENT[countryTarget];
  const tasks = BASE_TASKS.map((t) =>
    t.id === "swahili-rewrite" ? { ...t, ...LANGUAGE_TASK[countryTarget] } : t,
  );

  return (
    <main className="min-h-screen bg-background-muted">
      {/* ── 1. HERO ──────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background-muted via-background to-background-muted pb-16 pt-12 sm:pb-20 sm:pt-20">
        <div className="pointer-events-none absolute right-0 top-0 h-[500px] w-[500px] -translate-y-1/2 translate-x-1/3 rounded-full bg-brand-light/40 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-96 w-96 -translate-x-1/4 translate-y-1/3 rounded-full bg-accent-light/50 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <Link
                href="/"
                className="mb-6 inline-flex items-center gap-1.5 text-sm text-foreground-subtle transition hover:text-foreground"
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
                🤖 Data Labelling · Train AI
              </div>

              <h1 className="font-heading mb-5 text-3xl font-black leading-tight tracking-tight text-foreground sm:text-4xl md:text-5xl">
                Train AI models —{" "}
                <span className="text-accent">from your phone.</span>
              </h1>

              <p className="mb-3 text-base leading-relaxed text-foreground-muted sm:text-lg">
                AI systems learn from human feedback. Your judgment is the raw
                material. Pick a task, complete it, get paid.
              </p>

              <p className="mb-8 text-sm text-foreground-subtle">
                {geo.heroSubText} · {geo.wallet}
              </p>

              <div className="mb-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/go/data-labelling-account"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-cta px-8 py-4 text-base font-extrabold text-white shadow-lg shadow-cta/25 transition-all hover:scale-105 hover:bg-cta-hover active:scale-95"
                >
                  Browse open tasks <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="#tasks"
                  className="inline-flex items-center justify-center rounded-full border border-border-brand bg-background px-8 py-4 text-base font-bold text-brand shadow-sm transition-all hover:scale-105 hover:bg-brand-light active:scale-95"
                >
                  See tasks below ↓
                </a>
              </div>

              <ReviewerAvatars />
            </div>

            {/* Live AI tasks panel */}
            <div className="relative hidden lg:block">
              <LiveAITraining />
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. TASK CARDS ────────────────────────────────────────────────── */}
      <section
        id="tasks"
        className="border-t border-border-brand bg-background py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-2 text-xs font-extrabold uppercase tracking-widest text-brand">
                Live in {geo.countryName}
              </p>
              <h2 className="font-heading text-2xl font-black tracking-tight text-foreground sm:text-3xl">
                Open AI tasks
              </h2>
              <p className="mt-2 max-w-xl text-sm text-foreground-muted">
                Each listing shows the exact client, payout, and time
                commitment. Pick one that fits your style.
              </p>
            </div>
            <div className="shrink-0 text-sm text-foreground-muted">
              <span className="font-semibold text-foreground">
                {tasks.length}
              </span>{" "}
              open roles
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {tasks.map((task) => (
              <TaskCard key={task.id} task={task} geo={geo} />
            ))}
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-3 text-xs text-foreground-subtle sm:flex-row">
            <p>
              Payouts shown are per completed task. Quality approval required.
            </p>
            <Link
              href="/go/data-labelling-account"
              className="font-semibold text-brand hover:underline"
            >
              See all open tasks →
            </Link>
          </div>
        </div>
      </section>

      {/* ── 3. HOW IT WORKS ──────────────────────────────────────────────── */}
      <section className="border-t border-border-brand bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="mb-12">
            <p className="mb-2 text-xs font-extrabold uppercase tracking-widest text-brand">
              From application to payout
            </p>
            <h2 className="font-heading text-2xl font-black tracking-tight text-foreground sm:text-3xl">
              How it actually works, step by step
            </h2>
          </div>
          <div className="space-y-4">
            {geo.howItWorks.map((step, i) => (
              <div
                key={step.title}
                className="flex items-start gap-5 rounded-2xl border border-border-brand bg-background-muted p-6"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand text-sm font-extrabold text-white">
                  {i + 1}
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
              href="/go/data-labelling-account"
              className="inline-block rounded-full bg-cta px-10 py-4 text-base font-extrabold text-white shadow-lg shadow-cta/25 transition-all hover:scale-105 hover:bg-cta-hover active:scale-95"
            >
              Browse open tasks →
            </Link>
          </div>
        </div>
      </section>

      {/* ── 4. DEEP CONTEXT ──────────────────────────────────────────────── */}
      <section className="border-t border-border-brand bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <h2 className="font-heading mb-5 text-2xl font-black text-foreground sm:text-3xl">
                Why global AI companies hire remote contributors in{" "}
                {geo.countryName}
              </h2>
              <p className="mb-4 leading-relaxed text-foreground-muted">
                AI models like ChatGPT, Claude, and specialized regional engines
                don&apos;t inherently understand local context, dialects, or
                cultural nuance. To make these systems useful for regional
                users, tech companies rely on{" "}
                <strong className="text-foreground">
                  RLHF (Reinforcement Learning from Human Feedback)
                </strong>
                .
              </p>
              <p className="mb-6 leading-relaxed text-foreground-muted">
                By joining VelloEarn&apos;s data labelling community, you become
                an essential link in that loop — verifying generated content,
                correcting broken logic, and tagging colloquial data strings
                drawn from everyday {geo.countryName} usage.
              </p>

              <h3 className="mb-2 text-base font-bold text-foreground">
                Does data labelling work in {geo.countryName}?
              </h3>
              <p className="mb-4 text-sm leading-relaxed text-foreground-muted">
                {geo.legitimacyNote}
              </p>

              <div className="flex items-center gap-2 text-xs font-semibold text-brand">
                <Lock className="h-4 w-4" />
                Payouts withdraw through {geo.payoutRailsDetail}
              </div>
            </div>

            <div className="relative h-[420px] overflow-hidden rounded-3xl shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&h=800&fit=crop&q=80"
                alt="Remote workers collaborating on AI training tasks"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/60 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5">
                <div className="rounded-2xl bg-background/95 p-4 backdrop-blur-sm">
                  <div className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-accent">
                    Contributor average
                  </div>
                  <div className="font-heading text-xl font-extrabold text-foreground">
                    {formatPayout(340, geo)}
                    <span className="text-xs font-normal text-foreground-muted">
                      {" "}
                      /day
                    </span>
                  </div>
                  <div className="mt-0.5 text-[11px] text-foreground-subtle">
                    at 20–30 tasks/day
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. EARNINGS ──────────────────────────────────────────────────── */}
      <section className="border-t border-border-brand bg-background-muted py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="mb-10">
            <p className="mb-2 text-xs font-extrabold uppercase tracking-widest text-brand">
              Earning potential
            </p>
            <h2 className="font-heading text-2xl font-black tracking-tight text-foreground sm:text-3xl">
              Real numbers. No fluff.
            </h2>
            <p className="mt-2 max-w-xl text-sm text-foreground-muted">
              Based on actual contributor output in {geo.currency}. What you
              make depends on how many tasks you complete.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {geo.earningsTiers.map((tier, i) => (
              <div
                key={i}
                className={`rounded-2xl border p-6 text-center ${
                  i === 2
                    ? "border-brand bg-gradient-to-br from-brand-dark to-brand text-white shadow-xl shadow-brand/25"
                    : "border-border-brand bg-background"
                }`}
              >
                <p
                  className={`mb-3 text-xs font-semibold uppercase tracking-wider ${
                    i === 2 ? "text-brand-light" : "text-foreground-subtle"
                  }`}
                >
                  {tier.label}
                </p>
                <p
                  className={`font-heading mb-1 text-2xl font-black ${
                    i === 2 ? "text-white" : "text-foreground"
                  }`}
                >
                  {tier.range}
                </p>
                <p
                  className={`text-xs ${i === 2 ? "text-brand-light/80" : "text-foreground-subtle"}`}
                >
                  {tier.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. FAQ ───────────────────────────────────────────────────────── */}
      <section className="border-t border-border-brand bg-background-muted py-16 sm:py-20">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <div className="mb-10">
            <p className="mb-2 text-xs font-extrabold uppercase tracking-widest text-brand">
              Real talk
            </p>
            <h2 className="font-heading text-2xl font-black tracking-tight text-foreground sm:text-3xl">
              Common questions
            </h2>
          </div>
          <div className="space-y-4">
            {geo.objections.map((o, i) => (
              <ObjAccordion key={i} q={o.q} a={o.a} />
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/tracks"
              className="inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline"
            >
              Explore other tracks →
            </Link>
          </div>
        </div>
      </section>

      {/* ── 7. CROSS-FUNNEL BRIDGE ───────────────────────────────────────── */}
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
                icon: "📋",
                title: "Paid Surveys",
                desc: "Short consumer surveys. Quickest cashout.",
                href: "/go/surveys-account",
                tag: "Quickest",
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

      {/* ── 8. FINAL CTA ─────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden py-16 sm:py-20">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1600&h=600&fit=crop&q=80"
            alt="Team of remote AI task contributors"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-brand-dark/95 to-brand/90" />
        </div>

        <div className="relative z-10 mx-auto max-w-xl px-4 text-center sm:px-6">
          <h2 className="font-heading mb-4 text-3xl font-black text-white sm:text-4xl">
            Pick a task. Start earning this week.
          </h2>
          <p className="mb-8 leading-relaxed text-brand-light/90">
            Easy to start. No experience needed. Your first completed task could
            be your first payout.
          </p>
          <Link
            href="/go/data-labelling-account"
            className="inline-block rounded-full bg-cta px-10 py-4 text-base font-extrabold text-white shadow-xl transition-all hover:scale-105 hover:bg-cta-hover active:scale-95"
          >
            Browse open tasks →
          </Link>
          <p className="mt-4 text-xs text-brand-light/70">
            Instant {geo.wallet} payouts · No experience needed
          </p>
        </div>
      </section>
    </main>
  );
}

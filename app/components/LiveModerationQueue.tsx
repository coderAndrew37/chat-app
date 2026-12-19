"use client";

import {
  AlertTriangle,
  Clock,
  MessageSquare,
  ShieldAlert,
  ShieldCheck,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const CHECKOUT_BASE =
  process.env.NEXT_PUBLIC_CHECKOUT_BASE_URL ?? "https://www.lipwahub.site";
const MOD_CHECKOUT_URL = `${CHECKOUT_BASE}/signup?product=chat-moderation-account`;

type Severity = "Low" | "Medium" | "High";

type ModCase = {
  id: string;
  caseId: string;
  country: string;
  flag: string;
  category: string;
  severity: Severity;
  snippet: string;
  rule: string;
  payout: string;
  timeAgo: string;
  context: string[];
  action: string;
  userAvatar: string;
};

const unsplash = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=120&h=120&q=80`;

const CASES: ModCase[] = [
  {
    id: "1",
    caseId: "MOD-4812",
    country: "Kenya",
    flag: "🇰🇪",
    category: "Spam & Links",
    severity: "Medium",
    snippet: "“Send KES 500 to this number to double your payout fast!!”",
    rule: "No financial scams or off-platform payment links.",
    payout: "$0.30 / case",
    timeAgo: "just now",
    context: [
      "User A: Hey how is the chat going?",
      "User B: Send KES 500 to this number to double your payout fast!!",
      "User A: Is this legit?",
    ],
    action: "Remove message, warn sender",
    userAvatar: unsplash("photo-1507003211169-0a1dd7228f2d"),
  },
  {
    id: "2",
    caseId: "MOD-4813",
    country: "USA",
    flag: "🇺🇸",
    category: "Harassment",
    severity: "High",
    snippet: "“You are useless, stop messaging me or I will find you.”",
    rule: "Zero tolerance for threats or personal abuse.",
    payout: "$0.35 / case",
    timeAgo: "1 min ago",
    context: [
      "User C: Sorry I missed your message earlier.",
      "User D: You are useless, stop messaging me or I will find you.",
    ],
    action: "Delete message, suspend sender",
    userAvatar: unsplash("photo-1500648767791-00dcc994a43e"),
  },
  {
    id: "3",
    caseId: "MOD-4814",
    country: "UK",
    flag: "🇬🇧",
    category: "Off-platform request",
    severity: "Medium",
    snippet: "“Move to WhatsApp and I will send you money directly.”",
    rule: "All chats and payments must stay on the platform.",
    payout: "$0.25 / case",
    timeAgo: "2 min ago",
    context: [
      "User E: Can we talk outside the app?",
      "User F: Move to WhatsApp and I will send you money directly.",
    ],
    action: "Flag message, remind both users of rules",
    userAvatar: unsplash("photo-1494790108377-be9c29b29330"),
  },
  {
    id: "4",
    caseId: "MOD-4815",
    country: "Germany",
    flag: "🇩🇪",
    category: "Explicit content",
    severity: "High",
    snippet: "“Unsent explicit image request.”",
    rule: "No nudity, sexual requests or adult links.",
    payout: "$0.40 / case",
    timeAgo: "3 min ago",
    context: [
      "User G: Send me photos without clothes.",
      "User H: Please stop.",
    ],
    action: "Remove message, strike account",
    userAvatar: unsplash("photo-1534528741775-53994a69daeb"),
  },
  {
    id: "5",
    caseId: "MOD-4816",
    country: "Kenya",
    flag: "🇰🇪",
    category: "Impersonation",
    severity: "Medium",
    snippet: "“I am the VelloEarn support admin, send your M-Pesa PIN.”",
    rule: "Staff never ask for PINs or passwords.",
    payout: "$0.30 / case",
    timeAgo: "4 min ago",
    context: [
      "User I: I am the VelloEarn support admin, send your M-Pesa PIN.",
      "User J: Why do you need my PIN?",
    ],
    action: "Ban sender, alert trust & safety",
    userAvatar: unsplash("photo-1506794778202-cad84cf45f1d"),
  },
  {
    id: "6",
    caseId: "MOD-4817",
    country: "Australia",
    flag: "🇦🇺",
    category: "Hate speech",
    severity: "High",
    snippet: "“Flagged derogatory comment against a nationality.”",
    rule: "No hate speech based on nationality, tribe or religion.",
    payout: "$0.40 / case",
    timeAgo: "5 min ago",
    context: ["User K: [derogatory comment]", "User L: Reported."],
    action: "Remove message, suspend sender",
    userAvatar: unsplash("photo-1517841905240-472988babdf9"),
  },
  {
    id: "7",
    caseId: "MOD-4818",
    country: "Canada",
    flag: "🇨🇦",
    category: "Romance bait",
    severity: "Low",
    snippet: "“Copy-pasted love message sent to 12 profiles.”",
    rule: "No mass spam or copy-pasted scam scripts.",
    payout: "$0.20 / case",
    timeAgo: "6 min ago",
    context: ["User M: My love, send me a gift card so I can visit you."],
    action: "Warn sender",
    userAvatar: unsplash("photo-1527980965255-d3b416303d12"),
  },
  {
    id: "8",
    caseId: "MOD-4819",
    country: "Tanzania",
    flag: "🇹🇿",
    category: "Policy check",
    severity: "Low",
    snippet: "“User asked to swap contact details politely.”",
    rule: "Politely remind of platform-only communication.",
    payout: "$0.20 / case",
    timeAgo: "7 min ago",
    context: ["User N: Can I get your email to stay in touch?"],
    action: "Send standard reminder",
    userAvatar: unsplash("photo-1544005313-94ddf0286df2"),
  },
  {
    id: "9",
    caseId: "MOD-4820",
    country: "France",
    flag: "🇫🇷",
    category: "Spam & Links",
    severity: "Medium",
    snippet: "“Crypto investment link posted in 4 chats.”",
    rule: "No external investment or crypto links.",
    payout: "$0.25 / case",
    timeAgo: "8 min ago",
    context: ["User O: Earn 300% daily profit with this crypto link."],
    action: "Remove message, warn sender",
    userAvatar: unsplash("photo-1535713875002-d1d0cf377fde"),
  },
];

const MAX_REVIEWING = 4;
const MIN_DURATION_MS = 1400;
const MAX_DURATION_MS = 3000;
const TICK_MS = 250;

const severityStyle: Record<Severity, string> = {
  Low: "border-slate-200 bg-slate-50 text-slate-600",
  Medium: "border-amber-200 bg-amber-50 text-amber-700",
  High: "border-rose-200 bg-rose-50 text-rose-700",
};

const severityDot: Record<Severity, string> = {
  Low: "bg-slate-400",
  Medium: "bg-amber-500",
  High: "bg-rose-500",
};

export default function LiveModerationQueue() {
  const [paused, setPaused] = useState(false);
  const [reviewingIds, setReviewingIds] = useState<Set<string>>(new Set());
  const [resolvedCount, setResolvedCount] = useState(342);
  const reviewingRef = useRef<Set<string>>(new Set());
  const expiryMap = useRef<Map<string, number>>(new Map());
  const [selectedCase, setSelectedCase] = useState<ModCase | null>(null);

  // Keep ref synced with state
  useEffect(() => {
    reviewingRef.current = reviewingIds;
  }, [reviewingIds]);

  // Seed random active cases only after mount (avoids hydration mismatch)
  useEffect(() => {
    const seeded = new Set<string>();
    const shuffled = [...CASES].sort(() => Math.random() - 0.5);
    for (let i = 0; i < 3; i++) seeded.add(shuffled[i].id);
    const now = Date.now();
    seeded.forEach((id) =>
      expiryMap.current.set(
        id,
        now +
          MIN_DURATION_MS +
          Math.random() * (MAX_DURATION_MS - MIN_DURATION_MS),
      ),
    );
    reviewingRef.current = seeded;
    setReviewingIds(seeded);
  }, []);

  useEffect(() => {
    if (paused) return;

    const interval = setInterval(() => {
      const now = Date.now();
      const current = reviewingRef.current;
      const next = new Set(current);
      let removed = 0;

      for (const id of next) {
        const exp = expiryMap.current.get(id);
        if (exp && exp <= now) {
          next.delete(id);
          expiryMap.current.delete(id);
          removed++;
        }
      }

      const available = CASES.filter((c) => !next.has(c.id));
      const slots = MAX_REVIEWING - next.size;
      if (slots > 0 && available.length > 0 && Math.random() < 0.68) {
        const shuffled = [...available].sort(() => Math.random() - 0.5);
        const pick = shuffled[0];
        next.add(pick.id);
        expiryMap.current.set(
          pick.id,
          now +
            MIN_DURATION_MS +
            Math.random() * (MAX_DURATION_MS - MIN_DURATION_MS),
        );
      }

      if (removed > 0) setResolvedCount((c) => c + removed);
      reviewingRef.current = next;
      setReviewingIds(next);
    }, TICK_MS);

    return () => clearInterval(interval);
  }, [paused]);

  return (
    <section className="bg-white px-4 py-14">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-teal-700" />
              <h2 className="font-heading text-xl font-black text-slate-900 sm:text-2xl">
                Live Moderation Queue
              </h2>
              <span className="inline-flex items-center gap-1 rounded-full border border-rose-200 bg-rose-50 px-2 py-0.5 text-[10px] font-bold text-rose-700">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-rose-500" />
                LIVE
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Real-time flagged chat cases waiting for a moderator. Open a case
              to see the rule, then unlock your account to start.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-700 sm:inline-flex">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
              {resolvedCount} reviewed today
            </span>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="rounded-full border border-teal-200 bg-white px-3 py-1 text-xs font-semibold text-teal-800 hover:bg-teal-50"
            >
              {paused ? "Resume queue" : "Pause queue"}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CASES.map((item) => (
            <CaseCard
              key={item.id}
              item={item}
              isReviewing={!paused && reviewingIds.has(item.id)}
              onOpenModal={() => setSelectedCase(item)}
            />
          ))}
        </div>

        <div className="mt-8 text-center">
          <a
            href={MOD_CHECKOUT_URL}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-teal-700 underline decoration-teal-300 underline-offset-4 hover:text-teal-900"
          >
            👉 +142 flagged cases waiting — unlock account to moderate
          </a>
        </div>
      </div>

      {selectedCase && (
        <CaseModal item={selectedCase} onClose={() => setSelectedCase(null)} />
      )}
    </section>
  );
}

function CaseCard({
  item,
  isReviewing,
  onOpenModal,
}: {
  item: ModCase;
  isReviewing: boolean;
  onOpenModal: () => void;
}) {
  return (
    <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-teal-100 bg-white p-4 shadow-sm transition hover:shadow-md">
      {isReviewing && (
        <div className="absolute inset-x-0 bottom-0 h-0.5 animate-pulse bg-teal-500" />
      )}

      <div>
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="relative shrink-0">
              <img
                src={item.userAvatar}
                alt=""
                className="h-10 w-10 rounded-full object-cover"
              />
              <span
                className={`absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white ${severityDot[item.severity]}`}
              />
              {isReviewing && (
                <span className="absolute -top-1 -right-1 h-2.5 w-2.5 animate-ping rounded-full bg-teal-500" />
              )}
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                <span>{item.flag}</span>
                <span>{item.caseId}</span>
              </div>
              <p className="text-[11px] text-slate-400">
                {item.country} · {item.category}
              </p>
            </div>
          </div>

          <span
            className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-bold ${severityStyle[item.severity]} ${
              isReviewing && item.severity === "High" ? "animate-pulse" : ""
            }`}
          >
            {item.severity}
          </span>
        </div>

        <div className="mt-3 rounded-xl border border-slate-100 bg-slate-50 p-3">
          <p className="text-xs font-medium leading-relaxed text-slate-700">
            {item.snippet}
          </p>
        </div>

        <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {item.timeAgo}
          </span>
          <span className="font-bold text-emerald-700">{item.payout}</span>
        </div>

        {isReviewing && (
          <div className="mt-2 flex items-center gap-1 text-[11px] font-semibold text-teal-700">
            <MessageSquare className="h-3 w-3" />
            Moderator reviewing
            <span className="ml-0.5 flex items-center gap-0.5">
              <span className="h-1 w-1 animate-bounce rounded-full bg-teal-500 [animation-delay:-0.3s]" />
              <span className="h-1 w-1 animate-bounce rounded-full bg-teal-500 [animation-delay:-0.15s]" />
              <span className="h-1 w-1 animate-bounce rounded-full bg-teal-500" />
            </span>
          </div>
        )}
      </div>

      <div className="mt-3 flex items-center gap-2">
        <a
          href={MOD_CHECKOUT_URL}
          className="flex-1 rounded-full bg-teal-700 py-2 text-center text-xs font-bold text-white transition hover:bg-teal-800"
        >
          Start Moderating
        </a>
        <button
          type="button"
          onClick={onOpenModal}
          className="flex-1 rounded-full border border-slate-200 py-2 text-center text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          View Case
        </button>
      </div>
    </div>
  );
}

function CaseModal({ item, onClose }: { item: ModCase; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
          <div className="relative">
            <img
              src={item.userAvatar}
              alt=""
              className="h-12 w-12 rounded-full object-cover"
            />
            <span
              className={`absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-white ${severityDot[item.severity]}`}
            />
          </div>
          <div>
            <h3 className="font-heading text-lg font-bold text-slate-900">
              Case {item.caseId}
            </h3>
            <p className="text-xs text-slate-500">
              {item.country} {item.flag} · {item.category} · {item.severity}{" "}
              severity
            </p>
          </div>
        </div>

        <div className="my-5 space-y-4">
          <div>
            <h4 className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Flagged Conversation
            </h4>
            <div className="space-y-2 rounded-xl border border-slate-100 bg-slate-50 p-3 text-xs text-slate-700">
              {item.context.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Rule to Apply
            </h4>
            <p className="flex items-start gap-2 text-sm text-slate-700">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
              {item.rule}
            </p>
          </div>

          <div className="rounded-xl border border-emerald-100 bg-emerald-50/60 p-3">
            <p className="text-xs font-semibold text-emerald-800">
              Expected action: {item.action}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-full border border-slate-200 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
          >
            Cancel
          </button>
          <a
            href={MOD_CHECKOUT_URL}
            className="flex-1 rounded-full bg-[#ff5a4e] py-2.5 text-center text-xs font-extrabold text-white shadow-sm transition hover:bg-[#e6483c]"
          >
            Unlock &amp; Moderate — KES 250
          </a>
        </div>
      </div>
    </div>
  );
}

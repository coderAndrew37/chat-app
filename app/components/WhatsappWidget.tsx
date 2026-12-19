"use client";

/**
 * WhatsAppWidget — VelloEarn edition
 *
 * - Detects the current track from the URL (/chat, /chat-moderation, /data-labelling, /surveys)
 * - On a track page: skips "which track?" and goes straight to intent → name
 * - On generic pages: asks which account, then intent → name
 * - Final screen:
 *     • "Unlock" intent  → primary CTA to LipwaHub checkout (signup?product=...)
 *                          + secondary "Ask on WhatsApp"
 *     • "Question"/"Help" → primary CTA to WhatsApp with prefilled context
 * - Rate-limits: max 3 opens per hour per browser (localStorage)
 * - Styled in VelloEarn teal/coral (not generic dark)
 */

import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { usePathname } from "next/navigation";

const CHECKOUT_BASE =
  process.env.NEXT_PUBLIC_CHECKOUT_BASE_URL ?? "https://www.lipwahub.site";

// ── Rate limiting ─────────────────────────────────────────────────────────────
const RATE_KEY = "ve_wa_sessions";
const MAX_SESSIONS = 6;
const WINDOW_MS = 60 * 60 * 1000;

function checkRateLimit(): { allowed: boolean; remainingMs: number } {
  try {
    const raw = localStorage.getItem(RATE_KEY);
    const sessions = raw ? (JSON.parse(raw) as number[]) : [];
    const now = Date.now();
    const recent = sessions.filter((t) => now - t < WINDOW_MS);
    if (recent.length >= MAX_SESSIONS) {
      const oldest = Math.min(...recent);
      return { allowed: false, remainingMs: WINDOW_MS - (now - oldest) };
    }
    localStorage.setItem(RATE_KEY, JSON.stringify([...recent, now]));
    return { allowed: true, remainingMs: 0 };
  } catch {
    return { allowed: true, remainingMs: 0 };
  }
}

// ── Track mapping ─────────────────────────────────────────────────────────────
interface TrackInfo {
  name: string;
  price: number;
  slug: string;
}

const ALL_TRACKS: TrackInfo[] = [
  {
    name: "Chatting with Foreigners",
    price: 200,
    slug: "chatting-with-foreigners",
  },
  { name: "Chat Moderation", price: 250, slug: "chat-moderation-account" },
  { name: "Data Labelling", price: 150, slug: "data-labelling-account" },
  { name: "Paid Surveys", price: 100, slug: "surveys-account" },
];

const PATH_TRACKS: Record<string, TrackInfo> = {
  "/chat": ALL_TRACKS[0],
  "/chat-moderation": ALL_TRACKS[1],
  "/data-labelling": ALL_TRACKS[2],
  "/surveys": ALL_TRACKS[3],
};

function getTrackFromPath(path: string): TrackInfo | null {
  for (const [key, info] of Object.entries(PATH_TRACKS)) {
    if (path === key || path.startsWith(key + "/")) return info;
  }
  return null;
}

function checkoutUrl(slug: string) {
  return `${CHECKOUT_BASE}/signup?product=${slug}`;
}

// ── Step definitions ──────────────────────────────────────────────────────────
type Step = {
  id: string;
  botMsg: string;
  options?: string[];
  freeText?: boolean;
  placeholder?: string;
};

function buildSteps(track: TrackInfo | null): Step[] {
  const steps: Step[] = [];

  if (!track) {
    steps.push({
      id: "track",
      botMsg: "Which account are you interested in unlocking?",
      options: ALL_TRACKS.map((t) => `${t.name} — KES ${t.price}`),
    });
  }

  steps.push({
    id: "intent",
    botMsg: track
      ? `Nice — **${track.name}** (KES ${track.price}). What would you like to do?`
      : "What would you like to do next?",
    options: [
      "Unlock my account now 🚀",
      "Ask a question first 💬",
      "I already paid — need access help 🔑",
    ],
  });

  steps.push({
    id: "name",
    botMsg:
      "Last one — what's your first name so our team can greet you properly?",
    freeText: true,
    placeholder: "e.g. Andrew",
  });

  return steps;
}

type Answer = { stepId: string; value: string };
interface Message {
  from: "bot" | "user";
  text: string;
  key: string;
}

// ── Component ─────────────────────────────────────────────────────────────────
export default function WhatsAppWidget({
  whatsappNumber,
}: {
  whatsappNumber: string;
}) {
  const pathname = usePathname();
  const currentTrack = useMemo(() => getTrackFromPath(pathname), [pathname]);
  const steps = useMemo(() => buildSteps(currentTrack), [currentTrack]);

  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [blockedMsg, setBlockedMsg] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [stepIdx, setStepIdx] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [freeInput, setFreeInput] = useState("");
  const [done, setDone] = useState(false);
  const [fabPulse, setFabPulse] = useState(true);
  const [fabLabel, setFabLabel] = useState(true);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const t1 = setTimeout(() => setFabPulse(false), 6000);
    const t2 = setTimeout(() => setFabLabel(false), 5000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 99999, behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (open && !done && steps[stepIdx]?.freeText) {
      const t = setTimeout(() => inputRef.current?.focus(), 200);
      return () => clearTimeout(t);
    }
  }, [stepIdx, open, done, steps]);

  useEffect(() => {
    if (open) {
      const t = setTimeout(() => setMounted(true), 10);
      return () => clearTimeout(t);
    }
    setMounted(false);
  }, [open]);

  // ── Open ────────────────────────────────────────────────────────────────────
  const handleOpen = useCallback(() => {
    if (open) {
      setOpen(false);
      return;
    }

    const { allowed, remainingMs } = checkRateLimit();
    if (!allowed) {
      const mins = Math.ceil(remainingMs / 60000);
      setBlocked(true);
      setBlockedMsg(
        `You've opened this chat several times recently. Please try again in ${mins} minute${mins !== 1 ? "s" : ""}.`,
      );
      setOpen(true);
      return;
    }

    const greeting = currentTrack
      ? `Hey! 👋 You're looking at **${currentTrack.name}** (KES ${currentTrack.price}). I can get you straight to checkout or answer any question.`
      : `Hey! 👋 Interested in unlocking a VelloEarn account? I'll point you to the right checkout or connect you with our team on WhatsApp.`;

    const initialSteps = buildSteps(currentTrack);
    setMessages([{ from: "bot", text: greeting, key: "greeting" }]);
    setStepIdx(0);
    setAnswers([]);
    setDone(false);
    setBlocked(false);
    setFreeInput("");

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { from: "bot", text: initialSteps[0].botMsg, key: "step-0" },
      ]);
    }, 650);

    setOpen(true);
  }, [open, currentTrack]);

  // ── Answer ──────────────────────────────────────────────────────────────────
  const handleAnswer = useCallback(
    (value: string) => {
      if (done || blocked) return;

      const step = steps[stepIdx];
      const newAnswers = [...answers, { stepId: step.id, value }];

      setMessages((prev) => [
        ...prev,
        { from: "user", text: value, key: `user-${stepIdx}` },
      ]);
      setAnswers(newAnswers);
      setFreeInput("");

      const nextIdx = stepIdx + 1;
      if (nextIdx < steps.length) {
        setStepIdx(nextIdx);
        setTimeout(() => {
          setMessages((prev) => [
            ...prev,
            {
              from: "bot",
              text: steps[nextIdx].botMsg,
              key: `step-${nextIdx}`,
            },
          ]);
        }, 450);
      } else {
        setDone(true);
        const name =
          newAnswers.find((a) => a.stepId === "name")?.value ?? "there";
        setTimeout(() => {
          setMessages((prev) => [
            ...prev,
            {
              from: "bot",
              text: `Perfect, ${name}! 🎉 Everything is ready below — unlock on LipwaHub or message our team on WhatsApp.`,
              key: "done",
            },
          ]);
        }, 450);
      }
    },
    [steps, stepIdx, answers, done, blocked],
  );

  // ── Derived final values ────────────────────────────────────────────────────
  const chosenTrack: TrackInfo | null = useMemo(() => {
    if (currentTrack) return currentTrack;
    const trackAns = answers.find((a) => a.stepId === "track")?.value;
    if (!trackAns) return null;
    return ALL_TRACKS.find((t) => trackAns.includes(t.name)) ?? null;
  }, [currentTrack, answers]);

  const intent = answers.find((a) => a.stepId === "intent")?.value ?? "";
  const wantsUnlock = intent.startsWith("Unlock");
  const name = answers.find((a) => a.stepId === "name")?.value ?? "there";

  const waUrl = useMemo(() => {
    const msg = [
      `Hi VelloEarn! 👋`,
      ``,
      `My name is ${name}.`,
      chosenTrack
        ? `I'm interested in: ${chosenTrack.name} (KES ${chosenTrack.price})`
        : `I'm interested in unlocking an account.`,
      intent ? `Intent: ${intent}` : "",
      ``,
      `I found you on: ${pathname}`,
    ]
      .filter(Boolean)
      .join("\n");
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`;
  }, [name, chosenTrack, intent, pathname, whatsappNumber]);

  const currentStep = steps[stepIdx];
  const showOptions =
    open && !done && !blocked && currentStep && !currentStep.freeText;
  const showFreeInput = open && !done && !blocked && currentStep?.freeText;

  // ── Render ──────────────────────────────────────────────────────────────────
  return (
    <>
      {/* Chat panel */}
      {open && (
        <div
          className="fixed bottom-24 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[380px] max-h-[70vh] flex flex-col rounded-2xl overflow-hidden bg-white shadow-2xl border border-teal-100"
          style={{
            transform: mounted
              ? "translateY(0) scale(1)"
              : "translateY(16px) scale(0.97)",
            opacity: mounted ? 1 : 0,
            transition:
              "transform 0.3s cubic-bezier(0.34,1.4,0.64,1), opacity 0.2s ease",
            transformOrigin: "bottom right",
          }}
        >
          {/* Header — VelloEarn teal gradient */}
          <div className="flex items-center gap-3 px-4 py-3 shrink-0 bg-gradient-to-r from-[#0b4f4a] to-[#0f766e] text-white">
            <div className="relative">
              <div className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center font-black text-sm">
                VE
              </div>
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#0f766e]" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-bold text-sm leading-none">
                VelloEarn Support
              </p>
              <p className="text-white/70 text-xs mt-0.5">
                Usually replies in a few minutes
              </p>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="w-7 h-7 rounded-full flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Close chat"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-[#f3fbf8]"
          >
            {blocked ? (
              <div className="rounded-xl p-4 text-sm border border-rose-200 bg-rose-50 text-rose-700">
                {blockedMsg}
              </div>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg.key}
                  className={`flex ${
                    msg.from === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[82%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                      msg.from === "bot"
                        ? "bg-white text-slate-700 border border-teal-100 rounded-bl-sm"
                        : "bg-teal-700 text-white rounded-br-sm"
                    }`}
                  >
                    {msg.from === "bot"
                      ? msg.text.split(/\*\*(.*?)\*\*/g).map((part, i) =>
                          i % 2 === 1 ? (
                            <strong key={i} className="text-slate-900">
                              {part}
                            </strong>
                          ) : (
                            part
                          ),
                        )
                      : msg.text}
                  </div>
                </div>
              ))
            )}

            {/* Final CTAs */}
            {done && !blocked && (
              <div className="pt-1 space-y-2">
                {chosenTrack && (
                  <div className="rounded-xl border border-teal-200 bg-white p-3">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Selected account
                    </p>
                    <div className="mt-1 flex items-center justify-between gap-2">
                      <p className="font-bold text-slate-900 text-sm">
                        {chosenTrack.name}
                      </p>
                      <span className="shrink-0 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-xs font-bold text-emerald-700">
                        KES {chosenTrack.price}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-slate-500">
                      One-time unlock · Instant access guide · M-Pesa
                    </p>
                  </div>
                )}

                {wantsUnlock && chosenTrack ? (
                  <>
                    <a
                      href={checkoutUrl(chosenTrack.slug)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 w-full py-3.5 rounded-full font-extrabold text-white text-sm transition-all hover:scale-[1.02] active:scale-95 bg-[#ff5a4e] hover:bg-[#e6483c] shadow-lg shadow-[#ff5a4e]/25"
                    >
                      Unlock on LipwaHub — KES {chosenTrack.price} →
                    </a>
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 w-full py-2.5 rounded-full font-semibold text-teal-800 text-xs border border-teal-200 bg-white hover:bg-teal-50 transition-colors"
                    >
                      Or ask a question on WhatsApp
                    </a>
                  </>
                ) : (
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-3.5 rounded-full font-extrabold text-white text-sm transition-all hover:scale-[1.02] active:scale-95 bg-gradient-to-r from-[#25D366] to-[#128C7E]"
                  >
                    <WhatsAppIcon className="w-5 h-5" />
                    Continue on WhatsApp →
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Quick-reply chips */}
          {showOptions && (
            <div className="shrink-0 px-4 py-3 flex flex-wrap gap-2 border-t border-teal-100 bg-white">
              {currentStep.options!.map((opt) => (
                <button
                  key={opt}
                  onClick={() => handleAnswer(opt)}
                  className="px-3 py-1.5 rounded-full text-xs font-semibold border border-teal-200 bg-white text-teal-800 transition-all hover:bg-teal-50 hover:border-teal-300 active:scale-95"
                >
                  {opt}
                </button>
              ))}
            </div>
          )}

          {/* Free-text input */}
          {showFreeInput && (
            <div className="shrink-0 flex items-center gap-2 px-3 py-3 border-t border-teal-100 bg-white">
              <input
                ref={inputRef}
                type="text"
                value={freeInput}
                onChange={(e) => setFreeInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && freeInput.trim().length >= 2)
                    handleAnswer(freeInput.trim());
                }}
                placeholder={currentStep.placeholder ?? "Type your answer…"}
                className="flex-1 px-4 py-2.5 rounded-xl text-sm text-slate-800 placeholder-slate-400 border border-teal-200 bg-[#f3fbf8] focus:outline-none focus:border-teal-500"
                maxLength={60}
              />
              <button
                onClick={() => {
                  if (freeInput.trim().length >= 2)
                    handleAnswer(freeInput.trim());
                }}
                disabled={freeInput.trim().length < 2}
                className="w-9 h-9 rounded-xl flex items-center justify-center transition-all disabled:opacity-30 bg-teal-700 hover:bg-teal-800"
                aria-label="Send"
              >
                <svg
                  className="w-4 h-4 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                  />
                </svg>
              </button>
            </div>
          )}
        </div>
      )}

      {/* FAB */}
      <div className="fixed bottom-6 right-4 sm:right-6 z-50 flex items-end gap-3">
        {fabLabel && !open && (
          <div
            className="mb-1 px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shadow-lg bg-white text-slate-800 border border-teal-100"
            style={{ animation: "fadeInUp 0.3s ease both" }}
          >
            Chat with us 👋
          </div>
        )}

        <button
          onClick={handleOpen}
          aria-label={open ? "Close chat" : "Chat with VelloEarn"}
          className="relative w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all hover:scale-110 active:scale-95"
          style={{
            background: open
              ? "rgba(37,211,102,0.85)"
              : "linear-gradient(135deg, #25D366, #128C7E)",
            boxShadow: "0 8px 32px rgba(37,211,102,0.35)",
          }}
        >
          {fabPulse && !open && (
            <span
              className="absolute inset-0 rounded-full"
              style={{
                background: "rgba(37,211,102,0.35)",
                animation: "waPulse 1.6s ease-out infinite",
              }}
            />
          )}

          <div
            style={{
              transition: "transform 0.25s ease, opacity 0.2s ease",
              transform: open
                ? "rotate(90deg) scale(0.85)"
                : "rotate(0) scale(1)",
            }}
          >
            {open ? (
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <WhatsAppIcon className="w-7 h-7 text-white" />
            )}
          </div>
        </button>
      </div>

      <style>{`
        @keyframes waPulse {
          0%   { transform: scale(1);   opacity: 0.7; }
          100% { transform: scale(2);   opacity: 0; }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

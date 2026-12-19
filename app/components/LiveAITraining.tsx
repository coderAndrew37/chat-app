// app/components/LiveAITraining.tsx
"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { TrendingUp } from "lucide-react";

type AITask = {
  id: string;
  title: string;
  company: string;
  rate: string;
  type: string;
  urgency: "High" | "Medium" | "Premium" | "Skilled";
  logo: string;
};

const AI_TASKS: AITask[] = [
  {
    id: "1",
    title: "Rate AI Response — Accuracy",
    company: "Global AI Lab",
    rate: "KES 1,200 / task",
    type: "Rating",
    urgency: "High",
    logo: "🤖",
  },
  {
    id: "2",
    title: "Image Classification Batch",
    company: "Vision Research",
    rate: "KES 1,500 / task",
    type: "Labeling",
    urgency: "High",
    logo: "📷",
  },
  {
    id: "3",
    title: "Chatbot Conversation Probe",
    company: "Tech Startup",
    rate: "KES 1,000 / task",
    type: "Chat",
    urgency: "Medium",
    logo: "💬",
  },
  {
    id: "4",
    title: "Swahili Output Rewrite",
    company: "Language AI",
    rate: "KES 2,000 / task",
    type: "Writing",
    urgency: "Premium",
    logo: "✍️",
  },
  {
    id: "5",
    title: "Content Moderation Tagging",
    company: "Social Platform",
    rate: "KES 900 / task",
    type: "Moderation",
    urgency: "Medium",
    logo: "🛡️",
  },
  {
    id: "6",
    title: "Academic Answer Verification",
    company: "EdTech",
    rate: "KES 1,800 / task",
    type: "Verification",
    urgency: "Skilled",
    logo: "📚",
  },
  {
    id: "7",
    title: "AI Response Ranking",
    company: "Global AI Lab",
    rate: "KES 1,300 / task",
    type: "Rating",
    urgency: "High",
    logo: "📊",
  },
  {
    id: "8",
    title: "Video Description Labeling",
    company: "Streaming Co.",
    rate: "KES 1,600 / task",
    type: "Labeling",
    urgency: "Medium",
    logo: "🎥",
  },
  {
    id: "9",
    title: "Voice Clip Language Check",
    company: "Voice AI",
    rate: "KES 1,400 / task",
    type: "Voice",
    urgency: "High",
    logo: "🎙️",
  },
];

const MAX_CONCURRENT = 4;
const MIN_MS = 900;
const MAX_MS = 2200;
const TICK_MS = 180;

const URGENCY_BG: Record<AITask["urgency"], string> = {
  High: "bg-rose-100 text-rose-700",
  Medium: "bg-amber-100 text-amber-700",
  Premium: "bg-violet-100 text-violet-700",
  Skilled: "bg-sky-100 text-sky-700",
};

export default function LiveAITraining() {
  const [activeIds, setActiveIds] = useState<Set<string>>(new Set());
  const expiryMap = useRef<Map<string, number>>(new Map());

  useEffect(() => {
    let initialized = false;
    const interval = setInterval(() => {
      const now = Date.now();
      if (!initialized) {
        initialized = true;
        const initial = new Set<string>();
        const shuffled = [...AI_TASKS].sort(() => Math.random() - 0.5);
        for (let i = 0; i < 3; i++) {
          initial.add(shuffled[i].id);
          expiryMap.current.set(
            shuffled[i].id,
            now + MIN_MS + Math.random() * (MAX_MS - MIN_MS),
          );
        }
        setActiveIds(initial);
        return;
      }

      setActiveIds((prev) => {
        const next = new Set(prev);
        for (const id of next) {
          const exp = expiryMap.current.get(id);
          if (exp && exp <= now) {
            next.delete(id);
            expiryMap.current.delete(id);
          }
        }
        const available = AI_TASKS.filter((t) => !next.has(t.id));
        const slots = MAX_CONCURRENT - next.size;
        if (slots > 0 && available.length > 0 && Math.random() < 0.65) {
          const shuffled = [...available].sort(() => Math.random() - 0.5);
          const pick = shuffled[0];
          next.add(pick.id);
          expiryMap.current.set(
            pick.id,
            now + MIN_MS + Math.random() * (MAX_MS - MIN_MS),
          );
        }
        return next;
      });
    }, TICK_MS);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex h-[500px] flex-col overflow-hidden rounded-3xl border border-border-brand bg-background shadow-xl shadow-brand/10">
      <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border-brand bg-background px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
          <span className="text-sm font-semibold text-foreground">
            Live AI tasks
          </span>
          <span className="text-xs text-foreground-subtle">
            · {AI_TASKS.length} available
          </span>
        </div>
        <span className="inline-flex items-center gap-1 text-xs font-medium text-brand">
          <TrendingUp className="h-3 w-3" /> updating
        </span>
      </div>

      <div className="flex-1 space-y-2 overflow-y-auto p-3">
        {AI_TASKS.map((task) => (
          <Link
            key={task.id}
            href="/go/data-labelling-account"
            className="group flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-brand-light/60"
          >
            <div className="relative grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-light text-xl">
              {task.logo}
              {activeIds.has(task.id) && (
                <span className="absolute -right-1 -top-1 h-2 w-2 animate-ping rounded-full bg-accent" />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <span className="truncate text-sm font-medium text-foreground group-hover:text-brand">
                  {task.title}
                </span>
                <span
                  className={`whitespace-nowrap rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${URGENCY_BG[task.urgency]}`}
                >
                  {task.urgency}
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs text-foreground-subtle">
                <span>{task.company}</span>
                <span>·</span>
                <span>{task.type}</span>
                {activeIds.has(task.id) ? (
                  <span className="ml-auto inline-flex items-center gap-1 font-medium text-brand">
                    <span className="flex gap-0.5">
                      <span className="h-1 w-1 animate-bounce rounded-full bg-brand [animation-delay:-0.3s]" />
                      <span className="h-1 w-1 animate-bounce rounded-full bg-brand [animation-delay:-0.15s]" />
                      <span className="h-1 w-1 animate-bounce rounded-full bg-brand" />
                    </span>
                    in progress
                  </span>
                ) : (
                  <span className="ml-auto font-bold text-accent">
                    {task.rate}
                  </span>
                )}
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="sticky bottom-0 border-t border-border-brand bg-background px-4 py-3">
        <div className="flex items-center justify-between text-xs">
          <span className="text-foreground-subtle">
            +{AI_TASKS.length * 2} more in the queue
          </span>
          <Link
            href="/go/data-labelling-account"
            className="font-semibold text-brand hover:underline"
          >
            Start labelling →
          </Link>
        </div>
      </div>
    </div>
  );
}

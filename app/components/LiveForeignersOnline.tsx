"use client";

import { Briefcase, CheckCircle2, MessageCircle, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type Profile = {
  id: string;
  name: string;
  age: number;
  country: string;
  flag: string;
  avatar: string;
  link: string;
  jobBrief: string;
  rateUsd: string;
  fullDescription: string;
  topics: string[];
  requirements: string[];
};

const unsplash = (photoId: string) =>
  `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=200&h=200&q=80`;

const TASK_ROUTE = "/go/chatting-with-foreigners";

const PROFILES: Profile[] = [
  {
    id: "1",
    name: "Margaret W.",
    age: 58,
    country: "USA",
    flag: "🇺🇸",
    avatar: unsplash("photo-1566616213894-2d4e1baee5d8"),
    link: TASK_ROUTE,
    jobBrief: "Daily life & travel chatting",
    rateUsd: "$0.12 / msg",
    fullDescription:
      "Margaret is looking for a friendly conversational partner to talk about daily life routines, travel experiences across East Africa, and family stories.",
    topics: ["Travel & Culture", "Daily Routines", "Gardening & Pets"],
    requirements: [
      "Friendly tone",
      "Basic English fluency",
      "Respond within 5 minutes",
    ],
  },
  {
    id: "2",
    name: "Robert H.",
    age: 62,
    country: "UK",
    flag: "🇬🇧",
    avatar: unsplash("photo-1544694032-19eb3ee39243"),
    link: TASK_ROUTE,
    jobBrief: "Language practice & story sharing",
    rateUsd: "$0.15 / msg",
    fullDescription:
      "Robert enjoys deep conversations about history, classic literature, and sharing life stories from the UK while practicing conversational flow.",
    topics: ["World History", "Classic Books", "Life Experiences"],
    requirements: ["Good grammar", "Engaging questions", "Prompt replies"],
  },
  {
    id: "3",
    name: "Helga S.",
    age: 55,
    country: "Germany",
    flag: "🇩🇪",
    avatar: unsplash("photo-1543430720-fa600c67e423"),
    link: TASK_ROUTE,
    jobBrief: "English conversation assistant",
    rateUsd: "$14.00 / hr",
    fullDescription:
      "Helga wants hourly text chat sessions to practice her English conversational skills. Help her improve fluency through casual discussions.",
    topics: ["English Practice", "European Culture", "Hobbies"],
    requirements: [
      "Patient communication",
      "Correct subtle grammar mistakes",
      "Available for 30-60 min blocks",
    ],
  },
  {
    id: "4",
    name: "James M.",
    age: 64,
    country: "Canada",
    flag: "🇨🇦",
    avatar: unsplash("photo-1515515957482-9bfec374dbc4"),
    link: TASK_ROUTE,
    jobBrief: "Evening casual companion chat",
    rateUsd: "$0.10 / msg",
    fullDescription:
      "James seeks lighthearted evening chats discussing nature, Canadian outdoors, sports, and current technology trends.",
    topics: ["Outdoors & Nature", "Sports", "Technology"],
    requirements: ["Casual & polite demeanor", "Active in evening hours"],
  },
  {
    id: "5",
    name: "Karen P.",
    age: 51,
    country: "Australia",
    flag: "🇦🇺",
    avatar: unsplash("photo-1616286608358-0e1b143f7d2f"),
    link: TASK_ROUTE,
    jobBrief: "Friendly advice & chat companion",
    rateUsd: "$0.14 / msg",
    fullDescription:
      "Karen loves chatting with friendly people around the world about healthy lifestyle habits, cooking recipes, and local everyday life.",
    topics: ["Healthy Living", "Recipes & Cooking", "Local Culture"],
    requirements: ["Positive attitude", "Clear typing"],
  },
  {
    id: "6",
    name: "Lars E.",
    age: 60,
    country: "Sweden",
    flag: "🇸🇪",
    avatar: unsplash("photo-1590074251929-76f7c465a3bd"),
    link: TASK_ROUTE,
    jobBrief: "Culture exchange & news discussions",
    rateUsd: "$16.00 / hr",
    fullDescription:
      "Lars is interested in discussing global news, economic trends, and cultural differences between Europe and Africa in structured hourly sessions.",
    topics: ["Global News", "Economy & Trade", "Cultural Exchange"],
    requirements: ["Informed perspective", "Professional English"],
  },
  {
    id: "7",
    name: "Ingrid O.",
    age: 57,
    country: "Norway",
    flag: "🇳🇴",
    avatar: unsplash("photo-1446161543652-83eaa65fddab"),
    link: TASK_ROUTE,
    jobBrief: "Voice note & text messaging",
    rateUsd: "$0.18 / msg",
    fullDescription:
      "Ingrid prefers short voice clips and text messages sharing daily photos, weather updates, and music recommendations.",
    topics: ["Music & Arts", "Daily Photography", "Travel"],
    requirements: ["Smartphone microphone support", "Expressive voice/text"],
  },
  {
    id: "8",
    name: "Pierre D.",
    age: 63,
    country: "France",
    flag: "🇫🇷",
    avatar: unsplash("photo-1620894177222-b3d04146f00d"),
    link: TASK_ROUTE,
    jobBrief: "French & English practice chat",
    rateUsd: "$0.13 / msg",
    fullDescription:
      "Pierre enjoys language exchange chats blending basic French phrases with conversational English.",
    topics: ["Language Exchange", "Food & Wine", "Architecture"],
    requirements: ["Enthusiastic chatter", "Basic English"],
  },
  {
    id: "9",
    name: "Sofia R.",
    age: 54,
    country: "Italy",
    flag: "🇮🇹",
    avatar: unsplash("photo-1634552516330-ab1ccc0f605e"),
    link: TASK_ROUTE,
    jobBrief: "Lifestyle & recipe chat partner",
    rateUsd: "$0.11 / msg",
    fullDescription:
      "Sofia is looking for someone to exchange family cooking recipes, traditional fashion trends, and local neighborhood stories.",
    topics: ["Cooking", "Fashion", "Home & Design"],
    requirements: ["Friendly interaction", "Fast responses"],
  },
  {
    id: "10",
    name: "Anouk V.",
    age: 56,
    country: "Netherlands",
    flag: "🇳🇱",
    avatar: unsplash("photo-1627622718888-1c8f96aadbbe"),
    link: TASK_ROUTE,
    jobBrief: "Direct message responding",
    rateUsd: "$12.50 / hr",
    fullDescription:
      "Anouk hires chat assistants to keep her company during work breaks with casual, engaging conversations.",
    topics: ["Work Life", "Coffee & Tea Breaks", "Casual Fun"],
    requirements: ["Fast typist", "Consistent availability"],
  },
  {
    id: "11",
    name: "William T.",
    age: 67,
    country: "USA",
    flag: "🇺🇸",
    avatar: unsplash("photo-1613061886834-92a52edf31f0"),
    link: TASK_ROUTE,
    jobBrief: "Sports & history discussions",
    rateUsd: "$0.15 / msg",
    fullDescription:
      "William is a sports and history enthusiast who loves sharing historical trivia and discussing international football and basketball matches.",
    topics: ["Football & Basketball", "Military History", "Vintage Cars"],
    requirements: ["Knowledgeable or curious", "Friendly conversation"],
  },
  {
    id: "12",
    name: "Diane K.",
    age: 59,
    country: "UK",
    flag: "🇬🇧",
    avatar: unsplash("photo-1665062173657-3912ae7991e0"),
    link: TASK_ROUTE,
    jobBrief: "Daily friendly catchup text",
    rateUsd: "$0.12 / msg",
    fullDescription:
      "Diane is looking for regular daily check-ins to chat about daily motivation, morning tea routines, and good book recommendations.",
    topics: ["Daily Motivation", "Reading & Podcasts", "Wellness"],
    requirements: ["Warm attitude", "Reliable daily check-ins"],
  },
];

const MAX_CONCURRENT_TYPERS = 5;
const MIN_TYPE_DURATION_MS = 400;
const MAX_TYPE_DURATION_MS = 1200;
const TICK_MS = 150;

export default function LiveForeignersOnline({
  compact = false,
}: {
  compact?: boolean;
}) {
  const [typingIds, setTypingIds] = useState<Set<string>>(new Set());
  const [selected, setSelected] = useState<Profile | null>(null);
  const expiryMap = useRef<Map<string, number>>(new Map());

  // Seed initial typing after mount — avoids hydration mismatch
  useEffect(() => {
    const seeded = new Set<string>();
    const shuffled = [...PROFILES].sort(() => Math.random() - 0.5);
    const n = Math.floor(Math.random() * 3) + 2;
    const now = Date.now();
    for (let i = 0; i < Math.min(n, shuffled.length); i++) {
      seeded.add(shuffled[i].id);
      expiryMap.current.set(
        shuffled[i].id,
        now +
          MIN_TYPE_DURATION_MS +
          Math.random() * (MAX_TYPE_DURATION_MS - MIN_TYPE_DURATION_MS),
      );
    }

    const timeoutId = window.setTimeout(() => setTypingIds(seeded), 0);
    return () => window.clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const currentTime = Date.now();
      setTypingIds((prev) => {
        const next = new Set(prev);
        for (const id of next) {
          const exp = expiryMap.current.get(id);
          if (exp && exp <= currentTime) {
            next.delete(id);
            expiryMap.current.delete(id);
          }
        }
        const available = PROFILES.filter((p) => !next.has(p.id));
        const slots = MAX_CONCURRENT_TYPERS - next.size;
        if (slots > 0 && available.length > 0 && Math.random() < 0.7) {
          const toAdd = Math.min(
            Math.random() < 0.5 ? 1 : 2,
            slots,
            available.length,
          );
          const shuffled = [...available].sort(() => Math.random() - 0.5);
          for (let i = 0; i < toAdd; i++) {
            const pick = shuffled[i];
            if (!pick) continue;
            next.add(pick.id);
            expiryMap.current.set(
              pick.id,
              currentTime +
                MIN_TYPE_DURATION_MS +
                Math.random() * (MAX_TYPE_DURATION_MS - MIN_TYPE_DURATION_MS),
            );
          }
        }
        return next;
      });
    }, TICK_MS);
    return () => clearInterval(interval);
  }, []);

  const cards = (
    <>
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
          <span className="text-sm font-semibold text-foreground">
            Live profiles
          </span>
          <span className="text-xs text-foreground-subtle">
            · {PROFILES.length} online
          </span>
        </div>
        <Link
          href={TASK_ROUTE}
          className="text-xs font-semibold text-brand hover:underline"
        >
          +58 more →
        </Link>
      </div>

      <div
        className={
          compact
            ? "grid grid-cols-2 gap-3"
            : "grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
        }
      >
        {(compact ? PROFILES.slice(0, 6) : PROFILES).map((p) => (
          <ProfileCard
            key={p.id}
            profile={p}
            isTyping={typingIds.has(p.id)}
            onOpenModal={() => setSelected(p)}
          />
        ))}
      </div>
    </>
  );

  if (compact) {
    return (
      <>
        <div className="rounded-3xl border border-border-brand bg-background p-4 shadow-xl shadow-brand/10">
          {cards}
        </div>
        {selected && (
          <TaskModal profile={selected} onClose={() => setSelected(null)} />
        )}
      </>
    );
  }

  return (
    <section className="bg-background-muted px-4 py-10 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-1 flex items-center gap-2">
          <MessageCircle className="h-6 w-6 text-brand" strokeWidth={1.8} />
          <h2 className="font-heading text-2xl font-black text-foreground">
            Live foreigners online
          </h2>
        </div>
        <p className="mb-6 text-sm text-foreground-muted">
          Tap any profile to view the chat task, then unlock your account to
          start.
        </p>
        {cards}
      </div>
      {selected && (
        <TaskModal profile={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}

function ProfileCard({
  profile,
  isTyping,
  onOpenModal,
}: {
  profile: Profile;
  isTyping: boolean;
  onOpenModal: () => void;
}) {
  return (
    <div className="flex flex-col justify-between rounded-2xl border border-border-brand bg-background p-4 shadow-sm transition-all hover:shadow-md">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="relative shrink-0">
              <img
                src={profile.avatar}
                alt={profile.name}
                className="h-11 w-11 rounded-full object-cover"
              />
              <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-background bg-accent" />
              {isTyping && (
                <span className="absolute -right-1 -top-1 h-2.5 w-2.5 animate-ping rounded-full bg-accent" />
              )}
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-[10px]">{profile.flag}</span>
                <span className="text-sm font-semibold text-foreground">
                  {profile.name}
                </span>
                <span className="text-sm text-foreground-subtle">
                  · {profile.age}
                </span>
              </div>
              <div className="mt-0.5 h-5 text-xs">
                {isTyping ? (
                  <span className="flex items-center gap-1 font-medium text-accent">
                    <TypingDots />
                    typing…
                  </span>
                ) : (
                  <span className="text-foreground-subtle">
                    Online &amp; waiting
                  </span>
                )}
              </div>
            </div>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-accent/30 bg-accent-light px-2.5 py-1 text-xs font-semibold text-accent">
            {profile.rateUsd}
          </span>
        </div>

        <div className="mt-4 rounded-xl border border-border-brand bg-background-muted p-3">
          <div className="flex items-center gap-1.5 text-xs font-medium text-foreground-subtle">
            <Briefcase className="h-3.5 w-3.5" />
            <span>Chat task</span>
          </div>
          <p className="mt-1 text-xs font-medium text-foreground">
            {profile.jobBrief}
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2">
        <Link
          href={profile.link}
          className="flex-1 rounded-full bg-brand py-2 text-center text-xs font-semibold text-white transition-colors hover:bg-brand-hover"
        >
          Start chat
        </Link>
        <button
          type="button"
          onClick={onOpenModal}
          className="flex-1 rounded-full border border-border-brand py-2 text-xs font-semibold text-foreground transition-colors hover:bg-background-muted"
        >
          View task
        </button>
      </div>
    </div>
  );
}

function TaskModal({
  profile,
  onClose,
}: {
  profile: Profile;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-lg rounded-3xl bg-background p-6 shadow-2xl">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-2 text-foreground-subtle hover:bg-background-muted hover:text-foreground"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-4 border-b border-border-brand pb-4">
          <div className="relative">
            <img
              src={profile.avatar}
              alt={profile.name}
              className="h-14 w-14 rounded-full object-cover"
            />
            <span className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-background bg-accent" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-bold text-foreground">
                {profile.name}
              </h3>
              <span className="text-xs font-medium text-foreground-muted">
                ({profile.age} · {profile.country} {profile.flag})
              </span>
            </div>
            <div className="mt-1 flex items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full border border-accent/30 bg-accent-light px-2.5 py-0.5 text-xs font-bold text-accent">
                {profile.rateUsd}
              </span>
              <span className="text-xs text-foreground-subtle">
                Instant M-Pesa payout
              </span>
            </div>
          </div>
        </div>

        <div className="my-5 space-y-4">
          <div>
            <h4 className="mb-1 text-xs font-semibold uppercase tracking-wider text-foreground-subtle">
              Task overview
            </h4>
            <p className="text-sm leading-relaxed text-foreground-muted">
              {profile.fullDescription}
            </p>
          </div>
          <div>
            <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-foreground-subtle">
              Preferred topics
            </h4>
            <div className="flex flex-wrap gap-2">
              {profile.topics.map((topic) => (
                <span
                  key={topic}
                  className="rounded-lg bg-background-muted px-2.5 py-1 text-xs font-medium text-foreground"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>
          <div>
            <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-foreground-subtle">
              Requirements
            </h4>
            <ul className="space-y-1.5 text-xs text-foreground-muted">
              {profile.requirements.map((req) => (
                <li key={req} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-full border border-border-brand py-2.5 text-xs font-semibold text-foreground-muted hover:bg-background-muted"
          >
            Cancel
          </button>
          <Link
            href={profile.link}
            className="flex-1 rounded-full bg-cta py-2.5 text-center text-xs font-extrabold text-white shadow-sm transition hover:bg-cta-hover"
          >
            Unlock &amp; start chat
          </Link>
        </div>
      </div>
    </div>
  );
}

function TypingDots() {
  return (
    <span className="flex items-center gap-0.5">
      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-accent [animation-delay:-0.3s]" />
      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-accent [animation-delay:-0.15s]" />
      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-accent" />
    </span>
  );
}

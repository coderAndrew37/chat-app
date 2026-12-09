// lib/use-dashboard.ts
"use client";
import { useEffect, useSyncExternalStore } from "react";
import { toast } from "sonner";
import { COUNTRIES, type CountryKey } from "./countries";
import { formatMoney, formatUsd, localAmount } from "./money";
import { type DashboardState, type Tx } from "./storage";
import { dashboardStore } from "./store";
import { findNewlyUnlocked, MILESTONES } from "./milestones";
import { uuid } from "./uuid";
import {
  FREE_LIMIT,
  type TaskCompletion,
  type TaskCompletionOf,
  type TaskPayloadByType,
  type TaskType,
  VERIFY_DELAY_MS,
} from "./tasks/types";

export const REVIEW_LIMIT = FREE_LIMIT["hotel-review"];

const genRef = (prefix: string) =>
  prefix +
  Date.now().toString(36).toUpperCase().slice(-5) +
  Array.from(
    { length: 4 },
    () => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.floor(Math.random() * 32)],
  ).join("");

type NewTask = {
  [T in TaskType]: {
    taskType: T;
    taskSlug: string;
    taskTitle: string;
    rewardUsd: number;
    payload: TaskPayloadByType[T];
  };
}[TaskType];

type SubmitReviewInput = {
  hotelSlug: string;
  hotelName: string;
  ratings: Record<string, number>;
  title: string;
  text: string;
  usd: number;
};

// ─── Streak helpers ────────────────────────────────────────────────────

const dayKey = (offset = 0) => {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toLocaleDateString("en-CA");
};

function bumpStreak(s: DashboardState): DashboardState["streak"] {
  const today = dayKey(0);
  const yesterday = dayKey(-1);
  const last = s.streak.lastActiveDay;

  if (last === today) return s.streak;

  if (last === yesterday) {
    const next = s.streak.current + 1;
    return {
      current: next,
      longest: Math.max(s.streak.longest, next),
      lastActiveDay: today,
    };
  }

  return {
    current: 1,
    longest: Math.max(s.streak.longest, 1),
    lastActiveDay: today,
  };
}

function effectiveStreak(s: DashboardState): number {
  const today = dayKey(0);
  const yesterday = dayKey(-1);
  const last = s.streak.lastActiveDay;
  if (last === today || last === yesterday) return s.streak.current;
  return 0;
}

// ─── Milestone unlock helper (batched, defensive) ─────────────────────

function unlockMilestones(next: DashboardState) {
  try {
    const fresh = findNewlyUnlocked(next);
    if (fresh.length === 0) return;

    const updated: DashboardState = {
      ...next,
      milestones: [...next.milestones, ...fresh.map((m) => m.id)],
    };
    dashboardStore.setState(updated);

    // Batch: one toast for all new unlocks, not N concurrent toasts
    if (fresh.length === 1) {
      toast.success(`🏆 ${fresh[0].title} unlocked!`, {
        description: fresh[0].description,
        duration: 5000,
      });
    } else {
      toast.success(`🏆 ${fresh.length} milestones unlocked!`, {
        description: fresh.map((m) => m.title).join(" · "),
        duration: 5500,
      });
    }
  } catch (err) {
    // Milestone checking must never crash the app
    console.error("[unlockMilestones] Failed:", err);
  }
}

// ─── Hook ──────────────────────────────────────────────────────────────

export function useDashboard() {
  const raw = useSyncExternalStore(
    dashboardStore.subscribe,
    dashboardStore.getSnapshot,
    dashboardStore.getServerSnapshot,
  );

  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  useEffect(() => {
    if (!mounted) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    for (const t of raw.tasks) {
      if (t.status !== "Verifying") continue;
      const remaining = Math.max(
        0,
        VERIFY_DELAY_MS - (Date.now() - Date.parse(t.date)),
      );
      timers.push(
        setTimeout(() => {
          try {
            dashboardStore.patchState((s) => {
              const next = {
                ...s,
                tasks: s.tasks.map((task) =>
                  task.id === t.id && task.status === "Verifying"
                    ? { ...task, status: "Verified" as const }
                    : task,
                ),
              };
              setTimeout(() => unlockMilestones(next), 0);
              return next;
            });
          } catch (err) {
            console.error("[verify] Failed:", err);
          }
        }, remaining),
      );
    }
    return () => timers.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mounted]);

  // Defensive: country must exist in COUNTRIES, else fall back to KE
  const rawCountry = raw.profile.country;
  const countryKey: CountryKey =
    rawCountry && rawCountry in COUNTRIES ? (rawCountry as CountryKey) : "KE";
  const country = COUNTRIES[countryKey];

  let earned = 0;
  let withdrawn = 0;
  let pendingWd = 0;
  for (const t of raw.tx) {
    if (t.type === "reward") earned += t.amount;
    else if (t.status === "Paid") withdrawn += t.amount;
    else if (t.status === "Pending") pendingWd += t.amount;
  }
  const pendingRewards = raw.tasks
    .filter((t) => t.status === "Verifying")
    .reduce((a, t) => a + t.rewardLocal, 0);
  const r2 = (n: number) => Math.round(n * 100) / 100;
  const wallet = {
    earned: r2(earned),
    pending: r2(pendingRewards),
    withdrawn: r2(withdrawn),
    avail: r2(earned - pendingRewards - withdrawn - pendingWd),
  };

  const today = new Date().toLocaleDateString("en-CA");
  const dailyCount = raw.tasks.filter(
    (t) => t.date.slice(0, 10) === today && t.status !== "Rejected",
  ).length;

  const verifiedCount = raw.tasks.filter((t) => t.status === "Verified").length;

  const completedFor = (taskType: TaskType, slug: string) =>
    raw.tasks.find((t) => t.taskType === taskType && t.taskSlug === slug);

  const usedFor = (taskType: TaskType) =>
    raw.tasks.filter((t) => t.taskType === taskType && t.status !== "Rejected")
      .length;

  const freeUsedFor = (taskType: TaskType) => usedFor(taskType);
  const paywalledFor = (taskType: TaskType) =>
    usedFor(taskType) >= FREE_LIMIT[taskType];

  const reviews = raw.tasks
    .filter(
      (t): t is TaskCompletionOf<"hotel-review"> =>
        t.taskType === "hotel-review",
    )
    .map((t) => ({
      id: t.id,
      hotelSlug: t.payload.hotelSlug,
      hotelName: t.taskTitle,
      ratings: t.payload.ratings,
      title: t.payload.title,
      text: t.payload.text,
      date: t.date,
      status: t.status,
      reasons: t.reasons,
      usd: t.rewardUsd,
      rate: t.rate,
      localAmount: t.rewardLocal,
    }));

  const reviewsFor = (slug: string) => {
    const t = completedFor("hotel-review", slug);
    if (!t || t.taskType !== "hotel-review") return undefined;
    const p = t.payload;
    return {
      id: t.id,
      hotelSlug: p.hotelSlug,
      hotelName: t.taskTitle,
      ratings: p.ratings,
      title: p.title,
      text: p.text,
      date: t.date,
      status: t.status,
      reasons: t.reasons,
      usd: t.rewardUsd,
      rate: t.rate,
      localAmount: t.rewardLocal,
    };
  };

  const alreadyReviewed = (slug: string) => !!reviewsFor(slug);
  const freeUsed = freeUsedFor("hotel-review");
  const paywalled = paywalledFor("hotel-review");

  const submitTask = (t: NewTask) => {
    try {
      const now = new Date().toISOString();
      const completion = {
        ...t,
        id: uuid(),
        rewardLocal: localAmount(t.rewardUsd, country.rate, country.dec),
        rate: country.rate,
        date: now,
        status: "Verifying" as const,
        reasons: [] as string[],
      } as TaskCompletion;

      const tx: Tx = {
        id: uuid(),
        ref: genRef("HR"),
        type: "reward",
        desc: `${labelFor(t.taskType)}: ${t.taskTitle}`,
        amount: completion.rewardLocal,
        usd: t.rewardUsd,
        rate: country.rate,
        status: "Credited",
        date: now,
        taskType: t.taskType,
      };

      dashboardStore.patchState((s) => ({
        ...s,
        tasks: [completion, ...s.tasks],
        tx: [tx, ...s.tx],
        drafts: Object.fromEntries(
          Object.entries(s.drafts).filter(
            ([k]) => k !== `${t.taskType}:${t.taskSlug}`,
          ),
        ),
        streak: bumpStreak(s),
      }));

      // Defer milestone check so the state commit settles first
      setTimeout(() => unlockMilestones(dashboardStore.getSnapshot()), 0);

      // Schedule the verification flip
      setTimeout(() => {
        try {
          dashboardStore.patchState((s) => ({
            ...s,
            tasks: s.tasks.map((task) =>
              task.id === completion.id
                ? { ...task, status: "Verified" as const }
                : task,
            ),
          }));
          setTimeout(() => unlockMilestones(dashboardStore.getSnapshot()), 0);
        } catch (err) {
          console.error("[verify submitTask] Failed:", err);
        }
      }, VERIFY_DELAY_MS);

      toast.success(
        `Task complete! ${formatMoney(completion.rewardLocal, countryKey)} added to your wallet.`,
      );
    } catch (err) {
      console.error("[submitTask] Failed:", err);
      toast.error("Could not submit task. Please try again.");
      // Re-throw so the caller's onSubmitted does NOT fire on failure
      throw err;
    }
  };

  const saveDraft = (
    taskType: TaskType,
    taskSlug: string,
    payload: Record<string, unknown>,
  ) => {
    dashboardStore.patchState((s) => ({
      ...s,
      drafts: {
        ...s.drafts,
        [`${taskType}:${taskSlug}`]: { taskType, taskSlug, payload },
      },
    }));
  };

  const getDraft = (taskType: TaskType, taskSlug: string) =>
    raw.drafts[`${taskType}:${taskSlug}`];

  const isActivated = raw.profile.accountActivated === true;

  const activateAccount = () => {
    dashboardStore.patchState((s) => ({
      ...s,
      profile: { ...s.profile, accountActivated: true },
    }));
    toast.success("Account activated. You can now withdraw.");
  };

  const save = (next: DashboardState) => {
    dashboardStore.setState(next);
    setTimeout(() => unlockMilestones(dashboardStore.getSnapshot()), 0);
  };

  const money = (n: number) => formatMoney(n, countryKey);
  const usd = formatUsd;
  const toLocal = (u: number) => localAmount(u, country.rate, country.dec);

  const state = raw;

  const streak = {
    current: effectiveStreak(raw),
    longest: raw.streak.longest,
    lastActiveDay: raw.streak.lastActiveDay,
    isActiveToday: raw.streak.lastActiveDay === dayKey(0),
  };

  const milestones = MILESTONES.map((m) => ({
    ...m,
    unlocked: raw.milestones.includes(m.id),
  }));

  return {
    state,
    reviews,
    ready: mounted,
    country,
    countryKey,
    save,
    wallet,
    dailyCount,
    verifiedCount,
    completedFor,
    freeUsedFor,
    paywalledFor,
    submitTask,
    saveDraft,
    getDraft,
    reviewsFor,
    alreadyReviewed,
    freeUsed,
    paywalled,
    submitReview: (r: SubmitReviewInput) => {
      submitTask({
        taskType: "hotel-review",
        taskSlug: r.hotelSlug,
        taskTitle: r.hotelName,
        rewardUsd: r.usd,
        payload: {
          kind: "hotel-review",
          hotelSlug: r.hotelSlug,
          hotelCity: "",
          ratings: {
            overall: r.ratings.overall ?? 0,
            cleanliness: r.ratings.cleanliness ?? 0,
            service: r.ratings.service ?? 0,
            facilities: r.ratings.facilities ?? 0,
            value: r.ratings.value ?? 0,
          },
          title: r.title,
          text: r.text,
        },
      });
    },
    isActivated,
    activateAccount,
    money,
    usd,
    toLocal,
    limit: REVIEW_LIMIT,
    streak,
    milestones,
  };
}

function labelFor(t: TaskType): string {
  switch (t) {
    case "hotel-review":
      return "Review reward";
    case "survey":
      return "Survey reward";
    case "chatting":
      return "Chat reward";
    case "ai-training":
      return "AI task reward";
  }
}

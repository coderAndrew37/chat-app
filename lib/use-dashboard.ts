// lib/use-dashboard.ts
"use client";
import { useSyncExternalStore } from "react";
import { toast } from "sonner";
import { COUNTRIES, type CountryKey } from "./countries";
import { formatMoney, formatUsd, localAmount } from "./money";
import { type DashboardState } from "./storage";
import { dashboardStore } from "./store";
import {
  FREE_LIMIT,
  type TaskCompletion,
  type TaskCompletionOf,
  type TaskPayloadByType,
  type TaskType,
} from "./tasks/types";

export const REVIEW_LIMIT = FREE_LIMIT["hotel-review"]; // legacy export

/**
 * Mirrors TaskCompletion minus the fields the hook fills in.
 * Mapped union so `taskType` and `payload` stay correlated at the call site.
 */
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

  const countryKey = (raw.profile.country || "KE") as CountryKey;
  const country = COUNTRIES[countryKey];

  // ── Wallet ────────────────────────────────────────────────────────────
  // `earned` counts only reward txs that exist — i.e. Verified tasks.
  // `pending` is the sum of Verifying tasks (no tx yet, so not in `earned`).
  // Reward txs are created by the verifier, not by submitTask — this keeps
  // `earned` honest: nothing enters it until the task is approved.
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
    // `pending` is NOT subtracted here — it's not in `earned` yet.
    avail: r2(earned - withdrawn - pendingWd),
  };

  // ── Daily count ───────────────────────────────────────────────────────
  const today = new Date().toLocaleDateString("en-CA");
  const dailyCount = raw.tasks.filter(
    (t) => t.date.slice(0, 10) === today && t.status !== "Rejected",
  ).length;

  const verifiedCount = raw.tasks.filter(
    (t) => t.status === "Verified",
  ).length;

  // ── Per-type helpers ──────────────────────────────────────────────────
  const completedFor = (taskType: TaskType, slug: string) =>
    raw.tasks.find((t) => t.taskType === taskType && t.taskSlug === slug);

  const usedFor = (taskType: TaskType) =>
    raw.tasks.filter(
      (t) => t.taskType === taskType && t.status !== "Rejected",
    ).length;

  const freeUsedFor = (taskType: TaskType) => usedFor(taskType);
  const paywalledFor = (taskType: TaskType) =>
    usedFor(taskType) >= FREE_LIMIT[taskType];

  // ── Backward-compat hotel-review surface ─────────────────────────────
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

  // ── Submit ────────────────────────────────────────────────────────────
  // Creates the Verifying task only. No timer, no tx — the verifier owns
  // the transition and the reward.
  const submitTask = (t: NewTask) => {
    const now = new Date().toISOString();
    const completion = {
      ...t,
      id: crypto.randomUUID(),
      rewardLocal: localAmount(t.rewardUsd, country.rate, country.dec),
      rate: country.rate,
      date: now,
      status: "Verifying" as const,
      reasons: [] as string[],
    } as TaskCompletion;

    dashboardStore.patchState((s) => ({
      ...s,
      tasks: [completion, ...s.tasks],
      drafts: Object.fromEntries(
        Object.entries(s.drafts).filter(
          ([k]) => k !== `${t.taskType}:${t.taskSlug}`,
        ),
      ),
    }));

    toast.success(
      `Task submitted! ${formatMoney(completion.rewardLocal, countryKey)} will be added once verified.`,
    );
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

  // ── Profile / activation ─────────────────────────────────────────────
  const isActivated = raw.profile.accountActivated === true;

  const activateAccount = () => {
    dashboardStore.patchState((s) => ({
      ...s,
      profile: { ...s.profile, accountActivated: true },
    }));
    toast.success("Account activated. You can now withdraw.");
  };

  const save = (next: DashboardState) => dashboardStore.setState(next);

  const money = (n: number) => formatMoney(n, countryKey);
  const usd = formatUsd;
  const toLocal = (u: number) => localAmount(u, country.rate, country.dec);

  const state = raw;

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
  };
}
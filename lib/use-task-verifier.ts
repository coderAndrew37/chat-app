// lib/use-task-verifier.ts
"use client";

import { useEffect } from "react";
import { toast } from "sonner";
import { dashboardStore } from "./store";
import type { Tx } from "./storage";
import {
  VERIFY_DELAY_MS,
  type TaskCompletion,
  type TaskCompletionOf,
  type TaskType,
} from "./tasks/types";

const genRef = (prefix: string) =>
  prefix +
  Date.now().toString(36).toUpperCase().slice(-5) +
  Array.from(
    { length: 4 },
    () => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.floor(Math.random() * 32)],
  ).join("");

const labelFor = (t: TaskType): string => {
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
};

// ─── Quality checks ────────────────────────────────────────────────────
// Only hotel-reviews have a quality gate today. Surveys, chatting, and AI
// tasks auto-approve after the delay. Add checks per task type as needed.

function judgeHotelReview(
  review: TaskCompletionOf<"hotel-review">,
  allReviews: TaskCompletionOf<"hotel-review">[],
): string[] {
  const reasons: string[] = [];
  const title = review.payload.title.trim();
  const text = review.payload.text.trim();
  const haystack = (title + " " + text).toLowerCase();

  if (text.length < 100) {
    reasons.push("Review must be at least 100 characters.");
  }

  const profanity =
    /\b(fuck\w*|shit\w*|bitch\w*|asshole\w*|bastard\w*|cunt\w*|dickhead\w*)\b/i;
  if (profanity.test(haystack)) {
    reasons.push("Review contains offensive language.");
  }

  const normalized = text.toLowerCase().replace(/\s+/g, " ").trim();
  const duplicate = allReviews.find(
    (x) =>
      x.id !== review.id &&
      x.payload.text.toLowerCase().replace(/\s+/g, " ").trim() === normalized,
  );
  if (duplicate) {
    reasons.push("This review is a duplicate of one you already submitted.");
  }

  const uniqueWords = new Set(
    text
      .toLowerCase()
      .split(/\s+/)
      .filter((w) => w.length > 1),
  );
  if (uniqueWords.size < 10) {
    reasons.push(
      "Review doesn't contain enough detail about the property (at least 10 unique words).",
    );
  }

  return reasons;
}

const VERIFIERS: {
  [T in TaskType]: (
    task: TaskCompletionOf<T>,
    all: TaskCompletionOf<T>[],
  ) => string[];
} = {
  "hotel-review": judgeHotelReview,
  survey: () => [],
  chatting: () => [],
  "ai-training": () => [],
};

// ─── The hook ──────────────────────────────────────────────────────────

export function useTaskVerifier() {
  useEffect(() => {
    const settle = () => {
      const s = dashboardStore.getSnapshot();
      const now = Date.now();

      const due = s.tasks.filter(
        (t) =>
          t.status === "Verifying" &&
          now >= Date.parse(t.date) + VERIFY_DELAY_MS,
      );
      if (due.length === 0) return;

      const nextTasks = [...s.tasks];
      const newTx: Tx[] = [];
      let changed = false;

      for (const t of due) {
        const idx = nextTasks.findIndex((x) => x.id === t.id);
        if (idx < 0) continue;

        const sameType = s.tasks.filter(
          (x): x is typeof t => x.taskType === t.taskType,
        );
        const verify = VERIFIERS[t.taskType] as (
          a: TaskCompletion,
          b: TaskCompletion[],
        ) => string[];
        const reasons = verify(t, sameType);

        if (reasons.length > 0) {
          nextTasks[idx] = { ...t, status: "Rejected", reasons };
          toast.error(`Task rejected: ${t.taskTitle}`, {
            description: reasons[0],
          });
        } else {
          nextTasks[idx] = { ...t, status: "Verified", reasons: [] };
          newTx.push({
            id: crypto.randomUUID(),
            ref: genRef("HR"),
            type: "reward",
            desc: `${labelFor(t.taskType)}: ${t.taskTitle}`,
            amount: t.rewardLocal,
            usd: t.rewardUsd,
            rate: t.rate,
            status: "Credited",
            date: new Date().toISOString(),
            taskType: t.taskType,
          });
          toast.success(`Task verified: ${t.taskTitle}`, {
            description: `+${t.rewardLocal.toLocaleString()}`,
          });
        }
        changed = true;
      }

      if (changed) {
        dashboardStore.patchState((prev) => ({
          ...prev,
          tasks: nextTasks,
          tx: [...newTx, ...prev.tx],
        }));
      }
    };

    // Run immediately so a returning user doesn't wait for the interval
    settle();

    const interval = window.setInterval(settle, 5_000);

    const onVisible = () => {
      if (!document.hidden) settle();
    };
    document.addEventListener("visibilitychange", onVisible);

    const onStorage = (e: StorageEvent) => {
      if (e.key === "hotelrate.dashboard.v1") settle();
    };
    window.addEventListener("storage", onStorage);

    return () => {
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("storage", onStorage);
    };
  }, []);
}
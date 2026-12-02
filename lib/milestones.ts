// lib/milestones.ts
import type { DashboardState } from "./storage";

export type MilestoneTier = "bronze" | "silver" | "gold" | "platinum";

export type Milestone = {
  id: string;
  title: string;
  description: string;
  icon: string;
  tier: MilestoneTier;
  /** How to check achievement */
  type: "first-task" | "tasks-count" | "earned-usd" | "streak" | "withdrawal";
  target: number;
};

export const MILESTONES: Milestone[] = [
  {
    id: "first-task",
    type: "first-task",
    target: 1,
    title: "First steps",
    description: "Complete your first task",
    icon: "🎯",
    tier: "bronze",
  },
  {
    id: "earned-5usd",
    type: "earned-usd",
    target: 5,
    title: "First payout",
    description: "Earn your first $5 in rewards",
    icon: "💰",
    tier: "bronze",
  },
  {
    id: "first-withdrawal",
    type: "withdrawal",
    target: 1,
    title: "First cash out",
    description: "Request your first withdrawal",
    icon: "💸",
    tier: "bronze",
  },
  {
    id: "tasks-5",
    type: "tasks-count",
    target: 5,
    title: "Getting serious",
    description: "Complete 5 tasks",
    icon: "⭐",
    tier: "silver",
  },
  {
    id: "streak-3",
    type: "streak",
    target: 3,
    title: "On fire",
    description: "3-day activity streak",
    icon: "🔥",
    tier: "silver",
  },
  {
    id: "earned-50usd",
    type: "earned-usd",
    target: 50,
    title: "Money maker",
    description: "Earn $50 in lifetime rewards",
    icon: "💎",
    tier: "silver",
  },
  {
    id: "tasks-10",
    type: "tasks-count",
    target: 10,
    title: "Pro earner",
    description: "Complete 10 tasks",
    icon: "🏅",
    tier: "gold",
  },
  {
    id: "streak-7",
    type: "streak",
    target: 7,
    title: "Week warrior",
    description: "7-day activity streak",
    icon: "🔥",
    tier: "gold",
  },
  {
    id: "earned-200usd",
    type: "earned-usd",
    target: 200,
    title: "Top performer",
    description: "Earn $200 in lifetime rewards",
    icon: "👑",
    tier: "gold",
  },
  {
    id: "tasks-25",
    type: "tasks-count",
    target: 25,
    title: "Veteran",
    description: "Complete 25 tasks",
    icon: "🎖️",
    tier: "platinum",
  },
  {
    id: "streak-30",
    type: "streak",
    target: 30,
    title: "Unstoppable",
    description: "30-day activity streak",
    icon: "🚀",
    tier: "platinum",
  },
];

export const TIER_STYLES: Record<
  MilestoneTier,
  { bg: string; border: string; text: string; glow: string }
> = {
  bronze: {
    bg: "#fef3c7",
    border: "#f59e0b",
    text: "#92400e",
    glow: "rgba(245,158,11,0.25)",
  },
  silver: {
    bg: "#e5e7eb",
    border: "#9ca3af",
    text: "#374151",
    glow: "rgba(156,163,175,0.25)",
  },
  gold: {
    bg: "#fef9c3",
    border: "#eab308",
    text: "#713f12",
    glow: "rgba(234,179,8,0.3)",
  },
  platinum: {
    bg: "#ede9fe",
    border: "#8b5cf6",
    text: "#5b21b6",
    glow: "rgba(139,92,246,0.3)",
  },
};

/** Is a milestone achieved given current state? */
export function isMilestoneAchieved(m: Milestone, s: DashboardState): boolean {
  switch (m.type) {
    case "first-task":
      return s.tasks.some((t) => t.status !== "Rejected");
    case "tasks-count":
      return s.tasks.filter((t) => t.status === "Verified").length >= m.target;
    case "earned-usd": {
      const usd = s.tx
        .filter((t) => t.type === "reward")
        .reduce((a, t) => a + (t.usd ?? 0), 0);
      return usd >= m.target;
    }
    case "streak":
      return s.streak.current >= m.target;
    case "withdrawal":
      return s.tx.some(
        (t) => t.type === "withdrawal" && t.status !== "Cancelled",
      );
    default:
      return false;
  }
}

/** Returns milestone IDs that should now be unlocked but aren't yet. */
export function findNewlyUnlocked(s: DashboardState): Milestone[] {
  const already = new Set(s.milestones);
  return MILESTONES.filter(
    (m) => !already.has(m.id) && isMilestoneAchieved(m, s),
  );
}
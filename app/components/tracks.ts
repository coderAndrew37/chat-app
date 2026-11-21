// app/components/tracks.ts
export type TrackKey = "chatting" | "hotels" | "ai-training" | "surveys";

export interface Track {
  key: TrackKey;
  emoji: string;
  title: string;
  description: string;
  earnings: string;
  href: string;
  /** Tailwind classes for the accent — icon bg + text, kept inline so Tailwind's JIT sees them */
  accentIconBg: string;
  accentText: string;
  accentBorder: string;
}

export const TRACKS: Track[] = [
  {
    key: "chatting",
    emoji: "💬",
    title: "Chat with Foreigners",
    description:
      "Message real people from around the world, get paid per conversation.",
    earnings: "KES 6,000 – 28,000 / month",
    href: "/earn/chatting",
    accentIconBg: "bg-rose-100",
    accentText: "text-rose-600",
    accentBorder: "hover:border-rose-300",
  },
  {
    key: "hotels",
    emoji: "🏨",
    title: "Review Hotels",
    description:
      "Honest reviews of real hotels, lodges and resorts across the region.",
    earnings: "KES 250 – 800 / review",
    href: "/earn/hotel-reviews",
    accentIconBg: "bg-amber-100",
    accentText: "text-amber-700",
    accentBorder: "hover:border-amber-300",
  },
  {
    key: "ai-training",
    emoji: "🤖",
    title: "AI Training",
    description:
      "Rank AI responses, label datasets, and help train the next generation of models.",
    earnings: "KES 90 – 200 / task",
    href: "/earn/ai-training",
    accentIconBg: "bg-violet-100",
    accentText: "text-violet-700",
    accentBorder: "hover:border-violet-300",
  },
  {
    key: "surveys",
    emoji: "📋",
    title: "Surveys",
    description:
      "Share opinions on brands, products and services. Quick tasks, quick payouts.",
    earnings: "KES 80 – 350 / survey",
    href: "/earn/surveys",
    accentIconBg: "bg-emerald-100",
    accentText: "text-emerald-700",
    accentBorder: "hover:border-emerald-300",
  },
];
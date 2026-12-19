export type TeaserKind = "chatting" | "moderation" | "labelling" | "surveys";

export interface TrackConfig {
  slug: string;
  route: string;
  name: string;
  price: number;
  payout: string;
  badge: string;
  headline: string;
  subhead: string;
  pain: string;
  image: string;
  heroBullets: string[];
  steps: { title: string; desc: string }[];
  included: string[];
  faqs: { q: string; a: string }[];
  teaser: TeaserKind;
}

const CHECKOUT_BASE =
  process.env.NEXT_PUBLIC_CHECKOUT_BASE_URL ?? "https://www.lipwahub.site";

export function checkoutUrl(slug: string) {
  return `${CHECKOUT_BASE}/signup?product=${slug}`;
}

export const TRACKS: Record<
  "chatting" | "labelling" | "moderation" | "surveys",
  TrackConfig
> = {
  chatting: {
    slug: "chatting-with-foreigners",
    route: "/chat",
    name: "Chatting with Foreigners",
    price: 200,
    payout: "KES 900 – 2,500 / week",
    badge: "Most Popular · Easiest Start",
    headline: "Get Paid to Chat with Foreigners",
    subhead:
      "Reply to real people from the US, UK, Europe and Australia. No experience or laptop needed — works from your phone.",
    pain: "Most people scroll for hours waiting for something that actually pays. This account puts live foreigner chats in front of you the moment you unlock.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=80",
    heroBullets: [
      "Starter reply scripts included",
      "No experience needed — just friendly & consistent",
      "Withdraw straight to M-Pesa",
      "80% of beginners unlock this track first",
    ],
    steps: [
      {
        title: "1. Unlock account — KES 200",
        desc: "One-time M-Pesa payment via LipwaHub.",
      },
      {
        title: "2. Open live chat queue",
        desc: "Pick online foreigners and reply to their messages.",
      },
      {
        title: "3. Cash out on M-Pesa",
        desc: "Withdraw once you hit the minimum threshold.",
      },
    ],
    included: [
      "Instant access to the chatting queue",
      "Starter reply scripts & conversation topics",
      "Guidelines so chats get approved",
      "M-Pesa payout walkthrough",
    ],
    faqs: [
      {
        q: "Do I need good English?",
        a: "Basic conversational English is enough. You are paid to be friendly and engaging, not academic.",
      },
      {
        q: "Can I use my phone only?",
        a: "Yes. The whole track runs in your phone browser.",
      },
      {
        q: "Why KES 200?",
        a: "It's a one-time verification and onboarding fee. There is no monthly subscription.",
      },
    ],
    teaser: "chatting",
  },

  labelling: {
    slug: "data-labelling-account",
    route: "/data-labelling",
    name: "Data Labelling",
    price: 150,
    payout: "KES 600 – 1,500 / week",
    badge: "Lowest Entry",
    headline: "Get Paid to Label Data for AI",
    subhead:
      "Tag images, text and short datasets that train AI systems. Simple, steady tasks you can do from your phone.",
    pain: "If you want the cheapest way to start remote work without talking to anyone, data labelling is the lowest-risk entry point.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80",
    heroBullets: [
      "Simple image & text tagging",
      "Beginner guide included",
      "No interviews or CV required",
      "Lower entry price — KES 150",
    ],
    steps: [
      { title: "1. Unlock — KES 150", desc: "One-time M-Pesa payment." },
      {
        title: "2. Complete tasks",
        desc: "Follow the simple labelling guide and submit.",
      },
      {
        title: "3. Withdraw to M-Pesa",
        desc: "Approved tasks add to your balance.",
      },
    ],
    included: [
      "Labelling platform access instructions",
      "Task quality checklist so submissions are approved",
      "M-Pesa withdrawal guide",
      "Beginner walkthrough",
    ],
    faqs: [
      {
        q: "Do I need a laptop?",
        a: "No. The labelling tasks work on modern smartphones.",
      },
      {
        q: "How long does approval take?",
        a: "Depends on task review cycles, but approval status shows on your account.",
      },
      {
        q: "Is KES 150 a subscription?",
        a: "No. It is a one-time unlock fee.",
      },
    ],
    teaser: "labelling",
  },

  moderation: {
    slug: "chat-moderation-account",
    route: "/chat-moderation",
    name: "Chat Moderation",
    price: 250,
    payout: "KES 1,500 – 3,500 / week",
    badge: "Highest Payout",
    headline: "Get Paid to Moderate Chats & Keep Communities Safe",
    subhead:
      "Review conversations, flag abuse and approve clean chats. Highest payout track with priority onboarding.",
    pain: "If you want the highest weekly ceiling and don't mind following safety rules, moderation pays more because you handle real trust & safety decisions.",
    image:
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1000&q=80",
    heroBullets: [
      "Premium moderation dashboard access",
      "Rules & escalation cheat-sheet included",
      "Highest daily task limit",
      "Priority onboarding",
    ],
    steps: [
      { title: "1. Unlock — KES 250", desc: "One-time M-Pesa payment." },
      {
        title: "2. Moderate chats",
        desc: "Review flagged messages and apply rules.",
      },
      {
        title: "3. Withdraw fast",
        desc: "Highest payout track — withdraw to M-Pesa.",
      },
    ],
    included: [
      "Moderation dashboard access instructions",
      "Rulebook & escalation cheat-sheet",
      "Priority onboarding checklist",
      "M-Pesa payout guide",
    ],
    faqs: [
      {
        q: "Is moderation hard?",
        a: "It requires attention to rules and fair judgment, but the cheat-sheet covers every scenario.",
      },
      {
        q: "Why is it KES 250?",
        a: "It unlocks the highest-paying queue and priority onboarding.",
      },
      {
        q: "Can I upgrade from Chatting?",
        a: "Yes. Unlock this account separately whenever you're ready.",
      },
    ],
    teaser: "moderation",
  },

  surveys: {
    slug: "surveys-account",
    route: "/surveys",
    name: "Paid Surveys",
    price: 100,
    payout: "KES 300 – 900 / week",
    badge: "Quickest Cashout",
    headline: "Get Paid for Your Opinion",
    subhead:
      "Answer short consumer surveys about brands, apps and daily habits. Fast, phone-friendly tasks with low effort.",
    pain: "If you want the fastest, lowest-effort entry into online earnings, surveys let you start in minutes without chatting or complex tasks.",
    image:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1000&q=80",
    heroBullets: [
      "Short 3–5 minute surveys",
      "No experience or laptop needed",
      "Lowest entry price — KES 100",
      "Withdraw to M-Pesa",
    ],
    steps: [
      { title: "1. Unlock — KES 100", desc: "One-time M-Pesa payment." },
      {
        title: "2. Answer surveys",
        desc: "Pick open surveys and submit honest answers.",
      },
      {
        title: "3. Withdraw to M-Pesa",
        desc: "Approved surveys add to your balance.",
      },
    ],
    included: [
      "Access to paid survey queue",
      "Profile checklist for higher survey approvals",
      "Payout guide",
      "Beginner walkthrough",
    ],
    faqs: [
      { q: "How long is a survey?", a: "Usually 3–6 minutes on your phone." },
      { q: "Is KES 100 a monthly fee?", a: "No. It is a one-time unlock fee." },
      {
        q: "Can I combine with other tracks?",
        a: "Yes. Each track is unlocked separately.",
      },
    ],
    teaser: "surveys",
  },
};

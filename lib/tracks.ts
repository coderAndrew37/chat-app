export type TeaserKind = "chatting" | "moderation" | "labelling" | "surveys";

export interface TrackConfig {
  slug: string;
  route: string;
  name: string;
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
  ctaLabel: string;
}

export function checkoutUrl(slug: string) {
  return `/go/${slug}`;
}

export const TRACKS: Record<
  "chatting" | "labelling" | "moderation" | "surveys" | "hotel-reviews",
  TrackConfig
> = {
  chatting: {
    slug: "chatting-with-foreigners",
    route: "/chat",
    name: "Chatting with Foreigners",
    payout: "KES 900 – 2,500 / week",
    badge: "Most Popular · Easiest Start",
    headline: "Get Paid to Chat with Foreigners",
    subhead:
      "Reply to real people from the US, UK, Europe and Australia. No experience or laptop needed — works from your phone.",
    pain: "Most people scroll for hours waiting for something that actually pays. Chatting with Foreigners puts live foreigner chats in front of you the moment you activate your account.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=80",
    heroBullets: [
      "Starter reply scripts included",
      "No experience needed — just friendly & consistent",
      "Withdraw straight to M-Pesa",
      "80% of beginners start here",
    ],
    steps: [
      {
        title: "1. Activate your account",
        desc: "Create your account and get immediate access to the chat queue.",
      },
      {
        title: "2. Chat with online foreigners",
        desc: "Pick who is online, read the brief, and reply naturally.",
      },
      {
        title: "3. Cash out on M-Pesa",
        desc: "Withdraw your approved earnings straight to M-Pesa.",
      },
    ],
    included: [
      "Access to the live chatting queue",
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
        a: "Yes. The whole track runs in your phone browser. No laptop is needed.",
      },
      {
        q: "How much can I earn?",
        a: "Earnings depend on how active you are and how many chats get approved. Top members make KES 900–2,500 per week; there is no guaranteed income.",
      },
      {
        q: "How do withdrawals work?",
        a: "Approved chats add to your balance. Once you reach the minimum threshold, request an M-Pesa payout from your dashboard.",
      },
      {
        q: "Do I need experience?",
        a: "No. The starter scripts and guidelines cover what to say, which topics work, and what to avoid.",
      },
      {
        q: "Are the foreigners real people?",
        a: "Yes — every profile in the queue is a real person waiting for a conversation. The rate shown on each profile is what you earn for that chat.",
      },
    ],
    ctaLabel: "Start chatting now",
    teaser: "chatting",
  },

  labelling: {
    slug: "data-labelling-account",
    route: "/data-labelling",
    name: "Data Labelling",
    payout: "KES 600 – 1,500 / week",
    badge: "Lowest Entry",
    headline: "Get Paid to Label Data for AI",
    subhead:
      "Tag images, text and short datasets that train AI systems. Simple, steady tasks you can do from your phone.",
    pain: "If you want a straightforward way to start remote work without talking to anyone, data labelling is the easiest place to begin.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80",
    heroBullets: [
      "Simple image & text tagging",
      "Beginner guide included",
      "No interviews or CV required",
      "Phone-friendly batches",
    ],
    steps: [
      {
        title: "1. Activate your account",
        desc: "Get immediate access to the labelling queue.",
      },
      {
        title: "2. Complete tasks",
        desc: "Follow the simple labelling guide and submit each batch.",
      },
      {
        title: "3. Withdraw to M-Pesa",
        desc: "Approved tasks add to your balance for M-Pesa withdrawal.",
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
        a: "Depends on task review cycles, but approval status shows on your account and updates as batches are reviewed.",
      },
      {
        q: "Is there a monthly fee?",
        a: "No. There are no monthly or recurring fees.",
      },
      {
        q: "What kind of tasks will I do?",
        a: "Categorising product photos, marking review sentiment, tagging customer intents, checking short voice clips, and similar AI training tasks.",
      },
      {
        q: "How much can I earn?",
        a: "Earnings depend on how many batches you complete and how accurate they are. Active labelers make KES 600–1,500 per week. No income is guaranteed.",
      },
      {
        q: "What happens if a submission is rejected?",
        a: "You'll see the reason on your account. Fix it and resubmit, or move to the next batch. Following the checklist keeps your accuracy high.",
      },
    ],
    ctaLabel: "Start labelling now",
    teaser: "labelling",
  },

  moderation: {
    slug: "chat-moderation-account",
    route: "/chat-moderation",
    name: "Chat Moderation",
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
      {
        title: "1. Activate your account",
        desc: "Get priority onboarding into the moderation queue.",
      },
      {
        title: "2. Moderate chats",
        desc: "Review flagged messages and apply the rules.",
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
        a: "It requires attention to rules and fair judgment, but the cheat-sheet covers every scenario you'll meet.",
      },
      {
        q: "Why is this the highest payout tier?",
        a: "Because moderation protects users and platform safety, so it carries the highest rates and priority onboarding.",
      },
      {
        q: "Can I upgrade from Chatting?",
        a: "Yes. You can activate this account separately whenever you're ready, while keeping your chatting account.",
      },
      {
        q: "How much can I earn?",
        a: "Earnings depend on the number of cases you review and how accurately you apply rules. Active moderators make KES 5000–15000 per week. No income is guaranteed.",
      },
      {
        q: "What do I actually do?",
        a: "Review flagged conversations, decide if they break a rule, and pick the right action — warn, remove, suspend, or escalate.",
      },
      {
        q: "Do I need a laptop?",
        a: "No. The moderation dashboard works from a modern smartphone browser.",
      },
    ],
    ctaLabel: "Activate moderation account",
    teaser: "moderation",
  },

  surveys: {
    slug: "surveys-account",
    route: "/surveys",
    name: "Paid Surveys",
    payout: "KES 3000 – 9000 / week",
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
      "Lowest effort entry",
      "Withdraw to M-Pesa",
    ],
    steps: [
      {
        title: "1. Activate your account",
        desc: "Get immediate access to the survey queue.",
      },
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
      "Access to the paid survey queue",
      "Profile checklist for higher survey approvals",
      "Payout guide",
      "Beginner walkthrough",
    ],
    faqs: [
      { q: "How long is a survey?", a: "Usually 3–6 minutes on your phone." },
      {
        q: "Is there a monthly fee?",
        a: "No. There are no monthly or recurring fees.",
      },
      {
        q: "Can I combine with other tracks?",
        a: "Yes. Each track is activated separately, so you can run surveys alongside chatting or labelling.",
      },
      {
        q: "How much can I earn?",
        a: "Each survey pays a fixed reward shown before you start. Active members make KES 3000–9000 per week; no income is guaranteed.",
      },
      {
        q: "Why do some surveys get rejected?",
        a: "Usually because of inconsistent answers or rushing past attention checks. Answer honestly and finish each survey in one sitting.",
      },
      {
        q: "Do I need a laptop?",
        a: "No. Surveys work on any modern smartphone browser.",
      },
    ],
    ctaLabel: "Start surveys now",
    teaser: "surveys",
  },

  "hotel-reviews": {
    // NOTE: routes to the data-labelling slug until hotel-reviews account is set up
    slug: "data-labelling-account",
    route: "/hotel-reviews",
    name: "Hotel Reviews",
    payout: "KES 5000 – 11,800 / week",
    badge: "New Track",
    headline: "Get Paid to Review Hotels & Resorts",
    subhead:
      "Share honest feedback on hotels, lodges and resorts across the region. Simple written reviews from your phone.",
    pain: "If you enjoy travel and writing short, honest feedback, hotel reviews are one of the easiest tracks to start without talking to anyone.",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80",
    heroBullets: [
      "Short written hotel reviews",
      "No experience or laptop needed",
      "Phone-friendly submission",
      "Withdraw to M-Pesa",
    ],
    steps: [
      {
        title: "1. Activate your account",
        desc: "Get immediate access to the review queue.",
      },
      {
        title: "2. Write reviews",
        desc: "Follow the simple review template and submit.",
      },
      {
        title: "3. Withdraw to M-Pesa",
        desc: "Approved reviews add to your balance.",
      },
    ],
    included: [
      "Hotel review platform access instructions",
      "Review quality checklist so submissions get approved",
      "M-Pesa withdrawal guide",
      "Beginner walkthrough",
    ],
    faqs: [
      {
        q: "Do I need to travel to write reviews?",
        a: "No. Reviews are based on information and guidelines provided inside the platform.",
      },
      {
        q: "Do I need a laptop?",
        a: "No. Reviews can be submitted from a modern smartphone.",
      },
      {
        q: "Is there a monthly fee?",
        a: "No. There are no monthly or recurring fees.",
      },
      {
        q: "How much can I earn?",
        a: "Earnings depend on how many reviews you submit and how many are approved. Active members make KES 5000–15,000 per week. No income is guaranteed.",
      },
      {
        q: "What kind of hotels will I review?",
        a: "Hotels, lodges and resorts across the region. Each review has a template showing what to cover — cleanliness, service, facilities and value.",
      },
      {
        q: "What if a review is rejected?",
        a: "You'll see the reason on your account. Follow the checklist to avoid rejections on the next batch.",
      },
    ],
    ctaLabel: "Start reviewing now",
    teaser: "labelling",
  },
};

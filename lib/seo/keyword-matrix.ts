export type Market = {
  country: string;
  countryCode: string;
  demonym: string;
  slug: string;
  currency: string;
  payment: string;
  paymentSlug: string;
  mobileOperator: string;
  topEarning: string;
  avgEarning: string;
  locale: string;
};

export type JobType = {
  slug: string;
  title: string;
  shortTitle: string;
  icon: string;
  tagline: string;
  description: string;
  badge: string;
  searchVolumeTier: "high" | "medium" | "low";
  status: "live" | "coming-soon";
  dashboardRoute?: string;
};

// ─── Markets (6 live countries — expand later) ────────────────────────────────

export const MARKETS: Market[] = [
  {
    slug: "kenya",
    country: "Kenya",
    countryCode: "ke",
    demonym: "Kenyans",
    currency: "KES",
    payment: "M-Pesa",
    paymentSlug: "mpesa",
    mobileOperator: "Safaricom",
    avgEarning: "KES 15,000",
    topEarning: "KES 55,000",
    locale: "en-KE",
  },
  {
    slug: "uganda",
    country: "Uganda",
    countryCode: "ug",
    demonym: "Ugandans",
    currency: "UGX",
    payment: "MTN MoMo & Airtel Money",
    paymentSlug: "mtn-momo",
    mobileOperator: "MTN or Airtel",
    avgEarning: "UGX 450,000",
    topEarning: "UGX 1,600,000",
    locale: "en-UG",
  },
  {
    slug: "tanzania",
    country: "Tanzania",
    countryCode: "tz",
    demonym: "Tanzanians",
    currency: "TZS",
    payment: "M-Pesa & Tigo Pesa",
    paymentSlug: "m-pesa-tigo",
    mobileOperator: "Vodacom or Tigo",
    avgEarning: "TZS 350,000",
    topEarning: "TZS 1,200,000",
    locale: "sw-TZ",
  },
  {
    slug: "botswana",
    country: "Botswana",
    countryCode: "bw",
    demonym: "Batswana",
    currency: "BWP",
    payment: "Orange Money",
    paymentSlug: "orange-money",
    mobileOperator: "Orange or Mascom",
    avgEarning: "BWP 1,500",
    topEarning: "BWP 5,200",
    locale: "en-BW",
  },
  {
    slug: "ghana",
    country: "Ghana",
    countryCode: "gh",
    demonym: "Ghanaians",
    currency: "GHS",
    payment: "MTN MoMo",
    paymentSlug: "mtn-momo",
    mobileOperator: "MTN",
    avgEarning: "GHS 1,800",
    topEarning: "GHS 6,500",
    locale: "en-GH",
  },
  {
    slug: "south-africa",
    country: "South Africa",
    countryCode: "za",
    demonym: "South Africans",
    currency: "ZAR",
    payment: "SnapScan & EFT",
    paymentSlug: "snapscan",
    mobileOperator: "Vodacom or MTN",
    avgEarning: "ZAR 2,800",
    topEarning: "ZAR 9,500",
    locale: "en-ZA",
  },
];

// ─── Job Types (5 live tracks) ────────────────────────────────────────────────

export const JOB_TYPES: JobType[] = [
  {
    slug: "chatting",
    title: "Chatting with Foreigners",
    shortTitle: "chatting",
    icon: "💬",
    tagline: "Message real people abroad. Get paid per chat.",
    description:
      "Reply to real people from the US, UK, Europe and Australia. No experience or laptop needed.",
    badge: "Most popular",
    searchVolumeTier: "high",
    status: "live",
    dashboardRoute: "/go/chatting-with-foreigners",
  },
  {
    slug: "chat-moderation",
    title: "Chat Moderation",
    shortTitle: "moderation",
    icon: "🛡️",
    tagline: "Review flagged chats and keep communities safe.",
    description:
      "Review flagged conversations, apply safety rules, and escalate policy issues. Highest payout tier.",
    badge: "Highest payout",
    searchVolumeTier: "high",
    status: "live",
    dashboardRoute: "/go/chat-moderation-account",
  },
  {
    slug: "data-labelling",
    title: "Data Labelling",
    shortTitle: "data labelling",
    icon: "🤖",
    tagline: "Label images, text and audio to train AI.",
    description:
      "Tag images, text and short audio clips that train AI systems. Simple, steady tasks.",
    badge: "Steady work",
    searchVolumeTier: "high",
    status: "live",
    dashboardRoute: "/go/data-labelling-account",
  },
  {
    slug: "surveys",
    title: "Paid Surveys",
    shortTitle: "surveys",
    icon: "📋",
    tagline: "Quick consumer surveys about brands and apps.",
    description:
      "Share opinions on brands, products and services. Short 3–6 minute sessions.",
    badge: "Quickest",
    searchVolumeTier: "high",
    status: "live",
    dashboardRoute: "/go/surveys-account",
  },
  {
    slug: "data-labelling",
    title: "Hotel Reviews",
    shortTitle: "hotel reviews",
    icon: "🏨",
    tagline: "Write honest reviews of real properties.",
    description:
      "Write honest reviews of hotels, lodges and resorts across the region. Simple templates included.",
    badge: "New track",
    searchVolumeTier: "high",
    status: "live",
    dashboardRoute: "/go/hotel-reviews-account",
  },
  {
    slug: "swahili-teaching",
    title: "Teach Swahili Online",
    shortTitle: "Swahili teaching",
    icon: "🌍",
    tagline: "Foreigners pay to learn what you already speak fluently.",
    description:
      "One-on-one and group lessons for international learners via video or chat.",
    badge: "Coming soon",
    searchVolumeTier: "medium",
    status: "coming-soon",
  },
  {
    slug: "academic-writing",
    title: "Academic Writing",
    shortTitle: "academic writing",
    icon: "📚",
    tagline: "Earn top rates writing essays and research papers.",
    description:
      "Essay writing, research papers, and coursework for international clients.",
    badge: "Coming soon",
    searchVolumeTier: "medium",
    status: "coming-soon",
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

export const LIVE_JOB_TYPES = JOB_TYPES.filter((j) => j.status === "live");
export const ALL_COUNTRY_SLUGS = MARKETS.map((m) => m.slug);
export const ALL_JOB_SLUGS = JOB_TYPES.map((j) => j.slug);

export function getMarket(slug: string): Market {
  const m = MARKETS.find((m) => m.slug === slug);
  if (!m) throw new Error(`Unknown market slug: ${slug}`);
  return m;
}

export function getJobType(slug: string): JobType {
  const j = JOB_TYPES.find((j) => j.slug === slug);
  if (!j) throw new Error(`Unknown job type slug: ${slug}`);
  return j;
}

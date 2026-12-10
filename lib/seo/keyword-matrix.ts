import { VELLOEARN_REGISTER_URL } from "../constants";

export type Market = {
  country: string;
  countryCode: string;
  demonym: string;
  slug: string;
  currency: string;
  payment: string;
  paymentSlug: string;
  mobileOperator: string;
  activationFee: string;
  topEarning: string;
  avgEarning: string;
  locale: string;
  cities: City[];
};

export type City = {
  name: string;
  slug: string;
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

// ─── Markets ─────────────────────────────────────────────────────────────────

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
    activationFee: "KES 450",
    avgEarning: "KES 15,000",
    topEarning: "KES 55,000",
    locale: "en-KE",
    cities: [
      { name: "Nairobi", slug: "nairobi" },
      { name: "Mombasa", slug: "mombasa" },
      { name: "Kisumu", slug: "kisumu" },
      { name: "Nakuru", slug: "nakuru" },
    ],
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
    activationFee: "GHS 50",
    avgEarning: "GHS 1,800",
    topEarning: "GHS 6,500",
    locale: "en-GH",
    cities: [
      { name: "Accra", slug: "accra" },
      { name: "Kumasi", slug: "kumasi" },
      { name: "Tamale", slug: "tamale" },
      { name: "Takoradi", slug: "takoradi" },
    ],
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
    activationFee: "UGX 15,000",
    avgEarning: "UGX 450,000",
    topEarning: "UGX 1,600,000",
    locale: "en-UG",
    cities: [
      { name: "Kampala", slug: "kampala" },
      { name: "Entebbe", slug: "entebbe" },
      { name: "Jinja", slug: "jinja" },
      { name: "Mbarara", slug: "mbarara" },
    ],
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
    activationFee: "BWP 50",
    avgEarning: "BWP 1,500",
    topEarning: "BWP 5,200",
    locale: "en-BW",
    cities: [
      { name: "Gaborone", slug: "gaborone" },
      { name: "Francistown", slug: "francistown" },
      { name: "Molepolole", slug: "molepolole" },
      { name: "Maun", slug: "maun" },
    ],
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
    activationFee: "TZS 10,000",
    avgEarning: "TZS 350,000",
    topEarning: "TZS 1,200,000",
    locale: "sw-TZ",
    cities: [
      { name: "Dar es Salaam", slug: "dar-es-salaam" },
      { name: "Arusha", slug: "arusha" },
      { name: "Mwanza", slug: "mwanza" },
      { name: "Dodoma", slug: "dodoma" },
      { name: "Zanzibar", slug: "zanzibar" },
    ],
  },
  {
    slug: "zambia",
    country: "Zambia",
    countryCode: "zm",
    demonym: "Zambians",
    currency: "ZMW",
    payment: "MTN & Airtel Money",
    paymentSlug: "mtn-airtel-zm",
    mobileOperator: "MTN or Airtel",
    activationFee: "ZMW 80",
    avgEarning: "ZMW 2,500",
    topEarning: "ZMW 8,500",
    locale: "en-ZM",
    cities: [
      { name: "Lusaka", slug: "lusaka" },
      { name: "Ndola", slug: "ndola" },
      { name: "Kitwe", slug: "kitwe" },
      { name: "Livingstone", slug: "livingstone" },
    ],
  },
  {
    slug: "nigeria",
    country: "Nigeria",
    countryCode: "ng",
    demonym: "Nigerians",
    currency: "NGN",
    payment: "OPay & PalmPay",
    paymentSlug: "opay-palmpay",
    mobileOperator: "MTN or Airtel",
    activationFee: "NGN 2,000",
    avgEarning: "NGN 120,000",
    topEarning: "NGN 450,000",
    locale: "en-NG",
    cities: [
      { name: "Lagos", slug: "lagos" },
      { name: "Abuja", slug: "abuja" },
      { name: "Port Harcourt", slug: "port-harcourt" },
      { name: "Ibadan", slug: "ibadan" },
      { name: "Kano", slug: "kano" },
    ],
  },
  {
    slug: "cameroon",
    country: "Cameroon",
    countryCode: "cm",
    demonym: "Cameroonians",
    currency: "XAF",
    payment: "MTN MoMo & Orange Money",
    paymentSlug: "mtn-orange-cm",
    mobileOperator: "MTN or Orange",
    activationFee: "XAF 2,000",
    avgEarning: "XAF 85,000",
    topEarning: "XAF 300,000",
    locale: "en-CM",
    cities: [
      { name: "Douala", slug: "douala" },
      { name: "Yaoundé", slug: "yaounde" },
      { name: "Bamenda", slug: "bamenda" },
      { name: "Garoua", slug: "garoua" },
    ],
  },
  {
    slug: "saudi-arabia",
    country: "Saudi Arabia",
    countryCode: "sa",
    demonym: "Kenyans in Saudi Arabia",
    currency: "KES / SAR",
    payment: "Direct M-Pesa & STC Pay",
    paymentSlug: "mpesa-saudi",
    mobileOperator: "STC, Mobily, or Safaricom",
    activationFee: "KES 450 (or ~SAR 15)",
    avgEarning: "KES 25,000",
    topEarning: "KES 75,000",
    locale: "en-SA",
    cities: [
      { name: "Riyadh", slug: "riyadh" },
      { name: "Jeddah", slug: "jeddah" },
      { name: "Dammam", slug: "dammam" },
      { name: "Mecca", slug: "mecca" },
      { name: "Medina", slug: "medina" },
    ],
  },
  {
    slug: "zimbabwe",
    country: "Zimbabwe",
    countryCode: "zw",
    demonym: "Zimbabweans",
    currency: "USD",
    payment: "EcoCash & InnBucks",
    paymentSlug: "ecocash",
    mobileOperator: "Econet or NetOne",
    activationFee: "USD 3",
    avgEarning: "USD 120",
    topEarning: "USD 450",
    locale: "en-ZW",
    cities: [
      { name: "Harare", slug: "harare" },
      { name: "Bulawayo", slug: "bulawayo" },
      { name: "Chitungwiza", slug: "chitungwiza" },
      { name: "Mutare", slug: "mutare" },
    ],
  },
  {
    slug: "rwanda",
    country: "Rwanda",
    countryCode: "rw",
    demonym: "Rwandans",
    currency: "RWF",
    payment: "MTN MoMo & Airtel Money",
    paymentSlug: "mtn-airtel-rw",
    mobileOperator: "MTN or Airtel",
    activationFee: "RWF 1,000",
    avgEarning: "RWF 150,000",
    topEarning: "RWF 500,000",
    locale: "en-RW",
    cities: [
      { name: "Kigali", slug: "kigali" },
      { name: "Butare", slug: "butare" },
      { name: "Gisenyi", slug: "gisenyi" },
      { name: "Ruhengeri", slug: "ruhengeri" },
    ],
  },
  {
    slug: "egypt",
    country: "Egypt",
    countryCode: "eg",
    demonym: "Egyptians",
    currency: "EGP",
    payment: "Fawry & Vodafone Cash",
    paymentSlug: "fawry-vodafone",
    mobileOperator: "Vodafone or Orange",
    activationFee: "EGP 50",
    avgEarning: "EGP 3,000",
    topEarning: "EGP 10,000",
    locale: "en-EG",
    cities: [
      { name: "Cairo", slug: "cairo" },
      { name: "Alexandria", slug: "alexandria" },
      { name: "Giza", slug: "giza" },
      { name: "Sharm El Sheikh", slug: "sharm-el-sheikh" },
    ],
  },
  {
    slug: "qatar",
    country: "Qatar",
    countryCode: "qa",
    demonym: "Kenyans in Qatar",
    currency: "KES / QAR",
    payment: "Direct M-Pesa & Ooredoo Money",
    paymentSlug: "mpesa-qatar",
    mobileOperator: "Ooredoo, Vodafone, or Safaricom",
    activationFee: "KES 450 (or ~QAR 12)",
    avgEarning: "KES 25,000",
    topEarning: "KES 70,000",
    locale: "en-QA",
    cities: [
      { name: "Doha", slug: "doha" },
      { name: "Al Rayyan", slug: "al-rayyan" },
      { name: "Al Wakrah", slug: "al-wakrah" },
      { name: "Lusail", slug: "lusail" },
    ],
  },
  {
    slug: "oman",
    country: "Oman",
    countryCode: "om",
    demonym: "Kenyans in Oman",
    currency: "KES / OMR",
    payment: "Direct M-Pesa & Bank Transfer",
    paymentSlug: "mpesa-oman",
    mobileOperator: "Omantel, Ooredoo, or Safaricom",
    activationFee: "KES 450 (or ~OMR 1.3)",
    avgEarning: "KES 22,000",
    topEarning: "KES 65,000",
    locale: "en-OM",
    cities: [
      { name: "Muscat", slug: "muscat" },
      { name: "Salalah", slug: "salalah" },
      { name: "Sohar", slug: "sohar" },
      { name: "Seeb", slug: "seeb" },
    ],
  },
  {
    slug: "lebanon",
    country: "Lebanon",
    countryCode: "lb",
    demonym: "Kenyans in Lebanon",
    currency: "KES / USD",
    payment: "Direct M-Pesa & Whish Money",
    paymentSlug: "mpesa-lebanon",
    mobileOperator: "Alfa, Touch, or Safaricom",
    activationFee: "KES 450 (or ~$3.50)",
    avgEarning: "KES 20,000",
    topEarning: "KES 60,000",
    locale: "en-LB",
    cities: [
      { name: "Beirut", slug: "beirut" },
      { name: "Tripoli", slug: "tripoli" },
      { name: "Sidon", slug: "sidon" },
      { name: "Jounieh", slug: "jounieh" },
    ],
  },
];

// ─── Job Types ────────────────────────────────────────────────────────────────

export const JOB_TYPES: JobType[] = [
  {
    slug: "chatting",
    title: "Remote Chatting",
    shortTitle: "chatting",
    icon: "💬",
    tagline: "Get paid for every conversation you handle.",
    description:
      "Real-time text-based communication work for international platforms.",
    badge: "Most popular",
    searchVolumeTier: "high",
    status: "live",
    dashboardRoute: VELLOEARN_REGISTER_URL,
  },
  {
    slug: "ai-training",
    title: "AI Training",
    shortTitle: "AI training",
    icon: "🤖",
    tagline: "Help teach AI systems to understand humans better.",
    description: "Rate, review, and improve AI chatbot responses.",
    badge: "High demand",
    searchVolumeTier: "high",
    status: "live",
    dashboardRoute: VELLOEARN_REGISTER_URL,
  },
  {
    slug: "surveys",
    title: "Paid Surveys",
    shortTitle: "surveys",
    icon: "📋",
    tagline: "Your opinions have real value to global brands.",
    description: "Paid surveys, product testing, and consumer research tasks.",
    badge: "Quick start",
    searchVolumeTier: "high",
    status: "live",
    dashboardRoute: VELLOEARN_REGISTER_URL,
  },
  {
    slug: "hotel-reviews",
    title: "Hotel Reviews",
    shortTitle: "hotel reviews",
    icon: "🏨",
    tagline: "Review real hotels and lodges from your phone.",
    description:
      "Write honest reviews of real properties and get paid per approved review.",
    badge: "Fast growing",
    searchVolumeTier: "high",
    status: "live",
    dashboardRoute: VELLOEARN_REGISTER_URL,
  },
  {
    slug: "chat-moderation",
    title: "Chat Moderation",
    shortTitle: "chat moderation",
    icon: "💬",
    tagline: "Moderate chats and manage online community messages.",
    description:
      "Manage customer tickets, moderate live text chats, and process platform queries 24/7.",
    badge: "24/7 Shifts",
    searchVolumeTier: "high",
    status: "coming-soon",
  },
  {
    slug: "ai-annotation",
    title: "AI Data Annotation",
    shortTitle: "AI annotation",
    icon: "🏷️",
    tagline: "Label data, audio, and images to power next-gen AI.",
    description:
      "Perform high-speed bounding box, sentiment, and entity tagging for machine learning models.",
    badge: "Top Pick",
    searchVolumeTier: "high",
    status: "coming-soon",
  },
  {
    slug: "foreigners",
    title: "Expat & Foreigner Micro-Jobs",
    shortTitle: "foreigner jobs",
    icon: "🌐",
    tagline: "Location-independent micro-tasks for foreign residents.",
    description:
      "Remote task opportunities open to non-citizens, expatriates, and international remote workers.",
    badge: "Global Access",
    searchVolumeTier: "medium",
    status: "coming-soon",
  },
  {
    slug: "swahili-teaching",
    title: "Teach Swahili Online",
    shortTitle: "Swahili teaching",
    icon: "🌍",
    tagline: "Foreigners pay to learn what you already speak fluently.",
    description:
      "One-on-one and group lessons for international learners via video or chat.",
    badge: "Unique skill",
    searchVolumeTier: "medium",
    status: "coming-soon",
  },
  {
    slug: "luganda-teaching",
    title: "Teach Luganda Online",
    shortTitle: "Luganda teaching",
    icon: "🗣️",
    tagline: "Help foreign expats and tourists practice Luganda online.",
    description:
      "Host informal remote conversational lessons and audio translation for international learners.",
    badge: "Native Language",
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
      "Essay writing, research papers, theses, and coursework for international clients.",
    badge: "Expert skill",
    searchVolumeTier: "high",
    status: "coming-soon",
  },
  {
    slug: "forex",
    title: "Forex Trading",
    shortTitle: "forex",
    icon: "💱",
    tagline: "Earn from global currency markets with expert guidance.",
    description:
      "Learn and participate in forex trading with real-time market insights.",
    badge: "High potential",
    searchVolumeTier: "medium",
    status: "coming-soon",
  },
  {
    slug: "students",
    title: "Student Side Hustles",
    shortTitle: "student jobs",
    icon: "🎓",
    tagline: "Flexible remote micro-tasks designed for university students.",
    description:
      "Zero capital required. Earn money between classes completing simple phone tasks.",
    badge: "No Capital",
    searchVolumeTier: "high",
    status: "coming-soon",
  },
  {
    slug: "setswana-teaching",
    title: "Teach Setswana Online",
    shortTitle: "Setswana teaching",
    icon: "🗣️",
    tagline: "Get paid to help foreign expats and tourists practice Setswana.",
    description:
      "Host informal remote conversational lessons for international learners.",
    badge: "Native Language",
    searchVolumeTier: "medium",
    status: "coming-soon",
  },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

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

export function getAllCityParams() {
  return MARKETS.flatMap((market) =>
    market.cities.map((city) => ({ market, city })),
  );
}

export function getAllJobCountryParams() {
  return MARKETS.flatMap((market) =>
    JOB_TYPES.map((jobType) => ({ market, jobType })),
  );
}

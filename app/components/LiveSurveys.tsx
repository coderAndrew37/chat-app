"use client";

import { ClipboardList, Clock, HelpCircle, Star, Users, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const CHECKOUT_BASE =
  process.env.NEXT_PUBLIC_CHECKOUT_BASE_URL ?? "https://www.lipwahub.site";
const SURVEY_CHECKOUT_URL = `${CHECKOUT_BASE}/signup?product=surveys-account`;

type Survey = {
  id: string;
  surveyId: string;
  topic: string;
  country: string;
  flag: string;
  reward: string;
  minutes: number;
  spotsLeft: number;
  category: string;
  question: string;
  options: string[];
  description: string;
  image: string;
};

const unsplash = (id: string, w = 600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const SURVEYS: Survey[] = [
  {
    id: "1",
    surveyId: "SUR-9021",
    topic: "Mobile money habits in Kenya",
    country: "Kenya",
    flag: "🇰🇪",
    reward: "KES 80",
    minutes: 3,
    spotsLeft: 14,
    category: "Fintech",
    question: "Which mobile money service do you use most often?",
    options: ["M-Pesa", "Airtel Money", "T-Kash", "Other"],
    description:
      "Short consumer panel studying how people send, receive and save money on their phones.",
    image: unsplash("photo-1556742049-0cfed4f6a45d"),
  },
  {
    id: "2",
    surveyId: "SUR-9022",
    topic: "Beverage brand feedback",
    country: "East Africa",
    flag: "🌍",
    reward: "KES 100",
    minutes: 5,
    spotsLeft: 9,
    category: "Consumer",
    question: "How often do you buy bottled or packaged drinks?",
    options: ["Daily", "Few times a week", "Rarely", "Never"],
    description:
      "Brand awareness survey about soft drinks, juices and energy drinks in the region.",
    image: unsplash("photo-1544145945-f90425340c7e"),
  },
  {
    id: "3",
    surveyId: "SUR-9023",
    topic: "Fintech app usability",
    country: "Kenya",
    flag: "🇰🇪",
    reward: "KES 120",
    minutes: 6,
    spotsLeft: 6,
    category: "Product",
    question: "Have you used a savings or loan app in the last 30 days?",
    options: ["Yes", "No but interested", "No"],
    description:
      "Feedback on onboarding and clarity for a new mobile savings app.",
    image: unsplash("photo-1563986768609-322da13575f3"),
  },
  {
    id: "4",
    surveyId: "SUR-9024",
    topic: "Online shopping habits",
    country: "Nigeria",
    flag: "🇳🇬",
    reward: "KES 90",
    minutes: 4,
    spotsLeft: 18,
    category: "E-commerce",
    question: "Where do you usually buy fashion items online?",
    options: [
      "Instagram / TikTok",
      "Jumia / Kilimall",
      "Local site",
      "In-store only",
    ],
    description:
      "Survey on shopping frequency, delivery expectations and return habits.",
    image: unsplash("photo-1483985988355-763728e1935b"),
  },
  {
    id: "5",
    surveyId: "SUR-9025",
    topic: "Streaming & entertainment",
    country: "Kenya",
    flag: "🇰🇪",
    reward: "KES 75",
    minutes: 3,
    spotsLeft: 22,
    category: "Media",
    question: "Which service do you watch most on your phone?",
    options: ["YouTube", "Netflix / Showmax", "TikTok", "Local TV apps"],
    description:
      "Quick study about what people watch, how much data they use, and ad tolerance.",
    image: unsplash("photo-1522869635100-9f4c5e86aa37"),
  },
  {
    id: "6",
    surveyId: "SUR-9026",
    topic: "Insurance awareness",
    country: "Uganda",
    flag: "🇺🇬",
    reward: "KES 110",
    minutes: 5,
    spotsLeft: 11,
    category: "Finance",
    question: "Do you currently have any insurance policy?",
    options: ["Yes, personal", "Yes, via employer", "No but planning to", "No"],
    description:
      "Research on health and motor insurance awareness and affordability.",
    image: unsplash("photo-1450101499163-c8848c66ca85"),
  },
  {
    id: "7",
    surveyId: "SUR-9027",
    topic: "Data bundle pricing",
    country: "Tanzania",
    flag: "🇹🇿",
    reward: "KES 85",
    minutes: 4,
    spotsLeft: 16,
    category: "Telecom",
    question: "How much do you usually spend on mobile data per week?",
    options: ["Below KES 100", "KES 100–300", "KES 300–500", "Above KES 500"],
    description:
      "Feedback on data bundle sizes, expiry rules and fair pricing.",
    image: unsplash("photo-1511707171634-5f897ff02aa9"),
  },
  {
    id: "8",
    surveyId: "SUR-9028",
    topic: "Remote work experience",
    country: "East Africa",
    flag: "🌍",
    reward: "KES 95",
    minutes: 4,
    spotsLeft: 7,
    category: "Jobs",
    question: "How many hours per week do you spend on online work?",
    options: ["None yet", "1–5 hours", "6–15 hours", "15+ hours"],
    description:
      "Study on how people find remote gigs and what payment methods they trust.",
    image: unsplash("photo-1521737711867-e3b97375f902"),
  },
];

const MAX_SURVEYING = 4;
const MIN_DURATION_MS = 1400;
const MAX_DURATION_MS = 3000;
const TICK_MS = 250;

export default function LiveSurveys() {
  const [paused, setPaused] = useState(false);
  const [activeIds, setActiveIds] = useState<Set<string>>(new Set());
  const [completedCount, setCompletedCount] = useState(2148);
  const activeRef = useRef<Set<string>>(new Set());
  const expiryMap = useRef<Map<string, number>>(new Map());
  const [selected, setSelected] = useState<Survey | null>(null);

  useEffect(() => {
    activeRef.current = activeIds;
  }, [activeIds]);

  useEffect(() => {
    const seeded = new Set<string>();
    const shuffled = [...SURVEYS].sort(() => Math.random() - 0.5);
    for (let i = 0; i < 3; i++) seeded.add(shuffled[i].id);
    const now = Date.now();
    seeded.forEach((id) =>
      expiryMap.current.set(
        id,
        now +
          MIN_DURATION_MS +
          Math.random() * (MAX_DURATION_MS - MIN_DURATION_MS),
      ),
    );
    activeRef.current = seeded;
    setActiveIds(seeded);
  }, []);

  useEffect(() => {
    if (paused) return;

    const interval = setInterval(() => {
      const now = Date.now();
      const current = activeRef.current;
      const next = new Set(current);
      let removed = 0;

      for (const id of next) {
        const exp = expiryMap.current.get(id);
        if (exp && exp <= now) {
          next.delete(id);
          expiryMap.current.delete(id);
          removed++;
        }
      }

      const available = SURVEYS.filter((s) => !next.has(s.id));
      const slots = MAX_SURVEYING - next.size;
      if (slots > 0 && available.length > 0 && Math.random() < 0.68) {
        const shuffled = [...available].sort(() => Math.random() - 0.5);
        const pick = shuffled[0];
        next.add(pick.id);
        expiryMap.current.set(
          pick.id,
          now +
            MIN_DURATION_MS +
            Math.random() * (MAX_DURATION_MS - MIN_DURATION_MS),
        );
      }

      if (removed > 0) setCompletedCount((c) => c + removed);
      activeRef.current = next;
      setActiveIds(next);
    }, TICK_MS);

    return () => clearInterval(interval);
  }, [paused]);

  return (
    <section className="bg-white px-4 py-14">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <ClipboardList className="h-5 w-5 text-teal-700" />
              <h2 className="font-heading text-xl font-black text-slate-900 sm:text-2xl">
                Live Paid Surveys
              </h2>
              <span className="inline-flex items-center gap-1 rounded-full border border-rose-200 bg-rose-50 px-2 py-0.5 text-[10px] font-bold text-rose-700">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-rose-500" />
                LIVE
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              New consumer surveys open to African members. Tap any survey to
              preview the question, then unlock your account to start earning.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-700 sm:inline-flex">
              <Users className="h-3.5 w-3.5" />
              {completedCount.toLocaleString()} completed today
            </span>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="rounded-full border border-teal-200 bg-white px-3 py-1 text-xs font-semibold text-teal-800 hover:bg-teal-50"
            >
              {paused ? "Resume surveys" : "Pause surveys"}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SURVEYS.map((survey) => (
            <SurveyCard
              key={survey.id}
              survey={survey}
              isActive={!paused && activeIds.has(survey.id)}
              onOpenModal={() => setSelected(survey)}
            />
          ))}
        </div>

        <div className="mt-8 text-center">
          <a
            href={SURVEY_CHECKOUT_URL}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-teal-700 underline decoration-teal-300 underline-offset-4 hover:text-teal-900"
          >
            👉 +34 more surveys open — unlock account to take surveys
          </a>
        </div>
      </div>

      {selected && (
        <SurveyModal survey={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}

function SurveyCard({
  survey,
  isActive,
  onOpenModal,
}: {
  survey: Survey;
  isActive: boolean;
  onOpenModal: () => void;
}) {
  return (
    <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-teal-100 bg-white shadow-sm transition hover:shadow-md">
      {isActive && (
        <div className="absolute inset-x-0 top-0 z-10 h-0.5 animate-pulse bg-teal-500" />
      )}

      <div className="relative h-28 w-full overflow-hidden bg-slate-100">
        <img
          src={survey.image}
          alt={survey.topic}
          loading="lazy"
          className={`h-full w-full object-cover transition duration-500 ${
            isActive ? "scale-105" : ""
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
        <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-bold text-teal-800 backdrop-blur">
          {survey.category}
        </span>
        <span className="absolute right-2 top-2 rounded-full bg-black/60 px-2 py-0.5 text-[10px] font-bold text-emerald-300 backdrop-blur">
          {survey.reward}
        </span>
        {isActive && (
          <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-full bg-teal-700/90 px-2 py-0.5 text-[10px] font-bold text-white backdrop-blur">
            <span className="h-1.5 w-1.5 animate-ping rounded-full bg-emerald-300" />
            Being answered
          </span>
        )}
      </div>

      <div className="p-4">
        <div className="flex items-center justify-between text-[11px] text-slate-400">
          <span className="flex items-center gap-1 font-bold text-slate-900">
            {survey.flag} {survey.surveyId}
          </span>
          <span>{survey.minutes} mins</span>
        </div>

        <h3 className="mt-1.5 text-sm font-bold text-slate-900">
          {survey.topic}
        </h3>
        <p className="mt-1 line-clamp-2 text-xs text-slate-600">
          {survey.description}
        </p>

        <div className="mt-3 flex items-center justify-between text-[11px]">
          <span className="flex items-center gap-1 text-slate-400">
            <Clock className="h-3 w-3" />
            {isActive ? "In progress…" : `${survey.minutes} min survey`}
          </span>
          <span
            className={`font-semibold text-amber-600 ${
              isActive ? "animate-pulse" : ""
            }`}
          >
            {survey.spotsLeft} spots left
          </span>
        </div>

        <div className="mt-3 flex items-center gap-2">
          <a
            href={SURVEY_CHECKOUT_URL}
            className="flex-1 rounded-full bg-teal-700 py-2 text-center text-xs font-bold text-white transition hover:bg-teal-800"
          >
            Take Survey
          </a>
          <button
            type="button"
            onClick={onOpenModal}
            className="flex-1 rounded-full border border-slate-200 py-2 text-center text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Preview
          </button>
        </div>
      </div>
    </div>
  );
}

function SurveyModal({
  survey,
  onClose,
}: {
  survey: Survey;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl">
        <div className="relative h-32 w-full overflow-hidden bg-slate-100">
          <img
            src={survey.image}
            alt={survey.topic}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <span className="absolute left-4 top-4 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-teal-800 backdrop-blur">
            {survey.category}
          </span>
          <span className="absolute bottom-4 left-4 flex items-center gap-1.5 text-xs font-bold text-white">
            <HelpCircle className="h-4 w-4" /> {survey.surveyId} ·{" "}
            {survey.minutes} min
          </span>
        </div>

        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full bg-white/90 p-2 text-slate-500 hover:bg-white hover:text-slate-700"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="p-6">
          <h3 className="font-heading text-lg font-bold text-slate-900">
            {survey.topic}
          </h3>
          <p className="text-xs text-slate-500">
            {survey.country} {survey.flag} · {survey.reward}
          </p>

          <div className="my-5 space-y-4">
            <p className="text-sm text-slate-600">{survey.description}</p>

            <div>
              <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                Sample Question
              </h4>
              <p className="font-semibold text-slate-900">{survey.question}</p>
              <div className="mt-3 grid gap-2">
                {survey.options.map((opt, i) => (
                  <div
                    key={opt}
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700"
                  >
                    <span>{opt}</span>
                    <span className="relative flex h-3.5 w-3.5 items-center justify-center">
                      <span
                        className="h-3.5 w-3.5 animate-pulse rounded-full bg-teal-400/40"
                        style={{ animationDelay: `${i * 0.3}s` }}
                      />
                      <span className="absolute h-2 w-2 rounded-full bg-white" />
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-emerald-100 bg-emerald-50/60 px-3 py-2 text-xs">
              <span className="font-semibold text-emerald-800">
                Reward: {survey.reward}
              </span>
              <span className="flex items-center gap-1 text-emerald-700">
                <Star className="h-3.5 w-3.5 fill-current" /> {survey.spotsLeft}{" "}
                spots left
              </span>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-full border border-slate-200 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>
            <a
              href={SURVEY_CHECKOUT_URL}
              className="flex-1 rounded-full bg-[#ff5a4e] py-2.5 text-center text-xs font-extrabold text-white shadow-sm transition hover:bg-[#e6483c]"
            >
              Unlock &amp; Take Surveys — KES 100
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

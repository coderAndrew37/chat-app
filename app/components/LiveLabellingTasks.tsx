"use client";

import {
  CheckCircle2,
  Clock,
  Image as ImageIcon,
  Layers,
  Tag,
  Type,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const CHECKOUT_BASE =
  process.env.NEXT_PUBLIC_CHECKOUT_BASE_URL ?? "https://www.lipwahub.site";
const LABEL_CHECKOUT_URL = `${CHECKOUT_BASE}/signup?product=data-labelling-account`;

type TaskKind = "Image" | "Text" | "Audio";

type LabelTask = {
  id: string;
  taskId: string;
  kind: TaskKind;
  title: string;
  brief: string;
  rate: string;
  difficulty: "Beginner" | "Easy";
  batch: string;
  instructions: string;
  samplePrompt: string;
  labels: string[];
  image: string;
};

const unsplash = (id: string, w = 600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const TASKS: LabelTask[] = [
  {
    id: "1",
    taskId: "LAB-2101",
    kind: "Image",
    title: "Categorise product photos",
    brief: "Choose the best category for each uploaded product image.",
    rate: "$0.08 / image",
    difficulty: "Beginner",
    batch: "Batch of 25",
    instructions: "Pick one main category. Skip blurred or duplicate photos.",
    samplePrompt: "Photo: black leather handbag on wooden table.",
    labels: ["Bags & Luggage", "Clothing", "Shoes", "Home Decor"],
    image: unsplash("photo-1548036328-c9fa89d128fa"),
  },
  {
    id: "2",
    taskId: "LAB-2102",
    kind: "Text",
    title: "Sentiment labelling",
    brief: "Mark customer reviews as Positive, Neutral or Negative.",
    rate: "$0.06 / review",
    difficulty: "Beginner",
    batch: "Batch of 40",
    instructions:
      "Judge overall tone, not a single word. Ignore emojis unless they flip meaning.",
    samplePrompt: "“The delivery was fast but the box arrived damaged.”",
    labels: ["Positive", "Neutral", "Negative"],
    image: unsplash("photo-1455390582262-044cdead277a"),
  },
  {
    id: "3",
    taskId: "LAB-2103",
    kind: "Text",
    title: "Intent tagging",
    brief: "Tag what the user is trying to do in each message.",
    rate: "$0.07 / message",
    difficulty: "Easy",
    batch: "Batch of 30",
    instructions: "Choose the primary intent. If unclear, pick 'Other'.",
    samplePrompt: "“How do I reset my password?”",
    labels: ["Billing", "Account Access", "Shipping", "Other"],
    image: unsplash("photo-1516321318423-f06f85e504b3"),
  },
  {
    id: "4",
    taskId: "LAB-2104",
    kind: "Audio",
    title: "Short voice clip check",
    brief: "Confirm whether the clip is clear Swahili or English.",
    rate: "$0.10 / clip",
    difficulty: "Easy",
    batch: "Batch of 20",
    instructions: "Mark language and audio quality. Skip silent clips.",
    samplePrompt: "Clip duration: 12s · Background noise: medium",
    labels: ["Swahili", "English", "Mixed", "Unclear"],
    image: unsplash("photo-1511376777868-611b54f68947"),
  },
  {
    id: "5",
    taskId: "LAB-2105",
    kind: "Image",
    title: "Receipt field bounding",
    brief: "Select the total amount on each receipt image.",
    rate: "$0.12 / image",
    difficulty: "Easy",
    batch: "Batch of 15",
    instructions: "Draw a box around the final total only.",
    samplePrompt: "Receipt: supermarket, 4 items, total line visible.",
    labels: ["Total", "Tax", "Date", "Merchant"],
    image: unsplash("photo-1554224155-6726b3ff858f"),
  },
  {
    id: "6",
    taskId: "LAB-2106",
    kind: "Text",
    title: "Spam vs legit",
    brief: "Decide if a chat opener looks like spam or a real person.",
    rate: "$0.08 / message",
    difficulty: "Beginner",
    batch: "Batch of 50",
    instructions:
      "Mark spam if it promises money or pushes a link immediately.",
    samplePrompt: "“Hi dear, I make $500 daily with this link, join me.”",
    labels: ["Legit", "Spam", "Uncertain"],
    image: unsplash("photo-1515378791036-0648a3ef77b2"),
  },
  {
    id: "7",
    taskId: "LAB-2107",
    kind: "Image",
    title: "Safety check",
    brief: "Flag photos that contain sensitive or adult content.",
    rate: "$0.15 / image",
    difficulty: "Easy",
    batch: "Batch of 10",
    instructions: "Escalate explicit or unsafe images using the report button.",
    samplePrompt: "Photo: standard outdoor selfie.",
    labels: ["Safe", "Sensitive", "Escalate"],
    image: unsplash("photo-1517841905240-472988babdf9"),
  },
  {
    id: "8",
    taskId: "LAB-2108",
    kind: "Text",
    title: "Name & entity tagging",
    brief: "Highlight brand names and locations in short snippets.",
    rate: "$0.09 / snippet",
    difficulty: "Beginner",
    batch: "Batch of 25",
    instructions: "Tag people, brands, and cities only.",
    samplePrompt: "“I bought Safaricom airtime in Nairobi yesterday.”",
    labels: ["Brand", "Location", "Person"],
    image: unsplash("photo-1504711434969-e33886168f5c"),
  },
];

const MAX_ACTIVE = 4;
const MIN_DURATION_MS = 1400;
const MAX_DURATION_MS = 3000;
const TICK_MS = 250;

const kindIcon: Record<TaskKind, typeof ImageIcon> = {
  Image: ImageIcon,
  Text: Type,
  Audio: Layers,
};

export default function LiveLabellingTasks() {
  const [paused, setPaused] = useState(false);
  const [activeIds, setActiveIds] = useState<Set<string>>(new Set());
  const [completedCount, setCompletedCount] = useState(1284);
  const activeRef = useRef<Set<string>>(new Set());
  const expiryMap = useRef<Map<string, number>>(new Map());
  const [selected, setSelected] = useState<LabelTask | null>(null);

  useEffect(() => {
    activeRef.current = activeIds;
  }, [activeIds]);

  useEffect(() => {
    const seeded = new Set<string>();
    const shuffled = [...TASKS].sort(() => Math.random() - 0.5);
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

      const available = TASKS.filter((t) => !next.has(t.id));
      const slots = MAX_ACTIVE - next.size;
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
    <section className="bg-[#f3fbf8] px-4 py-14">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <Tag className="h-5 w-5 text-teal-700" />
              <h2 className="font-heading text-xl font-black text-slate-900 sm:text-2xl">
                Live Labelling Tasks
              </h2>
              <span className="inline-flex items-center gap-1 rounded-full border border-rose-200 bg-rose-50 px-2 py-0.5 text-[10px] font-bold text-rose-700">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-rose-500" />
                LIVE
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              New AI training batches arriving in the queue. Open any task to
              see the instructions, then unlock your account to start labelling.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-700 sm:inline-flex">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
              {completedCount.toLocaleString()} items labelled today
            </span>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="rounded-full border border-teal-200 bg-white px-3 py-1 text-xs font-semibold text-teal-800 hover:bg-teal-50"
            >
              {paused ? "Resume tasks" : "Pause tasks"}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {TASKS.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              isActive={!paused && activeIds.has(task.id)}
              onOpenModal={() => setSelected(task)}
            />
          ))}
        </div>

        <div className="mt-8 text-center">
          <a
            href={LABEL_CHECKOUT_URL}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-teal-700 underline decoration-teal-300 underline-offset-4 hover:text-teal-900"
          >
            👉 +96 more batches available — unlock account to label
          </a>
        </div>
      </div>

      {selected && (
        <TaskModal task={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}

function TaskCard({
  task,
  isActive,
  onOpenModal,
}: {
  task: LabelTask;
  isActive: boolean;
  onOpenModal: () => void;
}) {
  const Icon = kindIcon[task.kind];

  return (
    <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-teal-100 bg-white shadow-sm transition hover:shadow-md">
      {isActive && (
        <div className="absolute inset-x-0 top-0 z-10 h-0.5 animate-pulse bg-teal-500" />
      )}

      <div className="relative h-28 w-full overflow-hidden bg-slate-100">
        <img
          src={task.image}
          alt={task.title}
          loading="lazy"
          className={`h-full w-full object-cover transition duration-500 ${
            isActive ? "scale-105" : ""
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
        <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-bold text-teal-800 backdrop-blur">
          <Icon className="h-3 w-3" />
          {task.kind}
        </span>
        <span className="absolute right-2 top-2 rounded-full bg-black/60 px-2 py-0.5 text-[10px] font-bold text-emerald-300 backdrop-blur">
          {task.rate}
        </span>
        {isActive && (
          <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-full bg-teal-700/90 px-2 py-0.5 text-[10px] font-bold text-white backdrop-blur">
            <span className="h-1.5 w-1.5 animate-ping rounded-full bg-emerald-300" />
            Labelling now
          </span>
        )}
      </div>

      <div className="p-4">
        <div className="flex items-center justify-between gap-2 text-[11px]">
          <span className="font-bold text-slate-900">{task.taskId}</span>
          <span className="text-slate-400">
            {task.batch} · {task.difficulty}
          </span>
        </div>

        <h3 className="mt-1.5 text-sm font-bold text-slate-900">
          {task.title}
        </h3>
        <p className="mt-1 text-xs text-slate-600">{task.brief}</p>

        {isActive && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {task.labels.map((label, i) => (
              <span
                key={label}
                className="animate-pulse rounded-md bg-teal-50 px-2 py-0.5 text-[10px] font-semibold text-teal-800"
                style={{ animationDelay: `${i * 0.35}s` }}
              >
                {label}
              </span>
            ))}
          </div>
        )}

        <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400">
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {isActive ? "In progress…" : "Available now"}
          </span>
        </div>

        <div className="mt-3 flex items-center gap-2">
          <a
            href={LABEL_CHECKOUT_URL}
            className="flex-1 rounded-full bg-teal-700 py-2 text-center text-xs font-bold text-white transition hover:bg-teal-800"
          >
            Start Labelling
          </a>
          <button
            type="button"
            onClick={onOpenModal}
            className="flex-1 rounded-full border border-slate-200 py-2 text-center text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            View Task
          </button>
        </div>
      </div>
    </div>
  );
}

function TaskModal({
  task,
  onClose,
}: {
  task: LabelTask;
  onClose: () => void;
}) {
  const Icon = kindIcon[task.kind];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl">
        <div className="relative h-36 w-full overflow-hidden bg-slate-100">
          <img
            src={task.image}
            alt={task.title}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <span className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-teal-800 backdrop-blur">
            <Icon className="h-3.5 w-3.5" /> {task.kind}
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
            {task.title}
          </h3>
          <p className="text-xs text-slate-500">
            {task.taskId} · {task.batch} · {task.difficulty}
          </p>

          <div className="my-5 space-y-4">
            <div>
              <h4 className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
                Instructions
              </h4>
              <p className="text-sm text-slate-700">{task.instructions}</p>
            </div>

            <div>
              <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                Sample Item
              </h4>
              <div className="rounded-xl border border-slate-100 bg-slate-50 p-3 text-sm text-slate-700">
                {task.samplePrompt}
              </div>
            </div>

            <div>
              <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                Available Labels
              </h4>
              <div className="flex flex-wrap gap-2">
                {task.labels.map((label) => (
                  <span
                    key={label}
                    className="rounded-lg bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-800"
                  >
                    {label}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-emerald-100 bg-emerald-50/60 px-3 py-2 text-xs">
              <span className="font-semibold text-emerald-800">
                Rate: {task.rate}
              </span>
              <span className="flex items-center gap-1 text-emerald-700">
                <CheckCircle2 className="h-3.5 w-3.5" /> Instant M-Pesa payout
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
              href={LABEL_CHECKOUT_URL}
              className="flex-1 rounded-full bg-[#ff5a4e] py-2.5 text-center text-xs font-extrabold text-white shadow-sm transition hover:bg-[#e6483c]"
            >
              Unlock &amp; Start — KES 150
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { HOTELS, Hotel, imgSrc } from "@/lib/hotels";

const PAGE_SIZE = 9;
const GO_HREF = "/go/hotel-reviews-account";

// ─── Deterministic display helpers ──────────────────────────────────────────

const CATEGORY_RULES: Array<[string, string]> = [
  ["Resort", "Resort"],
  ["Villas", "Villa retreat"],
  ["Villa", "Villa retreat"],
  ["Lodge", "Lodge"],
  ["Retreat", "Retreat"],
  ["Inn", "Boutique inn"],
  ["Palace", "Luxury palace"],
  ["Suites", "Suites"],
  ["Haus", "Lodge"],
  ["Haven", "Retreat"],
];

const categoryFor = (name: string) =>
  CATEGORY_RULES.find(([k]) => name.includes(k))?.[1] ?? "City hotel";

const hashString = (s: string) => {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
};

const ratingFor = (slug: string) => 3.6 + (hashString(slug) % 14) / 10;
const reviewCountFor = (slug: string) => 100 + (hashString(slug) % 9900);

// ─── Star display ───────────────────────────────────────────────────────────

function Stars({ value }: { value: number }) {
  const full = Math.round(value);
  return (
    <span
      role="img"
      aria-label={`${value.toFixed(1)} out of 5 stars`}
      className="inline-flex items-center gap-px"
    >
      {Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          aria-hidden="true"
          className={`h-3.5 w-3.5 ${i < full ? "text-amber-400" : "text-border"}`}
          fill="currentColor"
        >
          <path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.9L12 17.8 5.8 21l1.2-6.9-5-4.9 6.9-1z" />
        </svg>
      ))}
    </span>
  );
}

// ─── Hotel card ─────────────────────────────────────────────────────────────

function HotelCard({ hotel }: { hotel: Hotel }) {
  const category = categoryFor(hotel.name);
  const rating = ratingFor(hotel.slug);
  const reviewCount = reviewCountFor(hotel.slug);

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-border-brand bg-background shadow-sm transition-shadow hover:shadow-xl">
      <div className="relative aspect-[16/10] overflow-hidden bg-brand-light">
        <Image
          src={imgSrc(hotel.img)}
          alt={`${hotel.name}, ${hotel.city}`}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-background/95 px-2.5 py-1 text-[11px] font-semibold text-foreground shadow-sm">
          <span aria-hidden="true">{hotel.flag}</span>
          {hotel.city}
        </span>
        <span className="absolute right-2.5 top-2.5 rounded-full bg-cta px-2.5 py-1 text-[11px] font-bold text-white shadow-sm">
          ${hotel.pay.toFixed(2)}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-md bg-brand-light px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-brand">
            {category}
          </span>
          <div className="flex items-center gap-1">
            <Stars value={rating} />
            <span className="text-[11px] font-semibold text-foreground-muted">
              {rating.toFixed(1)}
            </span>
          </div>
        </div>

        <h3 className="font-heading line-clamp-2 text-base font-extrabold leading-snug text-foreground">
          {hotel.name}
        </h3>

        <p className="line-clamp-2 text-xs leading-relaxed text-foreground-muted">
          {hotel.desc}
        </p>

        <p className="text-[11px] font-medium text-foreground-subtle">
          {reviewCount.toLocaleString()} previous reviews
        </p>

        <div className="mt-auto flex items-center justify-between gap-2 border-t border-border-brand pt-3">
          <div className="min-w-0">
            <p className="font-heading text-lg font-extrabold leading-none text-foreground">
              ${hotel.pay.toFixed(2)}
            </p>
            <p className="mt-0.5 text-[11px] font-semibold text-accent">
              per approved review
            </p>
          </div>
          <Link
            href={GO_HREF}
            className="inline-flex items-center gap-1 rounded-lg bg-brand px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-brand-hover"
          >
            Review hotel
          </Link>
        </div>
      </div>
    </article>
  );
}

// ─── Pagination helpers ─────────────────────────────────────────────────────

function pageRange(current: number, total: number): (number | "gap")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  if (current <= 4) return [1, 2, 3, 4, 5, "gap", total];
  if (current >= total - 3)
    return [1, "gap", total - 4, total - 3, total - 2, total - 1, total];
  return [1, "gap", current - 1, current, current + 1, "gap", total];
}

// ─── Toolbar types ──────────────────────────────────────────────────────────

type Sort = "reward" | "low" | "reviews" | "rating" | "name";

const SORTS: { value: Sort; label: string }[] = [
  { value: "reward", label: "Highest reward" },
  { value: "low", label: "Lowest reward" },
  { value: "reviews", label: "Most reviews" },
  { value: "rating", label: "Top rated" },
  { value: "name", label: "Name A–Z" },
];

// ─── Compact variant (for hero) ─────────────────────────────────────────────

export function HotelsGridCompact() {
  const top = useMemo(() => {
    return [...HOTELS].sort((a, b) => b.pay - a.pay).slice(0, 5);
  }, []);

  return (
    <div className="rounded-3xl border border-border-brand bg-background p-4 shadow-xl shadow-brand/10">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
          <span className="text-sm font-semibold text-foreground">
            Open review tasks
          </span>
          <span className="text-xs text-foreground-subtle">
            · {HOTELS.length} available
          </span>
        </div>
        <span className="text-xs font-semibold text-brand">New daily</span>
      </div>

      <div className="space-y-2.5">
        {top.map((hotel) => (
          <Link
            key={hotel.slug}
            href={GO_HREF}
            className="group flex items-center gap-3 rounded-xl border border-border-brand bg-background-muted p-3 transition-all hover:border-brand/40"
          >
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-brand-light">
              <Image
                src={imgSrc(hotel.img)}
                alt={hotel.name}
                fill
                className="object-cover"
                sizes="56px"
              />
            </div>
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-semibold text-foreground group-hover:text-brand">
                {hotel.name}
              </div>
              <div className="mt-0.5 flex items-center gap-2 text-xs text-foreground-subtle">
                <Stars value={ratingFor(hotel.slug)} />
                <span>·</span>
                <span className="truncate">{hotel.city}</span>
              </div>
              <div className="mt-1 text-[11px] text-foreground-subtle">
                Text review · ~10 min
              </div>
            </div>
            <div className="shrink-0 text-right">
              <div className="text-sm font-bold text-accent">
                ${hotel.pay.toFixed(2)}
              </div>
              <div className="text-[10px] text-foreground-subtle">
                per review
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-border-brand pt-3 text-xs">
        <span className="text-foreground-subtle">
          +{HOTELS.length - 5} more tasks
        </span>
        <Link
          href={GO_HREF}
          className="font-semibold text-brand hover:underline"
        >
          See all →
        </Link>
      </div>
    </div>
  );
}

// ─── Full grid ──────────────────────────────────────────────────────────────

export default function HotelsGrid() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");
  const [sort, setSort] = useState<Sort>("reward");
  const [page, setPage] = useState(1);
  const topRef = useRef<HTMLDivElement>(null);

  const categories = useMemo(() => {
    const set = new Set<string>();
    HOTELS.forEach((h) => set.add(categoryFor(h.name)));
    return Array.from(set).sort();
  }, []);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const list = HOTELS.filter((h) => {
      if (cat !== "all" && categoryFor(h.name) !== cat) return false;
      if (!needle) return true;
      return `${h.name} ${h.city} ${h.desc}`.toLowerCase().includes(needle);
    });
    return [...list].sort((a, b) => {
      switch (sort) {
        case "reward":
          return b.pay - a.pay;
        case "low":
          return a.pay - b.pay;
        case "reviews":
          return reviewCountFor(b.slug) - reviewCountFor(a.slug);
        case "rating":
          return ratingFor(b.slug) - ratingFor(a.slug);
        case "name":
          return a.name.localeCompare(b.name);
      }
    });
  }, [q, cat, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const startIdx = (safePage - 1) * PAGE_SIZE;
  const endIdx = startIdx + PAGE_SIZE;
  const paginated = filtered.slice(startIdx, endIdx);

  const goToPage = (n: number) => {
    if (n === safePage || n < 1 || n > totalPages) return;
    setPage(n);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div ref={topRef} className="scroll-mt-32 space-y-5">
      {/* Toolbar */}
      <div className="flex flex-col gap-2.5 sm:flex-row">
        <input
          type="search"
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setPage(1);
          }}
          placeholder="Search hotels, cities or descriptions"
          aria-label="Search hotels"
          className="w-full flex-1 rounded-xl border border-border-brand bg-background px-3 py-2 text-sm text-foreground placeholder:text-foreground-subtle focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
        />
        <select
          value={cat}
          onChange={(e) => {
            setCat(e.target.value);
            setPage(1);
          }}
          aria-label="Category"
          className="rounded-xl border border-border-brand bg-background px-3 py-2 text-sm text-foreground focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20 sm:w-48"
        >
          <option value="all">All categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <select
          value={sort}
          onChange={(e) => {
            setSort(e.target.value as Sort);
            setPage(1);
          }}
          aria-label="Sort hotels"
          className="rounded-xl border border-border-brand bg-background px-3 py-2 text-sm text-foreground focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20 sm:w-48"
        >
          {SORTS.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
      </div>

      <p className="text-xs font-medium text-foreground-muted">
        Showing{" "}
        <b className="text-foreground">
          {filtered.length === 0 ? 0 : startIdx + 1}–
          {Math.min(endIdx, filtered.length)}
        </b>{" "}
        of <b className="text-foreground">{filtered.length}</b> hotels
      </p>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-border-brand bg-background px-6 py-16 text-center">
          <p className="font-heading text-base font-extrabold text-foreground">
            No hotels match
          </p>
          <p className="mt-1 text-sm text-foreground-muted">
            Try a different search or category.
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {paginated.map((hotel) => (
              <HotelCard key={hotel.slug} hotel={hotel} />
            ))}
          </div>

          {totalPages > 1 && (
            <nav
              aria-label="Pagination"
              className="flex flex-col items-center justify-between gap-3 border-t border-border-brand pt-5 sm:flex-row"
            >
              <p className="text-xs text-foreground-muted">
                Page <b className="text-foreground">{safePage}</b> of{" "}
                {totalPages}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-1">
                <button
                  type="button"
                  onClick={() => goToPage(safePage - 1)}
                  disabled={safePage === 1}
                  className="rounded-lg border border-border-brand bg-background px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-brand hover:text-brand disabled:cursor-not-allowed disabled:opacity-40"
                  aria-label="Previous page"
                >
                  ← Prev
                </button>

                {pageRange(safePage, totalPages).map((p, i) =>
                  p === "gap" ? (
                    <span
                      key={`gap-${i}`}
                      aria-hidden="true"
                      className="px-1 text-xs text-foreground-subtle"
                    >
                      …
                    </span>
                  ) : (
                    <button
                      key={p}
                      type="button"
                      onClick={() => goToPage(p)}
                      aria-current={p === safePage ? "page" : undefined}
                      className={`min-w-[2rem] rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                        p === safePage
                          ? "bg-brand text-white"
                          : "border border-border-brand bg-background text-foreground hover:border-brand hover:text-brand"
                      }`}
                    >
                      {p}
                    </button>
                  ),
                )}

                <button
                  type="button"
                  onClick={() => goToPage(safePage + 1)}
                  disabled={safePage === totalPages}
                  className="rounded-lg border border-border-brand bg-background px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-brand hover:text-brand disabled:cursor-not-allowed disabled:opacity-40"
                  aria-label="Next page"
                >
                  Next →
                </button>
              </div>
            </nav>
          )}
        </>
      )}
    </div>
  );
}

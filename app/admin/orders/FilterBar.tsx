"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState, useTransition } from "react";

const STATUSES = [
  "PENDING",
  "PROCESSING",
  "PAID",
  "FAILED",
  "CANCELLED",
  "EXPIRED",
];

export function FilterBar() {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();
  const [pending, startTransition] = useTransition();

  // Local state for the debounced search input
  const urlQ = sp.get("q") ?? "";
  const [q, setQ] = useState(urlQ);
  const [previousUrlQ, setPreviousUrlQ] = useState(urlQ);
  const firstRender = useRef(true);

  // Keep the draft in sync when the URL changes externally (e.g. reset/back).
  // Adjusting state during render is allowed for this prop-derived state pattern.
  if (urlQ !== previousUrlQ) {
    setPreviousUrlQ(urlQ);
    setQ(urlQ);
  }

  const push = useCallback(
    (patch: Record<string, string | null>) => {
      const next = new URLSearchParams(sp.toString());
      for (const [k, v] of Object.entries(patch)) {
        if (v === null || v === "") next.delete(k);
        else next.set(k, v);
      }
      // Any filter change resets pagination to page 1
      next.delete("page");
      const qs = next.toString();
      startTransition(() => {
        router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
      });
    },
    [pathname, router, sp],
  );

  // Debounce search input — 250ms after typing stops
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const t = setTimeout(() => {
      if (q !== (sp.get("q") ?? "")) push({ q });
    }, 250);
    return () => clearTimeout(t);
  }, [q, push, sp]);

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-7">
      <input
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Reference, email, phone, product"
        className="col-span-2 rounded-xl border border-border-brand bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-foreground-subtle focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20 md:col-span-2"
      />

      <select
        value={sp.get("status") ?? ""}
        onChange={(e) => push({ status: e.target.value || null })}
        className="rounded-xl border border-border-brand bg-background px-3 py-2.5 text-sm text-foreground focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
      >
        <option value="">All status</option>
        {STATUSES.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>

      <select
        value={sp.get("country") ?? ""}
        onChange={(e) => push({ country: e.target.value || null })}
        className="rounded-xl border border-border-brand bg-background px-3 py-2.5 text-sm text-foreground focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
      >
        <option value="">All country</option>
        <option value="KE">KE</option>
        <option value="UG">UG</option>
        <option value="TZ">TZ</option>
      </select>

      <input
        type="date"
        value={sp.get("from") ?? ""}
        onChange={(e) => push({ from: e.target.value || null })}
        className="rounded-xl border border-border-brand bg-background px-3 py-2.5 text-sm text-foreground focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
      />

      <input
        type="date"
        value={sp.get("to") ?? ""}
        onChange={(e) => push({ to: e.target.value || null })}
        className="rounded-xl border border-border-brand bg-background px-3 py-2.5 text-sm text-foreground focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
      />

      <div className="col-span-2 flex items-center gap-2 md:col-span-1">
        <a
          href="/admin/orders"
          className="flex-1 rounded-full border border-border-brand bg-background px-4 py-2.5 text-center text-sm font-semibold text-foreground-muted transition hover:bg-background-muted"
        >
          Reset
        </a>
      </div>

      {/* Thin loading indicator while the route transition is in flight */}
      {pending && (
        <div className="col-span-2 flex items-center gap-2 text-xs text-foreground-subtle md:col-span-7">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand" />
          Updating…
        </div>
      )}
    </div>
  );
}

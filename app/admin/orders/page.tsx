import { Suspense } from "react";
import Link from "next/link";
import {
  listOrders,
  getStats,
  getLatestPaid,
  type OrderFilters,
} from "@/lib/admin/orders";
import { AutoRefresh } from "@/app/components/admin/AutoRefresh";
import { FilterBar } from "./FilterBar";

export const metadata = { title: "Admin · Orders" };

const STATUS_COLOR: Record<string, string> = {
  PAID: "bg-accent-light text-accent border-accent/30",
  PENDING: "bg-background-muted text-foreground-muted border-border",
  PROCESSING: "bg-amber-50 text-amber-700 border-amber-200",
  FAILED: "bg-red-50 text-red-700 border-red-200",
  CANCELLED: "bg-background-muted text-foreground-subtle border-border",
  EXPIRED: "bg-background-muted text-foreground-subtle border-border",
};

function fmtMoney(amount: number | string, currency: string) {
  const n = typeof amount === "string" ? Number(amount) : amount;
  return `${currency} ${n.toLocaleString()}`;
}

function fmtDate(iso: string | null) {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("en-KE", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function OrdersPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense
      fallback={<div className="text-sm text-foreground-muted">Loading…</div>}
    >
      <OrdersContent searchParams={searchParams} />
    </Suspense>
  );
}

async function OrdersContent({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const one = (k: string) =>
    typeof sp[k] === "string" ? (sp[k] as string) : undefined;
  const toNum = (k: string) => {
    const v = one(k);
    const n = v ? parseInt(v, 10) : NaN;
    return Number.isFinite(n) && n > 0 ? n : undefined;
  };

  const filters: OrderFilters = {
    q: one("q"),
    status: one("status"),
    country: one("country"),
    product: one("product"),
    from: one("from"),
    to: one("to"),
    page: toNum("page") ?? 1,
    pageSize: 25,
  };

  const [stats, list, latestPaid] = await Promise.all([
    getStats(),
    listOrders(filters),
    getLatestPaid(5),
  ]);

  return (
    <AutoRefresh intervalMs={8000}>
      <div className="space-y-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-heading text-2xl font-black text-foreground">
              Orders
            </h1>
            <p className="mt-1 text-sm text-foreground-muted">
              Live data from Supabase · refreshes every 8s
            </p>
          </div>
          <Link
            href={`/admin/orders/export?${buildFilterQS(filters)}`}
            className="rounded-full border border-border-brand bg-background px-4 py-2 text-sm font-semibold text-foreground-muted transition hover:border-brand hover:bg-brand-light hover:text-brand"
          >
            Export CSV ↓
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
          <StatCard
            label="Total orders"
            value={stats.totalOrders.toLocaleString()}
            sub={`${(stats.conversionRate * 100).toFixed(1)}% paid`}
          />
          <StatCard
            label="KES revenue"
            value={`KES ${stats.paidRevenueKES.toLocaleString()}`}
            sub={`${stats.paidOrders} paid orders`}
          />
          <StatCard
            label="Today"
            value={`KES ${stats.todayRevenueKES.toLocaleString()}`}
            sub={`${stats.todayCount} paid`}
          />
          <StatCard
            label="Last 7 days"
            value={`KES ${stats.last7DaysRevenueKES.toLocaleString()}`}
            sub={`${stats.last7DaysCount} paid`}
          />
          <StatCard
            label="Pending"
            value={(stats.statusCounts["PENDING"] ?? 0).toLocaleString()}
            sub={`${stats.statusCounts["PROCESSING"] ?? 0} processing`}
          />
        </div>

        {/* Live payments strip */}
        {latestPaid.length > 0 && (
          <div className="rounded-2xl border border-accent/30 bg-accent-light p-4">
            <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-accent">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
              Latest payments
            </p>
            <div className="space-y-1.5">
              {latestPaid.map((o) => (
                <Link
                  key={o.id}
                  href={`/admin/orders/${o.reference}`}
                  className="flex items-center justify-between gap-3 rounded-xl px-2 py-1.5 text-sm transition hover:bg-background/60"
                >
                  <span className="min-w-0 flex-1 truncate">
                    <strong className="text-foreground">
                      {o.customer_email}
                    </strong>
                    <span className="text-foreground-muted">
                      {" "}
                      · {o.product_title}
                    </span>
                  </span>
                  <span className="shrink-0 font-bold text-accent">
                    {fmtMoney(o.amount, o.currency)}
                  </span>
                  <span className="shrink-0 text-xs text-foreground-subtle">
                    {fmtDate(o.paid_at)}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Filters — instant, no submit button */}
        <FilterBar />

        {/* Table */}
        <div>
          <p className="mb-3 text-xs text-foreground-muted">
            Showing{" "}
            <b className="text-foreground">
              {list.total === 0 ? 0 : (list.page - 1) * list.pageSize + 1}–
              {Math.min(list.page * list.pageSize, list.total)}
            </b>{" "}
            of <b className="text-foreground">{list.total}</b>
          </p>
          {list.rows.length === 0 ? (
            <div className="rounded-2xl border border-border-brand bg-background p-8 text-center text-sm text-foreground-muted">
              No orders match those filters.
            </div>
          ) : (
            <div className="overflow-hidden rounded-2xl border border-border-brand bg-background shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="border-b border-border-brand bg-background-muted text-left text-xs font-bold uppercase tracking-wider text-foreground-muted">
                    <tr>
                      <th className="px-4 py-3.5">Reference</th>
                      <th className="px-4 py-3.5">Customer</th>
                      <th className="px-4 py-3.5">Product</th>
                      <th className="px-4 py-3.5 text-right">Amount</th>
                      <th className="px-4 py-3.5">Status</th>
                      <th className="px-4 py-3.5">Created</th>
                      <th className="px-4 py-3.5" />
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-brand">
                    {list.rows.map((row) => (
                      <tr
                        key={row.id}
                        className="transition-colors hover:bg-background-muted/60"
                      >
                        <td className="px-4 py-3.5 font-mono text-xs text-foreground-muted">
                          {row.reference}
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="font-medium text-foreground">
                            {row.customer_email}
                          </div>
                          <div className="text-xs text-foreground-subtle">
                            {row.customer_phone} · {row.country}
                          </div>
                        </td>
                        <td className="px-4 py-3.5 text-foreground-muted">
                          {row.product_title}
                        </td>
                        <td className="px-4 py-3.5 text-right font-semibold text-foreground">
                          {fmtMoney(row.amount, row.currency)}
                        </td>
                        <td className="px-4 py-3.5">
                          <span
                            className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                              STATUS_COLOR[row.status] ??
                              "border-border bg-background-muted text-foreground-muted"
                            }`}
                          >
                            {row.status}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-xs text-foreground-subtle">
                          {fmtDate(row.created_at)}
                        </td>
                        <td className="px-4 py-3.5 text-right">
                          <Link
                            href={`/admin/orders/${row.reference}`}
                            className="text-xs font-bold text-brand hover:underline"
                          >
                            View →
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {list.totalPages > 1 && (
            <div className="mt-6 flex items-center justify-between">
              <p className="text-xs text-foreground-muted">
                Page <b className="text-foreground">{list.page}</b> of{" "}
                {list.totalPages}
              </p>
              <div className="flex gap-2">
                <PageLink
                  disabled={list.page <= 1}
                  href={buildHref(filters, list.page - 1)}
                >
                  ← Prev
                </PageLink>
                <PageLink
                  disabled={list.page >= list.totalPages}
                  href={buildHref(filters, list.page + 1)}
                >
                  Next →
                </PageLink>
              </div>
            </div>
          )}
        </div>
      </div>
    </AutoRefresh>
  );
}

function buildFilterQS(filters: OrderFilters) {
  const p = new URLSearchParams();
  if (filters.q) p.set("q", filters.q);
  if (filters.status) p.set("status", filters.status);
  if (filters.country) p.set("country", filters.country);
  if (filters.product) p.set("product", filters.product);
  if (filters.from) p.set("from", filters.from);
  if (filters.to) p.set("to", filters.to);
  return p.toString();
}

function buildHref(filters: OrderFilters, page: number) {
  const p = new URLSearchParams(buildFilterQS(filters));
  p.set("page", String(page));
  return `/admin/orders?${p.toString()}`;
}

function StatCard({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub?: string;
}) {
  return (
    <div className="rounded-2xl border border-border-brand bg-background p-4 shadow-sm">
      <p className="text-[11px] font-bold uppercase tracking-wider text-foreground-subtle">
        {label}
      </p>
      <p className="font-heading mt-1 text-2xl font-black text-foreground">
        {value}
      </p>
      {sub && <p className="mt-0.5 text-xs text-foreground-muted">{sub}</p>}
    </div>
  );
}

function PageLink({
  href,
  disabled,
  children,
}: {
  href: string;
  disabled?: boolean;
  children: React.ReactNode;
}) {
  if (disabled) {
    return (
      <span className="rounded-full border border-border bg-background px-4 py-1.5 text-xs font-semibold text-foreground-subtle opacity-60">
        {children}
      </span>
    );
  }
  return (
    <Link
      href={href}
      className="rounded-full border border-border-brand bg-background px-4 py-1.5 text-xs font-semibold text-foreground-muted transition hover:border-brand hover:bg-brand-light hover:text-brand"
    >
      {children}
    </Link>
  );
}

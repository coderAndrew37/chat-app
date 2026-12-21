import { Suspense } from "react";
import {
  getDailySeries,
  getProductPerformance,
  getStats,
} from "@/lib/admin/orders";
import { AutoRefresh } from "@/app/components/admin/AutoRefresh";

export const metadata = { title: "Admin · Insights" };

export default function InsightsPage() {
  return (
    <Suspense
      fallback={<div className="text-sm text-foreground-muted">Loading…</div>}
    >
      <InsightsContent />
    </Suspense>
  );
}

async function InsightsContent() {
  const [stats, products, series] = await Promise.all([
    getStats(),
    getProductPerformance(),
    getDailySeries(30),
  ]);

  const maxRev = Math.max(1, ...series.map((d) => d.revenueKES));

  return (
    <AutoRefresh intervalMs={15000}>
      <div className="space-y-8">
        <div>
          <h1 className="font-heading text-2xl font-black text-foreground">
            Insights
          </h1>
          <p className="mt-1 text-sm text-foreground-muted">
            Product performance and daily revenue — the numbers you&apos;d check
            before running an ad campaign.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <Stat
            label="Conversion rate"
            value={`${(stats.conversionRate * 100).toFixed(1)}%`}
            sub="paid / total"
          />
          <Stat
            label="Avg. order value (KES)"
            value={`KES ${Math.round(
              stats.paidRevenueKES / Math.max(1, stats.paidOrders),
            ).toLocaleString()}`}
          />
          <Stat label="Paid orders" value={stats.paidOrders.toLocaleString()} />
          <Stat
            label="Total orders"
            value={stats.totalOrders.toLocaleString()}
          />
        </div>

        {/* Product performance */}
        <section>
          <h2 className="mb-3 text-xs font-bold uppercase tracking-wider text-foreground-subtle">
            Product performance
          </h2>
          <div className="overflow-hidden rounded-2xl border border-border-brand bg-background shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b border-border-brand bg-background-muted text-left text-xs font-bold uppercase tracking-wider text-foreground-muted">
                  <tr>
                    <th className="px-4 py-3.5">Product</th>
                    <th className="px-4 py-3.5 text-right">Orders</th>
                    <th className="px-4 py-3.5 text-right">Paid</th>
                    <th className="px-4 py-3.5 text-right">Conv.</th>
                    <th className="px-4 py-3.5 text-right">Revenue (KES)</th>
                    <th className="px-4 py-3.5">Last sold</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-brand">
                  {products.map((p) => (
                    <tr
                      key={p.slug}
                      className="transition-colors hover:bg-background-muted/60"
                    >
                      <td className="px-4 py-3.5">
                        <div className="font-medium text-foreground">
                          {p.title}
                        </div>
                        <div className="font-mono text-xs text-foreground-subtle">
                          {p.slug}
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-right text-foreground">
                        {p.orders}
                      </td>
                      <td className="px-4 py-3.5 text-right text-foreground">
                        {p.paid}
                      </td>
                      <td className="px-4 py-3.5 text-right text-foreground">
                        {(p.conversionRate * 100).toFixed(1)}%
                      </td>
                      <td className="px-4 py-3.5 text-right font-semibold text-accent">
                        {p.revenueKES.toLocaleString()}
                      </td>
                      <td className="px-4 py-3.5 text-xs text-foreground-subtle">
                        {p.lastSoldAt
                          ? new Date(p.lastSoldAt).toLocaleDateString("en-KE")
                          : "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Daily chart */}
        <section>
          <h2 className="mb-3 text-xs font-bold uppercase tracking-wider text-foreground-subtle">
            Daily revenue (last 30 days)
          </h2>
          <div className="rounded-2xl border border-border-brand bg-background p-5 shadow-sm">
            <div className="flex h-48 items-end gap-1">
              {series.map((d) => {
                const h = (d.revenueKES / maxRev) * 100;
                return (
                  <div key={d.day} className="group relative flex-1">
                    <div
                      className="rounded-t bg-brand transition-colors hover:bg-brand-hover"
                      style={{ height: `${Math.max(2, h)}%` }}
                      title={`${d.day}: KES ${d.revenueKES.toLocaleString()} · ${d.paidCount} paid · ${d.newOrders} new`}
                    />
                  </div>
                );
              })}
            </div>
            <div className="mt-2 flex justify-between text-[10px] text-foreground-subtle">
              <span>{series[0]?.day}</span>
              <span>{series[series.length - 1]?.day}</span>
            </div>
          </div>
        </section>

        {/* Quick exports */}
        <section>
          <h2 className="mb-3 text-xs font-bold uppercase tracking-wider text-foreground-subtle">
            Quick exports
          </h2>
          <div className="flex flex-wrap gap-2">
            <a
              href="/admin/orders/export?status=PAID"
              className="rounded-full border border-border-brand bg-background px-4 py-2 text-sm font-semibold text-foreground-muted transition hover:border-brand hover:bg-brand-light hover:text-brand"
            >
              Export paid orders CSV
            </a>
            <a
              href="/admin/orders/export"
              className="rounded-full border border-border-brand bg-background px-4 py-2 text-sm font-semibold text-foreground-muted transition hover:border-brand hover:bg-brand-light hover:text-brand"
            >
              Export all orders CSV
            </a>
          </div>
        </section>
      </div>
    </AutoRefresh>
  );
}

function Stat({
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

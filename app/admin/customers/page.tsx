import { AutoRefresh } from "@/app/components/admin/AutoRefresh";
import { listCustomers } from "@/lib/admin/orders";
import { Suspense } from "react";

export const metadata = { title: "Admin · Customers" };

export default function CustomersPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense
      fallback={<div className="text-sm text-foreground-muted">Loading…</div>}
    >
      <CustomersContent searchParams={searchParams} />
    </Suspense>
  );
}

async function CustomersContent({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const one = (k: string) =>
    typeof sp[k] === "string" ? (sp[k] as string) : undefined;
  const q = one("q");
  const sort = (one("sort") as "spend" | "recent" | "orders") ?? "spend";
  const page = Math.max(1, parseInt(one("page") ?? "1", 10) || 1);

  const list = await listCustomers({ q, sort, page, pageSize: 25 });

  return (
    <AutoRefresh intervalMs={15000}>
      <div className="space-y-6">
        <div>
          <h1 className="font-heading text-2xl font-black text-foreground">
            Customers
          </h1>
          <p className="mt-1 text-sm text-foreground-muted">
            Aggregated by email — spend, order count, products purchased. Sorted
            by {sort}.
          </p>
        </div>

        <form className="flex flex-wrap gap-3" method="get">
          <input
            type="search"
            name="q"
            defaultValue={q ?? ""}
            placeholder="Search email, name, or phone"
            className="flex-1 rounded-xl border border-border-brand bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-foreground-subtle focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
          />
          <select
            name="sort"
            defaultValue={sort}
            className="rounded-xl border border-border-brand bg-background px-3 py-2.5 text-sm text-foreground focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
          >
            <option value="spend">Highest spend</option>
            <option value="orders">Most orders</option>
            <option value="recent">Most recent</option>
          </select>
          <button
            type="submit"
            className="rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-hover"
          >
            Apply
          </button>
        </form>

        <p className="text-xs text-foreground-muted">
          {list.total} customer{list.total === 1 ? "" : "s"} · showing page{" "}
          {list.page} of {list.totalPages}
        </p>

        {list.rows.length === 0 ? (
          <div className="rounded-2xl border border-border-brand bg-background p-8 text-center text-sm text-foreground-muted">
            No customers match that search.
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-border-brand bg-background shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b border-border-brand bg-background-muted text-left text-xs font-bold uppercase tracking-wider text-foreground-muted">
                  <tr>
                    <th className="px-4 py-3.5">Customer</th>
                    <th className="px-4 py-3.5">Contact</th>
                    <th className="px-4 py-3.5 text-right">Paid orders</th>
                    <th className="px-4 py-3.5 text-right">Total spend</th>
                    <th className="px-4 py-3.5">Products</th>
                    <th className="px-4 py-3.5">Last order</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-brand">
                  {list.rows.map((c) => (
                    <tr
                      key={c.email}
                      className="transition-colors hover:bg-background-muted/60"
                    >
                      <td className="px-4 py-3.5">
                        <div className="font-medium text-foreground">
                          {c.name || "—"}
                        </div>
                        <div className="text-xs text-foreground-subtle">
                          {c.email}
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-xs text-foreground-muted">
                        <div>{c.phone}</div>
                        <div>{c.country}</div>
                      </td>
                      <td className="px-4 py-3.5 text-right text-foreground">
                        {c.paidOrders}{" "}
                        <span className="text-xs text-foreground-subtle">
                          / {c.orders}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-right font-semibold text-accent">
                        KES {c.totalSpentKES.toLocaleString()}
                      </td>
                      <td className="px-4 py-3.5 text-xs text-foreground-muted">
                        {c.products.length === 0 ? "—" : c.products.join(", ")}
                      </td>
                      <td className="px-4 py-3.5 text-xs text-foreground-subtle">
                        {new Date(c.lastOrderAt).toLocaleDateString("en-KE")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </AutoRefresh>
  );
}

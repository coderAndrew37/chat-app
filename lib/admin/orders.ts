import "server-only";
import { supabaseAdmin } from "@/lib/supabase/admin";

export type PaymentStatus =
  | "PENDING"
  | "PROCESSING"
  | "PAID"
  | "FAILED"
  | "CANCELLED"
  | "EXPIRED";

export interface OrderRow {
  id: string;
  reference: string;
  user_id: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  country: "KE" | "UG" | "TZ";
  amount: number | string;
  currency: string;
  product_slug: string;
  product_title: string;
  provider: string;
  provider_reference: string | null;
  checkout_url: string | null;
  status: PaymentStatus;
  failure_reason: string | null;
  created_at: string;
  updated_at: string;
  paid_at: string | null;
}

export interface OrderFilters {
  q?: string;
  status?: string;
  country?: string;
  product?: string;
  from?: string;
  to?: string;
  page?: number;
  pageSize?: number;
}

export interface OrderListResult {
  rows: OrderRow[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

const DEFAULT_PAGE_SIZE = 25;

export async function listOrders(f: OrderFilters): Promise<OrderListResult> {
  const page = Math.max(1, f.page ?? 1);
  const pageSize = Math.min(100, Math.max(1, f.pageSize ?? DEFAULT_PAGE_SIZE));
  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  const sb = supabaseAdmin();
  let query = sb
    .from("orders")
    .select("*", { count: "exact" })
    .order("created_at", { ascending: false })
    .range(from, to);

  if (f.status) query = query.eq("status", f.status);
  if (f.country) query = query.eq("country", f.country);
  if (f.product) query = query.eq("product_slug", f.product);
  if (f.from) query = query.gte("created_at", `${f.from}T00:00:00Z`);
  if (f.to) query = query.lt("created_at", `${f.to}T23:59:59.999Z`);
  if (f.q) {
    const safe = f.q.replace(/[,()]/g, " ").trim();
    if (safe) {
      query = query.or(
        [
          `reference.ilike.%${safe}%`,
          `customer_email.ilike.%${safe}%`,
          `customer_phone.ilike.%${safe}%`,
          `product_title.ilike.%${safe}%`,
        ].join(","),
      );
    }
  }

  const { data, error, count } = await query;
  if (error) throw new Error(`listOrders: ${error.message}`);

  const total = count ?? 0;
  return {
    rows: (data ?? []) as OrderRow[],
    total,
    page,
    pageSize,
    totalPages: Math.max(1, Math.ceil(total / pageSize)),
  };
}

/** Latest N orders — used for the live feed banner on the dashboard. */
export async function getLatestOrders(limit = 10): Promise<OrderRow[]> {
  const sb = supabaseAdmin();
  const { data, error } = await sb
    .from("orders")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(limit);
  if (error) throw new Error(error.message);
  return (data ?? []) as OrderRow[];
}

/** Latest paid orders — the "money just came in" stream. */
export async function getLatestPaid(limit = 10): Promise<OrderRow[]> {
  const sb = supabaseAdmin();
  const { data, error } = await sb
    .from("orders")
    .select("*")
    .eq("status", "PAID")
    .order("paid_at", { ascending: false })
    .limit(limit);
  if (error) throw new Error(error.message);
  return (data ?? []) as OrderRow[];
}

// ─── Stats ────────────────────────────────────────────────────────────────

export interface Stats {
  totalOrders: number;
  paidOrders: number;
  paidRevenueKES: number;
  revenueByCurrency: Record<string, number>;
  statusCounts: Record<string, number>;
  last7DaysRevenueKES: number;
  last7DaysCount: number;
  todayCount: number;
  todayRevenueKES: number;
  conversionRate: number; // paid / total
}

export async function getStats(): Promise<Stats> {
  const sb = supabaseAdmin();
  const since7 = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();
  const todayStart = new Date();
  todayStart.setHours(0, 0, 0, 0);

  const [totalRes, statusRes, revenueRes, recentRes, todayRes] =
    await Promise.all([
      sb.from("orders").select("id", { count: "exact", head: true }),
      sb.from("orders").select("status").limit(20000),
      sb
        .from("orders")
        .select("amount, currency")
        .eq("status", "PAID")
        .limit(20000),
      sb
        .from("orders")
        .select("amount, currency")
        .eq("status", "PAID")
        .gte("paid_at", since7)
        .limit(20000),
      sb
        .from("orders")
        .select("amount, currency")
        .eq("status", "PAID")
        .gte("paid_at", todayStart.toISOString())
        .limit(20000),
    ]);

  const totalOrders = totalRes.count ?? 0;

  const statusCounts: Record<string, number> = {};
  for (const row of statusRes.data ?? []) {
    const s = (row as { status: string }).status;
    statusCounts[s] = (statusCounts[s] ?? 0) + 1;
  }

  const revenueByCurrency: Record<string, number> = {};
  for (const row of revenueRes.data ?? []) {
    const { amount, currency } = row as {
      amount: number | string;
      currency: string;
    };
    revenueByCurrency[currency] =
      (revenueByCurrency[currency] ?? 0) + Number(amount);
  }

  const last7DaysRevenueKES = (recentRes.data ?? []).reduce((sum, row) => {
    const { amount, currency } = row as {
      amount: number | string;
      currency: string;
    };
    return sum + (currency === "KES" ? Number(amount) : 0);
  }, 0);
  const last7DaysCount = (recentRes.data ?? []).length;

  const todayRevenueKES = (todayRes.data ?? []).reduce((sum, row) => {
    const { amount, currency } = row as {
      amount: number | string;
      currency: string;
    };
    return sum + (currency === "KES" ? Number(amount) : 0);
  }, 0);
  const todayCount = (todayRes.data ?? []).length;

  const paidOrders = statusCounts["PAID"] ?? 0;
  const conversionRate = totalOrders === 0 ? 0 : paidOrders / totalOrders;

  return {
    totalOrders,
    paidOrders,
    paidRevenueKES: revenueByCurrency["KES"] ?? 0,
    revenueByCurrency,
    statusCounts,
    last7DaysRevenueKES,
    last7DaysCount,
    todayCount,
    todayRevenueKES,
    conversionRate,
  };
}

// ─── Marketing: customer aggregation ──────────────────────────────────────

export interface CustomerSummary {
  email: string;
  name: string;
  phone: string;
  country: string;
  orders: number;
  paidOrders: number;
  totalSpentKES: number;
  lastOrderAt: string;
  lastProductTitle: string;
  products: string[]; // distinct product slugs purchased
}

export interface CustomerListResult {
  rows: CustomerSummary[];
  total: number;
  page: number;
  totalPages: number;
}

/**
 * Aggregates orders by customer_email. Computed in JS — fine up to ~20k orders.
 * If you grow past that, move to a Postgres view or RPC.
 */
export async function listCustomers(opts: {
  q?: string;
  page?: number;
  pageSize?: number;
  sort?: "spend" | "recent" | "orders";
}): Promise<CustomerListResult> {
  const sb = supabaseAdmin();
  const page = Math.max(1, opts.page ?? 1);
  const pageSize = Math.min(100, Math.max(1, opts.pageSize ?? 25));

  // Pull recent orders (cap at 20k for safety)
  const { data, error } = await sb
    .from("orders")
    .select(
      "customer_email, customer_name, customer_phone, country, amount, currency, status, product_slug, product_title, created_at",
    )
    .order("created_at", { ascending: false })
    .limit(20000);
  if (error) throw new Error(error.message);

  type Raw = {
    customer_email: string;
    customer_name: string;
    customer_phone: string;
    country: string;
    amount: number | string;
    currency: string;
    status: string;
    product_slug: string;
    product_title: string;
    created_at: string;
  };

  const map = new Map<string, CustomerSummary>();
  for (const r of (data ?? []) as Raw[]) {
    const email = r.customer_email.toLowerCase();
    const existing = map.get(email);
    const isPaid = r.status === "PAID";
    const kesSpend = isPaid && r.currency === "KES" ? Number(r.amount) : 0;

    if (!existing) {
      map.set(email, {
        email,
        name: r.customer_name,
        phone: r.customer_phone,
        country: r.country,
        orders: 1,
        paidOrders: isPaid ? 1 : 0,
        totalSpentKES: kesSpend,
        lastOrderAt: r.created_at,
        lastProductTitle: r.product_title,
        products: isPaid ? [r.product_slug] : [],
      });
    } else {
      existing.orders += 1;
      if (isPaid) {
        existing.paidOrders += 1;
        existing.totalSpentKES += kesSpend;
        if (!existing.products.includes(r.product_slug))
          existing.products.push(r.product_slug);
      }
    }
  }

  let rows = Array.from(map.values());

  if (opts.q) {
    const needle = opts.q.toLowerCase();
    rows = rows.filter(
      (c) =>
        c.email.includes(needle) ||
        c.name.toLowerCase().includes(needle) ||
        c.phone.includes(needle),
    );
  }

  const sort = opts.sort ?? "spend";
  rows.sort((a, b) => {
    if (sort === "spend") return b.totalSpentKES - a.totalSpentKES;
    if (sort === "orders") return b.orders - a.orders;
    return (
      new Date(b.lastOrderAt).getTime() - new Date(a.lastOrderAt).getTime()
    );
  });

  const total = rows.length;
  const start = (page - 1) * pageSize;
  return {
    rows: rows.slice(start, start + pageSize),
    total,
    page,
    totalPages: Math.max(1, Math.ceil(total / pageSize)),
  };
}

// ─── Marketing: product performance ───────────────────────────────────────

export interface ProductPerformance {
  slug: string;
  title: string;
  orders: number;
  paid: number;
  revenueKES: number;
  conversionRate: number;
  lastSoldAt: string | null;
}

export async function getProductPerformance(): Promise<ProductPerformance[]> {
  const sb = supabaseAdmin();
  const { data, error } = await sb
    .from("orders")
    .select("product_slug, product_title, status, amount, currency, paid_at")
    .limit(20000);
  if (error) throw new Error(error.message);

  type Raw = {
    product_slug: string;
    product_title: string;
    status: string;
    amount: number | string;
    currency: string;
    paid_at: string | null;
  };

  const map = new Map<string, ProductPerformance>();
  for (const r of (data ?? []) as Raw[]) {
    const isPaid = r.status === "PAID";
    const kes = isPaid && r.currency === "KES" ? Number(r.amount) : 0;

    let entry = map.get(r.product_slug);
    if (!entry) {
      entry = {
        slug: r.product_slug,
        title: r.product_title,
        orders: 0,
        paid: 0,
        revenueKES: 0,
        conversionRate: 0,
        lastSoldAt: null,
      };
      map.set(r.product_slug, entry);
    }
    entry.orders += 1;
    if (isPaid) {
      entry.paid += 1;
      entry.revenueKES += kes;
      if (r.paid_at && (!entry.lastSoldAt || r.paid_at > entry.lastSoldAt)) {
        entry.lastSoldAt = r.paid_at;
      }
    }
  }

  return Array.from(map.values())
    .map((p) => ({
      ...p,
      conversionRate: p.orders === 0 ? 0 : p.paid / p.orders,
    }))
    .sort((a, b) => b.revenueKES - a.revenueKES);
}

// ─── Marketing: daily series (last 30 days) ───────────────────────────────

export interface DailyPoint {
  day: string; // YYYY-MM-DD
  paidCount: number;
  revenueKES: number;
  newOrders: number;
}

export async function getDailySeries(days = 30): Promise<DailyPoint[]> {
  const sb = supabaseAdmin();
  const since = new Date(Date.now() - (days - 1) * 24 * 60 * 60 * 1000);
  since.setHours(0, 0, 0, 0);

  const { data, error } = await sb
    .from("orders")
    .select("status, amount, currency, created_at, paid_at")
    .gte("created_at", since.toISOString())
    .limit(20000);
  if (error) throw new Error(error.message);

  type Raw = {
    status: string;
    amount: number | string;
    currency: string;
    created_at: string;
    paid_at: string | null;
  };

  const byDay = new Map<string, DailyPoint>();
  for (let i = 0; i < days; i++) {
    const d = new Date(since.getTime() + i * 24 * 60 * 60 * 1000);
    const key = d.toISOString().slice(0, 10);
    byDay.set(key, { day: key, paidCount: 0, revenueKES: 0, newOrders: 0 });
  }

  for (const r of (data ?? []) as Raw[]) {
    const createdKey = r.created_at.slice(0, 10);
    const created = byDay.get(createdKey);
    if (created) created.newOrders += 1;

    if (r.status === "PAID" && r.paid_at) {
      const paidKey = r.paid_at.slice(0, 10);
      const paid = byDay.get(paidKey);
      if (paid) {
        paid.paidCount += 1;
        if (r.currency === "KES") paid.revenueKES += Number(r.amount);
      }
    }
  }

  return Array.from(byDay.values()).sort((a, b) => a.day.localeCompare(b.day));
}

// ─── Order detail (unchanged, kept inline) ────────────────────────────────

export interface PaymentEvent {
  id: number;
  order_id: string | null;
  reference: string | null;
  source: "webhook" | "verify";
  state: string | null;
  outcome: string;
  detail: Record<string, unknown> | null;
  created_at: string;
}

export interface EntitlementRow {
  id: string;
  order_id: string;
  user_id: string | null;
  email: string;
  product_slug: string;
  download_count: number;
  granted_at: string;
}

export async function getOrderDetail(reference: string) {
  const sb = supabaseAdmin();
  const orderRes = await sb
    .from("orders")
    .select("*")
    .eq("reference", reference)
    .maybeSingle();
  if (orderRes.error) throw new Error(orderRes.error.message);
  if (!orderRes.data) return null;

  const [eventsRes, entRes] = await Promise.all([
    sb
      .from("payment_events")
      .select("*")
      .eq("reference", reference)
      .order("created_at", { ascending: false })
      .limit(50),
    sb
      .from("entitlements")
      .select("*")
      .eq("order_id", orderRes.data.id)
      .maybeSingle(),
  ]);

  return {
    order: orderRes.data as OrderRow,
    events: (eventsRes.data ?? []) as PaymentEvent[],
    entitlement: (entRes.data ?? null) as EntitlementRow | null,
  };
}

// ─── CSV export ───────────────────────────────────────────────────────────

export async function exportOrdersCSV(f: OrderFilters): Promise<string> {
  const sb = supabaseAdmin();
  let query = sb
    .from("orders")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(20000);

  if (f.status) query = query.eq("status", f.status);
  if (f.country) query = query.eq("country", f.country);
  if (f.product) query = query.eq("product_slug", f.product);
  if (f.from) query = query.gte("created_at", `${f.from}T00:00:00Z`);
  if (f.to) query = query.lt("created_at", `${f.to}T23:59:59.999Z`);

  const { data, error } = await query;
  if (error) throw new Error(error.message);

  const rows = (data ?? []) as OrderRow[];
  const header = [
    "reference",
    "status",
    "created_at",
    "paid_at",
    "customer_name",
    "customer_email",
    "customer_phone",
    "country",
    "product_slug",
    "product_title",
    "amount",
    "currency",
    "provider_reference",
  ];
  const esc = (v: unknown) => {
    const s = v == null ? "" : String(v);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const lines = [
    header.join(","),
    ...rows.map((r) =>
      [
        r.reference,
        r.status,
        r.created_at,
        r.paid_at ?? "",
        r.customer_name,
        r.customer_email,
        r.customer_phone,
        r.country,
        r.product_slug,
        r.product_title,
        r.amount,
        r.currency,
        r.provider_reference ?? "",
      ]
        .map(esc)
        .join(","),
    ),
  ];
  return lines.join("\n");
}

// ─── Manual actions (callable from detail page) ───────────────────────────

export async function markOrderRefunded(
  reference: string,
): Promise<{ ok: boolean; message: string }> {
  const sb = supabaseAdmin();
  const { data: order, error: fetchErr } = await sb
    .from("orders")
    .select("id, status")
    .eq("reference", reference)
    .maybeSingle();
  if (fetchErr) return { ok: false, message: fetchErr.message };
  if (!order) return { ok: false, message: "Order not found" };

  const { error } = await sb
    .from("orders")
    .update({ status: "FAILED", failure_reason: "manual_refund" })
    .eq("id", order.id);

  if (error) return { ok: false, message: error.message };
  return { ok: true, message: "Marked as refunded (FAILED)" };
}

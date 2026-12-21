import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getOrderDetail } from "@/lib/admin/orders";
import { AutoRefresh } from "@/app/components/admin/AutoRefresh";
import { OrderActions } from "./actions";
import { referenceSchema } from "@/lib/admin/validation";

export const metadata = { title: "Admin · Order" };

function fmtMoney(amount: number | string, currency: string) {
  const n = typeof amount === "string" ? Number(amount) : amount;
  return `${currency} ${n.toLocaleString()}`;
}
function fmtDate(iso: string | null) {
  if (!iso) return "—";
  return new Date(iso).toLocaleString("en-KE", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

export default function OrderDetailPage({
  params,
}: {
  params: Promise<{ reference: string }>;
}) {
  return (
    <Suspense
      fallback={<div className="text-sm text-foreground-muted">Loading…</div>}
    >
      <OrderContent params={params} />
    </Suspense>
  );
}

async function OrderContent({
  params,
}: {
  params: Promise<{ reference: string }>;
}) {
  const { reference } = await params;
  if (!referenceSchema.safeParse(reference).success) notFound();
  const data = await getOrderDetail(reference);
  if (!data) notFound();

  const { order, events, entitlement } = data;

  return (
    <AutoRefresh intervalMs={10000}>
      <div className="space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <Link
              href="/admin/orders"
              className="text-sm font-semibold text-brand hover:underline"
            >
              ← All orders
            </Link>
            <h1 className="font-heading mt-2 font-mono text-xl font-bold text-foreground">
              {order.reference}
            </h1>
            <p className="mt-1 text-sm text-foreground-muted">
              {order.product_title} · {fmtMoney(order.amount, order.currency)}
            </p>
          </div>
          <OrderActions reference={order.reference} status={order.status} />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Card title="Customer">
            <Row label="Name" value={order.customer_name} />
            <Row label="Email" value={order.customer_email} />
            <Row label="Phone" value={order.customer_phone} />
            <Row label="Country" value={order.country} />
            <Row label="User ID" value={order.user_id} mono />
          </Card>
          <Card title="Payment">
            <Row label="Status" value={order.status} />
            <Row label="Provider" value={order.provider} />
            <Row
              label="Provider ref"
              value={order.provider_reference ?? "—"}
              mono
            />
            <Row label="Created" value={fmtDate(order.created_at)} />
            <Row label="Paid at" value={fmtDate(order.paid_at)} />
            {order.failure_reason && (
              <Row label="Failure" value={order.failure_reason} />
            )}
          </Card>
        </div>

        <Card title="Entitlement">
          {entitlement ? (
            <>
              <Row label="Granted at" value={fmtDate(entitlement.granted_at)} />
              <Row label="Product" value={entitlement.product_slug} />
              <Row
                label="Downloads"
                value={String(entitlement.download_count)}
              />
              <Row label="Entitlement ID" value={entitlement.id} mono />
            </>
          ) : (
            <p className="text-sm text-foreground-muted">No entitlement yet.</p>
          )}
        </Card>

        <Card title={`Payment events (${events.length})`}>
          {events.length === 0 ? (
            <p className="text-sm text-foreground-muted">No events.</p>
          ) : (
            <div className="space-y-2">
              {events.map((ev) => (
                <div
                  key={ev.id}
                  className="rounded-xl border border-border-brand bg-background-muted p-3 text-sm"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-semibold text-foreground">
                        {ev.outcome}
                        <span className="ml-2 text-xs font-normal text-foreground-subtle">
                          via {ev.source}
                        </span>
                      </p>
                      {ev.state && (
                        <p className="text-xs text-foreground-muted">
                          state: {ev.state}
                        </p>
                      )}
                    </div>
                    <span className="shrink-0 text-xs text-foreground-subtle">
                      {fmtDate(ev.created_at)}
                    </span>
                  </div>
                  {ev.detail && (
                    <pre className="mt-2 overflow-x-auto text-[11px] text-foreground-subtle">
                      {JSON.stringify(ev.detail, null, 2)}
                    </pre>
                  )}
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </AutoRefresh>
  );
}

function Card({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-border-brand bg-background p-5 shadow-sm">
      <h2 className="mb-3 text-xs font-bold uppercase tracking-wider text-foreground-subtle">
        {title}
      </h2>
      <div className="space-y-2">{children}</div>
    </div>
  );
}

function Row({
  label,
  value,
  mono,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="flex justify-between gap-4 text-sm">
      <span className="text-foreground-muted">{label}</span>
      <span
        className={`text-right text-foreground ${
          mono ? "font-mono text-xs" : "font-medium"
        }`}
      >
        {value}
      </span>
    </div>
  );
}

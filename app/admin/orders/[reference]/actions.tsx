"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function OrderActions({
  reference,
  status,
}: {
  reference: string;
  status: string;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);

  async function verify() {
    setBusy("verify");
    setMsg(null);
    try {
      const res = await fetch(
        `/api/payments/verify?ref=${encodeURIComponent(reference)}`,
        { method: "GET", headers: { "Cache-Control": "no-store" } },
      );
      const data = await res.json().catch(() => ({}));
      setMsg(
        res.ok
          ? `Verified · status ${data.status}`
          : `Verify failed: ${data?.error?.code ?? res.status}`,
      );
      router.refresh();
    } catch {
      setMsg("Network error");
    } finally {
      setBusy(null);
    }
  }

  async function refund() {
    if (!confirm("Mark this order as FAILED / refunded?")) return;
    setBusy("refund");
    setMsg(null);
    try {
      const res = await fetch(
        `/api/admin/orders/${encodeURIComponent(reference)}/refund`,
        { method: "POST" },
      );
      const data = await res.json().catch(() => ({}));
      setMsg(
        res.ok
          ? "Refunded"
          : `Refund failed: ${data?.error?.message ?? res.status}`,
      );
      router.refresh();
    } catch {
      setMsg("Network error");
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {status !== "PAID" && (
        <button
          onClick={verify}
          disabled={busy !== null}
          className="rounded-full border border-border-brand bg-background px-4 py-2 text-xs font-semibold text-foreground-muted transition hover:border-brand hover:bg-brand-light hover:text-brand disabled:opacity-50"
        >
          {busy === "verify" ? "Verifying…" : "Verify with Paystack"}
        </button>
      )}
      {status === "PAID" && (
        <button
          onClick={refund}
          disabled={busy !== null}
          className="rounded-full border border-red-200 bg-background px-4 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-50"
        >
          {busy === "refund" ? "Refunding…" : "Mark refunded"}
        </button>
      )}
      <button
        onClick={() => navigator.clipboard.writeText(reference)}
        className="rounded-full border border-border-brand bg-background px-4 py-2 text-xs font-semibold text-foreground-muted transition hover:border-brand hover:bg-brand-light hover:text-brand"
      >
        Copy ref
      </button>
      {msg && <span className="text-xs text-foreground-muted">{msg}</span>}
    </div>
  );
}

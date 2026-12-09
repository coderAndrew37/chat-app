// app/(dashboard)/error.tsx
"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[dashboard error]", error);
  }, [error]);

  return (
    <div className="mx-auto max-w-lg px-4 py-16 text-center">
      <div className="rounded-2xl border border-[#e5e6f1] bg-white p-8 shadow-[0_1px_2px_rgba(20,33,61,0.05),0_8px_24px_-16px_rgba(20,33,61,0.25)]">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#fde8e6]">
          <svg
            viewBox="0 0 24 24"
            className="h-7 w-7 text-[#b42318]"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M12 8v4M12 16h.01" />
          </svg>
        </div>

        <h2 className="font-heading mt-4 text-lg font-extrabold text-[#14213d]">
          Something went wrong
        </h2>
        <p className="mt-2 text-sm text-[#667088]">
          We couldn&apos;t load this page. Your data is safe — try refreshing.
        </p>

        {error.message && (
          <details className="mt-4 rounded-lg bg-[#f6f6fb] p-3 text-left">
            <summary className="cursor-pointer text-xs font-semibold text-[#667088]">
              Technical details
            </summary>
            <p className="mt-2 break-all font-mono text-[11px] text-[#b42318]">
              {error.message}
            </p>
            {error.digest && (
              <p className="mt-1 font-mono text-[10px] text-[#667088]">
                digest: {error.digest}
              </p>
            )}
          </details>
        )}

        <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
          <button
            onClick={reset}
            className="rounded-lg bg-[#5b4bdb] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#4637c2]"
          >
            Try again
          </button>
          <Link
            href="/dashboard"
            className="rounded-lg border border-[#e5e6f1] bg-white px-5 py-2.5 text-sm font-bold text-[#14213d] transition-colors hover:border-[#5b4bdb] hover:text-[#5b4bdb]"
          >
            Back to dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}

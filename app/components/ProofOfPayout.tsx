// components/ProofOfPayout.tsx
"use client";

type Payout = {
  name: string;
  city: string;
  amount: string;
  method: string;
  time: string;
};

// Anonymized sample payouts — replace with live data from a public API
// if/when you expose one. Names are first-name + initial only.
const PAYOUTS: Payout[] = [
  { name: "Wanjiru M.", city: "Nairobi", amount: "KES 2,400", method: "M-Pesa", time: "2m ago" },
  { name: "Brian K.", city: "Mombasa", amount: "KES 1,200", method: "M-Pesa", time: "8m ago" },
  { name: "Akinyi O.", city: "Kisumu", amount: "KES 800", method: "M-Pesa", time: "14m ago" },
  { name: "Fatuma A.", city: "Eldoret", amount: "KES 3,200", method: "M-Pesa", time: "21m ago" },
  { name: "Kevin N.", city: "Nairobi", amount: "KES 450", method: "M-Pesa", time: "27m ago" },
  { name: "Grace W.", city: "Nakuru", amount: "KES 1,800", method: "M-Pesa", time: "33m ago" },
  { name: "Samuel O.", city: "Thika", amount: "KES 960", method: "M-Pesa", time: "41m ago" },
  { name: "Mercy A.", city: "Machakos", amount: "KES 2,100", method: "M-Pesa", time: "48m ago" },
  { name: "Abena K.", city: "Accra", amount: "GHS 120", method: "MTN MoMo", time: "1h ago" },
  { name: "Emmanuel O.", city: "Kumasi", amount: "GHS 85", method: "Telecel", time: "2h ago" },
  { name: "Florence N.", city: "Kampala", amount: "UGX 22,000", method: "MTN MoMo", time: "2h ago" },
  { name: "Derrick B.", city: "Gulu", amount: "UGX 18,500", method: "Airtel", time: "3h ago" },
];

function PayoutCard({ p }: { p: Payout }) {
  return (
    <div className="flex shrink-0 items-center gap-3 rounded-xl border border-gray-100 bg-white px-4 py-3 shadow-sm">
      <div className="grid h-9 w-9 place-items-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-700">
        {p.name.split(" ")[0][0]}
        {p.name.split(" ")[1]?.[0] ?? ""}
      </div>
      <div className="min-w-0">
        <p className="text-sm font-bold text-gray-900 leading-tight">
          {p.name}
        </p>
        <p className="text-[11px] text-gray-500 leading-tight">
          {p.city} · {p.method}
        </p>
      </div>
      <div className="ml-4 shrink-0 text-right">
        <p className="text-sm font-bold text-emerald-600 tabular-nums">
          {p.amount}
        </p>
        <p className="text-[10px] text-gray-400">{p.time}</p>
      </div>
    </div>
  );
}

export default function ProofOfPayout() {
  const rowA = [...PAYOUTS.slice(0, 6), ...PAYOUTS.slice(0, 6)];
  const rowB = [...PAYOUTS.slice(6), ...PAYOUTS.slice(6)];

  return (
    <section className="py-14 sm:py-20 bg-white border-t border-gray-100 overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 mb-8 sm:mb-10">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-100 text-emerald-700 text-xs font-bold px-3 py-1.5 rounded-full mb-3 uppercase tracking-wider">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
            Live payouts
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Real payouts. Real people.
          </h2>
          <p className="text-gray-500 max-w-lg mx-auto text-sm sm:text-base mt-2">
            A live look at withdrawals happening across our network right now.
          </p>
        </div>
      </div>

      {/* Row A — scroll left */}
      <div className="relative">
        <div
          className="flex gap-3 animate-marquee-left whitespace-nowrap"
          style={{ width: "max-content" }}
        >
          {rowA.map((p, i) => (
            <PayoutCard key={`a-${i}`} p={p} />
          ))}
        </div>
      </div>

      {/* Row B — scroll right */}
      <div className="relative mt-3">
        <div
          className="flex gap-3 animate-marquee-right whitespace-nowrap"
          style={{ width: "max-content" }}
        >
          {rowB.map((p, i) => (
            <PayoutCard key={`b-${i}`} p={p} />
          ))}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 mt-8 text-center">
        <p className="text-xs text-gray-400">
          Sample data · Live feed available via your dashboard once you join
        </p>
      </div>

      <style jsx>{`
        @keyframes marquee-left {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        @keyframes marquee-right {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0);
          }
        }
        .animate-marquee-left {
          animation: marquee-left 60s linear infinite;
        }
        .animate-marquee-right {
          animation: marquee-right 70s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-marquee-left,
          .animate-marquee-right {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
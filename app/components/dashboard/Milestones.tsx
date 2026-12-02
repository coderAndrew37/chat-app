// components/dashboard/Milestones.tsx
"use client";

import { useDashboard } from "@/lib/use-dashboard";
import { TIER_STYLES } from "@/lib/milestones";

export function Milestones() {
  const { ready, milestones } = useDashboard();
  if (!ready) return null;

  const unlockedCount = milestones.filter((m) => m.unlocked).length;

  return (
    <div className="rounded-xl border border-[#e5e6f1] bg-white p-4 shadow-[0_1px_2px_rgba(20,33,61,0.05),0_8px_24px_-16px_rgba(20,33,61,0.25)] sm:p-5">
      <div className="mb-4 flex items-end justify-between gap-3">
        <div>
          <h3 className="font-heading text-sm font-bold text-[#14213d] sm:text-base">
            Milestones
          </h3>
          <p className="mt-0.5 text-xs text-[#667088]">
            {unlockedCount} of {milestones.length} unlocked
          </p>
        </div>
        <div className="text-right">
          <p className="font-heading text-lg font-extrabold tabular-nums text-[#5b4bdb]">
            {Math.round((unlockedCount / milestones.length) * 100)}%
          </p>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mb-4 h-1.5 overflow-hidden rounded-full bg-[#eeecfd]">
        <div
          className="h-full rounded-full bg-[#5b4bdb] transition-[width] duration-500"
          style={{ width: `${(unlockedCount / milestones.length) * 100}%` }}
        />
      </div>

      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
        {milestones.map((m) => {
          const tier = TIER_STYLES[m.tier];
          return (
            <div
              key={m.id}
              title={m.description}
              className={`relative flex flex-col items-center gap-1 rounded-lg border p-2 text-center transition-all ${
                m.unlocked
                  ? "border-transparent shadow-sm"
                  : "border-[#e5e6f1] bg-[#f6f6fb] opacity-60"
              }`}
              style={
                m.unlocked
                  ? {
                      background: tier.bg,
                      boxShadow: `0 2px 8px ${tier.glow}`,
                    }
                  : undefined
              }
            >
              <span
                className={`text-xl ${m.unlocked ? "" : "grayscale"}`}
                aria-hidden="true"
              >
                {m.icon}
              </span>
              <span
                className="line-clamp-2 text-[10px] font-bold leading-tight"
                style={{ color: m.unlocked ? tier.text : "#667088" }}
              >
                {m.title}
              </span>
              {m.unlocked && (
                <span
                  className="absolute -right-1 -top-1 grid h-4 w-4 place-items-center rounded-full text-[8px] font-bold text-white"
                  style={{ background: tier.border }}
                  aria-hidden="true"
                >
                  ✓
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
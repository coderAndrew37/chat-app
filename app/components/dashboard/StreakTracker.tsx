// components/dashboard/StreakTracker.tsx
"use client";

import { useDashboard } from "@/lib/use-dashboard";

const DAY_LABELS = ["S", "M", "T", "W", "T", "F", "S"];

export function StreakTracker() {
  const { state, ready, streak } = useDashboard();
  if (!ready || !state) return null;

  // Build last 7 days activity map from tasks
  const today = new Date();
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setDate(d.getDate() - (6 - i));
    const key = d.toLocaleDateString("en-CA");
    const dayTasks = state.tasks.filter(
      (t) => t.date.slice(0, 10) === key && t.status !== "Rejected",
    );
    return {
      key,
      label: DAY_LABELS[d.getDay()],
      active: dayTasks.length > 0,
      isToday: i === 6,
    };
  });

  const atRisk = !streak.isActiveToday && streak.current > 0;

  return (
    <div className="rounded-xl border border-[#e5e6f1] bg-white p-4 shadow-[0_1px_2px_rgba(20,33,61,0.05),0_8px_24px_-16px_rgba(20,33,61,0.25)] sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span
            className={`grid h-11 w-11 place-items-center rounded-xl text-2xl ${
              streak.isActiveToday ? "bg-orange-100" : "bg-gray-100"
            }`}
            aria-hidden="true"
          >
            {streak.isActiveToday ? "🔥" : "💤"}
          </span>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#667088]">
              Activity streak
            </p>
            <p className="font-heading text-xl font-extrabold leading-tight text-[#14213d]">
              {streak.current > 0 ? (
                <>
                  {streak.current} day{streak.current === 1 ? "" : "s"}
                </>
              ) : (
                <span className="text-base font-bold text-[#667088]">
                  Not started
                </span>
              )}
            </p>
          </div>
        </div>

        {streak.longest > 0 && (
          <div className="text-right">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#667088]">
              Best
            </p>
            <p className="font-heading text-sm font-extrabold tabular-nums text-[#9a5b00]">
              {streak.longest} day{streak.longest === 1 ? "" : "s"}
            </p>
          </div>
        )}
      </div>

      {/* Week grid */}
      <div className="mt-4 flex justify-between gap-1">
        {days.map((d) => (
          <div key={d.key} className="flex flex-1 flex-col items-center gap-1">
            <span className="text-[10px] font-semibold text-[#667088]">
              {d.label}
            </span>
            <span
              className={`grid h-8 w-8 place-items-center rounded-full text-xs font-bold transition-colors ${
                d.active
                  ? "bg-orange-400 text-white"
                  : d.isToday
                    ? "border-2 border-dashed border-[#cfd2e3] text-[#cfd2e3]"
                    : "bg-[#f6f6fb] text-[#cfd2e3]"
              }`}
              aria-label={`${d.key}${d.active ? " — active" : ""}`}
            >
              {d.active ? "✓" : d.isToday ? "·" : ""}
            </span>
          </div>
        ))}
      </div>

      <p className="mt-3 text-xs text-[#667088]">
        {streak.isActiveToday ? (
          <>Streak secured for today. See you tomorrow 🔥</>
        ) : atRisk ? (
          <>
            <b className="text-[#b42318]">
              Your {streak.current}-day streak is at risk.
            </b>{" "}
            Complete a task before midnight to keep it alive.
          </>
        ) : (
          <>Complete one task today to start a new streak.</>
        )}
      </p>
    </div>
  );
}
"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { RunRow } from "@/components/RunRow";
import { formatDate, formatKm, weekOf } from "@/lib/calc";
import { runs, type Run, type RunType } from "@/lib/mock-data";

const FILTERS = ["all", "easy", "tempo", "interval", "long", "race"] as const;

// Runs are newest first, so weeks come out newest first too.
const weeks = new Map<string, Run[]>();
for (const r of runs) {
  const start = weekOf(r.date).start;
  weeks.set(start, [...(weeks.get(start) ?? []), r]);
}

export function RunLog() {
  const t = useTranslations();
  const [filter, setFilter] = useState<"all" | RunType>("all");

  return (
    <>
      <div role="group" aria-label={t("log.filterLabel")} className="-mx-4 flex gap-1.5 overflow-x-auto px-4 whitespace-nowrap [scrollbar-width:none]">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={`h-[34px] flex-none cursor-pointer rounded px-3 text-[13px] ${filter === f ? "bg-ink text-white" : "bg-white"}`}
          >
            {f === "all" ? t("log.all") : t(`runType.${f}`)}
          </button>
        ))}
      </div>

      {[...weeks].map(([start, weekRuns]) => {
        const shown = weekRuns.filter((r) => filter === "all" || r.type === filter);
        if (shown.length === 0) return null;
        const week = weekOf(start);
        return (
          // Keyed by filter so every card remounts and slides in together, not just newly shown ones.
          <section key={`${filter}-${start}`} aria-labelledby={`w-${start}`} className="flex flex-col rounded bg-white px-4 pt-3 pb-1">
            <div className="mb-2 flex items-baseline justify-between text-xs">
              <h2 id={`w-${start}`} className="font-bold">
                {t("log.weekTitle", { week: week.number, start: formatDate(week.start, false), end: formatDate(week.end, false) })}
              </h2>
              <span className="text-muted">
                {t("log.weekTotal", { km: formatKm(weekRuns.reduce((s, r) => s + r.km, 0)), count: weekRuns.length })}
              </span>
            </div>
            <div className="perf" />
            {shown.map((r, i) => (
              <RunRow key={r.id} run={r} detailed first={i === 0} />
            ))}
          </section>
        );
      })}
    </>
  );
}

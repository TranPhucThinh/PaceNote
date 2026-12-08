"use client";

import { useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { RunRow } from "@/components/RunRow";
import { formatDate, formatDuration, formatKm, formatPace, weekOf, weekday } from "@/lib/calc";
import { MOODS, prRuns, runs, type Run, type RunType } from "@/lib/mock-data";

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
      <div role="group" aria-label={t("log.filterLabel")} className="-mx-4 flex gap-1.5 overflow-x-auto px-4 whitespace-nowrap [scrollbar-width:none] lg:mx-0 lg:px-0">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={`h-[34px] flex-none cursor-pointer rounded px-3 text-[13px] lg:h-9 lg:px-4 ${filter === f ? "bg-ink text-white" : "bg-white"}`}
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
          <section key={`${filter}-${start}`} aria-labelledby={`w-${start}`} className="flex flex-col rounded bg-white px-4 pt-3 pb-1 lg:px-6 lg:pt-5 lg:pb-3">
            <div className="mb-2 flex items-baseline justify-between text-xs lg:text-sm">
              <h2 id={`w-${start}`} className="font-bold">
                {t("log.weekTitle", { week: week.number, start: formatDate(week.start, false), end: formatDate(week.end, false) })}
              </h2>
              <span className="text-muted">
                {t("log.weekTotal", { km: formatKm(weekRuns.reduce((s, r) => s + r.km, 0)), count: weekRuns.length })}
              </span>
            </div>
            <div className="perf" />
            <div className="lg:hidden">
              {shown.map((r, i) => (
                <RunRow key={r.id} run={r} detailed first={i === 0} />
              ))}
            </div>
            <RunTable rows={shown} />
          </section>
        );
      })}
    </>
  );
}

const COLS = [
  ["date", "w-[15%] text-left"],
  ["type", "w-[17%] text-left"],
  ["km", "w-[11%] text-right"],
  ["time", "w-[12%] text-right"],
  ["pace", "w-[12%] text-right"],
  ["effort", "w-[11%] text-right"],
  ["mood", "w-[11%] pl-6 text-left"],
  ["record", "w-[11%] text-left"],
] as const;

/** Wide screens: one row per run with every number in its own column. */
function RunTable({ rows }: { rows: Run[] }) {
  const t = useTranslations();
  const cell = "border-t border-dashed border-dash py-3";
  return (
    <table className="hidden w-full table-fixed border-separate border-spacing-0 text-[13px] lg:table">
      <thead>
        <tr>
          {COLS.map(([id, cls]) => (
            <th key={id} scope="col" className={`${cls} pt-2 pb-2 text-[11px] font-normal text-muted`}>
              {t(`log.col.${id}`)}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => {
          const pr = prRuns[r.id];
          return (
            <tr key={r.id} className="hover:bg-chip">
              <th scope="row" className={`${cell} text-left font-normal`}>
                <Link href={`/runs/${r.id}`} className="flex flex-col underline-offset-2 hover:underline">
                  <span>{formatDate(r.date, false)}</span>
                  <span className="text-[11px] text-muted">{weekday(r.date)}</span>
                </Link>
              </th>
              <td className={`${cell} font-bold`}>{t(`runType.${r.type}`)}</td>
              <td className={`${cell} text-right font-pixel text-base`}>{formatKm(r.km)}</td>
              <td className={`${cell} text-right`}>{formatDuration(r.seconds)}</td>
              <td className={`${cell} text-right`}>{formatPace(r.seconds, r.km) ?? "-:--"}</td>
              <td className={`${cell} text-right`}>{r.effort ? t("detail.effortValue", { effort: r.effort }) : "—"}</td>
              <td className={`${cell} pl-6`}>{r.mood ? t(`mood.${MOODS[r.mood - 1]}`) : "—"}</td>
              <td className={cell}>
                {pr && <span className="rounded bg-aqua-tint px-1.5 py-0.5 text-[11px] font-bold text-aqua-deep">{t(`pr.${pr}`)}</span>}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { formatKm } from "@/lib/calc";
import { monthlyKm, weeklyKm } from "@/lib/mock-data";

const short = (km: number) => formatKm(km).replace(/,?0+$/, ""); // 32,20 → 32,2

export function VolumeChart() {
  const t = useTranslations("stats");
  const [mode, setMode] = useState<"week" | "month">("week");
  const isWeek = mode === "week";
  const bars = isWeek
    ? weeklyKm.map((w) => ({ km: w.km, label: w.label ?? t("now") }))
    : monthlyKm.map((m) => ({ km: m.km, label: t("monthShort", { month: m.month }) }));
  const max = Math.max(...bars.map((b) => b.km));
  const total = bars.reduce((s, b) => s + b.km, 0);
  const last = bars.length - 1;

  return (
    <>
      <div role="group" aria-label={t("viewBy")} className="grid grid-cols-2 gap-1 rounded bg-white p-1 lg:col-span-2 lg:w-[280px]">
        {(["week", "month"] as const).map((m) => (
          <button
            key={m}
            type="button"
            aria-pressed={mode === m}
            onClick={() => setMode(m)}
            className={`h-9 cursor-pointer rounded text-[13px] ${mode === m ? "bg-ink text-white" : ""}`}
          >
            {t(m === "week" ? "byWeek" : "byMonth")}
          </button>
        ))}
      </div>

      <section className="flex flex-col gap-3 rounded bg-white p-4 lg:col-span-2 lg:p-6">
        <div className="flex items-baseline justify-between text-xs">
          <h2 className="font-bold uppercase">{t(isWeek ? "kmPerWeek" : "kmPerMonth")}</h2>
          <span className="text-muted">{t(isWeek ? "totalWeeks" : "totalMonths", { km: formatKm(total), count: bars.length })}</span>
        </div>
        <div role="img" aria-label={t(isWeek ? "chartWeekLabel" : "chartMonthLabel")} className="flex h-[130px] items-end gap-1">
          {bars.map((b, i) => (
            <div key={`${mode}-${i}`} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
              <span className="text-[10px] font-bold whitespace-nowrap">{i === last || b.km === max ? short(b.km) : ""}</span>
              {/* Keyed by mode so bars grow again when switching week/month. */}
              <div
                className="anim-grow-y w-full"
                style={{
                  animationDelay: `${i * 30}ms`,
                  height: Math.round((b.km / max) * 108),
                  background: `repeating-linear-gradient(90deg, ${i === last ? "#111" : "#1e7579"} 0 1.5px, transparent 1.5px 4px)`,
                }}
              />
            </div>
          ))}
        </div>
        <div className="flex gap-1 border-t border-ink pt-1.5" aria-hidden="true">
          {bars.map((b, i) => (
            <span key={i} className="flex-1 text-center text-[10px] whitespace-nowrap text-muted">
              {b.label}
            </span>
          ))}
        </div>
      </section>
    </>
  );
}

"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { streakLength } from "@/lib/calc";
import { runsPerWeek, streakMin } from "@/lib/mock-data";

export function StreakSetting() {
  const t = useTranslations();
  // shortcut: kept in memory only; saved to the user's settings in step 12.
  const [min, setMin] = useState(streakMin);
  const streak = streakLength(runsPerWeek, min);
  const note = t("settings.streakNote", { min, streak });

  return (
    <section className="flex flex-col gap-3.5 rounded bg-white p-4">
      <h2 className="text-xs font-bold uppercase">{t("settings.streakTitle")}</h2>
      <div className="flex items-center gap-3">
        <div className="flex flex-1 flex-col gap-1">
          <span id="streak-label" className="text-[13px]">
            {t("settings.minRuns")}
          </span>
          <span className="text-[11px] leading-snug text-muted">{t("settings.minRunsHelp")}</span>
        </div>
        <div role="group" aria-labelledby="streak-label" className="flex flex-none items-center gap-1">
          <button
            type="button"
            aria-label={t("common.decrease")}
            onClick={() => setMin(Math.max(1, min - 1))}
            className="size-11 cursor-pointer rounded border border-field bg-white text-xl"
          >
            −
          </button>
          <span aria-live="polite" className="w-10 text-center font-pixel text-[32px] font-bold text-aqua-deep">
            {min}
          </span>
          <button
            type="button"
            aria-label={t("common.increase")}
            onClick={() => setMin(Math.min(7, min + 1))}
            className="size-11 cursor-pointer rounded bg-ink text-xl text-aqua"
          >
            +
          </button>
        </div>
      </div>
      <div className="flex flex-col gap-2 border-t border-dashed border-dash pt-3">
        <div role="img" aria-label={note} className="grid grid-cols-12 gap-1">
          {runsPerWeek.map((count, i) => {
            const inStreak = i >= runsPerWeek.length - streak;
            const met = count >= min;
            return (
              <span
                key={i}
                className={`h-[18px] rounded-sm border ${inStreak ? "border-ink bg-ink" : met ? "border-aqua bg-aqua" : "border-field bg-white"}`}
              />
            );
          })}
        </div>
        <span className="text-[11px] text-soft">{note}</span>
      </div>
    </section>
  );
}

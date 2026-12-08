"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { ActionBar, ArrowButton } from "@/components/ArrowButton";
import { BackLink } from "@/components/BackLink";
import { Choice } from "@/components/Choice";
import { Segments } from "@/components/Segments";
import { hmsSeconds, TimeFields, type Hms } from "@/components/TimeFields";
import { Topo } from "@/components/Topo";
import { daysBetween, formatDate, formatDuration } from "@/lib/calc";
import { TODAY, type GoalKind, type GoalPeriod } from "@/lib/mock-data";
import { useGoalText } from "@/lib/use-goal-text";

const PERIODS: GoalPeriod[] = ["week", "month", "year"];
const DEFAULTS: Record<GoalKind, Record<GoalPeriod, number>> = {
  km: { week: 30, month: 120, year: 1200 },
  runs: { week: 4, month: 16, year: 200 },
};
const SUGGESTIONS: Record<GoalKind, Record<GoalPeriod, number[]>> = {
  km: { week: [20, 30, 40], month: [80, 120, 160], year: [1000, 1200, 1500] },
  runs: { week: [3, 4, 5], month: [12, 16, 20], year: [150, 200, 250] },
};
const STEP: Record<GoalKind, Record<GoalPeriod, number>> = {
  km: { week: 5, month: 10, year: 100 },
  runs: { week: 1, month: 1, year: 1 },
};
const DISTANCES = [
  { km: 5, label: "5K" },
  { km: 10, label: "10K" },
  { km: 21.1, label: "21,1K" },
  { km: 42.2, label: "42,2K" },
];

const legend = "mb-1.5 p-0 text-[11px] text-muted";
const field = "h-11 rounded border border-field bg-white px-3 text-base";

export function GoalForm() {
  const t = useTranslations();
  const goalText = useGoalText();
  const [mode, setMode] = useState<"goal" | "race">("goal");
  const [kind, setKind] = useState<GoalKind>("km");
  const [period, setPeriod] = useState<GoalPeriod>("week");
  const [value, setValue] = useState("30");
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [dist, setDist] = useState(10);
  const [time, setTime] = useState<Hms>({ h: "0", m: "", s: "" });

  const target = parseInt(value, 10) || 0;
  const text = goalText({ kind, period, target });
  const setTarget = (n: number) => setValue(String(Math.max(0, n)));
  const seconds = hmsSeconds(time);
  const days = date ? Math.max(0, daysBetween(TODAY, date)) : null;
  const distLabel = DISTANCES.find((d) => d.km === dist)?.label;
  const isGoal = mode === "goal";

  return (
    <>
      <main className="flex flex-col gap-2 px-4 pt-3 pb-25">
        <header className="flex h-11 items-center justify-between">
          <BackLink href="/goals">{t("newGoal.back")}</BackLink>
          <h1 className="text-sm font-bold uppercase">{t("newGoal.title")}</h1>
        </header>

        <div role="group" aria-label={t("newGoal.what")} className="grid grid-cols-2 gap-1 rounded bg-white p-1">
          {(["goal", "race"] as const).map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={mode === m}
              onClick={() => setMode(m)}
              className={`h-9 cursor-pointer rounded text-[13px] ${mode === m ? "bg-ink text-white" : ""}`}
            >
              {t(`newGoal.${m}`)}
            </button>
          ))}
        </div>

        {isGoal ? (
          <>
            <section aria-live="polite" className="relative flex flex-col gap-2.5 overflow-hidden rounded bg-white p-4">
              <Topo height={170} />
              <span className="relative text-xs">{t("newGoal.preview")}</span>
              <div className="relative flex items-end gap-2">
                <span className="font-pixel text-[72px] leading-[0.85] font-bold text-aqua-deep">{target}</span>
                <span className="text-[13px]">
                  {t(`goal.unit.${kind}`)} / {t(`goal.period.${period}`)}
                </span>
              </div>
              <div className="relative mt-1">
                <Segments pct={text.pct} />
              </div>
              <span className="relative text-[11px] text-soft">
                {t("newGoal.soFar", { period: t(`goal.period.${period}`), current: text.current, unit: t(`goal.unit.${kind}`), pct: text.pct })}
              </span>
            </section>

            <section className="flex flex-col gap-3.5 rounded bg-white px-4 py-3.5">
              <fieldset>
                <legend className={legend}>{t("newGoal.measure")}</legend>
                <div className="grid grid-cols-2 gap-1.5">
                  {(["km", "runs"] as const).map((k) => (
                    <Choice
                      key={k}
                      pressed={kind === k}
                      onClick={() => {
                        setKind(k);
                        setPeriod("week");
                        setTarget(DEFAULTS[k].week);
                      }}
                      className="h-10 text-[13px]"
                    >
                      {t(`newGoal.kind.${k}`)}
                    </Choice>
                  ))}
                </div>
              </fieldset>
              <fieldset>
                <legend className={legend}>{t("newGoal.period")}</legend>
                <div className="grid grid-cols-3 gap-1.5">
                  {PERIODS.map((p) => (
                    <Choice
                      key={p}
                      pressed={period === p}
                      onClick={() => {
                        setPeriod(p);
                        setTarget(DEFAULTS[kind][p]);
                      }}
                      className="h-10 text-[13px]"
                    >
                      {t(`newGoal.periodName.${p}`)}
                    </Choice>
                  ))}
                </div>
              </fieldset>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="goal-value" className="text-[11px] text-muted">
                  {t("newGoal.target")}
                </label>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    aria-label={t("common.decrease")}
                    onClick={() => setTarget(target - STEP[kind][period])}
                    className="size-12 cursor-pointer rounded border border-field bg-white text-xl"
                  >
                    −
                  </button>
                  <input
                    id="goal-value"
                    inputMode="numeric"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    className="h-12 min-w-0 flex-1 rounded border border-field bg-white text-center font-pixel text-2xl"
                  />
                  <button
                    type="button"
                    aria-label={t("common.increase")}
                    onClick={() => setTarget(target + STEP[kind][period])}
                    className="size-12 cursor-pointer rounded bg-ink text-xl text-aqua"
                  >
                    +
                  </button>
                </div>
                <div className="mt-1 flex items-center gap-1.5">
                  <span className="text-[11px] text-muted">{t("newGoal.suggest")}</span>
                  {SUGGESTIONS[kind][period].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setTarget(n)}
                      className="h-8 cursor-pointer rounded bg-aqua-tint px-2.5 text-xs font-bold text-aqua-deep"
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>
            </section>
          </>
        ) : (
          <>
            <section aria-live="polite" className="overflow-hidden rounded">
              <div className="flex flex-col gap-2 bg-white p-4">
                <span className="text-xs">{t("newGoal.preview")}</span>
                <div className="flex items-end gap-2">
                  <span className="font-pixel text-[72px] leading-[0.85] font-bold text-aqua-deep">{days ?? "--"}</span>
                  <span className="text-[13px]">{t("common.daysLeft")}</span>
                </div>
              </div>
              <div className="perf bg-white" />
              <div className="flex items-center gap-3.5 bg-aqua px-4 py-3.5">
                <div className="flex min-w-0 flex-1 flex-col gap-1 text-[11px]">
                  <span className="text-sm font-bold">{name || t("newGoal.raceNamePlaceholder")}</span>
                  <span>{[date && formatDate(date), distLabel].filter(Boolean).join(" · ")}</span>
                  <span>{seconds > 0 ? t("newGoal.paceNeeded", { pace: formatDuration(seconds / dist) }) : t("newGoal.enterTime")}</span>
                </div>
                <div className="barcode h-11 w-16 flex-none" aria-hidden="true" />
              </div>
            </section>

            <section className="flex flex-col gap-3.5 rounded bg-white px-4 py-3.5">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="race-name" className="text-[11px] text-muted">
                  {t("newGoal.raceName")}
                </label>
                <input id="race-name" value={name} onChange={(e) => setName(e.target.value)} className={field} />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="race-date" className="text-[11px] text-muted">
                  {t("newGoal.raceDate")}
                </label>
                <input id="race-date" type="date" min={TODAY} value={date} onChange={(e) => setDate(e.target.value)} className={field} />
              </div>
              <fieldset>
                <legend className={legend}>{t("newGoal.distance")}</legend>
                <div className="grid grid-cols-4 gap-1.5">
                  {DISTANCES.map((d) => (
                    <Choice key={d.km} pressed={dist === d.km} onClick={() => setDist(d.km)} className="h-10 text-[13px]">
                      {d.label}
                    </Choice>
                  ))}
                </div>
              </fieldset>
              <fieldset>
                <legend className={legend}>{t("newGoal.targetTime")}</legend>
                <TimeFields value={time} onChange={setTime} className="w-[190px]" />
              </fieldset>
            </section>
          </>
        )}
      </main>

      {/* shortcut: nothing is saved yet; goals and races get saved in steps 10–11. */}
      <ActionBar>
        <div className="flex-1">
          <ArrowButton href="/goals">{t(isGoal ? "newGoal.saveGoal" : "newGoal.saveRace")}</ArrowButton>
        </div>
      </ActionBar>
    </>
  );
}

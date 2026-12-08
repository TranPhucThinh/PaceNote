import Link from "next/link";
import { useTranslations } from "next-intl";
import { BottomNav } from "@/components/BottomNav";
import { CountUp } from "@/components/CountUp";
import { Logo } from "@/components/Logo";
import { RunRow } from "@/components/RunRow";
import { Segments } from "@/components/Segments";
import { addDays, daysBetween, formatDate, formatDuration, streakLength, weekOf, weekday } from "@/lib/calc";
import { current, goals, runs, runsPerWeek, streakMin, thisWeekRuns, TODAY, upcomingRace } from "@/lib/mock-data";
import { useGoalText } from "@/lib/use-goal-text";

export default function OverviewPage() {
  const t = useTranslations("overview");
  const tc = useTranslations("common");
  const goalText = useGoalText();

  const week = weekOf(TODAY);
  const ranOn = new Set(thisWeekRuns.map((r) => r.date));
  const weekSeconds = thisWeekRuns.reduce((s, r) => s + r.seconds, 0);
  const avgPace = current.km.week > 0 ? formatDuration(weekSeconds / current.km.week) : "-:--";
  const weekGoals = goals.filter((g) => g.active && g.period === "week");

  return (
    <>
      <main className="flex flex-col gap-2 px-4 pt-3 pb-25 lg:grid lg:grid-cols-2 lg:gap-3 lg:px-0 lg:pt-0 lg:pb-4">
        <header className="flex h-11 items-center justify-between lg:col-span-2 lg:h-16">
          <div className="flex items-center gap-2 lg:hidden">
            <Logo size={22} />
            <h1 className="font-pixel text-lg font-bold">{tc("brand")}</h1>
          </div>
          <div className="hidden flex-col gap-0.5 lg:flex">
            <h1 className="text-xl font-bold uppercase">{t("title")}</h1>
            <span className="text-xs text-muted">{tc("dateLine", { weekday: weekday(TODAY), date: formatDate(TODAY) })}</span>
          </div>
          <Link href="/settings" aria-label={tc("settings")} className="flex size-11 items-center justify-center rounded-full bg-white lg:hidden">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2" strokeLinecap="square" aria-hidden="true">
              <path d="M4 7h10M18 7h2M4 17h2M10 17h10" />
              <rect x="14" y="5" width="4" height="4" />
              <rect x="6" y="15" width="4" height="4" />
            </svg>
          </Link>
        </header>

        <section aria-label={t("thisWeek")} className="flex flex-col gap-3 rounded bg-white p-4 lg:row-span-2 lg:gap-4 lg:p-6">
          <div className="flex flex-col gap-0.5 text-xs">
            <span>{t("weekLine", { week: week.number, day: week.dayIndex + 1 })}</span>
            <span className="text-muted lg:hidden">{tc("dateLine", { weekday: weekday(TODAY), date: formatDate(TODAY) })}</span>
          </div>
          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: 7 }, (_, i) => {
              const day = addDays(week.start, i);
              const isToday = day === TODAY;
              const future = day > TODAY;
              const ran = ranOn.has(day);
              return (
                <div
                  key={day}
                  className={`flex h-11 flex-col items-center justify-center gap-1 rounded text-[13px] ${isToday ? "bg-ink text-white" : future ? "text-faint" : ""}`}
                >
                  <span>{day.slice(8)}</span>
                  <span className={`size-[5px] ${ran ? (isToday ? "bg-aqua" : "bg-aqua-deep") : ""}`} />
                </div>
              );
            })}
          </div>
          <div className="mt-1 flex items-center gap-2 text-[13px]">
            <span className="size-2.5 rounded-full bg-ink" />
            {t("thisWeek")}
          </div>
          <div className="flex items-end gap-1.5">
            <span className="font-pixel text-[66px] leading-[0.85] font-bold lg:text-[104px]"><CountUp value={current.km.week} decimals={2} delay={50} /></span>
            <span className="text-[13px]">{tc("km")}</span>
          </div>
          <dl className="grid grid-cols-3 gap-2">
            <Stat label={t("runs")} value={String(current.runs.week)} />
            <Stat label={t("avgPace")} value={tc("pace", { pace: avgPace })} />
            <Stat label={t("streak")} value={tc("weeks", { count: streakLength(runsPerWeek, streakMin) })} accent />
          </dl>
        </section>

        <Link href="/goals" aria-label={t("goals")} className="flex flex-col gap-2.5 rounded bg-white px-4 py-3.5 lg:justify-center lg:gap-5 lg:p-6">
          {weekGoals.map((g) => {
            const text = goalText(g);
            return (
              <div key={g.id} className="flex flex-col gap-1.5">
                <div className="flex justify-between text-xs">
                  <span className="font-bold">{text.title}</span>
                  <span className="text-muted">{text.sub}</span>
                </div>
                <Segments pct={text.pct} />
              </div>
            );
          })}
        </Link>

        <Link href="/goals" className="flex flex-col overflow-hidden rounded">
          <div className="perf bg-white" />
          <div className="flex items-center gap-3 bg-aqua px-4 py-3 lg:flex-1 lg:px-6">
            <div className="flex flex-1 flex-col gap-[3px] text-[11px]">
              <span className="uppercase">{t("raceLine", { date: formatDate(upcomingRace.date) })}</span>
              <span className="text-sm font-bold">{upcomingRace.name}</span>
              <span>
                {tc("raceTarget", {
                  target: formatDuration(upcomingRace.targetSeconds),
                  pace: formatDuration(upcomingRace.targetSeconds / upcomingRace.km),
                })}
              </span>
            </div>
            <div className="flex flex-col items-end">
              <span className="font-pixel text-[34px] leading-[0.9] font-bold lg:text-[56px]"><CountUp value={daysBetween(TODAY, upcomingRace.date)} delay={150} /></span>
              <span className="text-[11px]">{tc("daysLeft")}</span>
            </div>
          </div>
        </Link>

        <section aria-labelledby="recent" className="rounded bg-white px-4 py-1 lg:col-span-2 lg:px-6 lg:py-2">
          <div className="flex h-8 items-center justify-between text-[11px] text-muted">
            <h2 id="recent" className="font-medium uppercase">
              {t("recent")}
            </h2>
            <Link href="/runs" className="text-ink underline">
              {t("toLog")}
            </Link>
          </div>
          {/* Phones show 3; wide screens have room for 5. */}
          {runs.slice(0, 5).map((r, i) =>
            i < 3 ? (
              <RunRow key={r.id} run={r} />
            ) : (
              <div key={r.id} className="hidden lg:block">
                <RunRow run={r} />
              </div>
            ),
          )}
        </section>
      </main>
      <BottomNav active="home" />
    </>
  );
}

interface StatProps {
  label: string;
  value: string;
  accent?: boolean;
}

function Stat({ label, value, accent = false }: StatProps) {
  return (
    <div className="flex flex-col gap-0.5">
      <dt className="text-[11px] text-muted lg:text-xs">{label}</dt>
      <dd className={`text-[15px] lg:text-lg ${accent ? "font-bold text-aqua-deep" : ""}`}>{value}</dd>
    </div>
  );
}

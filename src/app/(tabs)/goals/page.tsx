import Link from "next/link";
import { useTranslations } from "next-intl";
import { BottomNav } from "@/components/BottomNav";
import { CountUp } from "@/components/CountUp";
import { Topo } from "@/components/Topo";
import { daysBetween, formatDate, formatDuration, weekday } from "@/lib/calc";
import { pastRace, TODAY, upcomingRace } from "@/lib/mock-data";
import { GoalList } from "./GoalList";

export default function GoalsPage() {
  const t = useTranslations("goals");
  const tc = useTranslations("common");
  const reached = pastRace.resultSeconds <= pastRace.targetSeconds;
  return (
    <>
      <main className="flex flex-col gap-2 px-4 pt-3 pb-25 lg:grid lg:grid-cols-2 lg:gap-3 lg:px-0 lg:pt-0 lg:pb-4">
        <header className="flex h-11 items-center justify-between lg:col-span-2 lg:h-16">
          <h1 className="text-sm font-bold uppercase lg:text-xl">{t("title")}</h1>
          <Link href="/goals/new" className="flex h-9 items-center gap-1.5 rounded bg-ink px-3 text-[13px] text-white">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="stroke-aqua" strokeWidth="3" strokeLinecap="square" aria-hidden="true">
              <path d="M12 5v14M5 12h14" />
            </svg>
            {t("add")}
          </Link>
        </header>

        <section aria-labelledby="next-race" className="overflow-hidden rounded">
          <div className="relative flex flex-col gap-2 overflow-hidden bg-white p-4 lg:p-6">
            <Topo />
            <h2 id="next-race" className="relative text-xs uppercase">
              {t("nextRace")}
            </h2>
            <div className="relative flex items-end gap-2">
              <span className="font-pixel text-[80px] leading-[0.85] font-bold text-aqua-deep lg:text-[120px]"><CountUp value={daysBetween(TODAY, upcomingRace.date)} delay={50} /></span>
              <span className="text-[13px]">{tc("daysLeft")}</span>
            </div>
          </div>
          <div className="perf bg-white" />
          <div className="flex items-center gap-3.5 bg-aqua px-4 py-3.5 lg:px-6">
            <div className="flex flex-1 flex-col gap-1 text-[11px]">
              <span className="text-sm font-bold">{upcomingRace.name}</span>
              <span>{t("raceMeta", { weekday: weekday(upcomingRace.date), date: formatDate(upcomingRace.date), km: upcomingRace.km })}</span>
              <span>
                {tc("raceTarget", {
                  target: formatDuration(upcomingRace.targetSeconds),
                  pace: formatDuration(upcomingRace.targetSeconds / upcomingRace.km),
                })}
              </span>
            </div>
            <div className="barcode h-11 w-[72px]" aria-hidden="true" />
          </div>
        </section>

        <section className="flex h-12 items-center gap-2.5 rounded bg-white px-4 lg:h-auto lg:flex-col lg:items-start lg:justify-between lg:gap-4 lg:p-6">
          <h2 className="hidden text-xs uppercase lg:block">{t("pastTitle")}</h2>
          <span className={`flex h-[22px] items-center rounded px-1.5 text-[10px] font-bold ${reached ? "bg-ink text-aqua" : "bg-line text-muted"}`}>
            {t(reached ? "reached" : "missed")}
          </span>
          <span className="flex-1 text-xs lg:flex-none lg:text-sm lg:font-bold">{t("pastRace", { name: pastRace.name, date: formatDate(pastRace.date, false) })}</span>
          <span className="text-xs text-muted lg:font-pixel lg:text-3xl lg:text-ink">
            {formatDuration(pastRace.resultSeconds)} / {formatDuration(pastRace.targetSeconds)}
          </span>
        </section>

        <GoalList />
      </main>
      <BottomNav active="goals" />
    </>
  );
}

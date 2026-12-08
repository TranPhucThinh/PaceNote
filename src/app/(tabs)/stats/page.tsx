import { useTranslations } from "next-intl";
import { BottomNav } from "@/components/BottomNav";
import { formatDate, formatDuration, formatKm, weekOf } from "@/lib/calc";
import { paceTrend, records, runs, TODAY } from "@/lib/mock-data";
import { VolumeChart } from "./VolumeChart";

const WEEKDAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"] as const;

export default function StatsPage() {
  const t = useTranslations("stats");
  const month = TODAY.slice(0, 7);
  const kmByDay = new Map(runs.filter((r) => r.date.startsWith(month)).map((r) => [r.date, r.km]));
  const lead = weekOf(`${month}-01`).dayIndex;
  const daysInMonth = new Date(Date.UTC(Number(TODAY.slice(0, 4)), Number(TODAY.slice(5, 7)), 0)).getUTCDate();

  const recordRows = [
    { chip: "5K", label: t("rec5k"), value: formatDuration(records.fiveK.seconds), date: formatDate(records.fiveK.date) },
    { chip: "10K", label: t("rec10k"), value: formatDuration(records.tenK.seconds), date: formatDate(records.tenK.date) },
    { chip: "21K", label: t("rec21k"), value: null, date: t("notYet") },
    { chip: "42K", label: t("rec42k"), value: null, date: t("notYet") },
    { chip: "MAX", label: t("recLongest"), value: formatKm(records.longest.km), date: t("kmOn", { date: formatDate(records.longest.date) }) },
    { chip: "WK", label: t("recBestWeek"), value: formatKm(records.bestWeek.km), date: t("kmWeek", { week: records.bestWeek.week }) },
  ];

  return (
    <>
      <main className="flex flex-col gap-2 px-4 pt-3 pb-25 lg:grid lg:grid-cols-2 lg:gap-3 lg:px-0 lg:pt-0 lg:pb-4">
        <header className="flex h-11 items-center lg:col-span-2 lg:h-16">
          <h1 className="text-sm font-bold uppercase lg:text-xl">{t("title")}</h1>
        </header>

        <VolumeChart />

        <section className="flex flex-col gap-2 rounded bg-white p-4 lg:gap-4 lg:p-6">
          <div className="flex items-baseline justify-between text-xs">
            <h2 className="font-bold uppercase">{t("avgPace")}</h2>
            <span className="text-muted">{t("twelveWeeks")}</span>
          </div>
          <div className="flex items-end gap-2.5">
            <span className="font-pixel text-[40px] leading-[0.9] font-bold text-aqua-deep lg:text-[64px]">{formatDuration(paceTrend.now)}</span>
            <span className="text-xs text-soft">{t("paceFaster", { seconds: paceTrend.fasterBy })}</span>
          </div>
          {/* shortcut: static line until step 8 draws it from real data. */}
          <svg className="w-full lg:mt-auto lg:h-36" height="72" viewBox="0 0 326 72" preserveAspectRatio="none" role="img" aria-label={t("paceChartLabel")}>
            <path d="M0 18H326M0 36H326M0 54H326" className="stroke-line" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            <path d="M4 60H32V52H60V56H89V44H117V38H145V42H173V32H201V26H229V22H258V18H286V14H314" fill="none" className="stroke-aqua-deep" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            <rect x="310" y="10" width="8" height="8" className="fill-ink" />
          </svg>
        </section>

        <section className="flex flex-col gap-2 rounded bg-white p-4 lg:p-6">
          <div className="flex items-baseline justify-between text-xs">
            <h2 className="font-bold uppercase">{t("calendar", { month: formatDate(`${month}-01`).slice(3) })}</h2>
            <span className="text-muted">{t("runDays", { count: kmByDay.size })}</span>
          </div>
          <div className="grid grid-cols-7 gap-1 text-center text-[10px] text-muted" aria-hidden="true">
            {WEEKDAYS.map((d) => (
              <span key={d}>{t(`dow.${d}`)}</span>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: lead }, (_, i) => (
              <span key={`lead-${i}`} />
            ))}
            {Array.from({ length: daysInMonth }, (_, i) => {
              const date = `${month}-${String(i + 1).padStart(2, "0")}`;
              const km = kmByDay.get(date) ?? 0;
              const cls =
                date > TODAY
                  ? "border-[#f4f4f2] bg-[#f4f4f2] text-faint"
                  : km > 10
                    ? "border-ink bg-ink text-white"
                    : km > 6
                      ? "border-aqua-deep bg-aqua-deep text-white"
                      : km > 0
                        ? "border-aqua bg-aqua"
                        : "border-dash text-muted";
              return (
                <div
                  key={date}
                  title={km ? t("dayKm", { date: formatDate(date), km: formatKm(km) }) : undefined}
                  className={`flex h-[30px] items-center justify-center rounded border text-[11px] lg:h-10 lg:text-xs ${cls}`}
                >
                  {String(i + 1).padStart(2, "0")}
                </div>
              );
            })}
          </div>
          <div className="mt-1 flex items-center gap-1.5 text-[10px] text-muted">
            <span>{t("lessKm")}</span>
            <span className="size-3 border border-dash" />
            <span className="size-3 bg-aqua" />
            <span className="size-3 bg-aqua-deep" />
            <span className="size-3 bg-ink" />
            <span>{t("moreKm")}</span>
          </div>
        </section>

        <section className="overflow-hidden rounded bg-white lg:col-span-2">
          <div className="flex justify-between px-4 pt-3.5 pb-2.5 text-xs lg:px-6 lg:pt-5">
            <h2 className="font-bold uppercase">{t("records")}</h2>
            <span className="text-muted">{t("autoUpdate")}</span>
          </div>
          <div className="perf mx-4 lg:mx-6" />
          {/* Phones: a list. Wide screens: a grid of record tiles. */}
          <div className="px-4 pb-1.5 lg:grid lg:grid-cols-3 lg:gap-3 lg:px-6 lg:py-5">
            {recordRows.map((r, i) => (
              <div key={r.chip} className={`flex min-h-11 items-center gap-3 border-t border-dashed lg:min-h-20 lg:rounded lg:border lg:border-solid lg:border-line lg:px-4 ${i === 0 ? "border-transparent" : "border-dash"}`}>
                <span className={`w-11 font-pixel text-[13px] ${r.value ? "text-aqua-deep" : "text-faint"}`}>{r.chip}</span>
                <span className="flex-1 text-xs text-soft">{r.label}</span>
                <span className="flex flex-col items-end">
                  <span className={`font-pixel text-base lg:text-2xl ${r.value ? "" : "text-faint"}`}>{r.value ?? "--:--"}</span>
                  <span className="text-[10px] text-muted">{r.date}</span>
                </span>
              </div>
            ))}
          </div>
        </section>
      </main>
      <BottomNav active="stats" />
    </>
  );
}

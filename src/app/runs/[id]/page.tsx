import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { ActionBar } from "@/components/ArrowButton";
import { BackLink } from "@/components/BackLink";
import { CountUp } from "@/components/CountUp";
import { formatDate, formatDuration, formatKm, formatPace, weekday } from "@/lib/calc";
import { findRun, MOODS, prRuns, records, runs } from "@/lib/mock-data";
import { DeleteRun } from "./DeleteRun";

export const generateStaticParams = () => runs.map((r) => ({ id: r.id }));
// The whole screen depends on the run id, so there is no shared shell worth streaming.
export const instant = false;

export default async function RunDetailPage({ params }: PageProps<"/runs/[id]">) {
  const run = findRun((await params).id);
  if (!run) notFound();
  const t = await getTranslations();
  const pr = prRuns[run.id];
  const km = formatKm(run.km);

  const facts = [
    [t("detail.time"), formatDuration(run.seconds)],
    [t("detail.pace"), t("common.pace", { pace: formatPace(run.seconds, run.km) ?? "-:--" })],
    [t("detail.effort"), run.effort ? t("detail.effortValue", { effort: run.effort }) : "—"],
    [t("detail.mood"), run.mood ? t(`mood.${MOODS[run.mood - 1]}`) : "—"],
  ];

  return (
    <>
      <main className="flex flex-col gap-2 px-4 pt-3 pb-25 lg:grid lg:grid-cols-2 lg:gap-3 lg:px-0 lg:pt-0">
        <header className="flex h-11 items-center lg:col-span-2 lg:h-16">
          <BackLink href="/runs">{t("detail.back")}</BackLink>
        </header>

        <section className="flex flex-col gap-3.5 rounded bg-white p-4 lg:row-span-2 lg:gap-6 lg:p-7">
          <div className="flex items-start justify-between">
            <div className="flex flex-col gap-0.5 text-xs">
              <span>{weekday(run.date)}</span>
              <span className="text-muted">{formatDate(run.date)}</span>
            </div>
            {pr && (
              <span className="flex h-[26px] items-center rounded bg-aqua-tint px-2 text-[11px] font-bold text-aqua-deep">
                {t("detail.recordBadge")}
              </span>
            )}
          </div>
          <h1 className="flex flex-col gap-2.5 font-normal">
            <span className="flex items-center gap-2 text-[13px]">
              <span className="size-2.5 rounded-full bg-ink" />
              {t(`runType.${run.type}`)}
            </span>
            <span className="flex items-end gap-1.5">
              {/* Silkscreen digits are ~0.8em wide: shrink 5-character distances so they fit. */}
              <span className={`font-pixel leading-[0.85] font-bold ${km.length > 4 ? "text-[72px] lg:text-[120px]" : "text-[88px] lg:text-[140px]"}`}>
                <CountUp value={run.km} decimals={2} delay={50} />
              </span>
              <span className="text-[13px]">{t("common.km")}</span>
            </span>
          </h1>
          <dl className="grid grid-cols-4 gap-2 border-t border-dashed border-dash pt-3">
            {facts.map(([label, value]) => (
              <div key={label} className="flex flex-col gap-0.5">
                <dt className="text-[11px] text-muted">{label}</dt>
                <dd className="text-sm lg:text-lg">{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {pr === "fiveK" && (
          <section aria-labelledby="pr-title" className="flex flex-col overflow-hidden rounded">
            <div className="perf bg-white" />
            <div className="flex items-center gap-3.5 bg-aqua px-4 py-3.5 lg:flex-1 lg:px-6">
              <div className="flex flex-1 flex-col gap-1 text-[11px]">
                <h2 id="pr-title" className="uppercase">
                  {t("detail.new5k")}
                </h2>
                <span className="font-pixel text-2xl leading-none font-bold lg:text-5xl">{formatDuration(records.fiveK.seconds)}</span>
                <span>{t("detail.fasterBy", { seconds: records.fiveK.improvedBy })}</span>
              </div>
              <div className="barcode h-11 w-[84px]" aria-hidden="true" />
            </div>
          </section>
        )}

        {run.note && (
          <section aria-labelledby="note-title" className="flex flex-col gap-1.5 rounded bg-white px-4 py-3.5 lg:gap-2.5 lg:px-6 lg:py-5">
            <h2 id="note-title" className="text-[11px] text-muted">
              {t("detail.note")}
            </h2>
            <p className="text-[13px] leading-relaxed lg:text-[15px]">{run.note}</p>
          </section>
        )}
      </main>

      <ActionBar>
        <Link href={`/runs/${run.id}/edit`} className="flex h-13 flex-1 items-center justify-center rounded bg-ink text-sm font-bold text-white">
          {t("detail.edit")}
        </Link>
        <DeleteRun
          description={[
            t("detail.confirmText", { type: t(`runType.${run.type}`), km, date: formatDate(run.date, false) }),
            pr && t("detail.recalc"),
          ]
            .filter(Boolean)
            .join(" ")}
        />
      </ActionBar>
    </>
  );
}

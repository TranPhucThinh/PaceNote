import Link from "next/link";
import { useTranslations } from "next-intl";
import { formatDate, formatDuration, formatKm, formatPace, weekday } from "@/lib/calc";
import { prRuns, type Run } from "@/lib/mock-data";

interface Props {
  run: Run;
  /** Log style: weekday under the date and a record marker. */
  detailed?: boolean;
  /** Hide the dashed divider (first row under a strip). */
  first?: boolean;
}

export function RunRow({ run, detailed = false, first = false }: Props) {
  const t = useTranslations();
  const pr = prRuns[run.id];
  const meta = [formatDuration(run.seconds), t("common.pace", { pace: formatPace(run.seconds, run.km) ?? "-:--" })];
  if (pr) meta.push(t(`pr.${pr}`));
  return (
    <Link
      href={`/runs/${run.id}`}
      className={`flex items-center gap-3 border-t border-dashed ${first ? "border-transparent" : "border-dash"} ${detailed ? "min-h-12 py-1.5" : "min-h-[46px] py-1"}`}
    >
      {detailed ? (
        <span className="flex w-[58px] flex-none flex-col text-[11px] text-muted">
          <span className="text-[13px] text-ink">{formatDate(run.date, false)}</span>
          {weekday(run.date)}
        </span>
      ) : (
        <span className="w-11 text-xs text-muted">{formatDate(run.date, false)}</span>
      )}
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="text-[13px] font-bold">{t(`runType.${run.type}`)}</span>
        <span className="text-[11px] text-muted">{meta.join(" · ")}</span>
      </span>
      <span className="font-pixel text-base">{formatKm(run.km)}</span>
      {detailed && <span className={`size-2 ${pr ? "bg-aqua" : ""}`} aria-hidden="true" />}
    </Link>
  );
}

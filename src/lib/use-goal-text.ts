import { useTranslations } from "next-intl";
import { formatInt, formatKm, percent } from "./calc";
import { current, type Goal } from "./mock-data";

/** Title ("30 km / tuần") and progress line for a goal. */
export function useGoalText() {
  const t = useTranslations("goal");
  return (g: Pick<Goal, "kind" | "period" | "target">) => {
    const cur = current[g.kind][g.period];
    const pct = percent(cur, g.target);
    const unit = t(`unit.${g.kind}`);
    return {
      pct,
      current: g.kind === "km" ? formatKm(cur) : formatInt(cur),
      title: t("title", { target: formatInt(g.target), unit, period: t(`period.${g.period}`) }),
      sub: t("progress", { current: g.kind === "km" ? formatKm(cur) : formatInt(cur), target: formatInt(g.target), unit, pct }),
    };
  };
}

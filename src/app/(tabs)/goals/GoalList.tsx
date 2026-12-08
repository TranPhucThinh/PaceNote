"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Segments } from "@/components/Segments";
import { goals } from "@/lib/mock-data";
import { useGoalText } from "@/lib/use-goal-text";

export function GoalList() {
  const t = useTranslations("goals");
  const goalText = useGoalText();
  // shortcut: on/off lives in memory only; saving it comes with the Goal table (step 10).
  const [active, setActive] = useState(() => Object.fromEntries(goals.map((g) => [g.id, g.active])));

  return (
    <section aria-labelledby="goal-list" className="rounded bg-white px-4 pt-3 pb-1 lg:col-span-2 lg:px-6 lg:pt-5 lg:pb-2">
      <h2 id="goal-list" className="mb-1 text-xs font-bold uppercase">
        {t("tracking")}
      </h2>
      {/* Two columns of goals on wide screens. */}
      <div className="lg:grid lg:grid-cols-2 lg:gap-x-10">
        {goals.map((g, i) => {
          const on = active[g.id];
          const text = goalText(g);
          return (
            <div key={g.id} className={`flex flex-col gap-2 border-t border-dashed py-3 ${i === 0 ? "border-transparent" : "border-dash"} ${i === 1 ? "lg:border-transparent" : ""}`}>
              <div className="flex items-center gap-3">
                <div className="flex flex-1 flex-col gap-0.5">
                  <span className={`text-[13px] font-bold ${on ? "" : "text-muted"}`}>{text.title}</span>
                  <span className="text-[11px] text-muted">{on ? text.sub : t("off", { sub: text.sub })}</span>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={on}
                  aria-label={t(on ? "turnOff" : "turnOn", { title: text.title })}
                  onClick={() => setActive({ ...active, [g.id]: !on })}
                  className="flex h-11 w-12 cursor-pointer items-center"
                >
                  <span className={`flex h-6 w-12 rounded p-[3px] transition-colors ${on ? "bg-aqua" : "bg-line"}`}>
                    <span
                      className={`block size-[18px] rounded-sm transition-[translate,background-color] duration-200 ${on ? "translate-x-6 bg-ink" : "bg-white"}`}
                    />
                  </span>
                </button>
              </div>
              <Segments pct={text.pct} muted={!on} />
            </div>
          );
        })}
      </div>
    </section>
  );
}

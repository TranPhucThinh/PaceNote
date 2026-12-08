"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { ActionBar, ArrowButton } from "@/components/ArrowButton";
import { BackLink } from "@/components/BackLink";
import { Choice } from "@/components/Choice";
import { hmsSeconds, TimeFields, type Hms } from "@/components/TimeFields";
import { Topo } from "@/components/Topo";
import { formatDuration, formatPace, parseKm } from "@/lib/calc";
import { MOODS, RUN_TYPES, TODAY, type Run } from "@/lib/mock-data";

interface Props {
  /** Present when editing an existing run. */
  run?: Run;
}

const toHms = (seconds: number): Hms => ({
  h: String(Math.floor(seconds / 3600)),
  m: String(Math.floor((seconds % 3600) / 60)).padStart(2, "0"),
  s: String(seconds % 60).padStart(2, "0"),
});

const field = "h-11 rounded border border-field bg-white px-3 text-base";
const legend = "mb-1.5 p-0 text-[11px] text-muted";

export function RunForm({ run }: Props) {
  const t = useTranslations();
  const [date, setDate] = useState(run?.date ?? TODAY);
  const [km, setKm] = useState(run ? String(run.km).replace(".", ",") : "");
  const [time, setTime] = useState<Hms>(run ? toHms(run.seconds) : { h: "0", m: "", s: "" });
  const [type, setType] = useState(run?.type ?? "easy");
  const [effort, setEffort] = useState(run?.effort);
  const [mood, setMood] = useState(run?.mood);
  const [note, setNote] = useState(run?.note ?? "");

  const seconds = hmsSeconds(time);
  const pace = formatPace(seconds, parseKm(km));
  const back = run ? `/runs/${run.id}` : "/";

  return (
    <>
      <main className="flex flex-col gap-2 px-4 pt-3 pb-25">
        <header className="flex h-11 items-center justify-between">
          <BackLink href={back}>{t("form.cancel")}</BackLink>
          <h1 className="text-sm font-bold uppercase">{t(run ? "form.editTitle" : "form.addTitle")}</h1>
          <span className="w-13" />
        </header>

        <div aria-live="polite" className="relative flex flex-col gap-2 overflow-hidden rounded bg-white px-4 py-3.5">
          <Topo />
          <div className="relative flex justify-between text-xs">
            <span>{t("form.autoPace")}</span>
            <span className="text-muted">{pace ? `${km} ${t("common.km")} · ${formatDuration(seconds)}` : t("form.enterKmTime")}</span>
          </div>
          <div className="relative flex items-end gap-1.5">
            <span className="font-pixel text-[64px] leading-[0.9] font-bold text-aqua-deep">{pace ?? "-:--"}</span>
            <span className="text-[13px]">{t("common.perKm")}</span>
          </div>
        </div>

        <div className="flex flex-col gap-3.5 rounded bg-white px-4 py-3.5">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="run-date" className="text-[11px] text-muted">
              {t("form.date")}
            </label>
            <input id="run-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} className={field} />
          </div>

          <div className="flex gap-2.5">
            <div className="flex min-w-0 flex-1 flex-col gap-1.5">
              <label htmlFor="run-km" className="text-[11px] text-muted">
                {t("form.distance")}
              </label>
              <input
                id="run-km"
                inputMode="decimal"
                value={km}
                onChange={(e) => setKm(e.target.value)}
                placeholder="0,00"
                className="h-12 w-full rounded border border-field bg-white px-3 font-pixel text-[22px]"
              />
            </div>
            <fieldset className="min-w-0 flex-[1.35]">
              <legend className={legend}>{t("form.time")}</legend>
              <TimeFields value={time} onChange={setTime} />
            </fieldset>
          </div>

          <fieldset>
            <legend className={legend}>{t("form.type")}</legend>
            <div className="flex flex-wrap gap-1.5">
              {RUN_TYPES.map((id) => (
                <Choice key={id} pressed={type === id} onClick={() => setType(id)} className="h-[34px] px-3 text-[13px]">
                  {t(`runType.${id}`)}
                </Choice>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className={legend}>{t("form.effort")}</legend>
            <div className="grid grid-cols-5 gap-1">
              {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                <Choice key={n} pressed={effort === n} onClick={() => setEffort(n)} className="h-[38px] font-pixel text-base">
                  {n}
                </Choice>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className={legend}>{t("form.mood")}</legend>
            <div className="grid grid-cols-5 gap-1">
              {MOODS.map((m, i) => (
                <Choice key={m} pressed={mood === i + 1} onClick={() => setMood(i + 1)} className="h-[38px] text-xs">
                  {t(`mood.${m}`)}
                </Choice>
              ))}
            </div>
          </fieldset>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="run-note" className="text-[11px] text-muted">
              {t("form.note")}
            </label>
            <textarea
              id="run-note"
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={t("form.notePlaceholder")}
              className="resize-none rounded border border-field bg-white px-3 py-2 text-sm leading-snug"
            />
          </div>
        </div>
      </main>

      {/* shortcut: nothing is saved yet; saving and validation come in step 5. */}
      <ActionBar>
        <div className="flex-1">
          <ArrowButton href={run ? `/runs/${run.id}` : "/runs"}>{t("form.save")}</ArrowButton>
        </div>
      </ActionBar>
    </>
  );
}

"use client";

import { useTranslations } from "next-intl";

export interface Hms {
  h: string;
  m: string;
  s: string;
}

interface Props {
  value: Hms;
  onChange: (value: Hms) => void;
  className?: string;
}

export const hmsSeconds = ({ h, m, s }: Hms) =>
  (parseInt(h, 10) || 0) * 3600 + (parseInt(m, 10) || 0) * 60 + (parseInt(s, 10) || 0);

/** Hours : minutes : seconds inputs in one box. */
export function TimeFields({ value, onChange, className = "" }: Props) {
  const t = useTranslations("time");
  const field = (key: keyof Hms, width: string) => (
    <input
      aria-label={t(key)}
      inputMode="numeric"
      value={value[key]}
      onChange={(e) => onChange({ ...value, [key]: e.target.value })}
      className={`${width} border-0 bg-transparent text-center font-pixel text-[22px] outline-none`}
    />
  );
  const colon = <span className="font-pixel text-xl text-faint">:</span>;
  return (
    <div className={`flex h-12 items-center gap-0.5 rounded border border-field bg-white px-2 focus-within:outline-2 focus-within:outline-aqua-deep ${className}`}>
      {field("h", "w-[30px]")}
      {colon}
      {field("m", "w-11")}
      {colon}
      {field("s", "w-11")}
    </div>
  );
}

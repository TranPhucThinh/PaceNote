// Dates are plain "YYYY-MM-DD" strings (a run belongs to a calendar day, no time zone).
const DAY_MS = 86_400_000;
const toDate = (iso: string) => new Date(`${iso}T00:00:00Z`);
const toIso = (d: Date) => d.toISOString().slice(0, 10);

const km2 = new Intl.NumberFormat("vi-VN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const int = new Intl.NumberFormat("vi-VN");
const weekdayFmt = new Intl.DateTimeFormat("vi-VN", { weekday: "long", timeZone: "UTC" });

/** 5.05 → "5,05", 1142.6 → "1.142,60" */
export const formatKm = (km: number) => km2.format(km);
/** 1200 → "1.200" */
export const formatInt = (n: number) => int.format(n);

/** 1608 → "26:48", 4930 → "1:22:10" */
export function formatDuration(totalSeconds: number) {
  const s = Math.round(totalSeconds);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const pad = (n: number) => String(n).padStart(2, "0");
  return h ? `${h}:${pad(m)}:${pad(s % 60)}` : `${m}:${pad(s % 60)}`;
}

/** Pace as "m:ss" per km, or null when it cannot be computed. */
export function formatPace(seconds: number, km: number) {
  return km > 0 && seconds > 0 ? formatDuration(seconds / km) : null;
}

/** "5,05" or "5.05" → 5.05 (NaN when not a number) */
export const parseKm = (text: string) => Number(text.trim().replace(",", "."));

/** "2026-12-09" → "09/12/2026", or "09/12" without the year */
export function formatDate(iso: string, withYear = true) {
  const [y, m, d] = iso.split("-");
  return withYear ? `${d}/${m}/${y}` : `${d}/${m}`;
}

/** "2026-12-09" → "thứ tư" */
export const weekday = (iso: string) => weekdayFmt.format(toDate(iso)).toLowerCase();

export function addDays(iso: string, days: number) {
  return toIso(new Date(toDate(iso).getTime() + days * DAY_MS));
}

export const daysBetween = (from: string, to: string) =>
  Math.round((toDate(to).getTime() - toDate(from).getTime()) / DAY_MS);

/** Monday–Sunday week containing the date, with its ISO week number. */
export function weekOf(iso: string) {
  const dow = (toDate(iso).getUTCDay() + 6) % 7; // Monday = 0
  const start = addDays(iso, -dow);
  const thursday = toDate(addDays(start, 3));
  const yearStart = Date.UTC(thursday.getUTCFullYear(), 0, 1);
  const number = Math.floor((thursday.getTime() - yearStart) / DAY_MS / 7) + 1;
  return { start, end: addDays(start, 6), number, dayIndex: dow };
}

/** Consecutive weeks, counted back from the latest, with at least `min` runs. */
export function streakLength(runsPerWeek: number[], min: number) {
  let n = 0;
  for (let i = runsPerWeek.length - 1; i >= 0 && runsPerWeek[i] >= min; i--) n++;
  return n;
}

export const percent = (value: number, target: number) =>
  target > 0 ? Math.min(100, Math.round((value / target) * 100)) : 0;

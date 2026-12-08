// shortcut: dữ liệu giả cho bước giao diện; thay bằng database và phép tính thật từ bước 3 trở đi.
import { weekOf } from "./calc";

export const TODAY = "2026-12-09";

export const RUN_TYPES = ["easy", "tempo", "interval", "long", "race", "other"] as const;
export type RunType = (typeof RUN_TYPES)[number];
export const MOODS = ["bad", "tired", "ok", "good", "great"] as const;

export interface Run {
  id: string;
  date: string;
  km: number;
  seconds: number;
  type: RunType;
  effort?: number; // 1–10
  mood?: number; // 1–5
  note?: string;
}

// Newest first.
export const runs: Run[] = [
  { id: "r11", date: "2026-12-09", km: 5.05, seconds: 1608, type: "tempo", effort: 7, mood: 4, note: "Trời mát, chạy quanh hồ. 2 km cuối đẩy pace lên, chân hơi nặng nhưng giữ được nhịp." },
  { id: "r10", date: "2026-12-08", km: 8, seconds: 2480, type: "interval", effort: 8, mood: 3, note: "6 × 800 m, nghỉ 400 m chạy chậm." },
  { id: "r9", date: "2026-12-07", km: 6.2, seconds: 2200, type: "easy", effort: 3, mood: 4 },
  { id: "r8", date: "2026-12-06", km: 14, seconds: 4930, type: "long", effort: 7, mood: 5, note: "Chạy dài cuối tuần, uống nước ở km 7." },
  { id: "r7", date: "2026-12-04", km: 5, seconds: 1770, type: "easy", effort: 3, mood: 4 },
  { id: "r6", date: "2026-12-03", km: 7.2, seconds: 2268, type: "interval", effort: 8, mood: 3, note: "Mưa nhẹ, đường trơn nên không đẩy hết sức." },
  { id: "r5", date: "2026-12-01", km: 6, seconds: 2100, type: "easy", effort: 4, mood: 4 },
  { id: "r4", date: "2026-11-29", km: 12, seconds: 4224, type: "long", effort: 6, mood: 4 },
  { id: "r3", date: "2026-11-26", km: 6.5, seconds: 2060, type: "tempo", effort: 7, mood: 4 },
  { id: "r2", date: "2026-11-25", km: 3, seconds: 1080, type: "easy", effort: 2, mood: 3, note: "Chạy hồi phục, chân còn mỏi." },
  { id: "r1", date: "2026-11-23", km: 3.2, seconds: 1150, type: "easy", effort: 3, mood: 3 },
];

export const findRun = (id: string) => runs.find((r) => r.id === id);

// Personal records (step 9 computes these from runs).
export const prRuns: Record<string, "fiveK" | "longest"> = { r11: "fiveK", r8: "longest" };
export const records = {
  fiveK: { seconds: 1592, date: "2026-12-09", improvedBy: 41 },
  tenK: { seconds: 3348, date: "2026-11-15" },
  longest: { km: 14, date: "2026-12-06" },
  bestWeek: { km: 32.2, week: 49 },
};

const sumKm = (list: Run[]) => list.reduce((s, r) => s + r.km, 0);
const thisWeek = runs.filter((r) => r.date >= weekOf(TODAY).start);
const thisMonth = runs.filter((r) => r.date.startsWith(TODAY.slice(0, 7)));

// Year totals include runs older than this sample.
export const current = {
  km: { week: sumKm(thisWeek), month: sumKm(thisMonth), year: 1142.6 },
  runs: { week: thisWeek.length, month: thisMonth.length, year: 186 },
};
export const thisWeekRuns = thisWeek;

export type GoalKind = "km" | "runs";
export type GoalPeriod = "week" | "month" | "year";
export interface Goal {
  id: string;
  kind: GoalKind;
  period: GoalPeriod;
  target: number;
  active: boolean;
}
export const goals: Goal[] = [
  { id: "g1", kind: "km", period: "week", target: 30, active: true },
  { id: "g2", kind: "runs", period: "week", target: 4, active: true },
  { id: "g3", kind: "km", period: "month", target: 120, active: true },
  { id: "g4", kind: "km", period: "year", target: 1200, active: false },
];

export const upcomingRace = { name: "Giải 10K cuối năm", date: "2027-01-08", km: 10, targetSeconds: 3300 };
export const pastRace = { name: "10K mùa thu", date: "2026-11-15", targetSeconds: 3360, resultSeconds: 3348 };

// Runs per week for the last 12 weeks, oldest first.
export const runsPerWeek = [2, 3, 4, 2, 3, 2, 4, 4, 3, 4, 4, 3];
export const streakMin = 3;

export const weeklyKm = [
  { label: "21/9", km: 21.4 },
  { label: "", km: 24.8 },
  { label: "", km: 18 },
  { label: "", km: 26.5 },
  { label: "19/10", km: 28.1 },
  { label: "", km: 22 },
  { label: "", km: 30.4 },
  { label: "", km: 27.6 },
  { label: "16/11", km: 25.3 },
  { label: "", km: 24.7 },
  { label: "", km: 32.2 },
  { label: null, km: current.km.week }, // null = "this week"
];
export const monthlyKm = [
  { month: 7, km: 92.4 },
  { month: 8, km: 104 },
  { month: 9, km: 98.6 },
  { month: 10, km: 110.2 },
  { month: 11, km: 108.5 },
  { month: 12, km: current.km.month },
];
export const paceTrend = { now: 327, fasterBy: 25 };

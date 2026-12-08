import { describe, expect, it } from "vitest";
import {
  daysBetween,
  formatDate,
  formatDuration,
  formatKm,
  formatPace,
  parseKm,
  percent,
  streakLength,
  weekOf,
  weekday,
} from "./calc";

describe("calc", () => {
  it("formats numbers the Vietnamese way", () => {
    expect(formatKm(5.05)).toBe("5,05");
    expect(formatKm(1142.6)).toBe("1.142,60");
    expect(parseKm("5,05")).toBe(5.05);
    expect(parseKm("abc")).toBeNaN();
  });

  it("formats durations and pace", () => {
    expect(formatDuration(1608)).toBe("26:48");
    expect(formatDuration(4930)).toBe("1:22:10");
    expect(formatPace(1608, 5.05)).toBe("5:18");
    expect(formatPace(1800, 5)).toBe("6:00");
    expect(formatPace(1800, 0)).toBeNull();
  });

  it("formats dates", () => {
    expect(formatDate("2026-12-09")).toBe("09/12/2026");
    expect(formatDate("2026-12-09", false)).toBe("09/12");
    expect(weekday("2026-12-09")).toBe("thứ tư");
    expect(weekday("2026-12-06")).toBe("chủ nhật");
    expect(daysBetween("2026-12-09", "2027-01-08")).toBe(30);
  });

  it("finds the Monday–Sunday week and its number", () => {
    expect(weekOf("2026-12-09")).toEqual({ start: "2026-12-07", end: "2026-12-13", number: 50, dayIndex: 2 });
    expect(weekOf("2026-12-06").start).toBe("2026-11-30");
    expect(weekOf("2027-01-01").number).toBe(53);
  });

  it("counts the weekly streak and goal percent", () => {
    expect(streakLength([2, 3, 4, 2, 3, 2, 4, 4, 3, 4, 4, 3], 3)).toBe(6);
    expect(streakLength([2, 3, 4, 2, 3, 2, 4, 4, 3, 4, 4, 3], 4)).toBe(0);
    expect(percent(19.25, 30)).toBe(64);
    expect(percent(50, 30)).toBe(100);
    expect(percent(5, 0)).toBe(0);
  });
});

import type { State } from "./store";
import { dayStats, streak } from "./progress";
import { allDates } from "./plan";

export type Day = { done: number; extra: number; complete: boolean };

export function xpForDay(day: Day): number {
  return day.done + (day.complete ? 30 : 0) + Math.min(day.extra, 60);
}

export const LEVEL_XP = 500;

export const BADGES = [
  { days: 3, name: "🌱 Pousse" },
  { days: 7, name: "🌸 Sakura" },
  { days: 30, name: "🗻 Fuji" },
  { days: 100, name: "🐉 Ryū" },
];

export function rewards(s: State) {
  const xp = allDates().reduce((a, d) => a + xpForDay(dayStats(d, s)), 0);
  const run = streak(s);
  return { xp, level: Math.floor(xp / LEVEL_XP) + 1, run, badges: BADGES.map((b) => ({ ...b, won: run >= b.days })) };
}

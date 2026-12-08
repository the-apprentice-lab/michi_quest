import { CONFIG, PHASES } from "@/data/config";
import { WEEKS, WEEK_BY_N, Week } from "@/data/weeks";
import { termsOfWeek } from "@/data/glossary";
import { addDays, diffDays, weekday, monthKey } from "./dates";

export type TaskKind = "learn" | "vocab" | "flash" | "practice" | "quiz" | "monthquiz" | "project" | "bonus" | "review";
export type Task = { id: string; kind: TaskKind; label: string; minutes: number; ref?: string; optional?: boolean };
export type DayPlan = { date: string; week: number | null; phase?: string; rest: boolean; restLabel?: string; before?: boolean; after?: boolean; tasks: Task[] };

export const weekStart = (n: number) => addDays(CONFIG.start, (n - 1) * 7);
export const weekOf = (date: string): number | null => {
  const d = diffDays(CONFIG.start, date);
  if (d < 0) return null;
  const n = Math.floor(d / 7) + 1;
  return n > WEEKS.length ? null : n;
};
export const phaseOfWeek = (n: number) => PHASES.find((p) => n >= p.from && n <= p.to)!;

export type Pause = { from: number; day: number | "alt" };
export const DAY_NAMES = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
export const pauseDay = (n: number, pauses: Pause[] = []): number => {
  const day = [...pauses].reverse().find((p) => p.from <= n)?.day ?? "alt";
  return day === "alt" ? (n % 2 ? 3 : 5) : day;
};

export function restLabel(date: string, extra: string[] = []): string | null {
  if (weekday(date) === 0) return "Dimanche : repos";
  for (const r of CONFIG.restRanges) if (date >= r.from && date <= r.to) return r.label;
  if (extra.includes(date)) return "Jour de repos choisi";
  return null;
}

function weekTasks(w: Week, date: string, wd: number): Task[] {
  const L = Math.max(w.main.length, 1);
  const pick = (i: number) => w.main[i % L];
  const terms = termsOfWeek(w.n);
  const t = (a: number, b: number) => terms.slice(a, b).map((x) => x.id).join(",");
  const id = (k: number) => `${date}#${k}`;
  const isDecJan = date < "2027-02-01";
  const isBilan = /bilan/i.test(w.title);
  switch (wd) {
    case 1:
      return [
        { id: id(0), kind: "learn", label: "Cours", minutes: 60, ref: pick(0) },
        { id: id(1), kind: "vocab", label: "Vocabulaire du jour : lire et dire à voix haute", minutes: 30, ref: t(0, 2) },
      ];
    case 2:
      return [
        { id: id(0), kind: "learn", label: "Cours", minutes: 60, ref: pick(1) },
        { id: id(1), kind: "vocab", label: "Vocabulaire du jour : lire et dire à voix haute", minutes: 30, ref: t(2, 4) },
      ];
    case 3:
      return [
        { id: id(0), kind: "learn", label: "Cours", minutes: 60, ref: pick(2) },
        { id: id(1), kind: "flash", label: "Cartes de la semaine", minutes: 30, ref: t(0, 6) },
      ];
    case 4:
      return [
        { id: id(0), kind: "learn", label: "Cours", minutes: 90, ref: pick(L > 3 ? 3 : 0) },
        { id: id(1), kind: "project", label: w.practice, minutes: 90, ref: w.project, optional: true },
      ];
    case 5: {
      const q: Task = isBilan
        ? { id: id(0), kind: "monthquiz", label: "Quiz du mois (plus dur, toutes les semaines de la phase)", minutes: 45 }
        : { id: id(0), kind: "quiz", label: "Quiz de la semaine", minutes: 30 };
      return [
        q,
        { id: id(1), kind: "review", label: "Revoir les notions ratées ou pas acquises", minutes: 30 },
        { id: id(2), kind: "bonus", label: "Bonus plaisir", minutes: 30, ref: w.extra[0], optional: true },
      ];
    }
    case 6:
      return [{ id: id(0), kind: "project", label: isDecJan ? "Projet de la semaine (3 h possibles ce week-end)" : "Projet ou bonus, seulement si tu en as envie", minutes: isDecJan ? 180 : 90, ref: w.project, optional: true }];
    default:
      return [];
  }
}

export function planFor(date: string, extraRest: string[] = [], pauses: Pause[] = []): DayPlan {
  const n = weekOf(date);
  if (diffDays(CONFIG.start, date) < 0) return { date, week: null, rest: false, before: true, tasks: [] };
  if (n === null) return { date, week: null, rest: false, after: true, tasks: [] };
  const rl = restLabel(date, extraRest);
  const w = WEEK_BY_N[n];
  if (rl) return { date, week: n, phase: w.phase, rest: true, restLabel: rl, tasks: [] };
  if (w.rest) return { date, week: n, phase: w.phase, rest: true, restLabel: w.title, tasks: [] };
  const wd = weekday(date);
  const pause = pauseDay(n, pauses);
  if (wd === pause) return { date, week: n, phase: w.phase, rest: true, restLabel: `Pause du ${DAY_NAMES[wd]}`, tasks: [] };
  return { date, week: n, phase: w.phase, rest: false, tasks: weekTasks(w, date, wd === 6 ? pause : wd) };
}

export const allDates = (): string[] => {
  const out: string[] = [];
  for (let d: string = CONFIG.start; d <= CONFIG.planEnd; d = addDays(d, 1)) out.push(d);
  return out;
};

export const mainTasks = (p: DayPlan) => p.tasks.filter((t) => !t.optional);
export const planMinutes = (p: DayPlan) => mainTasks(p).reduce((a, t) => a + t.minutes, 0);
export { monthKey };

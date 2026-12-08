import type { State } from "./store";
import { planFor, mainTasks, allDates, planMinutes, weekStart } from "./plan";
import { addDays, today } from "./dates";
import { WEEKS } from "@/data/weeks";

export function dayStats(date: string, s: State) {
  const p = planFor(date, s.rest, s.pauses);
  const main = mainTasks(p);
  const total = main.reduce((a, t) => a + t.minutes, 0);
  const done = main.filter((t) => s.tasks[t.id]).reduce((a, t) => a + t.minutes, 0);
  const extra = p.tasks.filter((t) => t.optional && s.tasks[t.id]).reduce((a, t) => a + t.minutes, 0);
  return { plan: p, total, done, extra, complete: total > 0 && done >= total, rest: p.rest, any: done + extra > 0 };
}

export function streak(s: State): number {
  const counts = (d: string) => { const st = dayStats(d, s); return st.complete || st.done + st.extra >= 60; };
  let d = today();
  let n = 0;
  if (counts(d)) n++; // aujourd'hui compte s'il est déjà fait, sinon il ne casse pas la série
  d = addDays(d, -1);
  for (let i = 0; i < 400; i++) {
    const st = dayStats(d, s);
    if (st.plan.before) break;
    if (counts(d)) n++;
    else if (!st.rest) break; // un jour de repos ne casse pas la série
    d = addDays(d, -1);
  }
  return n;
}

export function curve(s: State) {
  const dates = allDates();
  let planned = 0, done = 0;
  const t = today();
  return dates.map((d) => {
    const st = dayStats(d, s);
    planned += st.total;
    if (d <= t) done += st.done + st.extra;
    return { d, planned: planned / 60, done: d <= t ? done / 60 : null as number | null };
  });
}

export function weekProgress(n: number, s: State) {
  const start = weekStart(n);
  let total = 0, done = 0;
  for (let i = 0; i < 7; i++) {
    const st = dayStats(addDays(start, i), s);
    total += st.total; done += st.done;
  }
  return { total, done, pct: total ? Math.round((done / total) * 100) : 0 };
}

export const overall = (s: State) => {
  const t = today();
  let planned = 0, done = 0;
  for (const d of allDates()) { const st = dayStats(d, s); planned += st.total; if (d <= t) done += st.done; }
  return { planned, done };
};
export const totalPlannedHours = () => allDates().reduce((a, d) => a + planMinutes(planFor(d)), 0) / 60;
export const sessionMinutes = (s: State) => s.sessions.reduce((a, x) => a + (x.end - x.start) / 60000, 0);
export { WEEKS };

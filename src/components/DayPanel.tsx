"use client";
import Link from "next/link";
import TaskRow from "./TaskRow";
import { useApp, toggleRest } from "@/lib/store";
import { dayStats } from "@/lib/progress";
import { long, addDays } from "@/lib/dates";
import { useToday } from "@/lib/useToday";
import { CONFIG } from "@/data/config";

export default function DayPanel({ date, onSelect }: { date: string; onSelect: (d: string) => void }) {
  const app = useApp();
  const st = dayStats(date, app);
  const now = useToday();
  const isToday = date === now;
  let next = addDays(date < CONFIG.start ? CONFIG.start : date, 1);
  while (next <= CONFIG.planEnd) {
    const s = dayStats(next, app);
    if (s.total > 0 && !s.complete) break;
    next = addDays(next, 1);
  }
  return (
    <div className="card">
      <div className="row sp">
        <h2>{isToday ? "Aujourd'hui" : long(date)}</h2>
        {!isToday && <button className="btn small ghost" onClick={() => onSelect(now)}>Revenir à aujourd'hui</button>}
      </div>
      {st.rest && <p className="muted">{st.plan.restLabel}. Pas de session.</p>}
      {!st.rest && !st.total && st.plan.tasks.length > 0 && <p className="muted">Temps libre : tout est facultatif.</p>}
      {st.complete && (
        <div className="bubble" role="status" style={{ marginBottom: 10 }}>
          🎉 Tu as tout fait pour ce jour.
          {next <= CONFIG.planEnd && <div><button className="btn small primary" style={{ marginTop: 6 }} onClick={() => onSelect(next)}>Prendre de l'avance : {long(next)}</button></div>}
        </div>
      )}
      {(st.rest || st.complete || !st.plan.tasks.length) && <p className="muted">Envie quand même ? <Link href="/sites">Un jeu CSS ou JavaScript</Link>, ou un podcast depuis le bouton « Étudier » en haut.</p>}
      <div className="stack">{(st.complete ? st.plan.tasks.filter((k) => !app.tasks[k.id]) : st.plan.tasks).map((k) => <TaskRow key={k.id} task={k} />)}</div>
      {st.total > 0 && (
        <div className="row sp" style={{ marginTop: 12 }}>
          <small className="muted">{Math.round(st.done)} / {st.total} min faites</small>
          {isToday && <button className="btn small ghost" onClick={() => toggleRest(date)}>Je prends un jour de repos</button>}
        </div>
      )}
      {isToday && app.rest.includes(date) && <button className="btn small ghost" onClick={() => toggleRest(date)}>Reprendre aujourd'hui</button>}
    </div>
  );
}

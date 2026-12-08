"use client";
import { useState } from "react";
import { useApp } from "@/lib/store";
import { useToday } from "@/lib/useToday";
import { CERTS } from "@/data/certs";
import { dayStats } from "@/lib/progress";
import { parse, pad, fmt, long } from "@/lib/dates";

export default function Calendar({ selected, onSelect }: { selected: string; onSelect: (d: string) => void }) {
  const app = useApp();
  const now = useToday();
  const [month, setMonth] = useState(selected.slice(0, 7));
  const first = parse(`${month}-01`);
  const y = first.getFullYear(), m = first.getMonth();
  const lead = (first.getDay() + 6) % 7;
  const days = new Date(y, m + 1, 0).getDate();
  const move = (n: number) => setMonth(fmt(new Date(y, m + n, 1)).slice(0, 7));
  return (
    <>
      <div className="row sp" style={{ marginBottom: 8 }}>
        <button className="btn small ghost" onClick={() => move(-1)} aria-label="Mois précédent">‹</button>
        <h3 style={{ margin: 0 }}>{first.toLocaleDateString("fr-FR", { month: "long", year: "numeric" })}</h3>
        <button className="btn small ghost" onClick={() => move(1)} aria-label="Mois suivant">›</button>
      </div>
      <div className="cal">
        {["L", "M", "M", "J", "V", "S", "D"].map((h, i) => <div key={"h" + i} className="head">{h}</div>)}
        {Array.from({ length: lead }, (_, i) => <div key={"e" + i} style={{ background: "none" }} />)}
        {Array.from({ length: days }, (_, i) => {
          const ds = `${month}-${pad(i + 1)}`;
          const st = dayStats(ds, app);
          const kind = st.plan.before || st.plan.after ? "" : st.rest ? "rest" : st.complete ? "full" : st.any ? "part" : st.total ? "work" : "free";
          const label = { "": "hors parcours", rest: st.plan.restLabel, full: "terminé", part: "commencé", work: `${st.total} min prévues`, free: "temps libre, facultatif" }[kind];
          const marks = [...CERTS.filter((c) => c.target === ds).map((c) => `Examen ou objectif : ${c.name}`), ...app.deadlines.filter((d) => d.date === ds).map((d) => `Échéance : ${d.label}`)];
          const full = [label, ...marks].join(" · ");
          return <button key={ds} className={`${kind} ${marks.length ? "exam" : ""} ${ds === now ? "today" : ""}`} aria-pressed={ds === selected} title={full} aria-label={`${long(ds)} : ${full}`} onClick={() => onSelect(ds)}>{i + 1}{marks.length > 0 && <span aria-hidden="true">🎓</span>}</button>;
        })}
      </div>
      <div className="row legend" style={{ marginTop: 10 }}>
        {[["work", "à travailler"], ["free", "libre"], ["rest", "repos"], ["part", "commencé"], ["full", "terminé"], ["exam", "examen ou échéance"]].map(([k, t]) => <span key={k} className="cal"><i className={`key ${k}`} />{t}</span>)}
      </div>
    </>
  );
}

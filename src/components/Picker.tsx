"use client";
import { useEffect, useRef, useState } from "react";
import { useApp, startTimer } from "@/lib/store";
import { useToday } from "@/lib/useToday";
import { planFor } from "@/lib/plan";
import { RES_BY_ID, RESOURCES, Resource } from "@/data/resources";

const FALLBACK = ["latent-space", "ifttd", "cs50p", "nextjs-learn"];

export default function Picker() {
  const app = useApp();
  const day = useToday();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    const escape = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("pointerdown", outside); document.removeEventListener("keydown", escape); };
  }, [open]);
  const planned = planFor(day, app.rest, app.pauses).tasks.filter((t) => t.kind === "learn" && !app.tasks[t.id]);
  const begin = (r: Resource, goal?: number) => {
    window.open(r.url, "_blank", "noopener,noreferrer");
    startTimer(`res:${r.id}`, r.title, goal);
    setOpen(false);
  };
  const found = q.trim() ? RESOURCES.filter((r) => `${r.title} ${r.provider}`.toLowerCase().includes(q.trim().toLowerCase())).slice(0, 6) : [];
  const list = q.trim()
    ? found.map((r) => ({ r, goal: 60 }))
    : planned.length
      ? planned.map((t) => ({ r: RES_BY_ID[t.ref ?? ""], goal: t.minutes })).filter((x) => x.r)
      : FALLBACK.map((id) => ({ r: RES_BY_ID[id], goal: 30 }));
  return (
    <div className="picker" ref={root}>
      <button className="btn small primary" aria-expanded={open} onClick={() => setOpen(!open)}>▶ Étudier</button>
      {open && (
        <div className="picker-menu card stack">
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Chercher un autre cours" aria-label="Chercher un cours" />
          <small className="muted">{q.trim() ? "Résultats" : planned.length ? "Au programme aujourd'hui" : "Pas de cours prévu, au choix"}</small>
          {list.map(({ r, goal }) => (
            <button key={r.id} className="choice" onClick={() => begin(r, goal)}>{r.title}<br /><small className="muted">{r.provider} · {goal} min</small></button>
          ))}
          {!list.length && <small className="muted">Aucun cours trouvé.</small>}
          <button className="btn small ghost" onClick={() => { startTimer("libre", "Session libre"); setOpen(false); }}>Session libre sans minuteur</button>
        </div>
      )}
    </div>
  );
}

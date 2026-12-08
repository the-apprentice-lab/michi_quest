"use client";
import Link from "next/link";
import Mounted from "@/components/Mounted";
import { useApp, patchProject, ProjectInfo } from "@/lib/store";
import { PROJECT_BY_ID } from "@/data/projects";
import { weekStart } from "@/lib/plan";
import { addDays } from "@/lib/dates";

function View({ id }: { id: string }) {
  const app = useApp();
  const p = PROJECT_BY_ID[id];
  const info = app.projectInfo[id] ?? {};
  const cards = app.cards.filter((c) => c.project === id);
  const sprints = [...new Set(cards.map((c) => c.sprint).filter((n) => n > 0))].sort((a, b) => a - b);
  const set = (k: keyof ProjectInfo, v: string) => patchProject(id, { [k]: v });
  const area = (k: "description" | "stack" | "archi", label: string, fallback: string) => (
    <label className="field">{label}<textarea value={info[k] ?? fallback} onChange={(e) => set(k, e.target.value)} /></label>
  );
  return (
    <>
      <div className="page-head">
        <Link href="/projets">← Tous les projets</Link>
        <h1>{p.name}</h1>
        <p>Fini quand : {p.done}</p>
        <Link className="btn small primary" href={`/kanban?p=${id}`}>Ouvrir le kanban</Link>
      </div>
      <div className="grid g2">
        <section className="card stack">
          {area("description", "Description", p.pitch)}
          {area("stack", "Stack", p.skills.join(", "))}
          {area("archi", "Architecture", "")}
          <label className="field">Dépôt GitHub<input type="text" value={info.repo ?? ""} onChange={(e) => set("repo", e.target.value)} placeholder="https://github.com/..." /></label>
        </section>
        <section className="stack">
          <div className="card stack">
            <h3>Dates</h3>
            <label className="field">Début<input type="date" value={info.start ?? weekStart(p.weeks[0])} onChange={(e) => set("start", e.target.value)} /></label>
            <label className="field">Fin<input type="date" value={info.end ?? addDays(weekStart(p.weeks[1]), 6)} onChange={(e) => set("end", e.target.value)} /></label>
          </div>
          <div className="card stack">
            <h3>Sprints</h3>
            {sprints.map((n) => {
              const mine = cards.filter((c) => c.sprint === n);
              const done = mine.filter((c) => c.col === "done").length;
              return (
                <div key={n}>
                  <div className="row sp"><b>Sprint {n}</b><small className="muted">{done} / {mine.length}</small></div>
                  <div className="bar"><i style={{ width: `${(done / mine.length) * 100}%` }} /></div>
                  <small className="muted">{[...new Set(mine.map((c) => c.epic).filter(Boolean))].join(" · ")}</small>
                </div>
              );
            })}
            {!sprints.length && <p className="muted">Pas encore de sprint. Ajoute des cartes dans le kanban.</p>}
          </div>
        </section>
      </div>
    </>
  );
}

export default function Dossier({ id }: { id: string }) {
  return <Mounted><View id={id} /></Mounted>;
}

"use client";
import Link from "next/link";
import Mounted from "@/components/Mounted";
import { useApp, toggleTask } from "@/lib/store";
import { PROJECTS, Project } from "@/data/projects";
import { weekStart } from "@/lib/plan";
import { short } from "@/lib/dates";

const GROUPS: { kind: Project["kind"]; title: string }[] = [
  { kind: "petit", title: "Mini projets" },
  { kind: "phare", title: "Projets phares, pour le CV" },
  { kind: "plateforme", title: "Plateformes suivies toute l'année" },
];

function View() {
  const app = useApp();
  return (
    <>
      <div className="page-head"><h1>Projets</h1><p>Coche un projet quand son critère de fin est rempli.</p></div>
      {GROUPS.map((g) => (
        <section key={g.kind} style={{ marginBottom: 24 }}>
          <h2>{g.title}</h2>
          <div className="grid g3">
            {PROJECTS.filter((p) => p.kind === g.kind).map((p) => {
              const done = !!app.tasks[`proj#${p.id}`];
              return (
                <div key={p.id} className="card flat stack">
                  <div className="row sp"><span className="chip">S{p.weeks[0]} à S{p.weeks[1]} · dès le {short(app.projectInfo[p.id]?.start || weekStart(p.weeks[0]))}</span>{done && <span className="chip neon">terminé</span>}</div>
                  <h3>{p.name}</h3>
                  <p className="muted">{p.pitch}</p>
                  <div className="row">{p.skills.map((s) => <span key={s} className="chip blue">{s}</span>)}</div>
                  <small>Fini quand : {p.done}</small>
                  <div className="row">
                    <Link className="btn small primary" href={`/projets/${p.id}`}>Dossier</Link>
                    <Link className="btn small ghost" href={`/kanban?p=${p.id}`}>Kanban</Link>
                    <button className="btn small" onClick={() => toggleTask(`proj#${p.id}`)}>{done ? "Rouvrir" : "Marquer terminé"}</button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </>
  );
}
export default function Page() { return <Mounted><View /></Mounted>; }

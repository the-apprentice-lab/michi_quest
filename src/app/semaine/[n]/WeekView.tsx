"use client";
import Link from "next/link";
import Mounted from "@/components/Mounted";
import TaskRow from "@/components/TaskRow";
import ResRow from "@/components/ResRow";
import { WEEK_BY_N, WEEKS } from "@/data/weeks";
import { RES_BY_ID, RESOURCES } from "@/data/resources";
import { termsOfWeek, explainUrl, videoUrl } from "@/data/glossary";
import { PROJECT_BY_ID } from "@/data/projects";
import { useApp, setMastery } from "@/lib/store";
import { phaseOfWeek, planFor, weekStart } from "@/lib/plan";
import { addDays, long } from "@/lib/dates";

function View({ n }: { n: number }) {
  const app = useApp();
  const w = WEEK_BY_N[n];
  const ph = phaseOfWeek(n);
  const terms = termsOfWeek(n);
  const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart(n), i));
  const proj = w.project ? PROJECT_BY_ID[w.project] : null;
  return (
    <>
      <div className="page-head">
        <div className="row"><span className="chip" style={{ color: ph.color, borderColor: ph.color }}>Phase {ph.n} · {ph.short}</span><span className="chip">Semaine {n} / {WEEKS.length}</span></div>
        <h1>{w.title}</h1>
        <p>{w.goal}</p>
        <div className="row">{n > 1 && <Link className="btn small" href={`/semaine/${n - 1}`}>Précédente</Link>}{n < WEEKS.length && <Link className="btn small" href={`/semaine/${n + 1}`}>Suivante</Link>}</div>
      </div>
      <div className="grid g2">
        <section className="stack">
          <h2>Ressources de la semaine</h2>
          {[...w.main, ...w.extra].map((id) => RES_BY_ID[id]).filter(Boolean).map((r) => <ResRow key={r.id} r={r} />)}
          {!w.main.length && !w.extra.length && <p className="muted">Rien d'obligatoire.</p>}
          <div className="card flat"><h3>Exercice du jeudi</h3><p>{w.practice}</p>{proj && <p className="muted">Projet : {proj.name}. <Link href={`/kanban?p=${proj.id}`}>Kanban</Link> · <Link href="/projets">Tous les projets</Link></p>}</div>
          {n <= 8 && <p><Link href="/sites">Pratiquer Python et voir les vidéos recommandées</Link></p>}
          <h2>À écouter ou regarder</h2>
          {RESOURCES.filter((r) => r.type === "podcast" || r.type === "video").map((r) => <ResRow key={r.id} r={r} />)}
        </section>
        <section className="stack">
          <h2>Mots de la semaine</h2>
          {terms.length ? terms.map((t) => (
            <div key={t.id} className="term" data-m={app.mastery[t.id] ?? 0}>
              <b>{t.term}</b>
              <small className="muted">{t.def}</small>
              <div className="row"><a href={videoUrl(t.term)} target="_blank" rel="noreferrer">▶ Vidéos YouTube</a><a href={explainUrl(t.term)} target="_blank" rel="noreferrer">Article</a></div>
              <div className="levels" role="group" aria-label={`Ta maîtrise de ${t.term}`}>{["À apprendre", "En cours", "Acquis"].map((l, m) => <button key={l} data-m={m} aria-pressed={(app.mastery[t.id] ?? 0) === m} onClick={() => setMastery(t.id, m as 0 | 1 | 2)}>{l}</button>)}</div>
            </div>
          )) : <p className="muted">Pas de nouveaux mots cette semaine. Révise les points faibles.</p>}
        </section>
      </div>
      <hr className="wave" />
      <h2>Jour par jour</h2>
      <div className="grid g2">
        {days.map((d) => {
          const p = planFor(d, app.rest, app.pauses);
          return (
            <div key={d} className="card flat">
              <h3>{long(d)}</h3>
              {p.rest ? <p className="muted">{p.restLabel}</p> : <div className="stack">{p.tasks.map((t) => <TaskRow key={t.id} task={t} />)}</div>}
            </div>
          );
        })}
      </div>
    </>
  );
}
export default function WeekView({ n }: { n: number }) { return <Mounted><View n={n} /></Mounted>; }

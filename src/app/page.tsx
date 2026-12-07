"use client";
import Link from "next/link";
import { useMemo } from "react";
import Mounted from "@/components/Mounted";
import Mochi from "@/components/Mochi";
import TaskRow from "@/components/TaskRow";
import { LineChart, Ring } from "@/components/Charts";
import { useApp, toggleRest, toggleTask } from "@/lib/store";
import { today, long, diffDays, addDays, parse, pad, weekday, short } from "@/lib/dates";
import { planFor, weekOf, phaseOfWeek } from "@/lib/plan";
import { dayStats, streak, curve, weekProgress, sessionMinutes } from "@/lib/progress";
import { CONFIG } from "@/data/config";
import { WEEK_BY_N } from "@/data/weeks";
import { CERTS } from "@/data/certs";
import { PROJECT_BY_ID } from "@/data/projects";

function Calendar({ monthOf }: { monthOf: string }) {
  const app = useApp();
  const d0 = parse(monthOf);
  const y = d0.getFullYear(), m = d0.getMonth();
  const first = new Date(y, m, 1);
  const lead = (first.getDay() + 6) % 7;
  const days = new Date(y, m + 1, 0).getDate();
  const t = today();
  const cells: React.ReactNode[] = ["L", "M", "M", "J", "V", "S", "D"].map((h, i) => <div key={"h" + i} className="head">{h}</div>);
  for (let i = 0; i < lead; i++) cells.push(<div key={"e" + i} style={{ background: "none" }} />);
  for (let d = 1; d <= days; d++) {
    const ds = `${y}-${pad(m + 1)}-${pad(d)}`;
    const st = dayStats(ds, app);
    const cls = [st.plan.before || st.plan.after ? "" : st.rest ? "rest" : st.complete ? "full" : st.done + st.extra > 0 ? "part" : "", ds === t ? "today" : ""].join(" ");
    cells.push(<div key={ds} className={cls} title={st.rest ? st.plan.restLabel : `${Math.round(st.done)} min sur ${st.total}`}>{d}</div>);
  }
  return <div className="cal" role="img" aria-label="Calendrier du mois : jaune fait, rose partiel, bleu repos">{cells}</div>;
}


const PRE = [
  "Installer ou vérifier Python 3.12+, Node 20+, Git, un éditeur",
  "Créer l'organisation GitHub et y pousser michi_quest et monomi_daily",
  "Déployer michi_quest et monomi_daily sur Vercel (gratuit)",
  "Demander à l'équipe si Veepee est dans le Claude Partner Network",
  "Créer un compte Anthropic Academy (anthropic.skilljar.com)",
  "Choisir où et quand tu fais tes 1h30 la semaine prochaine",
];
function PreStart() {
  const app = useApp();
  return (
    <div className="stack">
      {PRE.map((l, i) => {
        const id = `pre#${i}`;
        const done = !!app.tasks[id];
        return (
          <div key={id} className={`task ${done ? "done" : ""}`} style={{ gridTemplateColumns: "30px 1fr" }}>
            <button className="check" role="checkbox" aria-checked={done} aria-label={l} onClick={() => toggleTask(id)} />
            <span className="tl">{l}</span>
          </div>
        );
      })}
    </div>
  );
}

function Home() {
  const app = useApp();
  const t = today();
  const plan = planFor(t, app.rest);
  const wn = weekOf(t);
  const wk = wn ? WEEK_BY_N[wn] : null;
  const phase = wn ? phaseOfWeek(wn) : null;
  const st = dayStats(t, app);
  const prog = wn ? weekProgress(wn, app) : null;
  const run = useMemo(() => streak(app), [app]);
  const data = useMemo(() => curve(app), [app]);
  const hours = sessionMinutes(app) / 60;
  const nextCert = CERTS.filter((c) => !app.certDone[c.id] && c.target >= t).sort((a, b) => a.target.localeCompare(b.target))[0];
  const upcoming = [...app.deadlines].filter((d) => d.date >= t).sort((a, b) => a.date.localeCompare(b.date)).slice(0, 4);
  const hr = new Date().getHours();
  const startsIn = diffDays(t, CONFIG.start);

  const msg = plan.before ? `Le parcours démarre le ${long(CONFIG.start)}. D'ici là : installe le poste et garde de l'énergie.`
    : plan.after ? "Le plan est terminé. Regarde tes statistiques et choisis la suite."
    : plan.rest ? `${plan.restLabel}. Aujourd'hui, on ne code pas. Vraiment.`
    : st.complete ? "Journée bouclée. Ferme l'ordinateur sans culpabilité."
    : hr < 11 ? `Bon matin. ${st.total} minutes au programme, pas une de plus.`
    : hr < 18 ? "L'après-midi, c'est bien aussi. Une tâche à la fois."
    : "Session du soir : fais le cours, garde la pratique pour demain si tu es fatigué.";

  return (
    <>
      <div className="page-head row" style={{ alignItems: "flex-end" }}>
        <Mochi size={96} mood={plan.rest || st.complete ? "cheer" : hr < 8 ? "sleepy" : "happy"} />
        <div style={{ flex: 1, minWidth: 240 }}>
          <h1>{long(t)}</h1>
          <div className="bubble" style={{ marginLeft: 8 }}>{msg}</div>
        </div>
      </div>

      <div className="grid g4" style={{ marginBottom: 16 }}>
        <div className="card kpi"><small className="muted">Série en cours</small><span className="big">{run}<small> jour{run > 1 ? "s" : ""}</small></span></div>
        <div className="card kpi"><small className="muted">Cible d'octobre</small><span className="big">{Math.max(0, diffDays(t, CONFIG.majorCertTarget))}<small> jours</small></span></div>
        <div className="card kpi"><small className="muted">Temps chronométré</small><span className="big">{hours.toFixed(1)}<small> h</small></span></div>
        <div className="card kpi"><small className="muted">Connexions</small><span className="big">{app.visits.length}<small> jour{app.visits.length > 1 ? "s" : ""}</small></span></div>
      </div>

      <div className="grid g2">
        <section className="card" aria-labelledby="today">
          <div className="row sp"><h2 id="today">Aujourd'hui</h2>{wk && <span className="chip" style={{ borderColor: phase?.color, color: phase?.color }}>Semaine {wk.n} · {phase?.short}</span>}</div>
          {plan.before && (<><p className="muted">Début dans {startsIn} jour{startsIn > 1 ? "s" : ""}, le lundi {short(CONFIG.start)}. D'ici là, la mise en route :</p><PreStart /></>)}
          {plan.rest && <p className="muted">Pas de session. Si tu as quand même envie de lire, ouvre les <Link href="/glossaire">mots</Link> sans pression.</p>}
          <div className="stack">{plan.tasks.map((k) => <TaskRow key={k.id} task={k} />)}</div>
          {!plan.rest && !plan.before && !plan.after && (
            <div className="row sp" style={{ marginTop: 12 }}>
              <small className="muted">{Math.round(st.done)} / {st.total} min faites</small>
              <button className="btn small ghost" onClick={() => toggleRest(t)}>{app.rest.includes(t) ? "Reprendre aujourd'hui" : "Je prends un jour de repos"}</button>
            </div>
          )}
        </section>

        <section className="stack">
          {wk && prog && (
            <div className="card">
              <div className="row" style={{ gap: 18 }}>
                <Ring pct={prog.pct} label="semaine" />
                <div style={{ flex: 1, minWidth: 180 }}>
                  <h3>{wk.title}</h3>
                  <p className="muted">{wk.goal}</p>
                  <div className="row"><Link href={`/semaine/${wk.n}`} className="btn small">Voir la semaine</Link>{wk.project && <Link href="/kanban" className="btn small ghost">{PROJECT_BY_ID[wk.project]?.name}</Link>}</div>
                </div>
              </div>
            </div>
          )}
          <div className="card">
            <h3>Ce mois-ci</h3>
            <Calendar monthOf={t} />
            <div className="row" style={{ marginTop: 8 }}><span className="chip neon">fait</span><span className="chip pink">partiel</span><span className="chip blue">repos</span></div>
          </div>
        </section>
      </div>

      <div className="grid g2" style={{ marginTop: 16 }}>
        <section className="card">
          <h3>Courbe d'avancement</h3>
          <LineChart data={data} />
          <div className="row"><span className="chip neon">fait</span><span className="chip">prévu</span></div>
        </section>
        <section className="stack">
          {nextCert && (
            <div className="card">
              <h3>Prochaine certification</h3>
              <p><b>{nextCert.name}</b></p>
              <div className="row"><span className="chip pink">J-{diffDays(t, nextCert.target)}</span><span className="chip">{short(nextCert.target)}</span><span className="chip">{nextCert.cost}</span></div>
              <p style={{ marginTop: 8 }}><Link href="/certifs">Voir le plan de certification</Link></p>
            </div>
          )}
          <div className="card">
            <h3>Échéances</h3>
            {upcoming.length ? upcoming.map((d) => <div key={d.id} className="row sp"><span>{d.label}</span><span className="chip">J-{diffDays(t, d.date)}</span></div>) : <p className="muted">Aucune échéance. Ajoute-en dans <Link href="/stats">Stats</Link>.</p>}
          </div>
        </section>
      </div>
    </>
  );
}

export default function Page() {
  return <Mounted fallback={<p className="muted">Chargement…</p>}><Home /></Mounted>;
}

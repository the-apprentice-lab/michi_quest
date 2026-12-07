"use client";
import Link from "next/link";
import Mounted from "@/components/Mounted";
import { useApp } from "@/lib/store";
import { PHASES } from "@/data/config";
import { WEEKS } from "@/data/weeks";
import { PROJECTS } from "@/data/projects";
import { weekStart, weekOf } from "@/lib/plan";
import { weekProgress } from "@/lib/progress";
import { short, today } from "@/lib/dates";

function View() {
  const app = useApp();
  const cur = weekOf(today());
  return (
    <>
      <div className="page-head"><h1>Parcours</h1><p>47 semaines, 7 phases, du {short(weekStart(1))} au 31 octobre 2027. Une phase se termine par un bilan et un quiz du mois. Clique une semaine pour voir ses cours, ses mots et son exercice.</p></div>
      <div className="stack">
        {PHASES.map((p) => {
          const ws = WEEKS.filter((w) => w.n >= p.from && w.n <= p.to);
          const done = ws.reduce((a, w) => a + weekProgress(w.n, app).pct, 0) / ws.length;
          return (
            <section key={p.id} className="card" style={{ borderColor: p.color + "88" }}>
              <div className="row sp"><h2><span className="phase-dot" style={{ background: p.color }} /> Phase {p.n} : {p.title}</h2><span className="chip">{Math.round(done)} %</span></div>
              <p className="muted">{p.goal}</p>
              <div className="bar" style={{ marginBottom: 12 }}><i style={{ width: `${done}%`, background: p.color }} /></div>
              <div className="grid g3">
                {ws.map((w) => (
                  <Link key={w.n} href={`/semaine/${w.n}`} className="term" style={{ textDecoration: "none", color: "inherit", borderColor: w.n === cur ? "var(--neon)" : undefined }}>
                    <div className="row sp"><b>S{w.n}</b><small className="muted">{short(weekStart(w.n))}</small></div>
                    <span>{w.title}</span>
                    {w.n === cur && <span className="chip neon">en cours</span>}
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>
      <h2 style={{ marginTop: 28 }}>Projets</h2>
      <p className="muted">Deux plateformes qui vivent toute l'année, neuf petits projets (un seul actif à la fois) et un ou deux projets phares pour les recruteurs.</p>
      <div className="grid g3">
        {PROJECTS.map((p) => (
          <div key={p.id} className="card flat">
            <div className="row"><span className={`chip ${p.kind === "phare" ? "neon" : p.kind === "plateforme" ? "blue" : "pink"}`}>{p.kind}</span><span className="chip">S{p.weeks[0]} à S{p.weeks[1]}</span></div>
            <h3 style={{ marginTop: 6 }}>{p.name}</h3>
            <p className="muted">{p.pitch}</p>
            <small className="dim">Fini quand : {p.done}</small>
          </div>
        ))}
      </div>
    </>
  );
}
export default function Page() { return <Mounted><View /></Mounted>; }

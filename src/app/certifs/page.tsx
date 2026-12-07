"use client";
import Mounted from "@/components/Mounted";
import { useApp, toggleCert } from "@/lib/store";
import { CERTS } from "@/data/certs";
import { RES_BY_ID } from "@/data/resources";
import { today, diffDays, short } from "@/lib/dates";
import { CONFIG } from "@/data/config";

const TIER = { major: "Majeure", mid: "Intermédiaire", small: "Petite" } as const;

function View() {
  const app = useApp();
  const t = today();
  const sorted = [...CERTS].sort((a, b) => a.target.localeCompare(b.target));
  return (
    <>
      <div className="page-head"><h1>Certifications</h1><p>Objectif : au moins une certification majeure et plusieurs petites avant octobre 2027. Cible principale : {short(CONFIG.majorCertTarget)}. Les prix viennent des pages officielles à la date de recherche (décembre 2026) : vérifie-les avant de payer.</p></div>
      <div className="card" style={{ borderColor: "var(--neon)", marginBottom: 16 }}>
        <h3>À faire cette semaine</h3>
        <p>Les examens Claude (Developer et Architect) sont réservés aux employés d'organisations du Claude Partner Network, avec une adresse email professionnelle reconnue. Demande à ton équipe ou à ton manager si l'entreprise est partenaire. Si ce n'est pas le cas, le plan se rabat sur Google Cloud (Generative AI Leader, puis Associate Cloud Engineer) et sur les certificats gratuits de l'Anthropic Academy.</p>
      </div>
      <div className="stack">
        {sorted.map((c) => {
          const left = diffDays(t, c.target);
          const done = !!app.certDone[c.id];
          return (
            <section key={c.id} className="card" style={done ? { borderColor: "var(--neon)" } : undefined}>
              <div className="row sp">
                <h2>{c.name}</h2>
                <div className="row"><span className={`chip ${c.tier === "major" ? "neon" : c.tier === "mid" ? "pink" : ""}`}>{TIER[c.tier]}</span><span className="chip">{c.issuer}</span></div>
              </div>
              <div className="row"><span className="chip pink">{left >= 0 ? `J-${left}` : `dépassée de ${-left} j`}</span><span className="chip">cible {short(c.target)}</span><span className="chip">{c.cost}</span></div>
              <p style={{ marginTop: 8 }}>{c.prep}</p>
              <p className="muted">{c.weight}</p>
              {c.caveat && <p style={{ color: "var(--neon)" }}>{c.caveat}</p>}
              <div className="row">{c.resources.map((id) => RES_BY_ID[id]).filter(Boolean).map((r) => <a key={r.id} className="chip blue" href={r.url} target="_blank" rel="noreferrer">{r.title}</a>)}</div>
              <div className="row sp" style={{ marginTop: 10 }}>
                <a className="btn small" href={c.url} target="_blank" rel="noreferrer">Page officielle</a>
                <label className="row"><input type="checkbox" checked={done} onChange={() => toggleCert(c.id)} style={{ width: 18 }} /> Obtenue</label>
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
export default function Page() { return <Mounted><View /></Mounted>; }

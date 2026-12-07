"use client";
import Mounted from "@/components/Mounted";
import ResRow from "@/components/ResRow";
import { useApp } from "@/lib/store";
import { PLATFORMS } from "@/data/platforms";
import { RESOURCES } from "@/data/resources";

function View() {
  const app = useApp();
  const providers = [...new Set(RESOURCES.filter((r) => r.hours > 0).map((r) => r.provider))];
  const mins = (prov: string) => app.sessions.filter((s) => s.tag.startsWith("res:") && RESOURCES.find((r) => r.id === s.tag.slice(4))?.provider === prov).reduce((a, s) => a + (s.end - s.start) / 60000, 0);
  return (
    <>
      <div className="page-head"><h1>Sites et plateformes</h1><p>Tes liens, pourquoi ils sont là et quand les ouvrir. En dessous : le suivi de chaque cours par plateforme.</p></div>
      <div className="grid g3">
        {PLATFORMS.map((p) => (
          <div key={p.id} className="card flat">
            <div className="row sp"><h3>{p.name}</h3><span className={`chip ${p.kind === "fun" ? "neon" : p.kind === "veille" ? "pink" : "blue"}`}>{{ fun: "plaisir", learn: "cours", ref: "référence", veille: "veille" }[p.kind]}</span></div>
            <p className="muted">{p.why}</p>
            <small className="dim">{p.when}</small>
            <div style={{ marginTop: 8 }}><a className="btn small" href={p.url} target="_blank" rel="noreferrer">Ouvrir</a></div>
          </div>
        ))}
      </div>
      <hr className="wave" />
      <h2>Suivi par plateforme</h2>
      <div className="stack">
        {providers.map((prov) => {
          const rs = RESOURCES.filter((r) => r.provider === prov && r.hours > 0);
          const done = rs.filter((r) => app.res[r.id] === "done").length;
          return (
            <details key={prov} className="card flat">
              <summary style={{ cursor: "pointer", fontWeight: 800 }}>{prov} <span className="chip">{done} / {rs.length}</span> <span className="chip blue">{Math.round(mins(prov))} min chronométrées</span></summary>
              <div className="stack" style={{ marginTop: 10 }}>{rs.map((r) => <ResRow key={r.id} r={r} />)}</div>
            </details>
          );
        })}
      </div>
    </>
  );
}
export default function Page() { return <Mounted><View /></Mounted>; }

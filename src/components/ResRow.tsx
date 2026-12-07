"use client";
import { Resource } from "@/data/resources";
import { useApp, setRes, startTimer, ResStatus } from "@/lib/store";

export default function ResRow({ r }: { r: Resource }) {
  const app = useApp();
  const st = app.res[r.id] ?? "todo";
  return (
    <div className="task" style={{ gridTemplateColumns: "1fr auto" }}>
      <div>
        <div className="row"><span className="chip blue">{r.type}</span>{r.hours > 0 && <span className="chip">~{r.hours} h</span>}{r.cert && <span className="chip neon">certificat</span>}</div>
        <div className="tl" style={{ marginTop: 4 }}><a href={r.url} target="_blank" rel="noreferrer">{r.title}</a></div>
        <small className="muted">{r.provider}{r.note ? ` · ${r.note}` : ""}</small>
      </div>
      <div className="stack" style={{ justifyItems: "end" }}>
        <label className="sr" style={{ position: "absolute", left: -9999 }} htmlFor={`st-${r.id}`}>Statut de {r.title}</label>
        <select id={`st-${r.id}`} value={st} onChange={(e) => setRes(r.id, e.target.value as ResStatus)} style={{ width: 130, padding: "4px 8px" }}>
          <option value="todo">À faire</option><option value="doing">En cours</option><option value="done">Terminé</option>
        </select>
        {!app.timer && r.hours > 0 && <button className="btn small" onClick={() => startTimer(`res:${r.id}`, r.title)}>Chrono</button>}
      </div>
    </div>
  );
}

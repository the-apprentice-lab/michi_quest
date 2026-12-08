"use client";
import { useRef, useState } from "react";
import { useApp, getState, replaceAll, setSakura, setPause, State } from "@/lib/store";
import { DAY_NAMES, Pause, pauseDay, weekOf, weekStart } from "@/lib/plan";
import { useToday } from "@/lib/useToday";
import { long } from "@/lib/dates";
import { CONFIG } from "@/data/config";
import { GLOSSARY } from "@/data/glossary";
import { sessionMinutes } from "@/lib/progress";
import Rewards from "./Rewards";

export default function Settings() {
  const app = useApp();
  const day = useToday();
  const file = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState("");
  const from = day < CONFIG.start ? 1 : (weekOf(day) ?? 1) + 1;
  const choice = app.pauses.at(-1)?.day ?? "alt";
  const preview = [0, 1].map((i) => `semaine ${from + i} : ${DAY_NAMES[pauseDay(from + i, app.pauses)]}`).join(", ");

  const exportJson = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(getState(), null, 2)], { type: "application/json" }));
    a.download = `michi-quest-${day}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };
  const importJson = async (f: File) => {
    try {
      const parsed = JSON.parse(await f.text()) as State;
      if (parsed.v !== 1 || typeof parsed.tasks !== "object") throw new Error();
      if (confirm("Remplacer toutes tes données actuelles par ce fichier ?")) { replaceAll(parsed); setMsg("Import terminé."); }
    } catch { setMsg("Fichier illisible : ce n'est pas un export Michi Quest."); }
  };

  return (
    <div className="stack" style={{ marginTop: 16 }}>
      <div className="grid g3">
        <div className="card kpi"><small className="muted">Temps chronométré</small><span className="big">{(sessionMinutes(app) / 60).toFixed(1)}<small> h</small></span></div>
        <div className="card kpi"><small className="muted">Mots acquis</small><span className="big">{GLOSSARY.filter((t) => app.mastery[t.id] === 2).length}<small> / {GLOSSARY.length}</small></span></div>
        <div className="card kpi"><small className="muted">Jours de visite</small><span className="big">{app.visits.length}</span></div>
      </div>
      <Rewards />
      <div className="grid g2">
        <section className="card stack">
          <h3>Mon rythme</h3>
          <label className="field">Jour de pause en plus du dimanche
            <select value={String(choice)} onChange={(e) => setPause(from, (e.target.value === "alt" ? "alt" : Number(e.target.value)) as Pause["day"])}>
              <option value="alt">En alternance : mercredi puis vendredi</option>
              {[1, 2, 3, 4, 5, 6].map((d) => <option key={d} value={d}>Toujours le {DAY_NAMES[d]}</option>)}
            </select>
          </label>
          <small className="muted">S'applique à partir du {long(weekStart(from))}. Prévu : {preview}. Le programme du jour de pause passe au samedi.</small>
          <label className="row"><input type="checkbox" checked={app.sakura} onChange={(e) => setSakura(e.target.checked)} style={{ width: 18 }} /> Pétales de sakura qui tombent</label>
        </section>
        <section className="card stack">
          <h3>Mes données</h3>
          <p className="muted">Un fichier de secours, à exporter de temps en temps.</p>
          <div className="row"><button className="btn" onClick={exportJson}>Exporter</button><button className="btn ghost" onClick={() => file.current?.click()}>Importer</button><input ref={file} type="file" accept="application/json" hidden onChange={(e) => e.target.files?.[0] && importJson(e.target.files[0])} /></div>
          {msg && <small role="status" className="muted">{msg}</small>}
        </section>
      </div>
    </div>
  );
}

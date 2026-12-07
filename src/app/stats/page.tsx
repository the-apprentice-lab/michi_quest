"use client";
import { useMemo, useRef, useState } from "react";
import Mounted from "@/components/Mounted";
import { LineChart, Bars } from "@/components/Charts";
import { tagLabel } from "@/components/Timer";
import { useApp, getState, replaceAll, addDeadline, deleteDeadline, addManualSession, removeSession, setSakura, State } from "@/lib/store";
import { curve, overall, sessionMinutes, streak } from "@/lib/progress";
import { GLOSSARY, CAT_LABEL, Cat } from "@/data/glossary";
import { RESOURCES } from "@/data/resources";
import { today, short, diffDays, fmt } from "@/lib/dates";

function View() {
  const app = useApp();
  const [dl, setDl] = useState({ label: "", date: "" });
  const [dErr, setDErr] = useState("");
  const [ms, setMs] = useState({ tag: "libre", minutes: 30, date: today() });
  const file = useRef<HTMLInputElement>(null);
  const [imp, setImp] = useState("");
  const data = useMemo(() => curve(app), [app]);
  const ov = overall(app);

  const byTag = useMemo(() => {
    const m = new Map<string, number>();
    for (const s of app.sessions) m.set(s.tag, (m.get(s.tag) ?? 0) + (s.end - s.start) / 60000);
    return [...m.entries()].map(([tag, v]) => ({ label: tagLabel(tag), value: v, tag })).sort((a, b) => b.value - a.value);
  }, [app.sessions]);
  const concepts = byTag.filter((x) => x.tag.startsWith("term:")).slice(0, 10);
  const courses = byTag.filter((x) => !x.tag.startsWith("term:")).slice(0, 10);

  const perWeek = useMemo(() => {
    const m = new Map<string, number>();
    for (const s of app.sessions) { const d = new Date(s.start); const k = fmt(new Date(d.getFullYear(), d.getMonth(), d.getDate() - ((d.getDay() + 6) % 7))); m.set(k, (m.get(k) ?? 0) + (s.end - s.start) / 60000); }
    return [...m.entries()].sort().slice(-10).map(([k, v]) => ({ label: `sem. du ${short(k)}`, value: v }));
  }, [app.sessions]);

  const byCat = (Object.keys(CAT_LABEL) as Cat[]).map((c) => {
    const ts = GLOSSARY.filter((t) => t.cat === c);
    const ok = ts.filter((t) => app.mastery[t.id] === 2).length;
    return { label: CAT_LABEL[c], value: Math.round((ok / ts.length) * 100) };
  });
  const quizTrend = app.quizResults.slice(-12).map((r) => ({ label: short(r.date) + " " + r.kind, value: Math.round((r.score / r.total) * 100) }));
  const doneRes = RESOURCES.filter((r) => app.res[r.id] === "done").length;

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(getState(), null, 2)], { type: "application/json" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `michi-quest-${today()}.json`; a.click(); URL.revokeObjectURL(a.href);
  };
  const importJson = async (f: File) => {
    try {
      const parsed = JSON.parse(await f.text()) as State;
      if (parsed.v !== 1 || typeof parsed.tasks !== "object") throw new Error();
      if (confirm("Remplacer toutes tes données actuelles par ce fichier ?")) { replaceAll(parsed); setImp("Import terminé."); }
    } catch { setImp("Fichier illisible : ce n'est pas un export Michi Quest."); }
  };

  return (
    <>
      <div className="page-head"><h1>Statistiques</h1><p>Où va ton temps, ce qui est acquis, ce qui traîne. Rien ici n'est un jugement : c'est de quoi décider quoi réviser.</p></div>
      <div className="grid g4" style={{ marginBottom: 16 }}>
        <div className="card kpi"><small className="muted">Heures chronométrées</small><span className="big">{(sessionMinutes(app) / 60).toFixed(1)}</span></div>
        <div className="card kpi"><small className="muted">Plan réalisé</small><span className="big">{ov.planned ? Math.round((ov.done / ov.planned) * 100) : 0}<small> %</small></span></div>
        <div className="card kpi"><small className="muted">Mots acquis</small><span className="big">{GLOSSARY.filter((t) => app.mastery[t.id] === 2).length}<small> / {GLOSSARY.length}</small></span></div>
        <div className="card kpi"><small className="muted">Ressources terminées</small><span className="big">{doneRes}<small> / {RESOURCES.filter((r) => r.hours > 0).length}</small></span></div>
      </div>
      <div className="grid g2">
        <section className="card"><h3>Courbe d'avancement</h3><LineChart data={data} /><div className="row"><span className="chip neon">fait</span><span className="chip">prévu</span><span className="chip pink">série : {streak(app)} j</span></div></section>
        <section className="card"><h3>Maîtrise par domaine (% acquis)</h3><Bars items={byCat} unit="%" color="#e9ff3d" /></section>
        <section className="card"><h3>Temps par concept</h3><Bars items={concepts} /></section>
        <section className="card"><h3>Temps par cours ou ressource</h3><Bars items={courses} color="#55d0ff" /></section>
        <section className="card"><h3>Temps par semaine</h3><Bars items={perWeek} color="#a07bff" /></section>
        <section className="card"><h3>Scores des derniers quiz</h3><Bars items={quizTrend} unit="%" color="#5eead4" /></section>
      </div>

      <hr className="wave" />
      <div className="grid g2">
        <section className="card stack">
          <h3>Échéances</h3>
          {app.deadlines.map((d) => <div key={d.id} className="row sp"><span>{d.label} · {short(d.date)} <span className="chip">J{diffDays(today(), d.date) >= 0 ? "-" : "+"}{Math.abs(diffDays(today(), d.date))}</span></span><button className="btn small ghost" onClick={() => deleteDeadline(d.id)} aria-label={`Supprimer ${d.label}`}>×</button></div>)}
          <div className="row"><input type="text" placeholder="Rendu du projet X" value={dl.label} onChange={(e) => { setDl({ ...dl, label: e.target.value }); setDErr(""); }} aria-label="Libellé de l'échéance" style={{ flex: 1, minWidth: 160 }} /><input type="date" value={dl.date} onChange={(e) => { setDl({ ...dl, date: e.target.value }); setDErr(""); }} aria-label="Date" style={{ width: 160 }} /><button className="btn" onClick={() => { if (!dl.label.trim() || !dl.date) { setDErr("Renseigne un libellé et une date."); return; } addDeadline(dl.label.trim(), dl.date); setDl({ label: "", date: "" }); }}>Ajouter</button></div>
          {dErr && <small style={{ color: "var(--red)" }} role="alert">{dErr}</small>}
        </section>
        <section className="card stack">
          <h3>Ajouter du temps travaillé ailleurs</h3>
          <p className="muted">Tu as suivi un cours sur une autre plateforme sans chrono ? Note-le ici.</p>
          <div className="row">
            <select value={ms.tag} onChange={(e) => setMs({ ...ms, tag: e.target.value })} aria-label="Sujet" style={{ flex: 1, minWidth: 180 }}><option value="libre">Session libre</option>{RESOURCES.filter((r) => r.hours > 0).map((r) => <option key={r.id} value={`res:${r.id}`}>{r.title}</option>)}</select>
            <input type="number" min={5} max={600} value={ms.minutes} onChange={(e) => setMs({ ...ms, minutes: Number(e.target.value) })} aria-label="Minutes" style={{ width: 90 }} />
            <input type="date" value={ms.date} onChange={(e) => setMs({ ...ms, date: e.target.value })} aria-label="Date" style={{ width: 160 }} />
            <button className="btn" onClick={() => ms.minutes >= 5 && addManualSession(ms.tag, tagLabel(ms.tag), ms.minutes, ms.date)}>Ajouter</button>
          </div>
          {app.sessions.slice(-4).reverse().map((s) => <div key={s.id} className="row sp"><small className="muted">{short(fmt(new Date(s.end)))} · {s.label} · {Math.round((s.end - s.start) / 60000)} min</small><button className="btn small ghost" onClick={() => removeSession(s.id)} aria-label="Supprimer la session">×</button></div>)}
        </section>
        <section className="card stack">
          <h3>Réglages et sauvegarde</h3>
          <label className="row"><input type="checkbox" checked={app.sakura} onChange={(e) => setSakura(e.target.checked)} style={{ width: 18 }} /> Pétales de sakura qui tombent</label>
          <p className="muted">Les données vivent dans ce navigateur. Exporte un fichier de temps en temps : c'est ta sauvegarde, et le moyen de passer d'un appareil à l'autre.</p>
          <div className="row"><button className="btn" onClick={exportJson}>Exporter en JSON</button><button className="btn ghost" onClick={() => file.current?.click()}>Importer</button><input ref={file} type="file" accept="application/json" hidden onChange={(e) => e.target.files?.[0] && importJson(e.target.files[0])} /></div>
          {imp && <small role="status" className="muted">{imp}</small>}
        </section>
      </div>
    </>
  );
}
export default function Page() { return <Mounted><View /></Mounted>; }

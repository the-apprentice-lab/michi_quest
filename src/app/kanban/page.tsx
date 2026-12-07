"use client";
import { useState } from "react";
import Mounted from "@/components/Mounted";
import { useApp, addCard, patchCard, deleteCard, setSprint, Col, Card } from "@/lib/store";
import { PROJECTS } from "@/data/projects";
import { today } from "@/lib/dates";

const COLS: { id: Col; t: string }[] = [
  { id: "backlog", t: "Backlog" },
  { id: "todo", t: "À faire" },
  { id: "doing", t: "En cours" },
  { id: "review", t: "Revue" },
  { id: "done", t: "Fait" },
];

function View() {
  const app = useApp();
  const [pid, setPid] = useState("michi");
  const [over, setOver] = useState<Col | null>(null);
  const [drag, setDrag] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [err, setErr] = useState("");
  const [edit, setEdit] = useState<Card | null>(null);
  const sprint = app.sprints[pid] ?? 1;
  const mine = app.cards.filter((c) => c.project === pid);
  const inCol = (col: Col) => mine.filter((c) => c.col === col && (col === "backlog" || c.sprint === sprint));
  const total = inCol("todo").length + inCol("doing").length + inCol("review").length + inCol("done").length;
  const pct = total ? Math.round((inCol("done").length / total) * 100) : 0;

  const add = () => {
    if (!title.trim()) { setErr("Donne un titre à la carte."); return; }
    setErr(""); addCard({ project: pid, title: title.trim(), note: "", col: "backlog", sprint: 0 }, today()); setTitle("");
  };
  const drop = (col: Col) => {
    if (!drag) return;
    patchCard(drag, { col, sprint: col === "backlog" ? 0 : sprint, done: col === "done" ? today() : undefined });
    setDrag(null); setOver(null);
  };
  const closeSprint = () => {
    if (!confirm(`Clôturer le sprint ${sprint} ? Les cartes non terminées passent au sprint ${sprint + 1}.`)) return;
    mine.filter((c) => c.col !== "backlog" && c.col !== "done" && c.sprint === sprint).forEach((c) => patchCard(c.id, { sprint: sprint + 1 }));
    setSprint(pid, sprint + 1);
  };

  return (
    <>
      <div className="page-head"><h1>Kanban</h1><p>Un tableau par projet, un sprint de deux semaines. Glisse les cartes entre colonnes. Au clic, tu peux modifier ou supprimer.</p></div>
      <div className="row" style={{ marginBottom: 12 }}>
        <label className="field" style={{ minWidth: 260 }}>Projet<select value={pid} onChange={(e) => setPid(e.target.value)}>{PROJECTS.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></label>
        <div className="row" style={{ alignSelf: "flex-end" }}>
          <button className="btn small" onClick={() => setSprint(pid, sprint - 1)} aria-label="Sprint précédent">‹</button>
          <span className="chip neon">Sprint {sprint}</span>
          <button className="btn small" onClick={() => setSprint(pid, sprint + 1)} aria-label="Sprint suivant">›</button>
          <button className="btn small pink" onClick={closeSprint}>Clôturer le sprint</button>
          <span className="chip">{pct} % fait</span>
        </div>
      </div>
      <div className="row" style={{ marginBottom: 14 }}>
        <input type="text" placeholder="Nouvelle carte, par exemple : écrire les tests du parseur" value={title} onChange={(e) => { setTitle(e.target.value); setErr(""); }} onKeyDown={(e) => e.key === "Enter" && add()} style={{ flex: 1, minWidth: 220 }} aria-label="Titre de la nouvelle carte" />
        <button className="btn primary" onClick={add}>Ajouter au backlog</button>
      </div>
      {err && <small style={{ color: "var(--red)" }} role="alert">{err}</small>}
      <div className="board">
        {COLS.map((c) => (
          <div key={c.id} className={`col ${over === c.id ? "over" : ""}`} onDragOver={(e) => { e.preventDefault(); setOver(c.id); }} onDragLeave={() => setOver(null)} onDrop={() => drop(c.id)} aria-label={c.t}>
            <h4><span>{c.t}</span><span>{inCol(c.id).length}</span></h4>
            {inCol(c.id).map((k) => (
              <div key={k.id} className={`kcard ${drag === k.id ? "dragging" : ""}`} draggable onDragStart={() => setDrag(k.id)} onDragEnd={() => { setDrag(null); setOver(null); }} onClick={() => setEdit(k)} tabIndex={0} onKeyDown={(e) => e.key === "Enter" && setEdit(k)}>
                <b>{k.title}</b>
                {k.note && <small className="muted">{k.note.slice(0, 80)}</small>}
              </div>
            ))}
          </div>
        ))}
      </div>
      <small className="dim">Sans souris : ouvre une carte et change sa colonne dans la fenêtre.</small>
      {edit && (
        <div className="modal-bg" role="dialog" aria-modal="true" aria-label="Modifier la carte" onClick={() => setEdit(null)}>
          <div className="modal card stack" onClick={(e) => e.stopPropagation()}>
            <label className="field">Titre<input type="text" value={edit.title} onChange={(e) => setEdit({ ...edit, title: e.target.value })} /></label>
            <label className="field">Notes<textarea value={edit.note} onChange={(e) => setEdit({ ...edit, note: e.target.value })} /></label>
            <label className="field">Colonne<select value={edit.col} onChange={(e) => setEdit({ ...edit, col: e.target.value as Col })}>{COLS.map((c) => <option key={c.id} value={c.id}>{c.t}</option>)}</select></label>
            <div className="row sp">
              <button className="btn danger" onClick={() => { if (confirm("Supprimer cette carte ?")) { deleteCard(edit.id); setEdit(null); } }}>Supprimer</button>
              <div className="row"><button className="btn ghost" onClick={() => setEdit(null)}>Annuler</button><button className="btn primary" onClick={() => { if (!edit.title.trim()) return; patchCard(edit.id, { title: edit.title.trim(), note: edit.note, col: edit.col, sprint: edit.col === "backlog" ? 0 : edit.sprint || sprint, done: edit.col === "done" ? edit.done ?? today() : undefined }); setEdit(null); }}>Enregistrer</button></div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
export default function Page() { return <Mounted><View /></Mounted>; }

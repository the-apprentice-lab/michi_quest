"use client";
import { useState } from "react";
import Mounted from "@/components/Mounted";
import { useApp, saveNote, deleteNote, uid, Note } from "@/lib/store";

function View() {
  const app = useApp();
  const [q, setQ] = useState("");
  const [cur, setCur] = useState<Note | null>(null);
  const [err, setErr] = useState("");
  const list = app.notes.filter((n) => !q || (n.title + n.body + n.tags.join(" ")).toLowerCase().includes(q.toLowerCase()));
  const fresh = () => setCur({ id: uid(), title: "", body: "", tags: [], updated: Date.now() });
  const save = () => {
    if (!cur) return;
    if (!cur.title.trim()) { setErr("Une note sans titre se perd. Donne-lui en un."); return; }
    setErr(""); saveNote({ ...cur, title: cur.title.trim(), updated: Date.now() }); setCur(null);
  };
  return (
    <>
      <div className="page-head"><h1>Notes</h1><p>Tes mots à toi : ce que tu as compris, ce qui coince, une question à poser à Claude. Les notes restent dans ton navigateur et dans l'export JSON des Stats.</p></div>
      <div className="grid g2" style={{ gridTemplateColumns: "minmax(240px, 340px) 1fr" }}>
        <section className="stack">
          <div className="row"><input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Chercher" aria-label="Chercher dans les notes" style={{ flex: 1 }} /><button className="btn primary" onClick={fresh}>Nouvelle</button></div>
          {list.map((n) => (
            <button key={n.id} className="term" style={{ textAlign: "left", cursor: "pointer", color: "inherit" }} onClick={() => { setCur(n); setErr(""); }}>
              <b>{n.title}</b><small className="muted">{n.body.slice(0, 90)}</small>
              <div className="row">{n.tags.map((t) => <span key={t} className="chip blue">{t}</span>)}</div>
            </button>
          ))}
          {!list.length && <p className="muted">Aucune note pour l'instant.</p>}
        </section>
        <section className="card stack">
          {cur ? (
            <>
              <label className="field">Titre<input type="text" value={cur.title} onChange={(e) => { setCur({ ...cur, title: e.target.value }); setErr(""); }} /></label>
              <label className="field">Étiquettes (séparées par des virgules)<input type="text" value={cur.tags.join(", ")} onChange={(e) => setCur({ ...cur, tags: e.target.value.split(",").map((s) => s.trim()).filter(Boolean) })} /></label>
              <label className="field">Contenu<textarea style={{ minHeight: 280 }} value={cur.body} onChange={(e) => setCur({ ...cur, body: e.target.value })} /></label>
              {err && <small style={{ color: "var(--red)" }} role="alert">{err}</small>}
              <div className="row sp">
                {app.notes.some((n) => n.id === cur.id) ? <button className="btn danger" onClick={() => { if (confirm("Supprimer cette note ?")) { deleteNote(cur.id); setCur(null); } }}>Supprimer</button> : <span />}
                <div className="row"><button className="btn ghost" onClick={() => setCur(null)}>Fermer</button><button className="btn primary" onClick={save}>Enregistrer</button></div>
              </div>
            </>
          ) : <p className="muted">Choisis une note ou crée-en une. Astuce : écris ce que tu as compris sans regarder le cours, puis compare.</p>}
        </section>
      </div>
    </>
  );
}
export default function Page() { return <Mounted><View /></Mounted>; }

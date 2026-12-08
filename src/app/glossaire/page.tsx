"use client";
import { useMemo, useState, useEffect } from "react";
import Mounted from "@/components/Mounted";
import { GLOSSARY, CAT_LABEL, Cat, Term, explainUrl, videoUrl } from "@/data/glossary";
import { useApp, setMastery } from "@/lib/store";
import { WEEK_BY_N } from "@/data/weeks";
import { weekOf } from "@/lib/plan";
import { today } from "@/lib/dates";

function Flash({ list }: { list: Term[] }) {
  const app = useApp();
  const [i, setI] = useState(0);
  const [open, setOpen] = useState(false);
  const t = list[i % Math.max(list.length, 1)];
  if (!t) return <p className="muted">Rien à réviser avec ces filtres.</p>;
  const go = (m: 0 | 1 | 2) => { setMastery(t.id, m); setOpen(false); setI((x) => x + 1); };
  return (
    <div className="card stack" style={{ maxWidth: 560 }}>
      <div className="row sp"><span className="chip pink">{CAT_LABEL[t.cat]}</span><small className="muted">{(i % list.length) + 1} / {list.length}</small></div>
      <h2 style={{ fontSize: "1.8rem" }}>{t.term}</h2>
      {open ? <p>{t.def}</p> : <button className="btn" onClick={() => setOpen(true)}>Montrer la définition (dis-la d'abord à voix haute)</button>}
      {open && <div className="row"><button className="btn small" onClick={() => go(0)}>Pas acquis</button><button className="btn small pink" onClick={() => go(1)}>En cours</button><button className="btn small primary" onClick={() => go(2)}>Acquis</button></div>}
      <small className="dim">Statut actuel : {["pas acquis", "en cours", "acquis"][app.mastery[t.id] ?? 0]}</small>
    </div>
  );
}

function View() {
  const app = useApp();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<Cat | "all">("all");
  const [st, setSt] = useState<"all" | "0" | "1" | "2">("all");
  const [onlySeen, setOnlySeen] = useState(true);
  const [mode, setMode] = useState<"liste" | "cartes">("liste");
  const cur = weekOf(today()) ?? 1;
  const list = useMemo(() => GLOSSARY.filter((t) => (!onlySeen || t.w <= cur) && (cat === "all" || t.cat === cat) && (st === "all" || String(app.mastery[t.id] ?? 0) === st) && (!q || (t.term + t.def).toLowerCase().includes(q.toLowerCase()))), [q, cat, st, onlySeen, cur, app.mastery]);
  const counts = [0, 1, 2].map((m) => GLOSSARY.filter((t) => (app.mastery[t.id] ?? 0) === m).length);
  useEffect(() => { if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ block: "center" }); }, []);
  return (
    <>
      <div className="page-head"><h1>Glossaire</h1><p>{GLOSSARY.length} mots, introduits au fil des semaines. Ils sont rangés dans l'ordre du parcours : chaque étape s'appuie sur les précédentes. Regarde une vidéo, explique le mot à voix haute, puis note où tu en es.</p></div>
      <div className="row" style={{ marginBottom: 12 }}><span className="chip">{counts[0]} pas acquis</span><span className="chip pink">{counts[1]} en cours</span><span className="chip neon">{counts[2]} acquis</span></div>
      <div className="grid g4" style={{ marginBottom: 12 }}>
        <label className="field">Recherche<input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="ex : cache" /></label>
        <label className="field">Catégorie<select value={cat} onChange={(e) => setCat(e.target.value as Cat | "all")}><option value="all">Toutes</option>{Object.entries(CAT_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
        <label className="field">Statut<select value={st} onChange={(e) => setSt(e.target.value as "all" | "0" | "1" | "2")}><option value="all">Tous</option><option value="0">Pas acquis</option><option value="1">En cours</option><option value="2">Acquis</option></select></label>
        <label className="field">Portée<select value={onlySeen ? "1" : "0"} onChange={(e) => setOnlySeen(e.target.value === "1")}><option value="1">Jusqu'à la semaine en cours</option><option value="0">Tout le glossaire</option></select></label>
      </div>
      <div className="tabs" style={{ marginBottom: 14 }}>
        <button className="tab" aria-pressed={mode === "liste"} onClick={() => setMode("liste")}>Liste</button>
        <button className="tab" aria-pressed={mode === "cartes"} onClick={() => setMode("cartes")}>Cartes</button>
      </div>
      {mode === "cartes" ? <Flash list={list} /> : (
        <div className="stack">
          {[...new Set(list.map((t) => t.w))].sort((a, b) => a - b).map((w) => (
            <section key={w}>
              <h2>Étape semaine {w} · {WEEK_BY_N[w]?.title}</h2>
              <div className="grid g3">
                {list.filter((t) => t.w === w).map((t) => (
                  <div key={t.id} id={t.id} className="term" data-m={app.mastery[t.id] ?? 0}>
                    <div className="row sp"><b>{t.term}</b><span className="chip">{CAT_LABEL[t.cat]}</span></div>
                    <small className="muted">{t.def}</small>
                    <div className="row"><a href={videoUrl(t.term)} target="_blank" rel="noreferrer">▶ Vidéos YouTube</a><a href={explainUrl(t.term)} target="_blank" rel="noreferrer">Article</a></div>
                    <div className="levels" role="group" aria-label={`Ta maîtrise de ${t.term}`}>{["À apprendre", "En cours", "Acquis"].map((l, m) => <button key={l} data-m={m} aria-pressed={(app.mastery[t.id] ?? 0) === m} onClick={() => setMastery(t.id, m as 0 | 1 | 2)}>{l}</button>)}</div>
                  </div>
                ))}
              </div>
            </section>
          ))}
          {!list.length && <p className="muted">Aucun mot avec ces filtres.</p>}
        </div>
      )}
    </>
  );
}
export default function Page() { return <Mounted><View /></Mounted>; }

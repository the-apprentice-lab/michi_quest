"use client";
import { useState } from "react";
import type { Question } from "@/data/quiz";
import { recordQuiz } from "@/lib/store";
import { today } from "@/lib/dates";
import { TERM_BY_ID } from "@/data/glossary";
import Mochi from "./Mochi";

export default function QuizRunner({ questions, kind, week, title, onClose }: { questions: Question[]; kind: "week" | "month" | "surprise" | "free"; week?: number; title: string; onClose?: () => void }) {
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [answers, setAnswers] = useState<{ id: string; ok: boolean }[]>([]);
  const [err, setErr] = useState("");
  const [done, setDone] = useState(false);
  const q = questions[i];

  if (!questions.length) return <div className="card"><p>Aucune question disponible pour l'instant. Demande à Claude de lancer <code>/add-quiz</code> pour remplir la banque.</p></div>;

  const validate = () => {
    if (pick === null) { setErr("Choisis une réponse d'abord."); return; }
    setErr("");
    setAnswers((a) => [...a, { id: q.id, ok: pick === q.a }]);
  };
  const answered = answers.length > i;
  const next = () => {
    if (i + 1 < questions.length) { setI(i + 1); setPick(null); return; }
    const score = answers.filter((a) => a.ok).length;
    recordQuiz({ date: today(), kind, score, total: questions.length, wrong: answers.filter((a) => !a.ok).map((a) => a.id), week }, answers, today());
    setDone(true);
  };

  if (done) {
    const score = answers.filter((a) => a.ok).length;
    const pct = Math.round((score / questions.length) * 100);
    const wrong = questions.filter((qq) => answers.find((a) => a.id === qq.id && !a.ok));
    return (
      <div className="card stack">
        <div className="row"><Mochi size={84} mood={pct >= 70 ? "cheer" : "sleepy"} /><div><h2>{score} / {questions.length} ({pct} %)</h2><p className="muted">{pct >= 80 ? "Solide. Ces notions sont bien en place." : pct >= 50 ? "Correct, il reste des trous à boucher." : "Pas grave : c'est exactement à ça que sert le quiz. Révise les points ci-dessous."}</p></div></div>
        {wrong.length > 0 && (<div className="stack"><h3>À revoir</h3>{wrong.map((w) => (<div key={w.id} className="term"><b>{w.q}</b><span className="muted">Bonne réponse : {w.choices[w.a]}</span><small>{w.why}</small></div>))}</div>)}
        {onClose && <button className="btn primary" onClick={onClose}>Fermer</button>}
      </div>
    );
  }

  return (
    <div className="card stack" aria-live="polite">
      <div className="row sp"><span className="chip pink">{title}</span><span className="chip">{i + 1} / {questions.length}</span></div>
      <div className="bar"><i style={{ width: `${(i / questions.length) * 100}%` }} /></div>
      <h3 style={{ fontSize: "1.2rem" }}>{q.q}</h3>
      <div className="stack">
        {q.choices.map((c, k) => (
          <button key={k} disabled={answered} className={`choice ${answered ? (k === q.a ? "ok" : k === pick ? "ko" : "") : pick === k ? "sel" : ""}`} onClick={() => { setPick(k); setErr(""); }}>{c}</button>
        ))}
      </div>
      {err && <small style={{ color: "var(--red)" }} role="alert">{err}</small>}
      {answered && (<div className="term"><b>{pick === q.a ? "Juste." : "Pas tout à fait."}</b><small>{q.why}</small><div className="row">{q.terms.map((t) => TERM_BY_ID[t] && <span key={t} className="chip blue">{TERM_BY_ID[t].term}</span>)}</div></div>)}
      <div className="row sp">
        {onClose ? <button className="btn ghost small" onClick={onClose}>Quitter</button> : <span />}
        {answered ? <button className="btn primary" onClick={next}>{i + 1 < questions.length ? "Suivante" : "Voir le score"}</button> : <button className="btn primary" onClick={validate}>Valider</button>}
      </div>
    </div>
  );
}

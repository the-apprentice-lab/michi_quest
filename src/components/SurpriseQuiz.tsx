"use client";
import { useEffect, useState } from "react";
import { getState, markSurprise } from "@/lib/store";
import { surpriseQuestion } from "@/lib/quizpick";
import { weekOf } from "@/lib/plan";
import { today } from "@/lib/dates";
import type { Question } from "@/data/quiz";
import QuizRunner from "./QuizRunner";
import Mochi from "./Mochi";

const MIN_GAP = 3 * 3600 * 1000;

// Quiz surprise : jamais annoncé. Une chance sur trois à l'ouverture, au plus toutes les 3 heures.
export default function SurpriseQuiz() {
  const [q, setQ] = useState<Question | null>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const s = getState();
    if (Date.now() - s.lastSurprise < MIN_GAP || Math.random() > 0.34) return;
    const week = weekOf(today()) ?? 1;
    const delay = 25000 + Math.random() * 60000;
    const t = setTimeout(() => {
      const pick = surpriseQuestion(getState(), week);
      if (pick) { setQ(pick); markSurprise(); }
    }, delay);
    return () => clearTimeout(t);
  }, []);
  if (!q) return null;
  if (!open) {
    return (
      <div className="toast card" role="status">
        <div className="row"><Mochi size={56} mood="cheer" /><div><b>Quiz surprise !</b><br /><small className="muted">Une seule question, 20 secondes.</small></div></div>
        <div className="row sp" style={{ marginTop: 8 }}><button className="btn small ghost" onClick={() => setQ(null)}>Plus tard</button><button className="btn small primary" onClick={() => setOpen(true)}>Je tente</button></div>
      </div>
    );
  }
  return (
    <div className="modal-bg" role="dialog" aria-modal="true" aria-label="Quiz surprise">
      <div className="modal"><QuizRunner questions={[q]} kind="surprise" title="Quiz surprise" onClose={() => { setOpen(false); setQ(null); }} /></div>
    </div>
  );
}

"use client";
import { useState } from "react";
import Mounted from "@/components/Mounted";
import QuizRunner from "@/components/QuizRunner";
import { useApp } from "@/lib/store";
import { weeklyQuiz, monthQuiz, weakQuestions, shuffled } from "@/lib/quizpick";
import { QUESTIONS, Question } from "@/data/quiz";
import { weekOf } from "@/lib/plan";
import { today, short } from "@/lib/dates";

type Run = { qs: Question[]; kind: "week" | "month" | "free"; title: string; week?: number };

function View() {
  const app = useApp();
  const wk = Math.min(weekOf(today()) ?? 1, 47);
  const [run, setRun] = useState<Run | null>(null);
  const [key, setKey] = useState(0);
  const start = (r: Run) => { setRun(r); setKey((k) => k + 1); };
  const hist = [...app.quizResults].reverse().slice(0, 12);
  const avg = app.quizResults.length ? Math.round((app.quizResults.reduce((a, r) => a + r.score / r.total, 0) / app.quizResults.length) * 100) : null;
  if (run) return <QuizRunner key={key} questions={run.qs} kind={run.kind} week={run.week} title={run.title} onClose={() => setRun(null)} />;
  return (
    <>
      <div className="page-head"><h1>Quiz</h1><p>Le quiz de la semaine tombe le vendredi, celui du mois clôt chaque phase. Les questions ratées reviennent plus souvent. Il y a aussi des quiz surprise : tu ne sais pas quand.</p></div>
      <div className="grid g3">
        <div className="card"><h3>Quiz de la semaine</h3><p className="muted">8 questions : la semaine {wk} et les points faibles des précédentes.</p><button className="btn primary" onClick={() => start({ qs: weeklyQuiz(app, wk), kind: "week", title: `Semaine ${wk}`, week: wk })}>Lancer</button></div>
        <div className="card"><h3>Quiz du mois</h3><p className="muted">14 questions, plus dures : toute la phase en cours et quelques anciennes.</p><button className="btn pink" onClick={() => start({ qs: monthQuiz(app, wk), kind: "month", title: "Quiz du mois", week: wk })}>Lancer</button></div>
        <div className="card"><h3>Mes points faibles</h3><p className="muted">Les questions déjà ratées, les pires d'abord.</p><button className="btn" onClick={() => start({ qs: weakQuestions(app), kind: "free", title: "Points faibles" })}>Lancer</button></div>
      </div>
      <p className="muted" style={{ marginTop: 12 }}>Banque actuelle : {QUESTIONS.length} questions (semaines 1 à 14). Demande à Claude <code>/add-quiz</code> pour étendre la banque à la semaine suivante.</p>
      <div className="row"><button className="btn small ghost" onClick={() => start({ qs: [...QUESTIONS].sort(() => Math.random() - 0.5).slice(0, 10).map(shuffled), kind: "free", title: "Libre" })}>Dix questions au hasard</button></div>
      <hr className="wave" />
      <h2>Historique {avg !== null && <span className="chip neon">moyenne {avg} %</span>}</h2>
      {hist.length ? (
        <table className="table"><thead><tr><th>Date</th><th>Type</th><th>Score</th><th>Barre</th></tr></thead><tbody>
          {hist.map((r) => (<tr key={r.id}><td>{short(r.date)}</td><td>{{ week: "Semaine", month: "Mois", surprise: "Surprise", free: "Libre" }[r.kind]}</td><td>{r.score}/{r.total}</td><td style={{ width: "40%" }}><div className="bar"><i style={{ width: `${(r.score / r.total) * 100}%` }} /></div></td></tr>))}
        </tbody></table>
      ) : <p className="muted">Aucun quiz passé pour l'instant.</p>}
    </>
  );
}
export default function Page() { return <Mounted><View /></Mounted>; }

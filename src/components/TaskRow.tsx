"use client";
import Link from "next/link";
import type { Task } from "@/lib/plan";
import { useApp, toggleTask, startTimer } from "@/lib/store";
import { RES_BY_ID } from "@/data/resources";
import { TERM_BY_ID } from "@/data/glossary";
import { PROJECT_BY_ID } from "@/data/projects";

const KIND: Record<string, string> = { learn: "Cours", vocab: "Vocabulaire", flash: "Cartes", practice: "Pratique", quiz: "Quiz", monthquiz: "Quiz du mois", project: "Projet", bonus: "Bonus", review: "Révision" };

export default function TaskRow({ task }: { task: Task }) {
  const app = useApp();
  const done = !!app.tasks[task.id];
  const res = task.kind === "learn" || task.kind === "bonus" ? RES_BY_ID[task.ref ?? ""] : undefined;
  const terms = task.kind === "vocab" || task.kind === "flash" ? (task.ref ?? "").split(",").filter(Boolean).map((id) => TERM_BY_ID[id]).filter(Boolean) : [];
  const proj = task.kind === "project" && task.ref ? PROJECT_BY_ID[task.ref] : undefined;
  const start = () => {
    if (res) window.open(res.url, "_blank", "noopener,noreferrer");
    startTimer(res ? `res:${res.id}` : "libre", res ? res.title : task.label, task.minutes);
  };
  return (
    <div className={`task ${done ? "done" : ""}`}>
      <button className="check" role="checkbox" aria-checked={done} aria-label={`${done ? "Décocher" : "Cocher"} : ${task.label}`} onClick={() => toggleTask(task.id)} />
      <div>
        <div className="row"><span className="chip pink">{KIND[task.kind]}</span><span className="chip">{task.minutes} min</span>{task.optional && <span className="chip">facultatif</span>}</div>
        <div className="tl" style={{ marginTop: 4 }}>{res ? <a href={res.url} target="_blank" rel="noreferrer">{res.title}</a> : task.label}</div>
        {res && <small className="muted">{res.provider}{res.note ? ` · ${res.note}` : ""}</small>}
        {proj && <div><small className="muted">{proj.name} · </small><Link href="/kanban">voir le kanban</Link></div>}
        {terms.length > 0 && <div className="row" style={{ marginTop: 6 }}>{terms.map((t) => <Link key={t.id} href={`/glossaire#${t.id}`} className="chip blue">{t.term}</Link>)}</div>}
        {task.kind === "quiz" || task.kind === "monthquiz" ? <div style={{ marginTop: 6 }}><Link className="btn small primary" href="/quiz">Lancer le quiz</Link></div> : null}
      </div>
      {!done && !app.timer ? <button className="btn small primary" onClick={start} title={res ? `Ouvre ${res.provider} et démarre le chronomètre` : "Démarre le chronomètre"}>Commencer</button> : <span />}
    </div>
  );
}

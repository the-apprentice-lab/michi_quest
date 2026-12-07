"use client";
import { useEffect, useState } from "react";
import { useApp, startTimer, stopTimer } from "@/lib/store";
import { RESOURCES } from "@/data/resources";
import { GLOSSARY } from "@/data/glossary";

export const hms = (ms: number) => {
  const s = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s % 60;
  return `${h ? h + ":" : ""}${String(m).padStart(h ? 2 : 1, "0")}:${String(r).padStart(2, "0")}`;
};
export const tagLabel = (tag: string) => {
  if (tag === "libre") return "Libre";
  if (tag.startsWith("res:")) return RESOURCES.find((r) => r.id === tag.slice(4))?.title ?? tag;
  if (tag.startsWith("term:")) return GLOSSARY.find((t) => t.id === tag.slice(5))?.term ?? tag;
  return tag;
};

export default function Timer() {
  const { timer } = useApp();
  const [now, setNow] = useState(0);
  const [tag, setTag] = useState("libre");
  useEffect(() => {
    setNow(Date.now());
    if (!timer) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [timer]);

  if (timer) {
    return (
      <div className="timer run" role="timer" aria-label="Chronomètre de session en cours">
        <span className="pulse" aria-hidden="true" />
        <span className="muted" style={{ maxWidth: 170, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{timer.label}</span>
        <span className="t">{hms(now - timer.start)}</span>
        <button className="btn small primary" onClick={stopTimer}>Stop</button>
      </div>
    );
  }
  return (
    <div className="timer">
      <label className="sr" style={{ position: "absolute", left: -9999 }} htmlFor="timer-tag">Sujet de la session</label>
      <select id="timer-tag" value={tag} onChange={(e) => setTag(e.target.value)} style={{ width: 190, padding: "4px 8px" }}>
        <option value="libre">Session libre</option>
        <optgroup label="Ressources">{RESOURCES.filter((r) => r.hours > 0).map((r) => <option key={r.id} value={`res:${r.id}`}>{r.title}</option>)}</optgroup>
        <optgroup label="Concepts">{GLOSSARY.map((t) => <option key={t.id} value={`term:${t.id}`}>{t.term}</option>)}</optgroup>
      </select>
      <button className="btn small primary" onClick={() => startTimer(tag, tagLabel(tag))}>Démarrer</button>
    </div>
  );
}

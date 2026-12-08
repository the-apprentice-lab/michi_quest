"use client";
import Picker from "./Picker";
import { useEffect, useState } from "react";
import { useApp, stopTimer } from "@/lib/store";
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
        <span className="t">{!timer.goal ? hms(now - timer.start) : now - timer.start < timer.goal * 60000 ? hms(timer.goal * 60000 - (now - timer.start) + 999) : `+${hms(now - timer.start - timer.goal * 60000)}`}</span>
        <button className="btn small primary" onClick={stopTimer}>Stop</button>
      </div>
    );
  }
  return <Picker />;
}

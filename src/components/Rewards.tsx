"use client";
import { useApp } from "@/lib/store";
import { rewards, LEVEL_XP } from "@/lib/rewards";

export default function Rewards() {
  const r = rewards(useApp());
  return (
    <div className="card">
      <div className="row sp"><h3>Récompenses</h3><span className="chip neon">Niveau {r.level} · {r.xp} XP</span></div>
      <div className="bar" style={{ marginBottom: 10 }}><i style={{ width: `${((r.xp % LEVEL_XP) / LEVEL_XP) * 100}%` }} /></div>
      <div className="row">{r.badges.map((b) => <span key={b.days} className={`chip ${b.won ? "neon" : ""}`} style={{ opacity: b.won ? 1 : 0.5 }}>{b.name} · {b.days} j</span>)}</div>
    </div>
  );
}

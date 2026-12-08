"use client";
// Graphiques SVG maison : pas de dépendance, thème cohérent.
export function LineChart({ data, w = 640, h = 220 }: { data: { d: string; planned: number; done: number | null }[]; w?: number; h?: number }) {
  const pad = { l: 38, r: 12, t: 12, b: 24 };
  const maxY = Math.max(1, ...data.map((x) => x.planned));
  const X = (i: number) => pad.l + (i / Math.max(1, data.length - 1)) * (w - pad.l - pad.r);
  const Y = (v: number) => h - pad.b - (v / maxY) * (h - pad.t - pad.b);
  const path = (k: "planned" | "done") => data.map((p, i) => (p[k] === null ? null : `${X(i).toFixed(1)},${Y(p[k] as number).toFixed(1)}`)).filter(Boolean).map((s, i) => (i ? "L" : "M") + s).join(" ");
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => f * maxY);
  const months = data.map((p, i) => ({ p, i })).filter(({ p }) => p.d.endsWith("-01"));
  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label="Courbe d'avancement : heures prévues et heures faites" style={{ width: "100%", height: "auto" }}>
      {ticks.map((t) => (<g key={t}><line x1={pad.l} x2={w - pad.r} y1={Y(t)} y2={Y(t)} stroke="#34296f" strokeDasharray="3 5" /><text x={pad.l - 6} y={Y(t) + 4} textAnchor="end" fontSize="10" fill="#7f74b8">{Math.round(t)}h</text></g>))}
      {months.map(({ p, i }) => (<text key={p.d} x={X(i)} y={h - 6} fontSize="10" fill="#7f74b8" textAnchor="middle">{p.d.slice(5, 7)}/{p.d.slice(2, 4)}</text>))}
      <path d={path("planned")} fill="none" stroke="#a07bff" strokeWidth="2" strokeDasharray="5 4" />
      <path d={path("done")} fill="none" stroke="#e9ff3d" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function ChartLegend() {
  return (
    <div className="row legend">
      <span><i className="line done" />Trait jaune plein : heures que tu as faites (cumul)</span>
      <span><i className="line plan" />Pointillés violets : heures prévues par le plan (cumul)</span>
    </div>
  );
}

export function Bars({ items, unit = "min", color = "#ff6fb7" }: { items: { label: string; value: number }[]; unit?: string; color?: string }) {
  const max = Math.max(1, ...items.map((i) => i.value));
  if (!items.length) return <p className="muted">Pas encore de données. Démarre le chronomètre sur une ressource ou un concept.</p>;
  return (
    <div className="stack" role="list">
      {items.map((i) => (
        <div key={i.label} role="listitem" style={{ display: "grid", gridTemplateColumns: "minmax(110px, 190px) 1fr 64px", gap: 10, alignItems: "center" }}>
          <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontWeight: 700 }} title={i.label}>{i.label}</span>
          <div className="bar"><i style={{ width: `${(i.value / max) * 100}%`, background: color }} /></div>
          <small className="muted" style={{ textAlign: "right" }}>{Math.round(i.value)} {unit}</small>
        </div>
      ))}
    </div>
  );
}

export function Ring({ pct, size = 110, label }: { pct: number; size?: number; label?: string }) {
  const r = size / 2 - 9, c = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`${pct} %`}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#34296f" strokeWidth="9" />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#e9ff3d" strokeWidth="9" strokeLinecap="round" strokeDasharray={`${(c * Math.min(100, pct)) / 100} ${c}`} transform={`rotate(-90 ${size / 2} ${size / 2})`} style={{ transition: "stroke-dasharray 0.8s" }} />
      <text x="50%" y="50%" textAnchor="middle" dominantBaseline="central" fill="#f6f0ff" fontFamily="var(--title)" fontWeight="800" fontSize={size / 4.2}>{pct}%</text>
      {label && <text x="50%" y={size / 2 + size / 4} textAnchor="middle" fill="#b3a8e0" fontSize="10">{label}</text>}
    </svg>
  );
}

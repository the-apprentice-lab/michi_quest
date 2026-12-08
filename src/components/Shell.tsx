"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, ReactNode } from "react";
import { useApp, noteVisit, setSakura } from "@/lib/store";
import { diffDays } from "@/lib/dates";
import { useToday } from "@/lib/useToday";
import { CONFIG } from "@/data/config";
import Timer from "./Timer";
import Sakura from "./Sakura";
import SurpriseQuiz from "./SurpriseQuiz";
import { startSync, syncConfigured, useSyncInfo } from "@/lib/sync";

const NAV = [
  { href: "/", k: "今", t: "Jour" },
  { href: "/parcours", k: "道", t: "Parcours" },
  { href: "/projets", k: "作", t: "Projets" },
  { href: "/glossaire", k: "語", t: "Mots" },
  { href: "/quiz", k: "試", t: "Quiz" },
  { href: "/kanban", k: "板", t: "Kanban" },
  { href: "/stats", k: "計", t: "Stats" },
  { href: "/certifs", k: "証", t: "Certifs" },
  { href: "/sites", k: "遊", t: "Sites" },
  { href: "/compte", k: "雲", t: "Compte" },
];

export default function Shell({ children }: { children: ReactNode }) {
  const path = usePathname();
  const app = useApp();
  const day = useToday();
  useEffect(() => noteVisit(day), [day]);
  useEffect(() => startSync(), []);
  const sync = useSyncInfo();
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const left = ready ? diffDays(day, CONFIG.majorCertTarget) : null;
  return (
    <div className="shell">
      <Sakura />
      <nav className="nav" aria-label="Navigation principale">
        <div className="brand"><span className="kanji">{CONFIG.kanji}</span><b>MICHI QUEST</b></div>
        {NAV.map((n) => (
          <Link key={n.href} href={n.href} aria-current={(n.href === "/" ? path === "/" : path.startsWith(n.href)) ? "page" : undefined}>
            <span className="kanji" aria-hidden="true">{n.k}</span>{n.t}
          </Link>
        ))}
      </nav>
      <div className="main">
        <header className="topbar">
          <span className="chip neon" title={`Objectif : ${CONFIG.majorCertTarget}`}>{left === null ? "…" : `J${left >= 0 ? "-" : "+"}${Math.abs(left)} avant la cible d'octobre`}</span>
          <Link href="/compte" className={`chip ${sync.status === "ok" ? "green" : sync.status === "error" ? "pink" : ""}`} style={{ textDecoration: "none" }}>
            {!syncConfigured ? "local seulement" : sync.status === "ok" ? "sauvegardé" : sync.status === "syncing" ? "synchro…" : sync.status === "error" ? "erreur de synchro" : "non connectée"}
          </Link>
          <button className="btn small ghost" aria-pressed={app.sakura} onClick={() => setSakura(!app.sakura)}>{app.sakura ? "🌸 Couper les pétales" : "🌸 Remettre les pétales"}</button>
          <Timer />
        </header>
        {children}
      </div>
      {app.v && <SurpriseQuiz />}
    </div>
  );
}

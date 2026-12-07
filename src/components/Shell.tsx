"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, ReactNode } from "react";
import { useApp, noteVisit } from "@/lib/store";
import { today, diffDays } from "@/lib/dates";
import { CONFIG } from "@/data/config";
import Timer from "./Timer";
import Sakura from "./Sakura";
import SurpriseQuiz from "./SurpriseQuiz";
import { startSync, syncConfigured, useSyncInfo } from "@/lib/sync";

const NAV = [
  { href: "/", k: "今", t: "Jour" },
  { href: "/parcours", k: "道", t: "Parcours" },
  { href: "/glossaire", k: "語", t: "Mots" },
  { href: "/quiz", k: "試", t: "Quiz" },
  { href: "/kanban", k: "板", t: "Kanban" },
  { href: "/notes", k: "帳", t: "Notes" },
  { href: "/stats", k: "計", t: "Stats" },
  { href: "/certifs", k: "証", t: "Certifs" },
  { href: "/sites", k: "遊", t: "Sites" },
  { href: "/compte", k: "雲", t: "Compte" },
];

export default function Shell({ children }: { children: ReactNode }) {
  const path = usePathname();
  const app = useApp();
  useEffect(() => noteVisit(today()), []);
  useEffect(() => startSync(), []);
  const sync = useSyncInfo();
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => setLeft(diffDays(today(), CONFIG.majorCertTarget)), []);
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
          <Timer />
        </header>
        {children}
      </div>
      {app.v && <SurpriseQuiz />}
    </div>
  );
}

"use client";
import { useSyncExternalStore } from "react";
import type { Pause } from "./plan";
import { BACKLOG } from "@/data/backlog";

export type Mastery = 0 | 1 | 2;
export type ResStatus = "todo" | "doing" | "done";
export type Col = "backlog" | "todo" | "doing" | "review" | "done";

export type Session = { id: string; start: number; end: number; tag: string; label: string };
export type QuizResult = { id: string; date: string; kind: "week" | "month" | "surprise" | "free"; score: number; total: number; wrong: string[]; week?: number };
export type Card = { id: string; project: string; title: string; note: string; col: Col; sprint: number; created: string; done?: string; epic?: string; tags?: string[] };
export type Note = { id: string; title: string; body: string; tags: string[]; updated: number };
export type Deadline = { id: string; label: string; date: string };

export type State = {
  v: 1;
  updatedAt: number;
  tasks: Record<string, boolean>;
  sessions: Session[];
  timer: { start: number; tag: string; label: string; goal?: number } | null;
  mastery: Record<string, Mastery>;
  res: Record<string, ResStatus>;
  quizResults: QuizResult[];
  qStats: Record<string, { ok: number; ko: number; last: string }>;
  visits: string[];
  cards: Card[];
  sprints: Record<string, number>;
  notes: Note[];
  rest: string[];
  certDone: Record<string, boolean>;
  deadlines: Deadline[];
  lastSurprise: number;
  sakura: boolean;
  seedV: number;
  pauses: Pause[];
  projectInfo: Record<string, ProjectInfo>;
};

export type ProjectInfo = { start?: string; end?: string; description?: string; stack?: string; archi?: string; repo?: string };

const seed = (id: string, project: string, title: string, col: Col, sprint: number, note = ""): Card => ({ id, project, title, note, col, sprint, created: "2026-12-07" });
const SEED_V = 2;
const SEED_CARDS: Card[] = [
  ...BACKLOG.map((b) => ({ id: b.id, project: b.project, title: b.title, note: "", col: "todo" as Col, sprint: b.sprint, epic: b.epic, tags: b.tags, created: "2026-12-08" })),
  seed("s1", "michi", "Pousser le repo sur GitHub et déployer sur Vercel", "todo", 1, "Voir README, section Déploiement."),
  seed("s2", "michi", "Lire le code de src/lib/plan.ts et expliquer à voix haute comment le plan du jour est calculé", "todo", 1, "Objectif : comprendre ce que Claude a écrit."),
  seed("s3", "michi", "Créer le projet Supabase, lancer supabase/schema.sql, mettre les 2 variables sur Vercel, se connecter dans Compte", "todo", 1, "Pas à pas dans le README, section Sauvegarde en ligne."),
  seed("s4", "michi", "Étendre la banque de quiz aux semaines 15 à 22 (/add-quiz)", "backlog", 0),
  seed("s5", "michi", "Serveur MCP pour déplacer une carte depuis Claude", "backlog", 0, "Petit projet 5, semaines 24-25."),
  seed("s6", "kawaraban", "Vérifier chaque flux RSS et retirer ceux qui échouent", "todo", 1),
  seed("s7", "kawaraban", "Générer le premier digest du matin avec /digest", "todo", 1),
  seed("s8", "kawaraban", "Ajouter 5 sources de veille françaises", "backlog", 0),
  seed("s9", "kawaraban", "Version vidéo du digest (Hyperframes)", "backlog", 0, "À étudier : coût, format, temps de rendu."),
];

export const initial: State = {
  v: 1,
  updatedAt: 0,
  tasks: {},
  sessions: [],
  timer: null,
  mastery: {},
  res: {},
  quizResults: [],
  qStats: {},
  visits: [],
  cards: SEED_CARDS,
  sprints: {},
  notes: [],
  rest: [],
  certDone: {},
  deadlines: [],
  lastSurprise: 0,
  sakura: true,
  seedV: SEED_V,
  pauses: [],
  projectInfo: {},
};

const migrate = (raw: Partial<State>): State => {
  const s: State = { ...initial, ...raw };
  if ((raw.seedV ?? 0) >= SEED_V) return s;
  const have = new Set(s.cards.map((c) => c.id));
  return { ...s, seedV: SEED_V, cards: [...s.cards, ...SEED_CARDS.filter((c) => !have.has(c.id))] };
};

const KEY = "michi.v1";
let state: State = initial;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) state = migrate(JSON.parse(raw));
  } catch {
    /* stockage illisible : on repart de zéro sans planter */
  }
  window.addEventListener("storage", (e) => {
    if (e.key !== KEY || !e.newValue) return;
    try {
      state = migrate(JSON.parse(e.newValue));
      listeners.forEach((l) => l());
    } catch {
      /* ignore */
    }
  });
}

export const getState = () => {
  load();
  return state;
};

function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {}
  listeners.forEach((l) => l());
}

export function update(fn: (s: State) => State) {
  load();
  state = { ...fn(state), updatedAt: Date.now() };
  persist();
}

export const replaceAll = (s: State) => update(() => ({ ...initial, ...s }));
export const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};
export function adoptRemote(s: State) {
  load();
  state = migrate(s);
  persist();
}
export const useApp = (): State => useSyncExternalStore(subscribe, getState, () => initial);

export const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
export const toggleTask = (id: string) => update((s) => ({ ...s, tasks: { ...s.tasks, [id]: !s.tasks[id] } }));
export const setMastery = (id: string, m: Mastery) => update((s) => ({ ...s, mastery: { ...s.mastery, [id]: m } }));
export const cycleMastery = (id: string) => update((s) => ({ ...s, mastery: { ...s.mastery, [id]: (((s.mastery[id] ?? 0) + 1) % 3) as Mastery } }));
export const setRes = (id: string, st: ResStatus) => update((s) => ({ ...s, res: { ...s.res, [id]: st } }));
export function noteVisit(d: string) {
  load();
  if (state.visits.includes(d)) return;
  state = { ...state, visits: [...state.visits, d] };
  persist();
}

export const startTimer = (tag: string, label: string, goal?: number) => update((s) => (s.timer ? s : { ...s, timer: { start: Date.now(), tag, label, ...(goal ? { goal } : {}) } }));
export const stopTimer = () =>
  update((s) => {
    if (!s.timer) return s;
    const end = Date.now();
    if (end - s.timer.start < 15000) return { ...s, timer: null };
    return { ...s, timer: null, sessions: [...s.sessions, { id: uid(), start: s.timer.start, end, tag: s.timer.tag, label: s.timer.label }] };
  });
export const addManualSession = (tag: string, label: string, minutes: number, date: string) =>
  update((s) => {
    const end = new Date(date + "T12:00:00").getTime();
    return { ...s, sessions: [...s.sessions, { id: uid(), start: end - minutes * 60000, end, tag, label }] };
  });
export const removeSession = (id: string) => update((s) => ({ ...s, sessions: s.sessions.filter((x) => x.id !== id) }));

export function recordQuiz(r: Omit<QuizResult, "id">, answers: { id: string; ok: boolean }[], day: string) {
  update((s) => {
    const qStats = { ...s.qStats };
    for (const a of answers) {
      const cur = qStats[a.id] ?? { ok: 0, ko: 0, last: day };
      qStats[a.id] = { ok: cur.ok + (a.ok ? 1 : 0), ko: cur.ko + (a.ok ? 0 : 1), last: day };
    }
    return { ...s, qStats, quizResults: [...s.quizResults, { ...r, id: uid() }] };
  });
}

export const addCard = (c: Omit<Card, "id" | "created">, day: string) => update((s) => ({ ...s, cards: [...s.cards, { ...c, id: uid(), created: day }] }));
export const patchCard = (id: string, p: Partial<Card>) => update((s) => ({ ...s, cards: s.cards.map((c) => (c.id === id ? { ...c, ...p } : c)) }));
export const deleteCard = (id: string) => update((s) => ({ ...s, cards: s.cards.filter((c) => c.id !== id) }));
export const setSprint = (project: string, n: number) => update((s) => ({ ...s, sprints: { ...s.sprints, [project]: Math.max(1, n) } }));

export const patchProject = (id: string, p: ProjectInfo) => update((s) => ({ ...s, projectInfo: { ...s.projectInfo, [id]: { ...s.projectInfo[id], ...p } } }));
export const setPause = (from: number, day: Pause["day"]) => update((s) => ({ ...s, pauses: [...s.pauses.filter((p) => p.from < from), { from, day }] }));
export const toggleRest = (d: string) => update((s) => ({ ...s, rest: s.rest.includes(d) ? s.rest.filter((x) => x !== d) : [...s.rest, d] }));
export const toggleCert = (id: string) => update((s) => ({ ...s, certDone: { ...s.certDone, [id]: !s.certDone[id] } }));
export const addDeadline = (label: string, date: string) => update((s) => ({ ...s, deadlines: [...s.deadlines, { id: uid(), label, date }] }));
export const deleteDeadline = (id: string) => update((s) => ({ ...s, deadlines: s.deadlines.filter((d) => d.id !== id) }));
export const setSakura = (on: boolean) => update((s) => ({ ...s, sakura: on }));
export const markSurprise = () => update((s) => ({ ...s, lastSurprise: Date.now() }));

import { QUESTIONS, Question } from "@/data/quiz";
import { PHASES } from "@/data/config";
import type { State } from "./store";

const weak = (s: State, q: Question) => {
  const st = s.qStats[q.id];
  if (!st) return 0.5; // jamais vue : priorité moyenne
  return st.ko / Math.max(1, st.ok + st.ko);
};
const shuffle = <T,>(a: T[]) => {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
};
// Mélange les choix tout en gardant la bonne réponse suivie.
export const shuffled = (q: Question): Question => {
  const idx = shuffle(q.choices.map((_, i) => i));
  return { ...q, choices: idx.map((i) => q.choices[i]), a: idx.indexOf(q.a) };
};

export function weeklyQuiz(s: State, week: number, n = 8): Question[] {
  const pool = QUESTIONS.filter((q) => q.w <= week);
  const thisWeek = pool.filter((q) => q.w === week);
  const rest = pool.filter((q) => q.w < week).sort((a, b) => weak(s, b) - weak(s, a));
  const picked = [...shuffle(thisWeek), ...rest.slice(0, Math.max(0, n - thisWeek.length))].slice(0, n);
  return shuffle(picked).map(shuffled);
}

export function monthQuiz(s: State, week: number, n = 14): Question[] {
  const ph = PHASES.find((p) => week >= p.from && week <= p.to);
  const from = ph ? ph.from : 1;
  const inPhase = QUESTIONS.filter((q) => q.w >= from && q.w <= week);
  const older = QUESTIONS.filter((q) => q.w < from).sort((a, b) => weak(s, b) - weak(s, a)).slice(0, 4);
  const pool = [...inPhase.sort((a, b) => weak(s, b) - weak(s, a)), ...older];
  return shuffle(pool.slice(0, n)).map(shuffled);
}

export function surpriseQuestion(s: State, week: number): Question | null {
  const pool = QUESTIONS.filter((q) => q.w <= Math.max(week, 1));
  if (!pool.length) return null;
  const scored = pool.map((q) => ({ q, score: weak(s, q) + Math.random() * 0.6 }));
  scored.sort((a, b) => b.score - a.score);
  return shuffled(scored[0].q);
}

export function weakQuestions(s: State, n = 10): Question[] {
  return QUESTIONS.filter((q) => (s.qStats[q.id]?.ko ?? 0) > 0)
    .sort((a, b) => weak(s, b) - weak(s, a))
    .slice(0, n)
    .map(shuffled);
}

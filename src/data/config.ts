export const CONFIG = {
  appName: "Michi Quest",
  kanji: "道",
  tagline: "Le chemin vers l'IA, une session à la fois",
  start: "2026-12-14", // lundi de départ
  planEnd: "2027-10-31",
  majorCertTarget: "2027-10-15",
  dailyMinutes: 90,
  // Jours sans session (voyage, vacances). Bornes incluses.
  restRanges: [{ from: "2026-12-21", to: "2026-12-29", label: "Pause voyage" }],
  // Jours fixes de la semaine (0 = dimanche)
  restWeekdays: [0],
} as const;

export type Phase = {
  id: string;
  n: number;
  title: string;
  short: string;
  color: string;
  from: number; // semaine de début
  to: number; // semaine de fin
  goal: string;
};

export const PHASES: Phase[] = [
  { id: "p1", n: 1, title: "Fondations dev et IA", short: "Fondations", color: "#ff7ac6", from: 1, to: 8, goal: "Python depuis zéro, terminal, Git, CI/CD de base, premier contact structuré avec Claude et ses outils." },
  { id: "p2", n: 2, title: "Comprendre les LLM", short: "LLM", color: "#a78bfa", from: 9, to: 14, goal: "Savoir expliquer comment un modèle génère une réponse, pourquoi les GPU, local contre API, open weights." },
  { id: "p3", n: 3, title: "Construire avec l'API", short: "API et RAG", color: "#60a5fa", from: 15, to: 22, goal: "Appeler un modèle proprement, tool use, sorties structurées, RAG, embeddings, bases de données, évaluations." },
  { id: "p4", n: 4, title: "Agents, MCP et skills", short: "Agents", color: "#e6ff3d", from: 23, to: 30, goal: "Concevoir des agents fiables, maîtriser MCP, skills, sous-agents, contexte et coût en tokens." },
  { id: "p5", n: 5, title: "Infra et architecture", short: "Infra", color: "#34d399", from: 31, to: 38, goal: "Docker, Kubernetes, Argo CD, observabilité, files de messages, bases de données à l'échelle, design de systèmes." },
  { id: "p6", n: 6, title: "FDE et transformation d'équipe", short: "FDE", color: "#fb923c", from: 39, to: 44, goal: "Cadrer un besoin, mesurer, former, déployer l'IA dans une équipe, parler au client." },
  { id: "p7", n: 7, title: "Sprint final et portfolio", short: "Final", color: "#f472b6", from: 45, to: 47, goal: "Finir le projet phare, passer les certifications, CV, LinkedIn, entretiens blancs." },
];

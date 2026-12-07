export type Project = {
  id: string;
  name: string;
  kind: "plateforme" | "petit" | "phare";
  weeks: [number, number];
  pitch: string;
  skills: string[];
  done: string; // critère de fin
};

export const PROJECTS: Project[] = [
  { id: "michi", name: "Michi Quest (cette plateforme)", kind: "plateforme", weeks: [1, 44], pitch: "Ton cockpit d'apprentissage. Tu le fais évoluer par sprints : Supabase, serveur MCP, nouveaux quiz.", skills: ["TypeScript", "Next.js", "Supabase", "CI/CD"], done: "Sync Supabase, quiz alimentés chaque semaine, serveur MCP branché." },
  { id: "kawaraban", name: "Kawaraban (veille)", kind: "plateforme", weeks: [1, 44], pitch: "Agrégateur de veille tech, digest du matin, podcast navigateur.", skills: ["RSS", "GitHub Actions", "TTS", "Vercel"], done: "Collecte horaire stable, digest quotidien, au moins 20 sources saines." },
  { id: "p-cli-notes", name: "CLI de notes en Python", kind: "petit", weeks: [4, 6], pitch: "Ajouter, lister, chercher des notes. Premier vrai code Python, avec tests et CI.", skills: ["Python", "pytest", "Make", "GitHub Actions"], done: "Tests verts en CI, README avec capture." },
  { id: "p-tokenizer", name: "Explorateur de tokens", kind: "petit", weeks: [10, 11], pitch: "Colle un texte, vois les tokens, le nombre et le coût estimé.", skills: ["Tokenisation", "TypeScript"], done: "Déployé, 3 langues comparées dans le README." },
  { id: "p-local-vs-api", name: "Local contre API", kind: "petit", weeks: [13, 14], pitch: "10 questions, un modèle local, un modèle API : vitesse, coût, qualité.", skills: ["Ollama", "Mesure", "Python"], done: "Tableau de résultats et une conclusion honnête." },
  { id: "p-mini-rag", name: "Mini RAG sur tes notes", kind: "petit", weeks: [18, 21], pitch: "Poser des questions à tes propres notes, réponses citées, avec évaluation.", skills: ["Embeddings", "pgvector", "Évaluation"], done: "20 questions de test, score avant/après reclassement." },
  { id: "p-mcp-michi", name: "Serveur MCP pour Michi Quest", kind: "petit", weeks: [24, 25], pitch: "Parler à Claude pour déplacer une carte du kanban ou lire ta progression.", skills: ["MCP", "Python ou TypeScript"], done: "Utilisable depuis Claude Code, avec confirmation sur les écritures." },
  { id: "p-evalbox", name: "Evalbox : comparer des modèles", kind: "petit", weeks: [29, 30], pitch: "Mêmes tâches de code sur plusieurs modèles, notes automatiques, rapport public.", skills: ["Évaluations", "Python", "Sécurité LLM"], done: "Rapport publié avec méthode et limites." },
  { id: "p-pipeline", name: "Pipeline CI/CD avec Argo CD", kind: "petit", weeks: [31, 34], pitch: "De git push à un déploiement GitOps sur un cluster kind.", skills: ["Docker", "Kubernetes", "Argo CD", "Terraform"], done: "Schéma d'architecture et démo en 3 minutes." },
  { id: "p-observability", name: "Observabilité et files", kind: "petit", weeks: [35, 38], pitch: "Journaux, métriques, traces et file de messages sur Kawaraban.", skills: ["Observabilité", "SLO", "Files"], done: "Tableau de bord, un post-mortem écrit." },
  { id: "p-kaizen", name: "Kaizen Kit (projet phare 1)", kind: "phare", weeks: [39, 47], pitch: "Boîte à outils de FDE : interviewer une équipe, cartographier ses tâches, scorer le potentiel d'automatisation, lancer un pilote évalué.", skills: ["Produit", "Agents", "Évaluation", "Conseil"], done: "Utilisé sur un vrai cas (non confidentiel), démo vidéo, playbook publié." },
  { id: "p-flagship", name: "Projet phare 2 (à choisir en semaine 20)", kind: "phare", weeks: [45, 47], pitch: "Candidat : Evalbox poussé en produit (rapports publics, comparatif régulier de modèles). Ou une idée venue de l'alternance.", skills: ["Au choix"], done: "Défini ensemble en semaine 20." },
];

export const PROJECT_BY_ID: Record<string, Project> = Object.fromEntries(PROJECTS.map((p) => [p.id, p]));

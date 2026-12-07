import { CONFIG, PHASES } from "./config";

export type Week = {
  n: number;
  phase: string;
  title: string;
  goal: string;
  main: string[]; // ressources principales (lun à jeu)
  extra: string[]; // bonus (week-end, vendredi)
  practice: string; // exercice du jeudi
  project?: string; // id de projet actif
  rest?: boolean;
};

const W = (n: number, title: string, goal: string, main: string[], extra: string[], practice: string, project?: string): Week => ({
  n,
  phase: PHASES.find((p) => n >= p.from && n <= p.to)!.id,
  title,
  goal,
  main,
  extra,
  practice,
  project,
});

export const WEEKS: Week[] = [
  // PHASE 1 : fondations
  W(1, "Prendre la main", "Poser l'environnement, voir ce qu'est un LLM et comment parler à Claude.", ["claude101", "ai-fluency"], ["rm-ai-eng", "aiatlas"], "Installer le poste (terminal, Python, Node, Git), pousser le repo michi sur GitHub, déployer sur Vercel.", "michi"),
  { n: 2, phase: "p1", title: "Pause voyage", goal: "Reposer la tête. Si l'envie y est : un podcast ou une vidéo 3Blue1Brown dans l'avion, sans pression.", main: [], extra: ["3b1b"], practice: "Aucune session obligatoire.", rest: true },
  W(3, "Python depuis zéro, partie 1", "Variables, types, conditions, fonctions. Écrire du Python sans copier-coller.", ["cs50p", "rm-python"], ["cssbattle"], "Refaire à la main 5 exercices CS50P sans l'aide de Claude, puis les comparer à sa version.", "michi"),
  W(4, "Python, partie 2 : boucles, exceptions, modules", "Lire une trace d'erreur, gérer les exceptions, utiliser des bibliothèques.", ["cs50p", "atbs"], ["ts-handbook"], "Petit projet 1 : une CLI de notes en Python (ajouter, lister, chercher).", "p-cli-notes"),
  W(5, "Terminal, Git et Makefile", "Se déplacer au clavier, enchaîner des commandes, versionner proprement.", ["missing", "rm-linux", "rm-git", "make"], ["cssbattle"], "Écrire un Makefile pour la CLI de notes : install, test, lint, run.", "p-cli-notes"),
  W(6, "Python, partie 3 : fichiers, tests, HTTP", "Écrire des tests, appeler une API, lire du JSON.", ["cs50p", "gh-actions"], ["atbs"], "Ajouter pytest et une GitHub Action à la CLI de notes. Premier job CI vert.", "p-cli-notes"),
  W(7, "Claude Code en pratique", "Utiliser Claude Code sans le subir : contexte, permissions, plan, relecture.", ["cc101", "cc-action", "cc-docs"], ["nextjs-learn"], "Faire ajouter une fonctionnalité à la CLI avec Claude Code, relire chaque diff, noter ce qui a dérapé.", "michi"),
  W(8, "Bilan phase 1 et AI Fluency", "Consolider : quiz du mois, premiers certificats, premier vrai bilan de temps.", ["ai-fluency", "ai-limits"], ["aiatlas", "nextjs-learn"], "Revue du kanban, rétrospective, ajuster le rythme de la phase 2.", "michi"),

  // PHASE 2 : comprendre les LLM
  W(9, "Apprentissage automatique : le vocabulaire", "Paramètres, perte, entraînement, surapprentissage, sans maths lourdes.", ["ml-crash", "3b1b"], ["hf-llm"], "Entraîner un petit modèle de classification dans un notebook et lire la courbe d'erreur."),
  W(10, "Tokens et tokenisation", "Comprendre pourquoi un modèle voit des morceaux de mots et ce que ça coûte.", ["karpathy-zero", "hf-llm"], ["cssbattle"], "Petit projet 2 : un explorateur de tokens (texte en entrée, tokens et coût estimé en sortie).", "p-tokenizer"),
  W(11, "Attention et transformers", "Savoir expliquer à voix haute comment un transformer choisit le mot suivant.", ["3b1b", "hf-llm", "karpathy-zero"], ["aiatlas"], "Expliquer l'attention en 5 minutes à voix haute, enregistré. Le réécouter, corriger.", "p-tokenizer"),
  W(12, "Entraînement, fine-tuning, RLHF, distillation", "Qui fait quoi : pré-entraînement, ajustement, alignement. Pourquoi les modèles coûtent autant.", ["hf-llm", "ml-crash"], ["vue-tuto"], "Écrire une fiche d'une page : de quoi est fait un modèle open weight et ce qui manque pour le reproduire."),
  W(13, "Local contre cloud : GPU, VRAM, quantification", "Décider quand tourner en local, quand payer une API, pourquoi les GPU existent.", ["ollama", "hf-llm"], ["rm-ai-eng"], "Petit projet 3 : même 10 questions posées à un modèle local et à l'API, comparer vitesse, coût, qualité.", "p-local-vs-api"),
  W(14, "Bilan phase 2", "Échantillonnage, température, fenêtre de contexte. Quiz du mois, rattrapage des trous.", ["ai-limits", "hf-llm"], ["aiatlas"], "Rétrospective : liste des 10 notions encore floues, chacune reçoit une session de rattrapage.", "p-local-vs-api"),

  // PHASE 3 : construire avec l'API
  W(15, "API Claude 1 : messages, system prompt, streaming", "Faire un premier appel propre, gérer les erreurs et les limites de débit.", ["claude-api", "prompt-docs"], ["cssbattle"], "Écrire un client Python minimal : retries, backoff, timeout, journalisation."),
  W(16, "API Claude 2 : prompts et évaluations", "Écrire des prompts testables, mesurer avant d'améliorer.", ["claude-api", "anthropic-gh", "rm-prompt"], ["dl-short"], "Monter un jeu de 20 cas d'évaluation et un script qui note les réponses."),
  W(17, "Tool use et sorties structurées", "Laisser le modèle appeler des fonctions sans perdre le contrôle.", ["claude-api", "building-agents"], ["ts-handbook"], "Donner trois outils à un script (météo factice, calcul, recherche dans un fichier) et les tester."),
  W(18, "Embeddings et premier RAG", "Découper, vectoriser, retrouver, répondre avec sources.", ["ctx-retrieval", "hf-llm", "dl-short"], ["pgvector"], "Petit projet 4 : mini RAG sur tes propres notes, réponses avec citations.", "p-mini-rag"),
  W(19, "Bases de données 1 : SQL et relationnel", "Tables, jointures, index, plans de requête.", ["sqlbolt", "rm-sql"], ["rm-backend"], "Modéliser les notes et le suivi de Michi Quest en tables, écrire 5 requêtes utiles.", "p-mini-rag"),
  W(20, "Bases de données 2 : Supabase, Prisma, GraphQL, vectoriel", "Choisir l'outil selon le besoin et savoir quand un index vectoriel s'impose.", ["supabase", "prisma", "graphql", "pgvector"], ["rm-api"], "Brancher Michi Quest sur Supabase (auth + table de progression). Décider du gros projet phare.", "michi"),
  W(21, "RAG avancé", "Recherche hybride, reclassement, contexte enrichi, évaluer un RAG.", ["ctx-retrieval", "dl-short", "anthropic-gh"], ["cssbattle"], "Mesurer le mini RAG avant et après reclassement sur 20 questions.", "p-mini-rag"),
  W(22, "Bilan phase 3 et préparation Google GenAI Leader", "Quiz du mois, préparer le premier examen reconnu.", ["gcp-genai-leader", "skillsboost"], ["google-learning"], "Examen blanc Google GenAI Leader, corriger les domaines faibles.", "michi"),

  // PHASE 4 : agents, MCP, skills
  W(23, "Agents : la boucle et les patrons", "Workflow contre agent, quand l'autonomie est un risque.", ["building-agents", "rm-agents", "hf-agents"], ["owasp-llm"], "Dessiner la boucle d'un agent sur papier, puis la coder en 60 lignes sans framework."),
  W(24, "MCP : les bases", "Outils, ressources, prompts. Écrire un serveur et un client.", ["mcp-intro", "mcp-docs"], ["cssbattle"], "Petit projet 5 : un serveur MCP qui expose tes notes Michi Quest à Claude.", "p-mcp-michi"),
  W(25, "MCP avancé", "Transports, notifications, échantillonnage, déploiement.", ["mcp-adv", "mcp-docs"], ["nextjs-learn"], "Ajouter à ton serveur MCP un outil qui modifie le kanban, avec confirmation.", "p-mcp-michi"),
  W(26, "Skills et espace de travail", "Un dossier .claude bien rangé vaut mieux que dix agents. CLAUDE.md, skills, permissions.", ["skills", "cc-docs"], ["rm-prompt"], "Refaire le .claude de Michi Quest : 3 skills utiles, 1 supprimée parce qu'inutile.", "michi"),
  W(27, "Sous-agents et multi-agents", "Déléguer, isoler le contexte, éviter les coûts inutiles.", ["subagents", "hf-agents"], ["building-agents"], "Faire relire un diff par un sous-agent de revue, comparer avec une relecture seule."),
  W(28, "Tokens, coûts et cache de prompt", "Mesurer ce qu'un agent consomme et réduire sans perdre en qualité.", ["claude-api", "cc-docs"], ["cssbattle"], "Instrumenter un script : tokens par appel, coût par tâche, effet du cache."),
  W(29, "Comparer les modèles et les agents", "Claude, Grok, DeepSeek, Codex, Gemini : quoi pour quoi, comment trancher avec des tests.", ["claude-gcp", "dl-short"], ["rm-ai-eng"], "Petit projet 6 : harnais qui lance les mêmes 15 tâches de code sur 3 modèles et note les résultats.", "p-evalbox"),
  W(30, "Sécurité des applications LLM et bilan phase 4", "Injection de prompt, fuite de données, permissions. Quiz du mois.", ["owasp-llm", "ai-builders"], ["claude-cert-faq"], "Attaquer ton propre agent avec 10 injections, corriger les trous.", "p-evalbox"),

  // PHASE 5 : infra et architecture
  W(31, "Docker et conteneurs", "Images, couches, réseau, volumes, Podman contre Docker.", ["docker-start", "rm-docker"], ["cssbattle"], "Conteneuriser Kawaraban et Michi Quest avec un build multi-étapes.", "p-pipeline"),
  W(32, "Kubernetes", "Pods, déploiements, services, sondes, mise à l'échelle.", ["k8s-basics", "rm-k8s"], ["rm-devops"], "Lancer un cluster local (kind), déployer une app avec sondes de santé.", "p-pipeline"),
  W(33, "CI/CD avancé et Argo CD", "Pipelines, GitOps, déploiements progressifs, retour arrière.", ["argocd", "gh-actions", "rm-devops"], ["terraform"], "Petit projet 7 : pipeline complet, tests, image, déploiement Argo CD sur kind.", "p-pipeline"),
  W(34, "Infrastructure as code", "Terraform, Helm, gestion des secrets.", ["terraform", "rm-devops"], ["go-tour"], "Décrire en Terraform un petit environnement et le détruire proprement.", "p-pipeline"),
  W(35, "Observabilité 1 : journaux, métriques, traces", "Savoir pourquoi un système va mal sans le deviner.", ["sre", "rm-devops"], ["cssbattle"], "Ajouter journaux structurés, métriques et traces à ton API.", "p-observability"),
  W(36, "SLO, incidents, astreinte", "Objectifs de service, budgets d'erreur, post-mortems sans blâme.", ["sre"], ["rm-sysdesign"], "Écrire un post-mortem fictif d'un incident sur ton propre projet.", "p-observability"),
  W(37, "Systèmes distribués 1", "Réplication, partitionnement, CAP, cohérence à terme.", ["ddia", "sdp", "rm-sysdesign"], ["rm-softarch"], "Dessiner l'architecture de Kawaraban pour 100 fois plus d'utilisateurs, lister les goulots."),
  W(38, "Systèmes distribués 2 et bilan phase 5", "Files de messages, sagas, contre-pression. Quiz du mois.", ["ddia", "sdp", "rm-softarch"], ["go-tour", "gcp-ace"], "Ajouter une file de messages (ou équivalent) à la collecte de Kawaraban.", "p-observability"),

  // PHASE 6 : FDE et transformation d'équipe
  W(39, "Le métier de FDE", "Ce que fait un Forward Deployed Engineer, ce qu'il doit savoir, où il travaille.", ["fde-kdn", "fde-datacamp", "thenewstack-fde"], ["ai-builders"], "Écrire ta fiche de poste cible et lister tes 5 plus gros écarts restants.", "p-kaizen"),
  W(40, "Découvrir le besoin d'une équipe", "Entretiens, cartographie des tâches, repérer ce qui vaut vraiment la peine d'être automatisé.", ["ai-adoption", "ai-fluency"], ["fde-kdn"], "Mener 2 entretiens de 20 minutes avec des collègues, noter 10 tâches répétitives.", "p-kaizen"),
  W(41, "Mesurer avant d'automatiser", "Mesure de référence, critères de réussite, gain de temps, coût de l'erreur.", ["ai-adoption", "anthropic-gh"], ["dl-short"], "Construire la grille de score d'automatisation et la tester sur les 10 tâches.", "p-kaizen"),
  W(42, "Déployer un pilote", "Choisir un cas, livrer petit, observer, corriger.", ["building-agents", "ai-builders"], ["rm-softarch"], "Livrer un pilote minimal pour une tâche choisie, avec évaluation avant et après.", "p-kaizen"),
  W(43, "Former et conduire le changement", "Faire adopter : ateliers, supports, résistances, indicateurs d'usage.", ["ai-fluency", "ai-limits"], ["fde-datacamp"], "Préparer et animer un atelier de 45 minutes sur un usage concret.", "p-kaizen"),
  W(44, "Gouvernance, sécurité, coût et bilan phase 6", "Données, droits, traçabilité, budget. Quiz du mois.", ["owasp-llm", "claude-cert-faq"], ["rm-softarch"], "Rédiger un playbook d'adoption IA de 2 pages, réutilisable.", "p-kaizen"),

  // PHASE 7 : sprint final
  W(45, "Finir le projet phare", "Tests, documentation, démo vidéo, README soigné.", ["rm-softarch"], ["gcp-pmle"], "Tout couper sauf ce qui rend la démo solide.", "p-flagship"),
  W(46, "Certifications et révision", "Examens, rattrapage des notions faibles d'après les statistiques Michi Quest.", ["claude-cert", "gcp-ace", "gcp-genai-leader"], ["ibm"], "Passer l'examen cible, noter les domaines manqués.", "p-flagship"),
  W(47, "CV, LinkedIn, entretiens", "Raconter le parcours, préparer des questions techniques et de cas FDE.", ["fde-kdn", "thenewstack-fde"], ["ai-builders"], "Deux entretiens blancs, un en français, un en anglais.", "p-flagship"),
];

export const WEEK_BY_N: Record<number, Week> = Object.fromEntries(WEEKS.map((w) => [w.n, w]));
export const TOTAL_WEEKS = WEEKS.length;
export { CONFIG };

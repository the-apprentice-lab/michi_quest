# Feuille de route Michi Quest

Généré depuis `src/data`. Ne pas modifier à la main : change les données puis lance `npm run roadmap:md`.

Départ le 2026-12-14, fin du plan le 2027-10-31, cible de la certification majeure le 2027-10-15. Rythme : 90 minutes par jour du lundi au vendredi, week-end en bonus, dimanche toujours libre.


## Phase 1 : Fondations dev et IA (semaines 1 à 8)

Python depuis zéro, terminal, Git, CI/CD de base, premier contact structuré avec Claude et ses outils.


### Semaine 1 · 2026-12-14 · Prendre la main

Poser l'environnement, voir ce qu'est un LLM et comment parler à Claude.

Ressources :
- [Claude 101](https://anthropic.skilljar.com/claude-101) (Anthropic Academy, ~1.5 h)
- [AI Fluency: Framework & Foundations](https://anthropic.skilljar.com/ai-fluency-framework-foundations) (Anthropic Academy, ~3 h)
- [roadmap.sh : AI Engineer](https://roadmap.sh/ai-engineer) (roadmap.sh, ~1 h) · bonus
- [AI Atlas (3D)](https://aiatlas.codefirsttech.ai/#/) (codefirsttech, ~1 h) · bonus

Mots : LLM, Token, Prompt, Fenêtre de contexte

Exercice du jeudi : Installer le poste (terminal, Python, Node, Git), pousser le repo michi sur GitHub, déployer sur Vercel.


### Semaine 2 · 2026-12-21 · Pause voyage

Reposer la tête. Si l'envie y est : un podcast ou une vidéo 3Blue1Brown dans l'avion, sans pression.

Ressources :
- [Neural networks (série vidéo)](https://www.3blue1brown.com/topics/neural-networks) (3Blue1Brown, ~2.5 h) · bonus

Exercice du jeudi : Aucune session obligatoire.


### Semaine 3 · 2026-12-28 · Python depuis zéro, partie 1

Variables, types, conditions, fonctions. Écrire du Python sans copier-coller.

Ressources :
- [CS50P : Introduction to Programming with Python](https://cs50.harvard.edu/python/) (Harvard, ~30 h)
- [roadmap.sh : Python](https://roadmap.sh/python) (roadmap.sh, ~1 h)
- [CSSBattle](https://cssbattle.dev/) (cssbattle.dev) · bonus

Mots : Bash, CLI, Variable d'environnement

Exercice du jeudi : Refaire à la main 5 exercices CS50P sans l'aide de Claude, puis les comparer à sa version.


### Semaine 4 · 2027-01-04 · Python, partie 2 : boucles, exceptions, modules

Lire une trace d'erreur, gérer les exceptions, utiliser des bibliothèques.

Ressources :
- [CS50P : Introduction to Programming with Python](https://cs50.harvard.edu/python/) (Harvard, ~30 h)
- [Automate the Boring Stuff with Python](https://automatetheboringstuff.com/) (Al Sweigart, ~12 h)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html) (typescriptlang.org, ~4 h) · bonus

Mots : CI (intégration continue), CD (livraison ou déploiement continu), Pipeline, Job

Exercice du jeudi : Petit projet 1 : une CLI de notes en Python (ajouter, lister, chercher).


### Semaine 5 · 2027-01-11 · Terminal, Git et Makefile

Se déplacer au clavier, enchaîner des commandes, versionner proprement.

Ressources :
- [The Missing Semester of Your CS Education](https://missing.csail.mit.edu/) (MIT, ~12 h)
- [roadmap.sh : Linux](https://roadmap.sh/linux) (roadmap.sh, ~1 h)
- [roadmap.sh : Git et GitHub](https://roadmap.sh/git-github) (roadmap.sh, ~1 h)
- [Makefile Tutorial](https://makefiletutorial.com/) (makefiletutorial.com, ~1.5 h)
- [CSSBattle](https://cssbattle.dev/) (cssbattle.dev) · bonus

Mots : Makefile, Worker, Workload, Proxy

Exercice du jeudi : Écrire un Makefile pour la CLI de notes : install, test, lint, run.


### Semaine 6 · 2027-01-18 · Python, partie 3 : fichiers, tests, HTTP

Écrire des tests, appeler une API, lire du JSON.

Ressources :
- [CS50P : Introduction to Programming with Python](https://cs50.harvard.edu/python/) (Harvard, ~30 h)
- [GitHub Actions : documentation](https://docs.github.com/en/actions) (GitHub, ~3 h)
- [Automate the Boring Stuff with Python](https://automatetheboringstuff.com/) (Al Sweigart, ~12 h) · bonus

Mots : DNS, TCP contre UDP, HTTP/2 et HTTP/3, Webhook

Exercice du jeudi : Ajouter pytest et une GitHub Action à la CLI de notes. Premier job CI vert.


### Semaine 7 · 2027-01-25 · Claude Code en pratique

Utiliser Claude Code sans le subir : contexte, permissions, plan, relecture.

Ressources :
- [Claude Code 101](https://anthropic.skilljar.com/) (Anthropic Academy, ~1.5 h)
- [Claude Code in Action](https://anthropic.skilljar.com/claude-code-in-action) (Anthropic Academy, ~2 h)
- [Claude Code documentation](https://docs.claude.com/en/docs/claude-code/overview) (Claude Docs, ~2 h)
- [Learn Next.js](https://nextjs.org/learn) (Vercel, ~6 h) · bonus

Mots : Harness, Agent, Espace de travail et contexte, System prompt

Exercice du jeudi : Faire ajouter une fonctionnalité à la CLI avec Claude Code, relire chaque diff, noter ce qui a dérapé.


### Semaine 8 · 2027-02-01 · Bilan phase 1 et AI Fluency

Consolider : quiz du mois, premiers certificats, premier vrai bilan de temps.

Ressources :
- [AI Fluency: Framework & Foundations](https://anthropic.skilljar.com/ai-fluency-framework-foundations) (Anthropic Academy, ~3 h)
- [AI Capabilities and Limitations](https://anthropic.skilljar.com/) (Anthropic Academy, ~1.5 h)
- [AI Atlas (3D)](https://aiatlas.codefirsttech.ai/#/) (codefirsttech, ~1 h) · bonus
- [Learn Next.js](https://nextjs.org/learn) (Vercel, ~6 h) · bonus

Mots : Hallucination, Garde-fous, Multimodal

Exercice du jeudi : Revue du kanban, rétrospective, ajuster le rythme de la phase 2.


## Phase 2 : Comprendre les LLM (semaines 9 à 14)

Savoir expliquer comment un modèle génère une réponse, pourquoi les GPU, local contre API, open weights.


### Semaine 9 · 2027-02-08 · Apprentissage automatique : le vocabulaire

Paramètres, perte, entraînement, surapprentissage, sans maths lourdes.

Ressources :
- [Machine Learning Crash Course](https://developers.google.com/machine-learning/crash-course/prereqs-and-prework?hl=fr) (Google, ~15 h)
- [Neural networks (série vidéo)](https://www.3blue1brown.com/topics/neural-networks) (3Blue1Brown, ~2.5 h)
- [LLM Course](https://huggingface.co/learn/llm-course) (Hugging Face, ~12 h) · bonus

Mots : Entraînement, Inférence, Paramètres (poids), Surapprentissage

Exercice du jeudi : Entraîner un petit modèle de classification dans un notebook et lire la courbe d'erreur.


### Semaine 10 · 2027-02-15 · Tokens et tokenisation

Comprendre pourquoi un modèle voit des morceaux de mots et ce que ça coûte.

Ressources :
- [Neural Networks: Zero to Hero](https://karpathy.ai/zero-to-hero.html) (Andrej Karpathy, ~12 h)
- [LLM Course](https://huggingface.co/learn/llm-course) (Hugging Face, ~12 h)
- [CSSBattle](https://cssbattle.dev/) (cssbattle.dev) · bonus

Mots : Tokenisation, BPE

Exercice du jeudi : Petit projet 2 : un explorateur de tokens (texte en entrée, tokens et coût estimé en sortie).


### Semaine 11 · 2027-02-22 · Attention et transformers

Savoir expliquer à voix haute comment un transformer choisit le mot suivant.

Ressources :
- [Neural networks (série vidéo)](https://www.3blue1brown.com/topics/neural-networks) (3Blue1Brown, ~2.5 h)
- [LLM Course](https://huggingface.co/learn/llm-course) (Hugging Face, ~12 h)
- [Neural Networks: Zero to Hero](https://karpathy.ai/zero-to-hero.html) (Andrej Karpathy, ~12 h)
- [AI Atlas (3D)](https://aiatlas.codefirsttech.ai/#/) (codefirsttech, ~1 h) · bonus

Mots : Transformer, Attention, Embedding

Exercice du jeudi : Expliquer l'attention en 5 minutes à voix haute, enregistré. Le réécouter, corriger.


### Semaine 12 · 2027-03-01 · Entraînement, fine-tuning, RLHF, distillation

Qui fait quoi : pré-entraînement, ajustement, alignement. Pourquoi les modèles coûtent autant.

Ressources :
- [LLM Course](https://huggingface.co/learn/llm-course) (Hugging Face, ~12 h)
- [Machine Learning Crash Course](https://developers.google.com/machine-learning/crash-course/prereqs-and-prework?hl=fr) (Google, ~15 h)
- [Vue.js Tutorial](https://vuejs.org/tutorial/) (vuejs.org, ~3 h) · bonus

Mots : Fine-tuning, RLHF, Distillation, Mixture of Experts

Exercice du jeudi : Écrire une fiche d'une page : de quoi est fait un modèle open weight et ce qui manque pour le reproduire.


### Semaine 13 · 2027-03-08 · Local contre cloud : GPU, VRAM, quantification

Décider quand tourner en local, quand payer une API, pourquoi les GPU existent.

Ressources :
- [Ollama : lancer un modèle en local](https://ollama.com/) (Ollama, ~2 h)
- [LLM Course](https://huggingface.co/learn/llm-course) (Hugging Face, ~12 h)
- [roadmap.sh : AI Engineer](https://roadmap.sh/ai-engineer) (roadmap.sh, ~1 h) · bonus

Mots : GPU, VRAM, Quantification, Open weight

Exercice du jeudi : Petit projet 3 : même 10 questions posées à un modèle local et à l'API, comparer vitesse, coût, qualité.


### Semaine 14 · 2027-03-15 · Bilan phase 2

Échantillonnage, température, fenêtre de contexte. Quiz du mois, rattrapage des trous.

Ressources :
- [AI Capabilities and Limitations](https://anthropic.skilljar.com/) (Anthropic Academy, ~1.5 h)
- [LLM Course](https://huggingface.co/learn/llm-course) (Hugging Face, ~12 h)
- [AI Atlas (3D)](https://aiatlas.codefirsttech.ai/#/) (codefirsttech, ~1 h) · bonus

Mots : Température, Échantillonnage, KV cache

Exercice du jeudi : Rétrospective : liste des 10 notions encore floues, chacune reçoit une session de rattrapage.


## Phase 3 : Construire avec l'API (semaines 15 à 22)

Appeler un modèle proprement, tool use, sorties structurées, RAG, embeddings, bases de données, évaluations.


### Semaine 15 · 2027-03-22 · API Claude 1 : messages, system prompt, streaming

Faire un premier appel propre, gérer les erreurs et les limites de débit.

Ressources :
- [Building with the Claude API](https://anthropic.skilljar.com/claude-with-the-anthropic-api) (Anthropic Academy, ~8 h)
- [Prompt engineering overview](https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview) (Claude Docs, ~2 h)
- [CSSBattle](https://cssbattle.dev/) (cssbattle.dev) · bonus

Mots : Streaming, Rate limiting, Retry, Exponential backoff

Exercice du jeudi : Écrire un client Python minimal : retries, backoff, timeout, journalisation.


### Semaine 16 · 2027-03-29 · API Claude 2 : prompts et évaluations

Écrire des prompts testables, mesurer avant d'améliorer.

Ressources :
- [Building with the Claude API](https://anthropic.skilljar.com/claude-with-the-anthropic-api) (Anthropic Academy, ~8 h)
- [Anthropic courses (notebooks)](https://github.com/anthropics/courses) (GitHub, ~6 h)
- [roadmap.sh : Prompt Engineering](https://roadmap.sh/prompt-engineering) (roadmap.sh, ~1 h)
- [Courses courts (RAG, agents, évaluations)](https://www.deeplearning.ai/short-courses/) (DeepLearning.AI, ~8 h) · bonus

Mots : Évaluation (eval), Benchmark, Sortie structurée

Exercice du jeudi : Monter un jeu de 20 cas d'évaluation et un script qui note les réponses.


### Semaine 17 · 2027-04-05 · Tool use et sorties structurées

Laisser le modèle appeler des fonctions sans perdre le contrôle.

Ressources :
- [Building with the Claude API](https://anthropic.skilljar.com/claude-with-the-anthropic-api) (Anthropic Academy, ~8 h)
- [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) (Anthropic, ~0.7 h)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html) (typescriptlang.org, ~4 h) · bonus

Mots : Tool use, Function calling, Timeout, Idempotence

Exercice du jeudi : Donner trois outils à un script (météo factice, calcul, recherche dans un fichier) et les tester.


### Semaine 18 · 2027-04-12 · Embeddings et premier RAG

Découper, vectoriser, retrouver, répondre avec sources.

Ressources :
- [Contextual Retrieval](https://www.anthropic.com/news/contextual-retrieval) (Anthropic, ~0.5 h)
- [LLM Course](https://huggingface.co/learn/llm-course) (Hugging Face, ~12 h)
- [Courses courts (RAG, agents, évaluations)](https://www.deeplearning.ai/short-courses/) (DeepLearning.AI, ~8 h)
- [pgvector](https://github.com/pgvector/pgvector) (GitHub, ~1.5 h) · bonus

Mots : RAG, Découpage (chunking), Base vectorielle

Exercice du jeudi : Petit projet 4 : mini RAG sur tes propres notes, réponses avec citations.


### Semaine 19 · 2027-04-19 · Bases de données 1 : SQL et relationnel

Tables, jointures, index, plans de requête.

Ressources :
- [SQLBolt](https://sqlbolt.com/) (sqlbolt.com, ~4 h)
- [roadmap.sh : SQL](https://roadmap.sh/sql) (roadmap.sh, ~1 h)
- [roadmap.sh : Backend](https://roadmap.sh/backend) (roadmap.sh, ~1 h) · bonus

Mots : Base relationnelle, Index de base de données, Optimisation de requête, Requêtes N+1

Exercice du jeudi : Modéliser les notes et le suivi de Michi Quest en tables, écrire 5 requêtes utiles.


### Semaine 20 · 2027-04-26 · Bases de données 2 : Supabase, Prisma, GraphQL, vectoriel

Choisir l'outil selon le besoin et savoir quand un index vectoriel s'impose.

Ressources :
- [Supabase : documentation](https://supabase.com/docs) (Supabase, ~3 h)
- [Prisma : documentation](https://www.prisma.io/docs) (Prisma, ~3 h)
- [Introduction à GraphQL](https://graphql.org/learn/) (graphql.org, ~2 h)
- [pgvector](https://github.com/pgvector/pgvector) (GitHub, ~1.5 h)
- [roadmap.sh : API Design](https://roadmap.sh/api-design) (roadmap.sh, ~1 h) · bonus

Mots : ORM, GraphQL, pgvector, NoSQL, Pool de connexions

Exercice du jeudi : Brancher Michi Quest sur Supabase (auth + table de progression). Décider du gros projet phare.


### Semaine 21 · 2027-05-03 · RAG avancé

Recherche hybride, reclassement, contexte enrichi, évaluer un RAG.

Ressources :
- [Contextual Retrieval](https://www.anthropic.com/news/contextual-retrieval) (Anthropic, ~0.5 h)
- [Courses courts (RAG, agents, évaluations)](https://www.deeplearning.ai/short-courses/) (DeepLearning.AI, ~8 h)
- [Anthropic courses (notebooks)](https://github.com/anthropics/courses) (GitHub, ~6 h)
- [CSSBattle](https://cssbattle.dev/) (cssbattle.dev) · bonus

Mots : Recherche hybride, Reclassement (reranking), Contextual retrieval, Cache de prompt

Exercice du jeudi : Mesurer le mini RAG avant et après reclassement sur 20 questions.


### Semaine 22 · 2027-05-10 · Bilan phase 3 et préparation Google GenAI Leader

Quiz du mois, préparer le premier examen reconnu.

Ressources :
- [Google Cloud Generative AI Leader (examen)](https://cloud.google.com/learn/certification/generative-ai-leader) (Google Cloud, ~8 h)
- [Google Cloud Skills Boost](https://www.cloudskillsboost.google/) (Google Cloud)
- [Google : apprentissage pour le travail](https://learning.google/work/) (Google) · bonus

Mots : Cache, CDN, Cache en bordure, Invalidation de cache, IAM, OAuth, JWT

Exercice du jeudi : Examen blanc Google GenAI Leader, corriger les domaines faibles.


## Phase 4 : Agents, MCP et skills (semaines 23 à 30)

Concevoir des agents fiables, maîtriser MCP, skills, sous-agents, contexte et coût en tokens.


### Semaine 23 · 2027-05-17 · Agents : la boucle et les patrons

Workflow contre agent, quand l'autonomie est un risque.

Ressources :
- [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) (Anthropic, ~0.7 h)
- [roadmap.sh : AI Agents](https://roadmap.sh/ai-agents) (roadmap.sh, ~1 h)
- [AI Agents Course](https://huggingface.co/learn/agents-course) (Hugging Face, ~10 h)
- [OWASP Top 10 for LLM Applications](https://genai.owasp.org/) (OWASP, ~2 h) · bonus

Mots : Boucle d'agent, Gateway IA, API Gateway, Orchestrateur

Exercice du jeudi : Dessiner la boucle d'un agent sur papier, puis la coder en 60 lignes sans framework.


### Semaine 24 · 2027-05-24 · MCP : les bases

Outils, ressources, prompts. Écrire un serveur et un client.

Ressources :
- [Introduction to Model Context Protocol](https://anthropic.skilljar.com/introduction-to-model-context-protocol) (Anthropic Academy, ~1.5 h)
- [Model Context Protocol (docs)](https://modelcontextprotocol.io) (modelcontextprotocol.io, ~2 h)
- [CSSBattle](https://cssbattle.dev/) (cssbattle.dev) · bonus

Mots : MCP, gRPC, Versionnage d'API, Semantic Versioning

Exercice du jeudi : Petit projet 5 : un serveur MCP qui expose tes notes Michi Quest à Claude.


### Semaine 25 · 2027-05-31 · MCP avancé

Transports, notifications, échantillonnage, déploiement.

Ressources :
- [Model Context Protocol: Advanced Topics](https://anthropic.skilljar.com/) (Anthropic Academy, ~1.5 h)
- [Model Context Protocol (docs)](https://modelcontextprotocol.io) (modelcontextprotocol.io, ~2 h)
- [Learn Next.js](https://nextjs.org/learn) (Vercel, ~6 h) · bonus

Mots : WebSocket, Long polling, Server-Sent Events, Pub/Sub

Exercice du jeudi : Ajouter à ton serveur MCP un outil qui modifie le kanban, avec confirmation.


### Semaine 26 · 2027-06-07 · Skills et espace de travail

Un dossier .claude bien rangé vaut mieux que dix agents. CLAUDE.md, skills, permissions.

Ressources :
- [Introduction to Agent Skills](https://anthropic.skilljar.com/introduction-to-agent-skills) (Anthropic Academy, ~1 h)
- [Claude Code documentation](https://docs.claude.com/en/docs/claude-code/overview) (Claude Docs, ~2 h)
- [roadmap.sh : Prompt Engineering](https://roadmap.sh/prompt-engineering) (roadmap.sh, ~1 h) · bonus

Mots : Skill, Ingénierie du contexte, Cron job, Feature flag

Exercice du jeudi : Refaire le .claude de Michi Quest : 3 skills utiles, 1 supprimée parce qu'inutile.


### Semaine 27 · 2027-06-14 · Sous-agents et multi-agents

Déléguer, isoler le contexte, éviter les coûts inutiles.

Ressources :
- [Introduction to Subagents](https://anthropic.skilljar.com/introduction-to-subagents) (Anthropic Academy, ~1 h)
- [AI Agents Course](https://huggingface.co/learn/agents-course) (Hugging Face, ~10 h)
- [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) (Anthropic, ~0.7 h) · bonus

Mots : Sous-agent, File de messages, Race condition, Thread safety

Exercice du jeudi : Faire relire un diff par un sous-agent de revue, comparer avec une relecture seule.


### Semaine 28 · 2027-06-21 · Tokens, coûts et cache de prompt

Mesurer ce qu'un agent consomme et réduire sans perdre en qualité.

Ressources :
- [Building with the Claude API](https://anthropic.skilljar.com/claude-with-the-anthropic-api) (Anthropic Academy, ~8 h)
- [Claude Code documentation](https://docs.claude.com/en/docs/claude-code/overview) (Claude Docs, ~2 h)
- [CSSBattle](https://cssbattle.dev/) (cssbattle.dev) · bonus

Mots : Budget de tokens, Optimisation des coûts, Latence, Débit

Exercice du jeudi : Instrumenter un script : tokens par appel, coût par tâche, effet du cache.


### Semaine 29 · 2027-06-28 · Comparer les modèles et les agents

Claude, Grok, DeepSeek, Codex, Gemini : quoi pour quoi, comment trancher avec des tests.

Ressources :
- [Claude on Google Cloud](https://anthropic.skilljar.com/) (Anthropic Academy, ~3 h)
- [Courses courts (RAG, agents, évaluations)](https://www.deeplearning.ai/short-courses/) (DeepLearning.AI, ~8 h)
- [roadmap.sh : AI Engineer](https://roadmap.sh/ai-engineer) (roadmap.sh, ~1 h) · bonus

Mots : Latence P99, Latence de queue, Répartition de charge, Reverse proxy

Exercice du jeudi : Petit projet 6 : harnais qui lance les mêmes 15 tâches de code sur 3 modèles et note les résultats.


### Semaine 30 · 2027-07-05 · Sécurité des applications LLM et bilan phase 4

Injection de prompt, fuite de données, permissions. Quiz du mois.

Ressources :
- [OWASP Top 10 for LLM Applications](https://genai.owasp.org/) (OWASP, ~2 h)
- [AI Fluency for Builders](https://anthropic.skilljar.com/) (Anthropic Academy, ~2 h)
- [FAQ certifications Claude](https://anthropic-partners.skilljar.com/page/faq-certifications) (Anthropic Partner Academy, ~0.3 h) · bonus

Mots : Injection de prompt, SSRF, XSS, Injection SQL, CSRF, CORS

Exercice du jeudi : Attaquer ton propre agent avec 10 injections, corriger les trous.


## Phase 5 : Infra et architecture (semaines 31 à 38)

Docker, Kubernetes, Argo CD, observabilité, files de messages, bases de données à l'échelle, design de systèmes.


### Semaine 31 · 2027-07-12 · Docker et conteneurs

Images, couches, réseau, volumes, Podman contre Docker.

Ressources :
- [Docker : Get started](https://docs.docker.com/get-started/) (Docker, ~3 h)
- [roadmap.sh : Docker](https://roadmap.sh/docker) (roadmap.sh, ~1 h)
- [CSSBattle](https://cssbattle.dev/) (cssbattle.dev) · bonus

Mots : Docker, Conteneur, Cache de build, Dependency hell, Gestion des secrets

Exercice du jeudi : Conteneuriser Kawaraban et Michi Quest avec un build multi-étapes.


### Semaine 32 · 2027-07-19 · Kubernetes

Pods, déploiements, services, sondes, mise à l'échelle.

Ressources :
- [Kubernetes Basics](https://kubernetes.io/docs/tutorials/kubernetes-basics/) (kubernetes.io, ~4 h)
- [roadmap.sh : Kubernetes](https://roadmap.sh/kubernetes) (roadmap.sh, ~1 h)
- [roadmap.sh : DevOps](https://roadmap.sh/devops) (roadmap.sh, ~1 h) · bonus

Mots : Kubernetes, Health check, Sondes liveness et readiness, Service discovery, Autoscaling, Mise à l'échelle horizontale, Mise à l'échelle verticale

Exercice du jeudi : Lancer un cluster local (kind), déployer une app avec sondes de santé.


### Semaine 33 · 2027-07-26 · CI/CD avancé et Argo CD

Pipelines, GitOps, déploiements progressifs, retour arrière.

Ressources :
- [Argo CD : Getting started](https://argo-cd.readthedocs.io/en/stable/getting_started/) (Argo, ~2 h)
- [GitHub Actions : documentation](https://docs.github.com/en/actions) (GitHub, ~3 h)
- [roadmap.sh : DevOps](https://roadmap.sh/devops) (roadmap.sh, ~1 h)
- [Terraform : tutoriels](https://developer.hashicorp.com/terraform/tutorials) (HashiCorp, ~5 h) · bonus

Mots : GitOps, Argo CD, Déploiement blue-green, Canary release, Rolling deployment

Exercice du jeudi : Petit projet 7 : pipeline complet, tests, image, déploiement Argo CD sur kind.


### Semaine 34 · 2027-08-02 · Infrastructure as code

Terraform, Helm, gestion des secrets.

Ressources :
- [Terraform : tutoriels](https://developer.hashicorp.com/terraform/tutorials) (HashiCorp, ~5 h)
- [roadmap.sh : DevOps](https://roadmap.sh/devops) (roadmap.sh, ~1 h)
- [A Tour of Go](https://go.dev/tour/) (go.dev, ~5 h) · bonus

Mots : Rollback, Infrastructure as Code, Terraform, Helm, Migration de base de données, Versionnage de schéma, Sauvegardes

Exercice du jeudi : Décrire en Terraform un petit environnement et le détruire proprement.


### Semaine 35 · 2027-08-09 · Observabilité 1 : journaux, métriques, traces

Savoir pourquoi un système va mal sans le deviner.

Ressources :
- [Site Reliability Engineering (livre en ligne)](https://sre.google/sre-book/table-of-contents/) (Google, ~8 h)
- [roadmap.sh : DevOps](https://roadmap.sh/devops) (roadmap.sh, ~1 h)
- [CSSBattle](https://cssbattle.dev/) (cssbattle.dev) · bonus

Mots : Monitoring, Logging, Distributed tracing, Métriques

Exercice du jeudi : Ajouter journaux structurés, métriques et traces à ton API.


### Semaine 36 · 2027-08-16 · SLO, incidents, astreinte

Objectifs de service, budgets d'erreur, post-mortems sans blâme.

Ressources :
- [Site Reliability Engineering (livre en ligne)](https://sre.google/sre-book/table-of-contents/) (Google, ~8 h)
- [roadmap.sh : System Design](https://roadmap.sh/system-design) (roadmap.sh, ~1 h) · bonus

Mots : Alertes, SLO, SLI, Budget d'erreur, Observabilité, Incident, Astreinte (on-call), Post-mortem

Exercice du jeudi : Écrire un post-mortem fictif d'un incident sur ton propre projet.


### Semaine 37 · 2027-08-23 · Systèmes distribués 1

Réplication, partitionnement, CAP, cohérence à terme.

Ressources :
- [Designing Data-Intensive Applications](https://dataintensive.net/) (Martin Kleppmann, ~25 h)
- [System Design Primer](https://github.com/donnemartin/system-design-primer) (donnemartin, ~10 h)
- [roadmap.sh : System Design](https://roadmap.sh/system-design) (roadmap.sh, ~1 h)
- [roadmap.sh : Software Design and Architecture](https://roadmap.sh/software-design-architecture) (roadmap.sh, ~1 h) · bonus

Mots : Réplication, Sharding, Partitionnement, Réplica en lecture, Élection de leader, Théorème CAP

Exercice du jeudi : Dessiner l'architecture de Kawaraban pour 100 fois plus d'utilisateurs, lister les goulots.


### Semaine 38 · 2027-08-30 · Systèmes distribués 2 et bilan phase 5

Files de messages, sagas, contre-pression. Quiz du mois.

Ressources :
- [Designing Data-Intensive Applications](https://dataintensive.net/) (Martin Kleppmann, ~25 h)
- [System Design Primer](https://github.com/donnemartin/system-design-primer) (donnemartin, ~10 h)
- [roadmap.sh : Software Design and Architecture](https://roadmap.sh/software-design-architecture) (roadmap.sh, ~1 h)
- [A Tour of Go](https://go.dev/tour/) (go.dev, ~5 h) · bonus
- [Google Cloud Associate Cloud Engineer (examen)](https://cloud.google.com/learn/certification/cloud-engineer) (Google Cloud, ~40 h) · bonus

Mots : Cohérence à terme, Contre-pression, Pattern Saga, Transaction distribuée, Dead letter queue, Circuit breaker

Exercice du jeudi : Ajouter une file de messages (ou équivalent) à la collecte de Kawaraban.


## Phase 6 : FDE et transformation d'équipe (semaines 39 à 44)

Cadrer un besoin, mesurer, former, déployer l'IA dans une équipe, parler au client.


### Semaine 39 · 2027-09-06 · Le métier de FDE

Ce que fait un Forward Deployed Engineer, ce qu'il doit savoir, où il travaille.

Ressources :
- [7 étapes pour devenir Forward Deployed Engineer](https://www.kdnuggets.com/7-steps-to-become-a-forward-deployed-engineer-in-2026) (KDnuggets, ~0.5 h)
- [Forward Deployed Engineer : rôle et compétences](https://www.datacamp.com/blog/what-is-forward-deployed-engineer) (DataCamp, ~0.5 h)
- [FDE, le métier IA le plus chaud](https://thenewstack.io/forward-deployed-engineer-fde-openai-google/) (The New Stack, ~0.5 h)
- [AI Fluency for Builders](https://anthropic.skilljar.com/) (Anthropic Academy, ~2 h) · bonus

Mots : FDE, Pilote, Verrou optimiste, Verrou pessimiste, Verrou distribué, Interblocage

Exercice du jeudi : Écrire ta fiche de poste cible et lister tes 5 plus gros écarts restants.


### Semaine 40 · 2027-09-13 · Découvrir le besoin d'une équipe

Entretiens, cartographie des tâches, repérer ce qui vaut vraiment la peine d'être automatisé.

Ressources :
- [Rapport MIT NANDA sur les pilotes IA en entreprise](https://www.scaler.com/topics/forward-deployed-engineer-skills/) (MIT, ~0.5 h)
- [AI Fluency: Framework & Foundations](https://anthropic.skilljar.com/ai-fluency-framework-foundations) (Anthropic Academy, ~3 h)
- [7 étapes pour devenir Forward Deployed Engineer](https://www.kdnuggets.com/7-steps-to-become-a-forward-deployed-engineer-in-2026) (KDnuggets, ~0.5 h) · bonus

Mots : Cartographie de processus, Fuite mémoire, Garbage collection

Exercice du jeudi : Mener 2 entretiens de 20 minutes avec des collègues, noter 10 tâches répétitives.


### Semaine 41 · 2027-09-20 · Mesurer avant d'automatiser

Mesure de référence, critères de réussite, gain de temps, coût de l'erreur.

Ressources :
- [Rapport MIT NANDA sur les pilotes IA en entreprise](https://www.scaler.com/topics/forward-deployed-engineer-skills/) (MIT, ~0.5 h)
- [Anthropic courses (notebooks)](https://github.com/anthropics/courses) (GitHub, ~6 h)
- [Courses courts (RAG, agents, évaluations)](https://www.deeplearning.ai/short-courses/) (DeepLearning.AI, ~8 h) · bonus

Mots : Mesure de référence, ROI, Cold start, Limites du serverless

Exercice du jeudi : Construire la grille de score d'automatisation et la tester sur les 10 tâches.


### Semaine 42 · 2027-09-27 · Déployer un pilote

Choisir un cas, livrer petit, observer, corriger.

Ressources :
- [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) (Anthropic, ~0.7 h)
- [AI Fluency for Builders](https://anthropic.skilljar.com/) (Anthropic Academy, ~2 h)
- [roadmap.sh : Software Design and Architecture](https://roadmap.sh/software-design-architecture) (roadmap.sh, ~1 h) · bonus

Mots : TLS, Chiffrement au repos, Chiffrement en transit

Exercice du jeudi : Livrer un pilote minimal pour une tâche choisie, avec évaluation avant et après.


### Semaine 43 · 2027-10-04 · Former et conduire le changement

Faire adopter : ateliers, supports, résistances, indicateurs d'usage.

Ressources :
- [AI Fluency: Framework & Foundations](https://anthropic.skilljar.com/ai-fluency-framework-foundations) (Anthropic Academy, ~3 h)
- [AI Capabilities and Limitations](https://anthropic.skilljar.com/) (Anthropic Academy, ~1.5 h)
- [Forward Deployed Engineer : rôle et compétences](https://www.datacamp.com/blog/what-is-forward-deployed-engineer) (DataCamp, ~0.5 h) · bonus

Mots : Conduite du changement, Adoption, WAF, Protection DDoS

Exercice du jeudi : Préparer et animer un atelier de 45 minutes sur un usage concret.


### Semaine 44 · 2027-10-11 · Gouvernance, sécurité, coût et bilan phase 6

Données, droits, traçabilité, budget. Quiz du mois.

Ressources :
- [OWASP Top 10 for LLM Applications](https://genai.owasp.org/) (OWASP, ~2 h)
- [FAQ certifications Claude](https://anthropic-partners.skilljar.com/page/faq-certifications) (Anthropic Partner Academy, ~0.3 h)
- [roadmap.sh : Software Design and Architecture](https://roadmap.sh/software-design-architecture) (roadmap.sh, ~1 h) · bonus

Mots : Gouvernance IA, Failover, Déploiement multi-régions, Reprise après sinistre

Exercice du jeudi : Rédiger un playbook d'adoption IA de 2 pages, réutilisable.


## Phase 7 : Sprint final et portfolio (semaines 45 à 47)

Finir le projet phare, passer les certifications, CV, LinkedIn, entretiens blancs.


### Semaine 45 · 2027-10-18 · Finir le projet phare

Tests, documentation, démo vidéo, README soigné.

Ressources :
- [roadmap.sh : Software Design and Architecture](https://roadmap.sh/software-design-architecture) (roadmap.sh, ~1 h)
- [Google Cloud Professional Machine Learning Engineer](https://cloud.google.com/learn/certification/machine-learning-engineer) (Google Cloud, ~80 h) · bonus

Mots : Chaos engineering, Partition réseau, Décalage d'horloge

Exercice du jeudi : Tout couper sauf ce qui rend la démo solide.


### Semaine 46 · 2027-10-25 · Certifications et révision

Examens, rattrapage des notions faibles d'après les statistiques Michi Quest.

Ressources :
- [Claude Certification Program (CCDV-F, CCAR-F, CCAR-P)](https://anthropic-partners.skilljar.com/page/partner-certifications) (Anthropic Partner Academy)
- [Google Cloud Associate Cloud Engineer (examen)](https://cloud.google.com/learn/certification/cloud-engineer) (Google Cloud, ~40 h)
- [Google Cloud Generative AI Leader (examen)](https://cloud.google.com/learn/certification/generative-ai-leader) (Google Cloud, ~8 h)
- [IBM SkillsBuild](https://skillsbuild.org/) (IBM) · bonus

Exercice du jeudi : Passer l'examen cible, noter les domaines manqués.


### Semaine 47 · 2027-11-01 · CV, LinkedIn, entretiens

Raconter le parcours, préparer des questions techniques et de cas FDE.

Ressources :
- [7 étapes pour devenir Forward Deployed Engineer](https://www.kdnuggets.com/7-steps-to-become-a-forward-deployed-engineer-in-2026) (KDnuggets, ~0.5 h)
- [FDE, le métier IA le plus chaud](https://thenewstack.io/forward-deployed-engineer-fde-openai-google/) (The New Stack, ~0.5 h)
- [AI Fluency for Builders](https://anthropic.skilljar.com/) (Anthropic Academy, ~2 h) · bonus

Exercice du jeudi : Deux entretiens blancs, un en français, un en anglais.


## Projets

- **Michi Quest (cette plateforme)** (plateforme, S1 à S44) : Ton cockpit d'apprentissage. Tu le fais évoluer par sprints : Supabase, serveur MCP, nouveaux quiz. Fini quand : Sync Supabase, quiz alimentés chaque semaine, serveur MCP branché.
- **Kawaraban (veille)** (plateforme, S1 à S44) : Agrégateur de veille tech, digest du matin, podcast navigateur. Fini quand : Collecte horaire stable, digest quotidien, au moins 20 sources saines.
- **CLI de notes en Python** (petit, S4 à S6) : Ajouter, lister, chercher des notes. Premier vrai code Python, avec tests et CI. Fini quand : Tests verts en CI, README avec capture.
- **Explorateur de tokens** (petit, S10 à S11) : Colle un texte, vois les tokens, le nombre et le coût estimé. Fini quand : Déployé, 3 langues comparées dans le README.
- **Local contre API** (petit, S13 à S14) : 10 questions, un modèle local, un modèle API : vitesse, coût, qualité. Fini quand : Tableau de résultats et une conclusion honnête.
- **Mini RAG sur tes notes** (petit, S18 à S21) : Poser des questions à tes propres notes, réponses citées, avec évaluation. Fini quand : 20 questions de test, score avant/après reclassement.
- **Serveur MCP pour Michi Quest** (petit, S24 à S25) : Parler à Claude pour déplacer une carte du kanban ou lire ta progression. Fini quand : Utilisable depuis Claude Code, avec confirmation sur les écritures.
- **Evalbox : comparer des modèles** (petit, S29 à S30) : Mêmes tâches de code sur plusieurs modèles, notes automatiques, rapport public. Fini quand : Rapport publié avec méthode et limites.
- **Pipeline CI/CD avec Argo CD** (petit, S31 à S34) : De git push à un déploiement GitOps sur un cluster kind. Fini quand : Schéma d'architecture et démo en 3 minutes.
- **Observabilité et files** (petit, S35 à S38) : Journaux, métriques, traces et file de messages sur Kawaraban. Fini quand : Tableau de bord, un post-mortem écrit.
- **Kaizen Kit (projet phare 1)** (phare, S39 à S47) : Boîte à outils de FDE : interviewer une équipe, cartographier ses tâches, scorer le potentiel d'automatisation, lancer un pilote évalué. Fini quand : Utilisé sur un vrai cas (non confidentiel), démo vidéo, playbook publié.
- **Projet phare 2 (à choisir en semaine 20)** (phare, S45 à S47) : Candidat : Evalbox poussé en produit (rapports publics, comparatif régulier de modèles). Ou une idée venue de l'alternance. Fini quand : Défini ensemble en semaine 20.


## Certifications

- **Claude Certified Developer, Foundations (CCDV-F)** (Anthropic, 125 $), cible 2027-09-15. Très ciblé IA appliquée. Demandé par les intégrateurs partenaires. Attention : Réservé aux employés d'organisations du Claude Partner Network, email pro obligatoire, anglais seulement. À vérifier cette semaine auprès de ton équipe.
- **Claude Certified Architect, Foundations (CCAR-F)** (Anthropic, 125 $), cible 2027-10-15. Le plus proche du métier de FDE. Valable 12 mois, renouvelable gratuitement. Attention : Même condition d'accès que ci-dessus.
- **Google Cloud Generative AI Leader** (Google Cloud, environ 99 $), cible 2027-05-28. Reconnu, accessible à tous, bon premier examen proctoré.
- **Google Cloud Associate Cloud Engineer** (Google Cloud, environ 125 $), cible 2027-09-03. Valeur sûre pour l'infra, lisible en France et en Suisse, accessible sans partenaire.
- **Google Cloud Professional ML Engineer** (Google Cloud, environ 200 $), cible 2028-03-01. Très reconnu côté ML engineering. Objectif après le parcours, pas avant.
- **Certificats Anthropic Academy (9 cours)** (Anthropic, Gratuit), cible 2027-07-31. Preuves de complétion, pas des examens. À afficher sur LinkedIn, sans en faire des diplômes.
- **CS50P (Harvard)** (Harvard, Gratuit (certificat vérifié payant)), cible 2027-02-14. Preuve d'une base Python solide.
- **Hugging Face Agents Course** (Hugging Face, Gratuit), cible 2027-06-30. Montre une compréhension des agents hors écosystème Anthropic.
- **Badges IBM SkillsBuild (IA)** (IBM, Gratuit), cible 2027-08-31. Complément CV peu coûteux, à prendre en dernier.

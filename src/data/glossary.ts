export type Cat = "ia" | "dev" | "infra" | "data" | "secu" | "fde";

export type Term = {
  id: string;
  term: string;
  cat: Cat;
  w: number; // semaine d'introduction
  def: string;
};

export const CAT_LABEL: Record<Cat, string> = { ia: "IA", dev: "Dev", infra: "Infra", data: "Données", secu: "Sécurité", fde: "FDE" };

// [id, terme, catégorie, semaine, définition]
const T: [string, string, Cat, number, string][] = [
  // semaine 1
  ["llm", "LLM", "ia", 1, "Grand modèle de langage : un réseau de neurones entraîné à prédire le morceau de texte suivant."],
  ["token", "Token", "ia", 1, "Morceau de texte (mot, bout de mot, signe) que le modèle lit et écrit. Les coûts et limites se comptent en tokens."],
  ["prompt", "Prompt", "ia", 1, "Le texte envoyé au modèle : consignes, contexte, exemples et question."],
  ["context-window", "Fenêtre de contexte", "ia", 1, "Quantité maximale de tokens que le modèle peut regarder d'un coup, entrée et sortie comprises."],
  // 3
  ["bash", "Bash", "dev", 3, "Interpréteur de commandes standard sous Linux et macOS. Sert aussi à écrire des scripts."],
  ["cli", "CLI", "dev", 3, "Interface en ligne de commande : un programme que l'on pilote en tapant des commandes."],
  ["env-var", "Variable d'environnement", "dev", 3, "Valeur lue par un programme au démarrage, utilisée pour la configuration et les secrets hors du code."],
  // 4
  ["ci", "CI (intégration continue)", "dev", 4, "Chaque modification est construite et testée automatiquement pour repérer vite les régressions."],
  ["cd", "CD (livraison ou déploiement continu)", "dev", 4, "Étape qui livre automatiquement une version validée vers un environnement."],
  ["pipeline", "Pipeline", "dev", 4, "Suite d'étapes automatisées : construire, tester, empaqueter, déployer."],
  ["job", "Job", "dev", 4, "Unité de travail exécutée par un système : une tâche d'un pipeline, une tâche planifiée, une tâche de fond."],
  // 5
  ["makefile", "Makefile", "dev", 5, "Fichier qui nomme des commandes répétitives (make test, make run) et leurs dépendances."],
  ["worker", "Worker", "infra", 5, "Processus qui prend des tâches dans une file et les exécute en arrière-plan."],
  ["workload", "Workload", "infra", 5, "Charge de travail qu'on fait tourner sur une infrastructure : une application, un traitement, un service."],
  ["proxy", "Proxy", "infra", 5, "Intermédiaire qui transmet les requêtes d'un client vers un serveur, pour filtrer, mettre en cache ou masquer."],
  // 6
  ["dns", "DNS", "infra", 6, "Annuaire qui traduit un nom de domaine en adresse IP."],
  ["tcp-udp", "TCP contre UDP", "infra", 6, "TCP garantit l'arrivée et l'ordre des données, UDP est plus rapide mais sans garantie."],
  ["http23", "HTTP/2 et HTTP/3", "infra", 6, "Versions plus rapides d'HTTP : multiplexage des requêtes, HTTP/3 repose sur QUIC (UDP)."],
  ["webhook", "Webhook", "dev", 6, "Appel HTTP envoyé par un service à une adresse que tu fournis quand un événement se produit."],
  // 7
  ["harness", "Harness", "ia", 7, "Le logiciel autour du modèle : boucle, outils, permissions, mémoire. Claude Code en est un."],
  ["agent", "Agent", "ia", 7, "Modèle qui décide lui-même des étapes et appelle des outils pour atteindre un but."],
  ["workspace-context", "Espace de travail et contexte", "ia", 7, "Les fichiers, consignes et dossiers que l'agent voit. Un espace bien rangé améliore les résultats."],
  ["system-prompt", "System prompt", "ia", 7, "Consignes de fond données au modèle avant la conversation : rôle, règles, format."],
  // 8
  ["hallucination", "Hallucination", "ia", 8, "Réponse fausse mais plausible produite avec aplomb par un modèle."],
  ["guardrails", "Garde-fous", "ia", 8, "Contrôles qui limitent ce qu'un modèle peut dire ou faire : filtres, validations, permissions."],
  ["multimodal", "Multimodal", "ia", 8, "Modèle capable de traiter plusieurs types d'entrées : texte, image, audio, parfois vidéo."],
  // 9
  ["training", "Entraînement", "ia", 9, "Phase où le modèle ajuste ses paramètres sur d'énormes données pour réduire son erreur."],
  ["inference", "Inférence", "ia", 9, "Phase où le modèle déjà entraîné produit une réponse. C'est ce que tu paies à l'usage."],
  ["parameters", "Paramètres (poids)", "ia", 9, "Les nombres appris par le modèle. Leur quantité donne la taille, par exemple 7 milliards."],
  ["overfitting", "Surapprentissage", "ia", 9, "Le modèle retient les exemples au lieu de généraliser et échoue sur de nouvelles données."],
  // 10
  ["tokenization", "Tokenisation", "ia", 10, "Découpage du texte en tokens avant que le modèle ne le lise."],
  ["bpe", "BPE", "ia", 10, "Byte Pair Encoding : méthode qui fusionne les paires de caractères les plus fréquentes pour former le vocabulaire."],
  // 11
  ["transformer", "Transformer", "ia", 11, "Architecture de réseau fondée sur l'attention, base de presque tous les LLM actuels."],
  ["attention", "Attention", "ia", 11, "Mécanisme qui pondère l'importance de chaque token par rapport aux autres pour prédire la suite."],
  ["embedding", "Embedding", "ia", 11, "Liste de nombres qui représente le sens d'un texte. Deux textes proches ont des vecteurs proches."],
  // 12
  ["fine-tuning", "Fine-tuning", "ia", 12, "Réentraîner un modèle existant sur ses propres données pour un style ou une tâche."],
  ["rlhf", "RLHF", "ia", 12, "Apprentissage par retours humains : on récompense les réponses jugées meilleures pour aligner le modèle."],
  ["distillation", "Distillation", "ia", 12, "Entraîner un petit modèle à imiter un grand pour garder l'essentiel à moindre coût."],
  ["moe", "Mixture of Experts", "ia", 12, "Modèle composé de sous-réseaux spécialisés dont seuls quelques-uns s'activent par token."],
  // 13
  ["gpu", "GPU", "infra", 13, "Processeur massivement parallèle, idéal pour les multiplications de matrices des réseaux de neurones."],
  ["vram", "VRAM", "infra", 13, "Mémoire de la carte graphique. Elle limite la taille du modèle que l'on peut charger."],
  ["quantization", "Quantification", "ia", 13, "Stocker les poids avec moins de bits (8, 4) pour réduire mémoire et coût, avec une perte de qualité mesurée."],
  ["open-weight", "Open weight", "ia", 13, "Modèle dont les poids sont téléchargeables. Pas forcément open source : données et code d'entraînement restent souvent fermés."],
  // 14
  ["temperature", "Température", "ia", 14, "Réglage du hasard à la génération : bas pour des réponses stables, haut pour de la variété."],
  ["sampling", "Échantillonnage", "ia", 14, "Façon de choisir le token suivant parmi les probabilités (top-p, top-k, température)."],
  ["kv-cache", "KV cache", "ia", 14, "Mémoire des calculs d'attention déjà faits pour ne pas les refaire à chaque nouveau token."],
  // 15
  ["streaming", "Streaming", "dev", 15, "Recevoir la réponse au fur et à mesure plutôt qu'à la fin."],
  ["rate-limiting", "Rate limiting", "infra", 15, "Limite du nombre de requêtes par période pour protéger un service ou répartir l'accès."],
  ["retry", "Retry", "infra", 15, "Réessayer une requête qui a échoué, seulement si l'échec est temporaire."],
  ["exp-backoff", "Exponential backoff", "infra", 15, "Attendre de plus en plus longtemps entre les essais (1 s, 2 s, 4 s), avec un peu d'aléatoire."],
  // 16
  ["eval", "Évaluation (eval)", "ia", 16, "Jeu de cas de test avec une note automatique pour mesurer si un prompt ou un modèle s'améliore."],
  ["benchmark", "Benchmark", "ia", 16, "Épreuve standard qui compare des modèles. Utile, mais pas toujours représentative de ton cas."],
  ["structured-output", "Sortie structurée", "ia", 16, "Réponse du modèle contrainte à un format (JSON validé) pour être lue par du code."],
  // 17
  ["tool-use", "Tool use", "ia", 17, "Le modèle demande l'exécution d'un outil (recherche, calcul, API) et reçoit le résultat."],
  ["function-calling", "Function calling", "ia", 17, "Nom courant de l'appel d'outils : le modèle renvoie le nom d'une fonction et ses arguments."],
  ["timeout", "Timeout", "infra", 17, "Délai maximum d'attente avant d'abandonner un appel."],
  ["idempotency", "Idempotence", "infra", 17, "Rejouer la même opération plusieurs fois donne le même résultat, donc réessayer sans danger."],
  // 18
  ["rag", "RAG", "ia", 18, "Retrieval-Augmented Generation : retrouver des passages pertinents puis les donner au modèle pour répondre."],
  ["chunking", "Découpage (chunking)", "ia", 18, "Couper les documents en morceaux de taille utile avant de les vectoriser."],
  ["vector-db", "Base vectorielle", "data", 18, "Base qui stocke des embeddings et retrouve les plus proches d'une requête."],
  // 19
  ["relational", "Base relationnelle", "data", 19, "Données en tables liées par des clés, interrogées en SQL. Exemple : PostgreSQL."],
  ["db-index", "Index de base de données", "data", 19, "Structure qui accélère la recherche sur une colonne, au prix d'écritures plus lentes."],
  ["query-opt", "Optimisation de requête", "data", 19, "Lire le plan d'exécution et corriger : index manquant, jointure coûteuse, lecture inutile."],
  ["n-plus-1", "Requêtes N+1", "data", 19, "Une requête pour la liste puis une par élément. Se règle avec une jointure ou un chargement groupé."],
  // 20
  ["orm", "ORM", "data", 20, "Couche qui mappe des tables à des objets du code. Prisma en est un."],
  ["graphql", "GraphQL", "dev", 20, "Langage de requête d'API : le client décrit exactement les champs voulus, en une seule requête."],
  ["pgvector", "pgvector", "data", 20, "Extension PostgreSQL qui stocke et recherche des vecteurs."],
  ["nosql", "NoSQL", "data", 20, "Bases non relationnelles : documents, clé-valeur, graphes. Souvent choisies pour la souplesse ou l'échelle."],
  ["conn-pool", "Pool de connexions", "data", 20, "Ensemble de connexions ouvertes réutilisées pour ne pas en recréer à chaque requête."],
  // 21
  ["hybrid-search", "Recherche hybride", "ia", 21, "Combiner recherche par mots-clés et recherche vectorielle pour de meilleurs résultats."],
  ["reranking", "Reclassement (reranking)", "ia", 21, "Second passage qui réordonne les résultats retrouvés avec un modèle plus fin."],
  ["contextual-retrieval", "Contextual retrieval", "ia", 21, "Ajouter à chaque morceau un court contexte de son document avant de l'indexer."],
  ["prompt-caching", "Cache de prompt", "ia", 21, "Réutiliser le début d'un prompt déjà traité pour réduire coût et délai."],
  // 22
  ["caching", "Cache", "infra", 22, "Garder un résultat coûteux à portée pour le resservir vite."],
  ["cdn", "CDN", "infra", 22, "Réseau de serveurs répartis qui servent les fichiers depuis un point proche de l'utilisateur."],
  ["edge-cache", "Cache en bordure", "infra", 22, "Cache situé au plus près de l'utilisateur, souvent chez le CDN."],
  ["cache-invalidation", "Invalidation de cache", "infra", 22, "Décider quand une valeur gardée n'est plus bonne. Réputée l'un des deux problèmes difficiles de l'informatique."],
  ["iam", "IAM", "secu", 22, "Gestion des identités et des accès : qui peut faire quoi sur quelle ressource."],
  ["oauth", "OAuth", "secu", 22, "Protocole qui permet de donner à une application un accès limité sans lui confier le mot de passe."],
  ["jwt", "JWT", "secu", 22, "Jeton signé contenant des informations d'identité, vérifiable sans appeler la base. À faire expirer et renouveler."],
  // 23
  ["agent-loop", "Boucle d'agent", "ia", 23, "Cycle répété : le modèle réfléchit, appelle un outil, lit le résultat, recommence jusqu'à avoir fini."],
  ["gateway", "Gateway IA", "ia", 23, "Point d'entrée unique vers plusieurs modèles : clés, quotas, journaux, bascule en cas de panne."],
  ["api-gateway", "API Gateway", "infra", 23, "Porte d'entrée des API : authentification, limites de débit, routage vers les services."],
  ["orchestrator", "Orchestrateur", "ia", 23, "Composant qui répartit le travail entre plusieurs agents ou étapes et assemble les résultats."],
  // 24
  ["mcp", "MCP", "ia", 24, "Model Context Protocol : standard ouvert pour brancher un modèle à des outils et des données."],
  ["grpc", "gRPC", "infra", 24, "Appels de procédure distants rapides entre services, avec contrats typés (Protocol Buffers)."],
  ["api-versioning", "Versionnage d'API", "dev", 24, "Faire évoluer une API sans casser les clients : /v2, en-têtes, période de dépréciation."],
  ["semver", "Semantic Versioning", "dev", 24, "Numérotation MAJEUR.MINEUR.CORRECTIF qui dit si une mise à jour casse la compatibilité."],
  // 25
  ["websocket", "WebSocket", "infra", 25, "Connexion bidirectionnelle durable entre navigateur et serveur."],
  ["long-polling", "Long polling", "infra", 25, "Le client demande, le serveur garde la requête ouverte jusqu'à avoir une nouveauté."],
  ["sse", "Server-Sent Events", "infra", 25, "Flux à sens unique du serveur vers le navigateur, simple et reconnecté automatiquement."],
  ["pubsub", "Pub/Sub", "infra", 25, "Des émetteurs publient sur un sujet, des abonnés le reçoivent sans se connaître."],
  // 26
  ["skill", "Skill", "ia", 26, "Dossier d'instructions et de fichiers que l'agent charge seulement quand la tâche le demande."],
  ["context-engineering", "Ingénierie du contexte", "ia", 26, "Choisir ce qui entre dans la fenêtre de contexte : peu, pertinent, bien ordonné."],
  ["cron", "Cron job", "dev", 26, "Tâche lancée automatiquement à heures fixes, décrite par une expression comme 0 7 * * *."],
  ["feature-flag", "Feature flag", "dev", 26, "Interrupteur qui active une fonctionnalité sans redéployer, utile pour tester progressivement."],
  // 27
  ["subagent", "Sous-agent", "ia", 27, "Agent lancé par un autre avec son propre contexte, qui rend un résumé court."],
  ["message-queue", "File de messages", "infra", 27, "Tampon où des producteurs déposent des tâches que des consommateurs traitent à leur rythme."],
  ["race-condition", "Race condition", "dev", 27, "Résultat qui dépend de l'ordre imprévisible de deux opérations concurrentes."],
  ["thread-safety", "Thread safety", "dev", 27, "Code qui reste correct quand plusieurs fils d'exécution l'utilisent en même temps."],
  // 28
  ["token-budget", "Budget de tokens", "ia", 28, "Plafond de tokens alloué à une tâche pour contrôler coût et dérive."],
  ["cost-opt", "Optimisation des coûts", "infra", 28, "Réduire la facture sans dégrader le service : bon modèle, cache, tailles adaptées, extinction."],
  ["latency", "Latence", "infra", 28, "Temps entre la demande et la réponse."],
  ["throughput", "Débit", "infra", 28, "Quantité de requêtes ou de données traitées par seconde."],
  // 29
  ["p99", "Latence P99", "infra", 29, "Valeur sous laquelle tombent 99 % des requêtes. Révèle les lenteurs que la moyenne cache."],
  ["tail-latency", "Latence de queue", "infra", 29, "Les requêtes les plus lentes, qui pèsent lourd quand un appel en déclenche beaucoup d'autres."],
  ["load-balancing", "Répartition de charge", "infra", 29, "Distribuer les requêtes entre plusieurs serveurs identiques."],
  ["reverse-proxy", "Reverse proxy", "infra", 29, "Serveur placé devant tes applications qui reçoit les requêtes, les répartit et gère TLS et cache."],
  // 30
  ["prompt-injection", "Injection de prompt", "secu", 30, "Texte malveillant glissé dans les données qui détourne les consignes du modèle."],
  ["ssrf", "SSRF", "secu", 30, "Faire appeler au serveur une adresse interne choisie par l'attaquant."],
  ["xss", "XSS", "secu", 30, "Injection de script dans une page vue par d'autres utilisateurs."],
  ["sqli", "Injection SQL", "secu", 30, "Entrée utilisateur interprétée comme du SQL. On se protège avec des requêtes paramétrées."],
  ["csrf", "CSRF", "secu", 30, "Faire exécuter une action à un utilisateur connecté à son insu depuis un autre site."],
  ["cors", "CORS", "secu", 30, "Règles du navigateur qui disent quels sites peuvent appeler une API d'une autre origine."],
  // 31
  ["docker", "Docker", "infra", 31, "Outil pour empaqueter une application et ses dépendances dans une image exécutable partout."],
  ["container", "Conteneur", "infra", 31, "Processus isolé qui partage le noyau de la machine, plus léger qu'une machine virtuelle."],
  ["build-cache", "Cache de build", "dev", 31, "Réutiliser les étapes de construction inchangées pour accélérer builds et pipelines."],
  ["dependency-hell", "Dependency hell", "dev", 31, "Conflits entre versions de dépendances qui rendent l'installation impossible ou instable."],
  ["secrets", "Gestion des secrets", "secu", 31, "Stocker clés et mots de passe dans un coffre dédié, jamais dans le code ni l'image."],
  // 32
  ["kubernetes", "Kubernetes", "infra", 32, "Orchestrateur qui déploie, répartit, redémarre et met à l'échelle des conteneurs."],
  ["health-check", "Health check", "infra", 32, "Appel régulier qui vérifie qu'un service répond correctement."],
  ["probes", "Sondes liveness et readiness", "infra", 32, "Liveness : le conteneur est-il vivant ? Readiness : peut-il recevoir du trafic ?"],
  ["service-discovery", "Service discovery", "infra", 32, "Mécanisme par lequel les services retrouvent l'adresse des autres sans configuration manuelle."],
  ["autoscaling", "Autoscaling", "infra", 32, "Ajuster automatiquement le nombre d'instances selon la charge."],
  ["horizontal-scaling", "Mise à l'échelle horizontale", "infra", 32, "Ajouter des machines plutôt que d'agrandir une seule."],
  ["vertical-scaling", "Mise à l'échelle verticale", "infra", 32, "Donner plus de CPU ou de mémoire à la même machine."],
  // 33
  ["gitops", "GitOps", "infra", 33, "L'état voulu de l'infrastructure vit dans Git, un outil le fait converger."],
  ["argocd", "Argo CD", "infra", 33, "Outil GitOps pour Kubernetes : compare Git et le cluster et synchronise."],
  ["blue-green", "Déploiement blue-green", "infra", 33, "Deux environnements identiques : on bascule le trafic de l'ancien vers le nouveau d'un coup."],
  ["canary", "Canary release", "infra", 33, "Envoyer la nouvelle version à une petite part des utilisateurs avant de généraliser."],
  ["rolling", "Rolling deployment", "infra", 33, "Remplacer les instances par lots, sans interruption."],
  // 34
  ["rollback", "Rollback", "infra", 34, "Revenir à la version précédente quand un déploiement se passe mal."],
  ["iac", "Infrastructure as Code", "infra", 34, "Décrire l'infrastructure dans des fichiers versionnés, reproductibles et relisables."],
  ["terraform", "Terraform", "infra", 34, "Outil d'infrastructure as code qui planifie puis applique des ressources cloud."],
  ["helm", "Helm", "infra", 34, "Gestionnaire de paquets pour Kubernetes : modèles de manifestes paramétrables."],
  ["db-migration", "Migration de base de données", "data", 34, "Script versionné qui fait évoluer le schéma, appliqué dans l'ordre."],
  ["schema-versioning", "Versionnage de schéma", "data", 34, "Suivre les changements de structure pour que code et base restent compatibles."],
  ["backups", "Sauvegardes", "infra", 34, "Copies restaurables des données. Une sauvegarde jamais restaurée en test n'est pas une preuve."],
  // 35
  ["monitoring", "Monitoring", "infra", 35, "Surveiller l'état d'un système avec des mesures et des alertes."],
  ["logging", "Logging", "infra", 35, "Journaliser les événements. Mieux vaut des journaux structurés et corrélables."],
  ["tracing", "Distributed tracing", "infra", 35, "Suivre une requête à travers plusieurs services avec un identifiant commun."],
  ["metrics", "Métriques", "infra", 35, "Mesures numériques dans le temps : requêtes par seconde, erreurs, latence."],
  // 36
  ["alerts", "Alertes", "infra", 36, "Notifications déclenchées quand une mesure franchit un seuil. À réserver à ce qui demande une action."],
  ["slo", "SLO", "infra", 36, "Objectif de niveau de service, par exemple 99,9 % de requêtes réussies sur 30 jours."],
  ["sli", "SLI", "infra", 36, "L'indicateur mesuré pour suivre un SLO, par exemple la part de requêtes réussies."],
  ["error-budget", "Budget d'erreur", "infra", 36, "Marge d'échec que l'on se permet : 100 % moins le SLO. Épuisé, on arrête de livrer du nouveau."],
  ["observability", "Observabilité", "infra", 36, "Capacité de comprendre l'état interne d'un système à partir de ses journaux, métriques et traces."],
  ["incident", "Incident", "infra", 36, "Événement qui dégrade le service et demande une réponse organisée."],
  ["oncall", "Astreinte (on-call)", "infra", 36, "Rotation où une personne répond aux alertes en dehors des heures de travail."],
  ["postmortem", "Post-mortem", "infra", 36, "Analyse écrite et sans blâme d'un incident : chronologie, causes, actions."],
  // 37
  ["replication", "Réplication", "data", 37, "Copier les données sur plusieurs nœuds pour la disponibilité et la lecture."],
  ["sharding", "Sharding", "data", 37, "Découper les données entre plusieurs bases selon une clé pour dépasser la capacité d'une seule."],
  ["partitioning", "Partitionnement", "data", 37, "Découper une grande table en morceaux, par date ou plage, pour la gérer plus facilement."],
  ["read-replica", "Réplica en lecture", "data", 37, "Copie de la base utilisée pour les lectures afin de soulager la principale."],
  ["leader-election", "Élection de leader", "infra", 37, "Procédure par laquelle des nœuds choisissent celui qui coordonne."],
  ["cap", "Théorème CAP", "data", 37, "En cas de coupure réseau, on choisit entre cohérence et disponibilité."],
  // 38
  ["eventual-consistency", "Cohérence à terme", "data", 38, "Les copies divergent un moment puis convergent si plus rien ne change."],
  ["backpressure", "Contre-pression", "infra", 38, "Un consommateur lent ralentit ou refuse le producteur plutôt que de se faire submerger."],
  ["saga", "Pattern Saga", "infra", 38, "Transaction répartie découpée en étapes locales, chacune avec une action de compensation."],
  ["distributed-tx", "Transaction distribuée", "data", 38, "Opération qui doit réussir ou échouer ensemble sur plusieurs systèmes. Coûteuse, on l'évite si possible."],
  ["dlq", "Dead letter queue", "infra", 38, "File où l'on met les messages qui échouent après plusieurs essais, pour les examiner."],
  ["circuit-breaker", "Circuit breaker", "infra", 38, "Coupe les appels vers un service en panne pour éviter l'effet domino, puis réessaie plus tard."],
  // 39
  ["fde", "FDE", "fde", 39, "Forward Deployed Engineer : ingénieur qui travaille chez ou avec le client pour déployer et adapter une solution."],
  ["pilot", "Pilote", "fde", 39, "Déploiement réduit et mesuré qui sert à prouver la valeur avant de généraliser."],
  ["optimistic-lock", "Verrou optimiste", "data", 39, "On suppose qu'il n'y aura pas de conflit et on vérifie à l'écriture avec un numéro de version."],
  ["pessimistic-lock", "Verrou pessimiste", "data", 39, "On bloque la ressource dès la lecture pour que personne d'autre ne la modifie."],
  ["distributed-lock", "Verrou distribué", "infra", 39, "Verrou partagé entre plusieurs machines. Délicat : expiration, pannes, horloges."],
  ["deadlock", "Interblocage", "dev", 39, "Deux opérations s'attendent mutuellement et ne progressent plus."],
  // 40
  ["process-mapping", "Cartographie de processus", "fde", 40, "Décrire étape par étape comment le travail se fait, pour voir où l'automatisation aide."],
  ["memory-leak", "Fuite mémoire", "dev", 40, "Mémoire réservée jamais libérée, qui grossit jusqu'à la panne."],
  ["gc", "Garbage collection", "dev", 40, "Libération automatique de la mémoire que plus rien n'utilise, au prix de pauses."],
  // 41
  ["baseline", "Mesure de référence", "fde", 41, "Mesure faite avant le changement pour pouvoir prouver le gain après."],
  ["roi", "ROI", "fde", 41, "Retour sur investissement : gains moins coûts, rapportés aux coûts."],
  ["cold-start", "Cold start", "infra", 41, "Délai de démarrage d'une fonction ou d'un conteneur éteint avant sa première réponse."],
  ["serverless-limits", "Limites du serverless", "infra", 41, "Durée d'exécution, mémoire, concurrence et démarrage à froid bornés par la plateforme."],
  // 42
  ["tls", "TLS", "secu", 42, "Protocole qui chiffre et authentifie les échanges, c'est le S de HTTPS."],
  ["enc-rest", "Chiffrement au repos", "secu", 42, "Données chiffrées sur le disque ou la base."],
  ["enc-transit", "Chiffrement en transit", "secu", 42, "Données chiffrées pendant leur trajet sur le réseau."],
  // 43
  ["change-management", "Conduite du changement", "fde", 43, "Accompagner les gens pour que le nouvel outil soit vraiment utilisé : formation, écoute, relais."],
  ["adoption", "Adoption", "fde", 43, "Part des personnes visées qui utilisent réellement l'outil, et à quelle fréquence."],
  ["waf", "WAF", "secu", 43, "Pare-feu applicatif web qui filtre les requêtes malveillantes."],
  ["ddos", "Protection DDoS", "secu", 43, "Défense contre les attaques qui saturent un service avec un trafic massif."],
  // 44
  ["governance", "Gouvernance IA", "fde", 44, "Règles, responsabilités et contrôles sur l'usage de l'IA : données, validation, traçabilité."],
  ["failover", "Failover", "infra", 44, "Bascule automatique vers un système de secours en cas de panne."],
  ["multi-region", "Déploiement multi-régions", "infra", 44, "Faire tourner le service dans plusieurs régions pour résister à une panne régionale."],
  ["disaster-recovery", "Reprise après sinistre", "infra", 44, "Plan pour redémarrer après une panne majeure, avec des objectifs de temps et de perte de données."],
  // 45
  ["chaos", "Chaos engineering", "infra", 45, "Provoquer des pannes contrôlées pour vérifier que le système tient."],
  ["network-partition", "Partition réseau", "infra", 45, "Coupure qui sépare des nœuds qui continuent de fonctionner chacun de leur côté."],
  ["clock-skew", "Décalage d'horloge", "infra", 45, "Les horloges de deux machines diffèrent, ce qui fausse l'ordre des événements."],
];

export const GLOSSARY: Term[] = T.map(([id, term, cat, w, def]) => ({ id, term, cat, w, def }));
export const TERM_BY_ID: Record<string, Term> = Object.fromEntries(GLOSSARY.map((t) => [t.id, t]));
export const termsOfWeek = (n: number) => GLOSSARY.filter((t) => t.w === n);

export const explainUrl = (term: string) => `https://fr.wikipedia.org/w/index.php?search=${encodeURIComponent(term.replace(/\s*\(.*\)/, ""))}`;
export const videoUrl = (term: string) => `https://www.youtube.com/results?search_query=${encodeURIComponent(term + " explication français")}`;

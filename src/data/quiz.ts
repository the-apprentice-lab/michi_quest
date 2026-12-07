export type Question = {
  id: string;
  w: number; // semaine où la notion est vue
  terms: string[];
  q: string;
  choices: string[];
  a: number; // index de la bonne réponse
  why: string;
};

const Q = (id: string, w: number, terms: string[], q: string, choices: string[], a: number, why: string): Question => ({ id, w, terms, q, choices, a, why });

// Banque de départ : semaines 1 à 14. La skill /add-quiz en ajoute chaque semaine.
export const QUESTIONS: Question[] = [
  Q("q001", 1, ["token"], "Un modèle de langage lit le mot « internationalisation ». Que reçoit-il réellement ?", ["Le mot entier comme un seul symbole", "Une suite de tokens, souvent plusieurs morceaux du mot", "Chaque lettre séparément, toujours", "Une image du mot"], 1, "Le texte est découpé en tokens, des morceaux de mots. Un mot long ou rare donne plusieurs tokens."),
  Q("q002", 1, ["context-window"], "Ta conversation devient très longue et le modèle semble oublier le début. Quelle est la cause la plus probable ?", ["Le modèle se fatigue", "La fenêtre de contexte est pleine ou mal utilisée", "Le serveur est lent", "La température est trop haute"], 1, "Le modèle ne voit que ce qui tient dans sa fenêtre de contexte, et il exploite moins bien le milieu d'un très long contexte."),
  Q("q003", 1, ["llm"], "Que fait fondamentalement un LLM pendant la génération ?", ["Il cherche la réponse dans une base de faits", "Il prédit le token suivant à partir de ce qui précède", "Il exécute des règles écrites à la main", "Il copie un texte de son entraînement"], 1, "Un LLM calcule des probabilités pour le token suivant, le choisit, puis recommence."),
  Q("q004", 1, ["prompt"], "Quelle consigne a le plus de chances d'améliorer une réponse ?", ["« Fais mieux »", "« Résume ce texte en 3 puces pour un manager pressé, ton neutre »", "« Sois intelligent »", "« Réponds vite »"], 1, "Un prompt efficace précise la tâche, le public, le format et les contraintes."),

  Q("q010", 3, ["bash"], "Quelle commande affiche le dossier courant ?", ["ls", "cd", "pwd", "cat"], 2, "pwd (print working directory) affiche le chemin du dossier courant. ls liste son contenu."),
  Q("q011", 3, ["env-var"], "Pourquoi mettre une clé d'API dans une variable d'environnement plutôt que dans le code ?", ["Le code s'exécute plus vite", "Elle ne finit pas dans Git et change selon l'environnement", "Python l'exige", "Pour la rendre publique"], 1, "Un secret dans le dépôt est exposé à vie. Une variable se règle par environnement sans toucher au code."),
  Q("q012", 3, ["cli"], "Dans `git commit -m \"fix\"`, que représente `-m` ?", ["Un mode", "Une option qui fournit le message du commit", "Un dossier", "Une branche"], 1, "Les options modifient le comportement d'une commande. -m passe le message directement."),
  Q("q013", 3, [], "En Python, quelle structure est modifiable après création ?", ["tuple", "str", "list", "int"], 2, "Une liste est mutable. Tuple, chaîne et entier ne le sont pas."),

  Q("q020", 4, ["ci"], "Que fait la CI en premier lieu ?", ["Elle écrit le code à ta place", "Elle construit et teste chaque changement automatiquement", "Elle déploie en production, toujours", "Elle sauvegarde la base"], 1, "L'intégration continue vérifie à chaque push que le projet se construit et que les tests passent."),
  Q("q021", 4, ["ci", "cd"], "Quelle est la différence entre CI et CD ?", ["Aucune", "CI vérifie et intègre, CD livre ou déploie la version validée", "CI est pour le front, CD pour le back", "CD vient avant CI"], 1, "CI : construire et tester. CD : livrer ou déployer automatiquement ce qui a passé les tests."),
  Q("q022", 4, ["pipeline", "job"], "Dans un pipeline, que regroupe un job ?", ["Un utilisateur", "Une suite d'étapes exécutées ensemble sur un même runner", "Un dépôt", "Une branche"], 1, "Un pipeline contient des jobs, un job contient des étapes."),
  Q("q023", 4, [], "Quel message d'erreur Python lis-tu en premier dans une trace ?", ["La première ligne en haut", "La dernière ligne, qui nomme l'exception", "Aucune, il faut tout relancer", "La ligne la plus longue"], 1, "La dernière ligne donne le type et le message de l'erreur. Les lignes au-dessus montrent le chemin pour y arriver."),

  Q("q030", 5, ["makefile"], "À quoi sert principalement un Makefile dans un projet moderne ?", ["Compiler uniquement du C", "Donner des noms courts à des commandes répétitives du projet", "Remplacer Git", "Gérer les mots de passe"], 1, "On y met make test, make run, make lint : tout le monde lance les mêmes commandes."),
  Q("q031", 5, ["proxy"], "Un proxy classique se place :", ["Devant le serveur, côté serveur", "Entre le client et Internet, au nom du client", "Dans la base", "Dans le DNS"], 1, "Un proxy (direct) agit pour le client. Un reverse proxy agit pour le serveur."),
  Q("q032", 5, ["worker", "workload"], "Un « worker » dans une architecture de traitement est :", ["Un employé", "Un processus qui prend des tâches dans une file et les traite", "Un serveur web statique", "Un type de base de données"], 1, "Les workers consomment des tâches de fond, ce qui évite de bloquer les requêtes utilisateur."),
  Q("q033", 5, [], "Quelle commande Git montre ce qui a changé et n'est pas encore indexé ?", ["git log", "git status", "git diff", "git push"], 2, "git diff montre les modifications du dossier de travail. git status résume les fichiers concernés."),

  Q("q040", 6, ["dns"], "Que fait le DNS quand tu tapes un nom de site ?", ["Il chiffre la page", "Il traduit le nom en adresse IP", "Il télécharge le site", "Il bloque les publicités"], 1, "Le DNS est l'annuaire des noms de domaine."),
  Q("q041", 6, ["tcp-udp"], "Pour un appel vidéo en direct où un paquet perdu n'est pas dramatique, on préfère souvent :", ["TCP", "UDP", "FTP", "SMTP"], 1, "UDP évite les retransmissions qui ajoutent du retard, au prix d'une perte occasionnelle."),
  Q("q042", 6, ["webhook"], "Quelle est la différence entre un webhook et une interrogation régulière (polling) ?", ["Aucune", "Le webhook est poussé par le service quand l'événement arrive", "Le webhook est plus lent", "Le polling est chiffré"], 1, "Avec un webhook, c'est le service qui t'appelle. Avec le polling, c'est toi qui demandes en boucle."),

  Q("q050", 7, ["harness", "agent"], "Dans « Claude Code », que désigne le harness ?", ["Le modèle lui-même", "Le logiciel autour du modèle : boucle, outils, permissions", "Le serveur d'Anthropic", "Le terminal"], 1, "Le harness orchestre le modèle : il lit tes fichiers, exécute des outils et applique les permissions."),
  Q("q051", 7, ["workspace-context"], "Pour améliorer les résultats d'un agent de code, le geste le plus efficace est souvent :", ["Écrire des prompts plus longs à chaque fois", "Mettre en place un CLAUDE.md et un dossier bien rangé", "Changer de modèle chaque jour", "Désactiver les permissions"], 1, "Un espace de travail clair et des consignes stables valent mieux que des prompts répétés."),
  Q("q052", 7, ["system-prompt"], "Le system prompt sert à :", ["Stocker l'historique", "Poser le rôle et les règles de fond avant la conversation", "Chiffrer les messages", "Régler la température"], 1, "Il fixe le cadre : rôle, ton, contraintes, format."),

  Q("q060", 8, ["hallucination"], "Quelle pratique réduit le plus les hallucinations sur des faits précis ?", ["Mettre la température à 2", "Fournir les sources dans le contexte et demander de citer", "Poser la question plusieurs fois et prendre la plus longue", "Écrire en majuscules"], 1, "Un modèle ancré sur des documents fournis invente moins qu'un modèle qui répond de mémoire."),
  Q("q061", 8, ["guardrails"], "Un garde-fou efficace est de préférence :", ["Une phrase polie dans le prompt", "Une vérification en code autour du modèle", "Un second prompt identique", "Rien, les modèles obéissent"], 1, "Une règle appliquée par le code ne dépend pas de la bonne volonté du modèle."),

  Q("q070", 9, ["training", "inference"], "Quelle phase coûte le plus pour construire un grand modèle ?", ["Inférence d'un seul utilisateur", "Entraînement", "Tokenisation", "Affichage"], 1, "L'entraînement demande des milliers de GPU pendant des semaines. L'inférence se répète ensuite, requête après requête."),
  Q("q071", 9, ["parameters"], "Un modèle « 7B » signifie :", ["7 Go de données d'entraînement", "7 milliards de paramètres", "7 milliards de tokens de contexte", "7 couches"], 1, "B veut dire billion (milliard) de paramètres, les poids appris."),
  Q("q072", 9, ["overfitting"], "Un modèle excellent sur ses données d'entraînement et mauvais sur des données neuves souffre de :", ["Sous-apprentissage", "Surapprentissage", "Quantification", "Latence"], 1, "Il a mémorisé au lieu de généraliser."),

  Q("q080", 10, ["tokenization", "bpe"], "Pourquoi un texte en français coûte souvent plus de tokens qu'en anglais pour le même sens ?", ["Le français est plus poli", "Le vocabulaire des tokenizers est surtout construit sur l'anglais, donc plus de morceaux", "Les accents sont interdits", "C'est faux, c'est identique"], 1, "Les mots anglais courants sont souvent un seul token, d'autres langues se fragmentent davantage."),
  Q("q081", 10, ["bpe"], "Le principe du BPE est :", ["Supprimer les mots rares", "Fusionner progressivement les paires de symboles les plus fréquentes", "Traduire en anglais", "Compresser en JPEG"], 1, "On part de caractères et l'on fusionne les paires fréquentes pour former le vocabulaire."),

  Q("q090", 11, ["attention"], "Que permet le mécanisme d'attention ?", ["Réduire la taille du modèle", "Pondérer l'importance des autres tokens pour interpréter chacun", "Chiffrer les données", "Accélérer le disque"], 1, "Chaque token « regarde » les autres avec des poids pour construire sa représentation."),
  Q("q091", 11, ["embedding"], "Deux phrases au sens proche ont des embeddings :", ["Totalement différents", "Proches dans l'espace vectoriel", "Identiques", "De tailles différentes"], 1, "Les embeddings placent les textes de sens voisin à des positions voisines."),
  Q("q092", 11, ["transformer"], "Qu'est-ce qui rend le transformer plus facile à entraîner sur GPU que les anciens réseaux récurrents ?", ["Il utilise moins de données", "Il traite tous les tokens d'une séquence en parallèle", "Il n'a pas de paramètres", "Il fonctionne sans maths"], 1, "L'attention permet de calculer sur toute la séquence en parallèle, adapté aux GPU."),

  Q("q100", 12, ["fine-tuning"], "Quand le fine-tuning est-il le plus pertinent ?", ["Pour ajouter des faits qui changent chaque jour", "Pour imposer un style ou un format stable sur beaucoup d'exemples", "Pour réduire la facture à zéro", "Quand on n'a aucune donnée"], 1, "Pour des faits changeants, on préfère RAG. Le fine-tuning façonne le comportement."),
  Q("q101", 12, ["rlhf"], "Le RLHF sert à :", ["Compresser le modèle", "Aligner les réponses sur des préférences humaines", "Créer le vocabulaire", "Accélérer l'inférence"], 1, "Des évaluateurs classent des réponses, le modèle apprend à produire celles préférées."),
  Q("q102", 12, ["moe"], "Dans un modèle Mixture of Experts, à chaque token :", ["Tous les experts s'activent", "Seuls quelques experts choisis s'activent", "Un humain choisit l'expert", "Aucun expert ne s'active"], 1, "C'est ce qui permet un grand nombre de paramètres pour un coût de calcul par token plus faible."),

  Q("q110", 13, ["vram"], "Pourquoi la VRAM est-elle le facteur limitant pour faire tourner un modèle en local ?", ["Elle stocke l'historique du navigateur", "Les poids du modèle doivent y tenir pour un calcul rapide", "Elle chauffe moins", "Elle remplace le disque"], 1, "Un modèle dont les poids ne tiennent pas en VRAM devient très lent ou ne charge pas."),
  Q("q111", 13, ["quantization"], "Quantifier un modèle de 16 bits à 4 bits :", ["Quadruple sa précision", "Réduit fortement la mémoire, avec une perte de qualité à mesurer", "Le rend open source", "Supprime la fenêtre de contexte"], 1, "On échange un peu de qualité contre de la mémoire et de la vitesse."),
  Q("q112", 13, ["open-weight"], "« Open weight » signifie :", ["Le code d'entraînement et les données sont publics", "Les poids du modèle sont téléchargeables", "Le modèle est gratuit à vie", "Le modèle est sans filtre"], 1, "Pas forcément open source : les données et le code d'entraînement peuvent rester fermés."),
  Q("q113", 13, ["gpu"], "Pourquoi un GPU bat un CPU pour un réseau de neurones ?", ["Il a une meilleure horloge", "Il fait des milliers de multiplications de matrices en parallèle", "Il consomme moins", "Il n'a pas besoin de mémoire"], 1, "Les réseaux reposent sur des opérations de matrices très parallélisables."),

  Q("q120", 14, ["temperature"], "Tu veux des réponses reproductibles pour une extraction de données. Tu règles la température :", ["Haute", "Basse, proche de 0", "Au hasard", "Négative"], 1, "Une température basse rend la sortie plus déterministe."),
  Q("q121", 14, ["kv-cache"], "Le KV cache sert à :", ["Stocker tes mots de passe", "Éviter de recalculer l'attention des tokens déjà traités", "Compresser les images", "Choisir le modèle"], 1, "Il accélère la génération token par token en gardant les clés et valeurs déjà calculées."),
  Q("q122", 14, ["context-window", "token"], "Tu envoies 60 000 tokens dans un modèle à 100 000 de fenêtre et tu demandes 50 000 tokens de sortie. Que se passe-t-il ?", ["Tout passe", "La sortie sera coupée, entrée et sortie partagent la fenêtre", "Le modèle refuse de répondre", "Le coût est divisé par deux"], 1, "Entrée et sortie comptent dans la même fenêtre : 60 000 + 50 000 dépasse 100 000."),
];

export const QUESTION_BY_ID: Record<string, Question> = Object.fromEntries(QUESTIONS.map((q) => [q.id, q]));

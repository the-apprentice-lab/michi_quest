# Handoff Michi Quest

**Mis à jour le :** 2026-12-08

## Objectif
Plateforme de suivi du parcours IA (14 déc. 2026 au 31 oct. 2027). Thème Japon sombre, priorité à l'UX.

## État
Branche `main`, poussée sur GitHub après chaque lot (accord donné). Dépôt : `the-apprentice-lab/michi_quest`. CI verte le 8 décembre.
**Déploiement Vercel non confirmé** : GitHub n'a aucun déploiement enregistré.

## Fait (lint, build, captures ordinateur et mobile)
- Accueil : date qui change seule, calendrier cliquable avec mois, légende, examens et échéances, avance sur les jours suivants.
- Bouton « Étudier » : cours du jour, recherche, compte à rebours.
- Projets : page, dossier par projet (description, stack, archi, dépôt, dates, sprints), kanban avec epics et tags.
- Mots rangés par semaine, vidéos (recherche YouTube) et article, 3 niveaux nommés.
- Sites classés avec jeux CSS, JS, TypeScript. Certifs partenaires retirées. Notes supprimée. XP et badges.
- Python en semaines 1, 3, 4, 6, 7, 8. Moins de liens roadmap.sh en cours principal.

## Non vérifié
- Connexion Supabase réelle et synchro entre deux appareils.
- Clics sur « Commencer », dossier projet et édition de cartes.

## À faire ensuite
1. Confirmer avec elle que Vercel déploie, puis recueillir son retour d'usage.
2. Vidéos choisies à la main par notion (aujourd'hui : recherche YouTube).
3. Python après la semaine 8 : seulement via les exercices et projets, à confirmer avec elle.
4. Modifier la plateforme en parlant à Claude sans ordinateur : serveur MCP prévu semaine 24.
5. `dataintensive.net` n'a pas répondu à `npm run check:links`.

## Décisions
- Projet phare : Kaizen Kit, un seul. Tous les mini projets gardés, répartis selon les cours.
- XP : minutes faites, +30 si journée finie, facultatif plafonné à 60.
- Le code Supabase côté serveur proposé par leur tableau de bord n'est pas utilisé.

## En attente d'elle
- Variables `NEXT_PUBLIC_SUPABASE_*` sur Vercel, `supabase/schema.sql`, Redirect URLs.
- Prix des examens Google à revérifier avant inscription.

## Pièges
- Le dépôt est au format Git SHA-256 : `actions/checkout` v6.0.3 minimum. D'autres services peuvent ne pas le gérer (à vérifier pour Vercel).
- Identifiants de tâches `date#position` : ne pas réordonner `weekTasks` après le 14 décembre.
- Nouvelles cartes de `src/data/backlog.ts` : augmenter `SEED_V` dans `store.ts`.
- La migration et les écritures automatiques ne doivent pas changer `updatedAt`.
- L'identifiant du projet de veille reste `kawaraban`, affiché « Monomi Daily ».
- Les fichiers `.env*` sont interdits en lecture et écriture pour Claude.

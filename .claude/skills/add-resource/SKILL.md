---
name: add-resource
description: Ajouter une ressource d'apprentissage (cours, vidéo, article, certification) à src/data/resources.ts et la rattacher à une semaine, après avoir vérifié sa source. À utiliser quand elle colle un lien ou demande d'ajouter un cours.
---

# Ajouter une ressource

1. Ouvrir la page (WebFetch) et vérifier : titre exact, éditeur, gratuit ou payant, durée annoncée, certificat ou non. Si la page est inaccessible (Instagram, connexion requise), le dire et demander le titre.
2. Chercher un doublon ou un équivalent déjà présent dans `src/data/resources.ts`. S'il existe, ne rien ajouter et le dire.
3. Ajouter une entrée avec un `id` court en minuscules, le bon `type`, des `hours` estimées (mettre 0 pour une plateforme sans durée), et une `note` si une condition s'applique.
4. Proposer la semaine où la placer (`main` ou `extra` dans `src/data/weeks.ts`) selon le sujet et la charge. Ne pas dépasser environ 6 h de ressources principales par semaine.
5. `npm run lint`, puis résumer en deux lignes.

Pour les vidéos ou posts Instagram qu'elle partage : noter le sujet et l'idée utile dans une note Michi Quest plutôt que d'en faire un cours.

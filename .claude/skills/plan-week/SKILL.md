---
name: plan-week
description: Préparer ou ajuster la semaine suivante du parcours Michi Quest : relire l'avancement, décaler ce qui n'est pas fini, alléger ou renforcer selon le rythme réel. À utiliser le dimanche soir, ou quand elle dit qu'elle est en retard ou en avance.
---

# Planifier la semaine

1. Lire l'export JSON qu'elle colle ou joint (bouton Exporter dans Stats). Sans export, lui demander : tâches terminées la semaine passée, heures réelles, notions qui coincent, énergie.
2. Comparer avec `src/data/weeks.ts` pour la semaine à venir.
3. Proposer, dans cet ordre de priorité : (a) ce qui bloque la suite (prérequis non acquis), (b) le cours principal de la semaine, (c) l'exercice du jeudi, (d) les bonus. Couper les bonus d'abord quand elle est en retard.
4. Si le retard dépasse deux semaines, proposer de décaler une phase entière plutôt que de tout compresser, et dire ce qui saute si la date cible ne bouge pas.
5. Changer les données seulement si elle valide : modifier `src/data/weeks.ts`, lancer `npm run lint`, mettre à jour le kanban en proposant des cartes.

Garder une charge de 90 minutes par jour en semaine. Le dimanche est libre, les jours de repos déclarés ne se rattrapent pas.

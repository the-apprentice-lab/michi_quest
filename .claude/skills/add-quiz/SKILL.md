---
name: add-quiz
description: Ajouter des questions de quiz à src/data/quiz.ts pour une semaine donnée du parcours Michi Quest, à partir des mots du glossaire et des ressources de la semaine. À utiliser quand elle demande de nouvelles questions, un quiz pour la semaine N, ou quand la banque ne couvre pas la semaine en cours.
---

# Ajouter des questions de quiz

1. Lire `src/data/weeks.ts` pour la semaine demandée (ou la semaine en cours si rien n'est précisé) et `src/data/glossary.ts` pour ses mots.
2. Lire les 10 dernières questions de `src/data/quiz.ts` pour garder le ton et le format `Q(id, semaine, termes, question, choix, index, explication)`.
3. Écrire 4 à 8 questions par semaine. Règles :
   - une seule bonne réponse, les mauvaises sont plausibles (erreurs réelles de débutant, pas des blagues) ;
   - tester la compréhension, pas la définition apprise par cœur : cas concret, comparaison, "que se passe-t-il si" ;
   - les choix ont des longueurs proches, la bonne réponse n'est pas toujours la plus longue ni à la même place ;
   - l'explication dit pourquoi, en une à deux phrases, et corrige l'erreur la plus tentante ;
   - `terms` ne contient que des identifiants existants du glossaire.
4. Numéroter à la suite des identifiants existants (`q130`, `q131`...). Les questions du quiz du mois sont les mêmes, filtrées par phase : en prévoir quelques-unes plus difficiles (mélanger deux notions).
5. Lancer `npm run lint`. Corriger jusqu'à zéro erreur.
6. Résumer en trois lignes : semaine couverte, nombre de questions, notions encore non testées.

Ne jamais inventer un fait technique : en cas de doute sur une notion, chercher la source officielle ou ne pas poser la question.

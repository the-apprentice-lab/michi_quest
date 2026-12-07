# Michi Quest

Plateforme de suivi d'un parcours d'apprentissage IA de 47 semaines (14 déc. 2026 au 31 oct. 2027), pour une développeuse en alternance qui vise un poste d'ingénieure IA ou de FDE.

## Principe
- Les contenus (semaines, ressources, glossaire, quiz, projets, certifications) sont des données TypeScript dans `src/data/`. Les pages les lisent, rien n'est codé en dur dans les composants.
- L'état de l'utilisatrice (cases cochées, chrono, quiz, kanban, notes) vit dans `localStorage` via `src/lib/store.ts`. Supabase est prévu au sprint de la semaine 20, schéma dans `supabase/schema.sql`.
- Pas de dépendance de graphiques ni d'UI : SVG et CSS maison, thème Japon (rose, violet, bleu, jaune néon, fond sombre). Polices : Zen Maru Gothic et Nunito via `@fontsource`.

## Commandes
- `npm run dev` : serveur local
- `npm run lint` : types et cohérence des données (`scripts/check-data.ts`)
- `npm run build` : build de production
- `npm run roadmap:md` : régénère `docs/ROADMAP.md` depuis les données

## Règles de travail
- Toute modification de `src/data/` passe par `npm run lint` : les identifiants de ressources, de termes et de projets doivent exister.
- Les textes sont en français, sans tiret cadratin, sans formules creuses. Définitions courtes et vérifiables.
- Les liens de cours doivent venir de la source officielle. Si une URL est incertaine, pointer la page d'accueil de la plateforme et le dire dans `note`.
- Les prix et conditions de certification changent : toujours revérifier avant de les modifier.
- Ne jamais mettre de données de l'entreprise (Veepee) dans ce dépôt : il peut devenir public.
- Une carte kanban = une action de moins d'une demi-journée.

## Skills du dépôt
`/add-quiz`, `/plan-week`, `/weekly-review`, `/add-resource` (voir `.claude/skills`).

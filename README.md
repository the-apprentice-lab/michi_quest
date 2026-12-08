# Michi Quest 道

道 *michi* : le chemin.

Ton cockpit d'apprentissage : plan quotidien de 90 minutes, chrono par concept, glossaire à cartes, quiz de la semaine, du mois et quiz surprise, kanban à sprints, dossiers de projets, statistiques, suivi des certifications. 47 semaines, du 14 décembre 2026 au 31 octobre 2027.


## Lancer en local
```bash
npm install
npm run dev     # http://localhost:3000
npm run lint    # types + cohérence des données
```

## Déployer gratuitement (sans Podman)
1. Crée ton organisation GitHub, puis un dépôt `michi_quest` dans l'organisation.
2. Dans ce dossier : `git init`, `git add .`, `git commit -m "Michi Quest v1"`, `git remote add origin <url>`, `git push -u origin main`.
3. Sur vercel.com, "Add New Project", choisis le dépôt, laisse les réglages par défaut (Next.js détecté). Chaque `git push` redéploie.
4. La CI GitHub (`.github/workflows/ci.yml`) vérifie les types, les données et le build à chaque push.

## Reprendre une session avec Claude
`HANDOFF.md` résume l’état du projet. `npm run check:links` teste les liens.

## Données et sauvegarde
Tout ce que tu coches, chronomètres ou écris est gardé dans le navigateur. Exporte un JSON depuis la page Compte de temps en temps. La synchronisation Supabase est la première grosse carte du kanban (schéma prêt dans `supabase/schema.sql`).

## Où modifier quoi
| Je veux changer | Fichier |
|---|---|
| Une semaine, ses ressources, son exercice | `src/data/weeks.ts` |
| Un lien de cours | `src/data/resources.ts` |
| Un mot ou une définition | `src/data/glossary.ts` |
| Des questions de quiz | `src/data/quiz.ts` (ou `/add-quiz`) |
| Dates de repos, début, cible | `src/data/config.ts` |
| Les certifications | `src/data/certs.ts` |

Après un changement : `npm run lint`. Pour relire la feuille de route entière : `docs/ROADMAP.md` (`npm run roadmap:md` la régénère).

## Parler à Claude pour modifier la plateforme
Ouvre le dossier dans Claude Code (ou VS Code avec l'extension). `CLAUDE.md` et `.claude/skills` lui donnent le contexte : `/add-quiz`, `/plan-week`, `/weekly-review`, `/add-resource`. Un serveur MCP pour déplacer des cartes depuis Claude est le petit projet de la semaine 24.

## Sauvegarde en ligne (Supabase, gratuit)
Sans cette étape, tes données restent dans le navigateur. Avec elle, elles suivent sur tous tes appareils.
1. Sur supabase.com, crée un projet (offre gratuite).
2. Dans le projet : SQL Editor, colle le contenu de `supabase/schema.sql`, Run.
3. Settings, API Keys : copie l'URL du projet et la clé `Publishable` (`sb_publishable_...`).
4. Sur Vercel : Settings, Environment Variables, ajoute `NEXT_PUBLIC_SUPABASE_URL` et `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` avec ces deux valeurs, puis redéploie. En local : mets les deux mêmes lignes dans `.env.local`, puis relance `npm run dev`.
5. Supabase, Authentication, URL Configuration : mets l'adresse de ton site Vercel dans `Site URL` et ajoute `https://ton-site.vercel.app/**` dans les `Redirect URLs`.
6. Sur le site, page Compte : entre ton e-mail, clique sur le lien reçu. La pastille en haut passe à « sauvegardé ».

La clé publishable est publique par conception. La protection vient des règles RLS du schéma : chaque ligne n'est lisible que par son propriétaire. Ne mets jamais une clé secrète (`sb_secret_...` ou `service_role`) dans le site.
Limite connue : la version la plus récente écrase l'autre. Recharge la page avant de reprendre sur un second appareil.

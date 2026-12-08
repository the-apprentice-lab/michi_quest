export type Platform = { id: string; name: string; url: string; why: string; when: string; kind: "fun" | "learn" | "ref" | "veille" };

export const KIND_LABEL: Record<Platform["kind"], string> = { fun: "Pour décompresser : CSS, JavaScript, TypeScript", learn: "Cours", ref: "Références", veille: "Veille" };

export const PLATFORMS: Platform[] = [
  { id: "froggy", name: "Flexbox Froggy", url: "https://flexboxfroggy.com/#fr", why: "Apprendre Flexbox en déplaçant des grenouilles. En français.", when: "15 minutes quand tu veux souffler.", kind: "fun" },
  { id: "gridgarden", name: "Grid Garden", url: "https://cssgridgarden.com/#fr", why: "Le même principe pour CSS Grid, avec un potager.", when: "Après Flexbox Froggy.", kind: "fun" },
  { id: "cssdiner", name: "CSS Diner", url: "https://flukeout.github.io/", why: "Maîtriser les sélecteurs CSS par petits niveaux.", when: "Soir de fatigue.", kind: "fun" },
  { id: "jsinfo", name: "JavaScript.info", url: "https://fr.javascript.info/", why: "Le cours JavaScript de référence, en français, par petits chapitres.", when: "Un chapitre à la fois.", kind: "fun" },
  { id: "exercism", name: "Exercism : TypeScript", url: "https://exercism.org/tracks/typescript", why: "Exercices TypeScript courts et gratuits.", when: "Week-end libre.", kind: "fun" },
  { id: "typehero", name: "TypeHero", url: "https://typehero.dev/", why: "Défis sur les types TypeScript.", when: "Quand les bases sont là.", kind: "fun" },
  { id: "codewars", name: "Codewars", url: "https://www.codewars.com/", why: "Petits défis en Python ou JavaScript, avec niveaux.", when: "Pour garder la main en Python.", kind: "fun" },
  { id: "cssbattle", name: "CSSBattle", url: "https://cssbattle.dev/", why: "Reproduire une cible en CSS avec le moins de caractères. Précision visuelle et jeu.", when: "Vendredi, 20 minutes de pur plaisir.", kind: "fun" },
  { id: "aiatlas", name: "AI Atlas", url: "https://aiatlas.codefirsttech.ai/#/", why: "Animations 3D des notions d'IA. Parfait pour fixer une notion avec une image.", when: "Quand une notion reste floue.", kind: "learn" },
  { id: "roadmap", name: "roadmap.sh", url: "https://roadmap.sh/", why: "Cartes de parcours. Michi Quest s'en inspire, sans les copier.", when: "En début de phase pour situer la suite.", kind: "ref" },
  { id: "academy", name: "Claude Academy", url: "https://academy.claude.com/fr/courses", why: "Cours officiels gratuits avec certificat de complétion.", when: "Colonne vertébrale des phases 1, 3 et 4.", kind: "learn" },
  { id: "google-work", name: "Google : learning for work", url: "https://learning.google/work/", why: "Parcours Google pour travailler avec l'IA et le cloud.", when: "Phase 3 et 5.", kind: "learn" },
  { id: "skillsbuild", name: "IBM SkillsBuild", url: "https://skillsbuild.org/", why: "Badges gratuits. Utile pour le CV.", when: "Phase 7, en complément.", kind: "learn" },
  { id: "harvard", name: "Harvard : cours gratuits", url: "https://pll.harvard.edu/catalog/free", why: "Cours universitaires gratuits.", when: "En renfort, à la carte.", kind: "learn" },
  { id: "ml-crash", name: "Google ML Crash Course", url: "https://developers.google.com/machine-learning/crash-course/prereqs-and-prework?hl=fr", why: "Le cours de base le mieux construit sur le machine learning.", when: "Phase 2.", kind: "learn" },
  { id: "hn", name: "Hacker News", url: "https://news.ycombinator.com/news", why: "Ce dont parlent les développeurs, avec des commentaires utiles.", when: "Via Monomi Daily, le matin.", kind: "veille" },
  { id: "smashing", name: "Smashing Magazine", url: "https://www.smashingmagazine.com/", why: "Front et design, articles longs et soignés.", when: "Via Monomi Daily.", kind: "veille" },
  { id: "hf", name: "Hugging Face", url: "https://huggingface.co/", why: "Modèles, jeux de données, cours, papiers du jour.", when: "Via Monomi Daily.", kind: "veille" },
];

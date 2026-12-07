import { writeFileSync } from "node:fs";
import { PHASES, CONFIG } from "../src/data/config";
import { WEEKS } from "../src/data/weeks";
import { RES_BY_ID } from "../src/data/resources";
import { termsOfWeek } from "../src/data/glossary";
import { PROJECTS } from "../src/data/projects";
import { CERTS } from "../src/data/certs";
import { addDays } from "../src/lib/dates";

const start = (n: number) => addDays(CONFIG.start, (n - 1) * 7);
const out: string[] = [];
out.push(`# Feuille de route Michi Quest\n`);
out.push(`Généré depuis \`src/data\`. Ne pas modifier à la main : change les données puis lance \`npm run roadmap:md\`.\n`);
out.push(`Départ le ${CONFIG.start}, fin du plan le ${CONFIG.planEnd}, cible de la certification majeure le ${CONFIG.majorCertTarget}. Rythme : 90 minutes par jour du lundi au vendredi, week-end en bonus, dimanche toujours libre.\n`);
for (const p of PHASES) {
  out.push(`\n## Phase ${p.n} : ${p.title} (semaines ${p.from} à ${p.to})\n`);
  out.push(`${p.goal}\n`);
  for (const w of WEEKS.filter((x) => x.phase === p.id)) {
    out.push(`\n### Semaine ${w.n} · ${start(w.n)} · ${w.title}\n`);
    out.push(`${w.goal}\n`);
    const res = [...w.main, ...w.extra].map((id) => RES_BY_ID[id]).filter(Boolean);
    if (res.length) out.push(`Ressources :\n${res.map((r) => `- [${r.title}](${r.url}) (${r.provider}${r.hours ? `, ~${r.hours} h` : ""})${w.extra.includes(r.id) ? " · bonus" : ""}`).join("\n")}\n`);
    const t = termsOfWeek(w.n);
    if (t.length) out.push(`Mots : ${t.map((x) => x.term).join(", ")}\n`);
    out.push(`Exercice du jeudi : ${w.practice}\n`);
  }
}
out.push(`\n## Projets\n`);
for (const p of PROJECTS) out.push(`- **${p.name}** (${p.kind}, S${p.weeks[0]} à S${p.weeks[1]}) : ${p.pitch} Fini quand : ${p.done}`);
out.push(`\n\n## Certifications\n`);
for (const c of CERTS) out.push(`- **${c.name}** (${c.issuer}, ${c.cost}), cible ${c.target}. ${c.weight}${c.caveat ? ` Attention : ${c.caveat}` : ""}`);
writeFileSync(new URL("../docs/ROADMAP.md", import.meta.url), out.join("\n") + "\n");
console.log("docs/ROADMAP.md écrit");

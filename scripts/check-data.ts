import { WEEKS } from "../src/data/weeks";
import { RES_BY_ID } from "../src/data/resources";
import { GLOSSARY, TERM_BY_ID } from "../src/data/glossary";
import { QUESTIONS } from "../src/data/quiz";
import { BACKLOG } from "../src/data/backlog";
import { CERTS } from "../src/data/certs";
import { PROJECT_BY_ID } from "../src/data/projects";

let bad = 0;
const fail = (m: string) => { bad++; console.error("✗", m); };
for (const w of WEEKS) {
  for (const r of [...w.main, ...w.extra]) if (!RES_BY_ID[r]) fail(`semaine ${w.n}: ressource inconnue ${r}`);
  if (w.project && !PROJECT_BY_ID[w.project]) fail(`semaine ${w.n}: projet inconnu ${w.project}`);
}
for (const q of QUESTIONS) {
  for (const t of q.terms) if (!TERM_BY_ID[t]) fail(`${q.id}: terme inconnu ${t}`);
  if (q.a < 0 || q.a >= q.choices.length) fail(`${q.id}: index de réponse invalide`);
}
for (const c of CERTS) for (const r of c.resources) if (!RES_BY_ID[r]) fail(`cert ${c.id}: ressource inconnue ${r}`);
const ids = new Set<string>();
for (const t of GLOSSARY) { if (ids.has(t.id)) fail(`terme en double ${t.id}`); ids.add(t.id); }
const cardIds = new Set<string>();
for (const b of BACKLOG) {
  if (!PROJECT_BY_ID[b.project]) fail(`carte ${b.id}: projet inconnu ${b.project}`);
  if (cardIds.has(b.id)) fail(`carte en double ${b.id}`);
  cardIds.add(b.id);
}
const nums = WEEKS.map((w) => w.n);
if (nums.join() !== Array.from({ length: nums.length }, (_, i) => i + 1).join()) fail("semaines non consécutives");
console.log(`${WEEKS.length} semaines, ${GLOSSARY.length} termes, ${QUESTIONS.length} questions, ${Object.keys(RES_BY_ID).length} ressources.`);
process.exit(bad ? 1 : 0);

export type Cert = {
  id: string;
  name: string;
  issuer: string;
  url: string;
  cost: string;
  prep: string;
  target: string; // date cible YYYY-MM-DD
  tier: "major" | "mid" | "small";
  weight: string; // valeur CV
  caveat?: string;
  resources: string[];
};

export const CERTS: Cert[] = [
  { id: "c-ccdv", name: "Claude Certified Developer, Foundations (CCDV-F)", issuer: "Anthropic", url: "https://anthropic-partners.skilljar.com/page/partner-certifications", cost: "125 $", prep: "API, tool use, MCP, évaluations. Environ 2 h, surveillé.", target: "2027-09-15", tier: "major", weight: "Très ciblé IA appliquée. Demandé par les intégrateurs partenaires.", caveat: "Réservé aux employés d'organisations du Claude Partner Network, email pro obligatoire, anglais seulement. À vérifier cette semaine auprès de ton équipe.", resources: ["claude-api", "mcp-intro", "mcp-adv", "claude-cert-faq"] },
  { id: "c-ccar", name: "Claude Certified Architect, Foundations (CCAR-F)", issuer: "Anthropic", url: "https://anthropic-partners.skilljar.com/page/partner-certifications", cost: "125 $", prep: "Claude Code, Agent SDK, MCP, conception de systèmes de production. 60 questions en 2 h.", target: "2027-10-15", tier: "major", weight: "Le plus proche du métier de FDE. Valable 12 mois, renouvelable gratuitement.", caveat: "Même condition d'accès que ci-dessus.", resources: ["cc-action", "skills", "subagents", "building-agents"] },
  { id: "c-gcp-leader", name: "Google Cloud Generative AI Leader", issuer: "Google Cloud", url: "https://cloud.google.com/learn/certification/generative-ai-leader", cost: "environ 99 $", prep: "Environ 8 h de préparation, 90 minutes d'examen.", target: "2027-05-28", tier: "mid", weight: "Reconnu, accessible à tous, bon premier examen proctoré.", resources: ["gcp-genai-leader", "skillsboost"] },
  { id: "c-gcp-ace", name: "Google Cloud Associate Cloud Engineer", issuer: "Google Cloud", url: "https://cloud.google.com/learn/certification/cloud-engineer", cost: "environ 125 $", prep: "Environ 40 h. Infra, IAM, réseau, déploiement.", target: "2027-09-03", tier: "major", weight: "Valeur sûre pour l'infra, lisible en France et en Suisse, accessible sans partenaire.", resources: ["gcp-ace", "skillsboost", "k8s-basics"] },
  { id: "c-gcp-pmle", name: "Google Cloud Professional ML Engineer", issuer: "Google Cloud", url: "https://cloud.google.com/learn/certification/machine-learning-engineer", cost: "environ 200 $", prep: "Environ 80 h, expérience GCP conseillée.", target: "2028-03-01", tier: "major", weight: "Très reconnu côté ML engineering. Objectif après le parcours, pas avant.", resources: ["gcp-pmle", "ml-crash"] },
  { id: "c-academy", name: "Certificats Anthropic Academy (9 cours)", issuer: "Anthropic", url: "https://anthropic.skilljar.com/", cost: "Gratuit", prep: "Claude 101, AI Fluency, Claude Code in Action, API, MCP x2, Skills, Subagents, Claude on Google Cloud.", target: "2027-07-31", tier: "small", weight: "Preuves de complétion, pas des examens. À afficher sur LinkedIn, sans en faire des diplômes.", resources: ["claude101", "ai-fluency", "cc-action", "claude-api", "mcp-intro", "mcp-adv", "skills", "subagents", "claude-gcp"] },
  { id: "c-cs50p", name: "CS50P (Harvard)", issuer: "Harvard", url: "https://cs50.harvard.edu/python/", cost: "Gratuit (certificat vérifié payant)", prep: "Projets finaux et problem sets, environ 30 h.", target: "2027-02-14", tier: "small", weight: "Preuve d'une base Python solide.", resources: ["cs50p"] },
  { id: "c-hf-agents", name: "Hugging Face Agents Course", issuer: "Hugging Face", url: "https://huggingface.co/learn/agents-course", cost: "Gratuit", prep: "Unités et défis, environ 10 h.", target: "2027-06-30", tier: "small", weight: "Montre une compréhension des agents hors écosystème Anthropic.", resources: ["hf-agents"] },
  { id: "c-ibm", name: "Badges IBM SkillsBuild (IA)", issuer: "IBM", url: "https://skillsbuild.org/", cost: "Gratuit", prep: "Parcours courts.", target: "2027-08-31", tier: "small", weight: "Complément CV peu coûteux, à prendre en dernier.", resources: ["ibm"] },
];

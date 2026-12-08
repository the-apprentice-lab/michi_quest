export type ResType = "cours" | "video" | "doc" | "exercice" | "cert" | "article" | "plateforme" | "livre" | "podcast";

export type Resource = {
  id: string;
  title: string;
  provider: string;
  url: string;
  type: ResType;
  hours: number; // estimation, "~" quand approximatif
  cert?: boolean; // délivre un certificat ou un badge
  note?: string;
};

const R = (id: string, title: string, provider: string, url: string, type: ResType, hours: number, extra: Partial<Resource> = {}): Resource => ({ id, title, provider, url, type, hours, ...extra });

export const RESOURCES: Resource[] = [
  // Claude Academy (gratuit, certificat de complétion)
  R("claude101", "Claude 101", "Claude Academy", "https://academy.claude.com/fr/courses/claude-101", "cours", 1.5, { cert: true }),
  R("ai-fluency", "AI Fluency: Framework & Foundations", "Claude Academy", "https://academy.claude.com/fr/courses/ai-fluency-framework-foundations", "cours", 3, { cert: true }),
  R("cc101", "Claude Code 101", "Claude Academy", "https://academy.claude.com/fr/courses/claude-code-101", "cours", 1.5, { cert: true }),
  R("cc-action", "Claude Code in Action", "Claude Academy", "https://academy.claude.com/fr/courses/claude-code-in-action", "cours", 2, { cert: true }),
  R("claude-api", "Building with the Claude API", "Claude Academy", "https://academy.claude.com/fr/courses/building-with-the-claude-api", "cours", 8, { cert: true, note: "84 leçons, environ 8 h de vidéo, 10 quiz." }),
  R("mcp-intro", "Introduction to Model Context Protocol", "Claude Academy", "https://academy.claude.com/fr/courses/introduction-to-model-context-protocol", "cours", 1.5, { cert: true }),
  R("mcp-adv", "Model Context Protocol: Advanced Topics", "Claude Academy", "https://academy.claude.com/fr/courses/model-context-protocol-advanced-topics", "cours", 1.5, { cert: true }),
  R("skills", "Introduction to Agent Skills", "Claude Academy", "https://academy.claude.com/fr/courses/introduction-to-agent-skills", "cours", 1, { cert: true }),
  R("subagents", "Introduction to Subagents", "Claude Academy", "https://academy.claude.com/fr/courses/introduction-to-subagents", "cours", 1, { cert: true }),
  R("claude-gcp", "Claude on Google Cloud", "Claude Academy", "https://academy.claude.com/fr/courses/claude-with-google-cloud-s-vertex-ai", "cours", 3, { cert: true, note: "Utile pour Vertex AI." }),
  R("ai-limits", "AI Capabilities and Limitations", "Claude Academy", "https://academy.claude.com/fr/courses/ai-capabilities-and-limitations", "cours", 1.5, { cert: true }),
  R("ai-builders", "AI Fluency for Builders", "Claude Academy", "https://academy.claude.com/fr/courses/ai-fluency-for-builders", "cours", 2, { cert: true }),
  R("anthropic-gh", "Anthropic courses (notebooks)", "GitHub", "https://github.com/anthropics/courses", "exercice", 6, { note: "Prompt engineering, tool use, évaluations en notebooks." }),
  R("building-agents", "Building effective agents", "Anthropic", "https://www.anthropic.com/engineering/building-effective-agents", "article", 0.7),
  R("ctx-retrieval", "Contextual Retrieval", "Anthropic", "https://www.anthropic.com/news/contextual-retrieval", "article", 0.5),
  R("prompt-docs", "Prompt engineering overview", "Claude Docs", "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview", "doc", 2),
  R("cc-docs", "Claude Code documentation", "Claude Docs", "https://code.claude.com/docs/en/overview", "doc", 2),
  R("mcp-docs", "Model Context Protocol (docs)", "modelcontextprotocol.io", "https://modelcontextprotocol.io", "doc", 2),

  // Python, terminal, dev
  R("cs50p", "CS50P : Introduction to Programming with Python", "Harvard", "https://cs50.harvard.edu/python/", "cours", 30, { cert: true, note: "Gratuit. Certificat gratuit via CS50, vérifié payant sur edX." }),
  R("cs50ai", "CS50 AI : Introduction to AI with Python", "Harvard", "https://cs50.harvard.edu/ai/", "cours", 40, { cert: true }),
  R("harvard-free", "Harvard Online : catalogue gratuit", "Harvard", "https://pll.harvard.edu/catalog/free", "plateforme", 0),
  R("atbs", "Automate the Boring Stuff with Python", "Al Sweigart", "https://automatetheboringstuff.com/", "livre", 12, { note: "Pour pratiquer des scripts utiles dès la semaine 3." }),
  R("rm-python", "roadmap.sh : Python", "roadmap.sh", "https://roadmap.sh/python", "doc", 1),
  R("missing", "The Missing Semester of Your CS Education", "MIT", "https://missing.csail.mit.edu/", "cours", 12, { note: "Shell, vim, Git, make, débogage. À piocher par leçon." }),
  R("make", "Makefile Tutorial", "makefiletutorial.com", "https://makefiletutorial.com/", "doc", 1.5),
  R("rm-linux", "roadmap.sh : Linux", "roadmap.sh", "https://roadmap.sh/linux", "doc", 1),
  R("rm-git", "roadmap.sh : Git et GitHub", "roadmap.sh", "https://roadmap.sh/git-github", "doc", 1),
  R("gh-actions", "GitHub Actions : documentation", "GitHub", "https://docs.github.com/en/actions", "doc", 3),
  R("ts-handbook", "TypeScript Handbook", "typescriptlang.org", "https://www.typescriptlang.org/docs/handbook/intro.html", "doc", 4),
  R("nextjs-learn", "Learn Next.js", "Vercel", "https://nextjs.org/learn", "cours", 6),
  R("vue-tuto", "Vue.js Tutorial", "vuejs.org", "https://vuejs.org/tutorial/", "cours", 3),
  R("go-tour", "A Tour of Go", "go.dev", "https://go.dev/tour/", "cours", 5),
  R("cssbattle", "CSSBattle", "cssbattle.dev", "https://cssbattle.dev/", "plateforme", 0, { note: "Bonus plaisir : une cible CSS par session du vendredi." }),

  // IA : comprendre
  R("ml-crash", "Machine Learning Crash Course", "Google", "https://developers.google.com/machine-learning/crash-course/prereqs-and-prework?hl=fr", "cours", 15, { cert: false }),
  R("3b1b", "Neural networks (série vidéo)", "3Blue1Brown", "https://www.3blue1brown.com/topics/neural-networks", "video", 2.5, { note: "Dernier épisode : transformers et attention. Pas besoin de maths avancées." }),
  R("karpathy-zero", "Neural Networks: Zero to Hero", "Andrej Karpathy", "https://karpathy.ai/zero-to-hero.html", "video", 12, { note: "Piocher : micrograd, makemore, GPT. Pour comprendre, pas pour tout refaire." }),
  R("hf-llm", "LLM Course", "Hugging Face", "https://huggingface.co/learn/llm-course", "cours", 12),
  R("hf-agents", "AI Agents Course", "Hugging Face", "https://huggingface.co/learn/agents-course", "cours", 10, { cert: true }),
  R("aiatlas", "AI Atlas (3D)", "codefirsttech", "https://aiatlas.codefirsttech.ai/#/", "plateforme", 1, { note: "Ton site visuel préféré : à ouvrir pour réviser les notions." }),
  R("rm-ai-eng", "roadmap.sh : AI Engineer", "roadmap.sh", "https://roadmap.sh/ai-engineer", "doc", 1),
  R("rm-agents", "roadmap.sh : AI Agents", "roadmap.sh", "https://roadmap.sh/ai-agents", "doc", 1),
  R("rm-prompt", "roadmap.sh : Prompt Engineering", "roadmap.sh", "https://roadmap.sh/prompt-engineering", "doc", 1),
  R("dl-short", "Courses courts (RAG, agents, évaluations)", "DeepLearning.AI", "https://www.deeplearning.ai/short-courses/", "cours", 8),
  R("ollama", "Ollama : lancer un modèle en local", "Ollama", "https://ollama.com/", "exercice", 2),
  R("owasp-llm", "OWASP Top 10 for LLM Applications", "OWASP", "https://genai.owasp.org/", "doc", 2),

  // Données
  R("sqlbolt", "SQLBolt", "sqlbolt.com", "https://sqlbolt.com/", "exercice", 4),
  R("rm-sql", "roadmap.sh : SQL", "roadmap.sh", "https://roadmap.sh/sql", "doc", 1),
  R("supabase", "Supabase : documentation", "Supabase", "https://supabase.com/docs", "doc", 3),
  R("prisma", "Prisma : documentation", "Prisma", "https://www.prisma.io/docs", "doc", 3),
  R("graphql", "Introduction à GraphQL", "graphql.org", "https://graphql.org/learn/", "doc", 2),
  R("pgvector", "pgvector", "GitHub", "https://github.com/pgvector/pgvector", "doc", 1.5),

  // Architecture et infra
  R("rm-backend", "roadmap.sh : Backend", "roadmap.sh", "https://roadmap.sh/backend", "doc", 1),
  R("rm-sysdesign", "roadmap.sh : System Design", "roadmap.sh", "https://roadmap.sh/system-design", "doc", 1),
  R("rm-softarch", "roadmap.sh : Software Design and Architecture", "roadmap.sh", "https://roadmap.sh/software-design-architecture", "doc", 1),
  R("rm-api", "roadmap.sh : API Design", "roadmap.sh", "https://roadmap.sh/api-design", "doc", 1),
  R("rm-devops", "roadmap.sh : DevOps", "roadmap.sh", "https://roadmap.sh/devops", "doc", 1),
  R("rm-docker", "roadmap.sh : Docker", "roadmap.sh", "https://roadmap.sh/docker", "doc", 1),
  R("rm-k8s", "roadmap.sh : Kubernetes", "roadmap.sh", "https://roadmap.sh/kubernetes", "doc", 1),
  R("sdp", "System Design Primer", "donnemartin", "https://github.com/donnemartin/system-design-primer", "doc", 10),
  R("ddia", "Designing Data-Intensive Applications", "Martin Kleppmann", "https://dataintensive.net/", "livre", 25, { note: "Un chapitre par semaine en phase 5, en priorité 1, 5, 6, 7, 8, 11." }),
  R("sre", "Site Reliability Engineering (livre en ligne)", "Google", "https://sre.google/sre-book/table-of-contents/", "livre", 8),
  R("docker-start", "Docker : Get started", "Docker", "https://docs.docker.com/get-started/", "doc", 3),
  R("k8s-basics", "Kubernetes Basics", "kubernetes.io", "https://kubernetes.io/docs/tutorials/kubernetes-basics/", "cours", 4),
  R("argocd", "Argo CD : Getting started", "Argo", "https://argo-cd.readthedocs.io/en/stable/getting_started/", "doc", 2),
  R("terraform", "Terraform : tutoriels", "HashiCorp", "https://developer.hashicorp.com/terraform/tutorials", "cours", 5),

  // Certifications et parcours reconnus
  R("gcp-genai-leader", "Google Cloud Generative AI Leader (examen)", "Google Cloud", "https://cloud.google.com/learn/certification/generative-ai-leader", "cert", 8, { cert: true, note: "Examen environ 99 $, fondations. Rapide et reconnu." }),
  R("gcp-ace", "Google Cloud Associate Cloud Engineer (examen)", "Google Cloud", "https://cloud.google.com/learn/certification/cloud-engineer", "cert", 40, { cert: true, note: "Examen environ 125 $. Utile pour l'infra et le CV en Suisse." }),
  R("gcp-pmle", "Google Cloud Professional Machine Learning Engineer", "Google Cloud", "https://cloud.google.com/learn/certification/machine-learning-engineer", "cert", 80, { cert: true, note: "Environ 200 $. Objectif long terme après le parcours." }),
  R("skillsboost", "Google Skills", "Google Cloud", "https://www.skills.google/", "plateforme", 0, { note: "Parcours GenAI gratuits pour préparer les examens." }),
  R("google-learning", "Google : apprentissage pour le travail", "Google", "https://learning.google/work/", "plateforme", 0),
  R("ibm", "IBM SkillsBuild", "IBM", "https://skillsbuild.org/", "plateforme", 0, { cert: true, note: "Badges gratuits, bon complément pour le CV." }),

  // FDE et management
  R("fde-kdn", "7 étapes pour devenir Forward Deployed Engineer", "KDnuggets", "https://www.kdnuggets.com/7-steps-to-become-a-forward-deployed-engineer-in-2026", "article", 0.5),
  R("fde-datacamp", "Forward Deployed Engineer : rôle et compétences", "DataCamp", "https://www.datacamp.com/blog/what-is-forward-deployed-engineer", "article", 0.5),
  R("thenewstack-fde", "FDE, le métier IA le plus chaud", "The New Stack", "https://thenewstack.io/forward-deployed-engineer-fde-openai-google/", "article", 0.5),
  R("ai-adoption", "Pilotes IA en entreprise : résumé du rapport MIT NANDA", "Scaler", "https://www.scaler.com/topics/forward-deployed-engineer-skills/", "article", 0.5, { note: "Résumé cité dans l'article Scaler : 95 % des pilotes échouent, la cause est l'écart d'apprentissage." }),

  R("ifttd", "IFTTD : If This Then Dev", "IFTTD", "https://www.ifttd.io/", "podcast", 1, { note: "En français, métier et architecture." }),
  R("latent-space", "Latent Space", "Latent Space", "https://www.latent.space/podcast", "podcast", 1, { note: "En anglais, ingénierie IA." }),
  R("practical-ai", "Practical AI", "Practical AI", "https://practicalai.show/", "podcast", 1, { note: "En anglais, IA appliquée." }),
  R("talk-python", "Talk Python To Me", "Talk Python", "https://talkpython.fm/", "podcast", 1, { note: "En anglais, Python." }),
];

export const RES_BY_ID: Record<string, Resource> = Object.fromEntries(RESOURCES.map((r) => [r.id, r]));

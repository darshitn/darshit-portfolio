export type StackItem = { name: string; note: string };
export type StackGroup = { id: string; label: string; index: string; items: StackItem[] };

export const stackGroups: StackGroup[] = [
  {
    id: "languages",
    label: "Languages",
    index: "L.01",
    items: [
      { name: "TypeScript", note: "strongly typed architectures, Phaser games, React apps" },
      { name: "Python", note: "multi-agent RAG, ChromaDB retrieval, backend services" },
      { name: "C++", note: "DSA and problem-solving fundamentals" },
      { name: "JavaScript", note: "real-time client runtimes and tooling" },
    ],
  },
  {
    id: "frontend",
    label: "Frontend & Canvas",
    index: "F.02",
    items: [
      { name: "React 19", note: "component systems, real-time socket UIs, Motion" },
      { name: "Phaser 3", note: "2D game loops, state machines, canvas physics" },
      { name: "Tailwind CSS", note: "design systems, responsive layouts, glassmorphism" },
    ],
  },
  {
    id: "backend",
    label: "Backend & Network",
    index: "B.03",
    items: [
      { name: "Node.js / Express", note: "server-authoritative multiplayer, WebSockets, REST" },
      { name: "Python / Flask / FastAPI", note: "webhook receivers, HMAC verification, AI orchestration" },
      { name: "Socket.IO", note: "low-latency event transport, room arbitration" },
    ],
  },
  {
    id: "data-ai",
    label: "Data & AI Systems",
    index: "D.04",
    items: [
      { name: "ChromaDB", note: "persistent vector store, semantic cosine search, chunking" },
      { name: "LangSmith", note: "run tracing, token accounting, benchmark evaluations" },
      { name: "SQLite / SQL", note: "idempotency keys, audit logs, relational modeling" },
    ],
  },
  {
    id: "tooling",
    label: "Tooling & Testing",
    index: "T.05",
    items: [
      { name: "Git & GitHub", note: "version control discipline, building in public" },
      { name: "Pytest & Vitest", note: "automated test suites, 94+ passing specs" },
      { name: "Vite", note: "lightning-fast dev server and optimized bundling" },
      { name: "Postman", note: "API contract testing and webhook replay" },
    ],
  },
];

export const buildLoop = [
  "idea",
  "architecture",
  "implementation",
  "debugging",
  "refinement",
] as const;

export const journey = [
  {
    phase: "NOW",
    title: "2nd Year CSE",
    body: "Building grounded multi-agent RAG pipelines, 2D simulation loops, and server-authoritative multiplayer systems.",
  },
  {
    phase: "EXPLORING",
    title: "AI agents + verification",
    body: "Autonomous planning, vector retrieval, claim-level factual verification, and observable LLM evaluation.",
  },
  {
    phase: "LEARNING",
    title: "DSA + system trade-offs",
    body: "Data structures, algorithms, and the discipline of building resilient, failure-tolerant software.",
  },
  {
    phase: "NEXT",
    title: "Internships + production systems",
    body: "Contributing to bigger codebases, real engineering teams, and software other people depend on.",
  },
] as const;

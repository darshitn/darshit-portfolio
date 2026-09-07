export type StackItem = { name: string; note: string };
export type StackGroup = { id: string; label: string; index: string; items: StackItem[] };

export const stackGroups: StackGroup[] = [
  {
    id: "languages",
    label: "Languages",
    index: "L.01",
    items: [
      { name: "Python", note: "automation, AI services, FastAPI backends" },
      { name: "C++", note: "DSA and problem-solving reps" },
      { name: "JavaScript", note: "the language everything I build speaks" },
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    index: "F.02",
    items: [
      { name: "React.js", note: "component systems, real-time UIs" },
      { name: "HTML", note: "semantic, accessible structure" },
      { name: "CSS", note: "design systems, Tailwind at scale" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    index: "B.03",
    items: [
      { name: "Node.js", note: "servers, tooling, real-time I/O" },
      { name: "Express.js", note: "REST APIs, Socket.IO, webhook receivers" },
    ],
  },
  {
    id: "data",
    label: "Data",
    index: "D.04",
    items: [
      { name: "SQL", note: "relational modeling that holds up" },
      { name: "MongoDB", note: "document stores, flexible schemas" },
    ],
  },
  {
    id: "tooling",
    label: "Tooling",
    index: "T.05",
    items: [
      { name: "Git", note: "version-control discipline" },
      { name: "GitHub", note: "collaboration, open source" },
      { name: "VS Code", note: "daily driver" },
      { name: "Postman", note: "API debugging" },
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
    body: "Building real-time systems and shipping projects that solve problems I actually have.",
  },
  {
    phase: "EXPLORING",
    title: "AI + local models",
    body: "AI agents, on-device LLMs, and where intelligence actually belongs in software.",
  },
  {
    phase: "LEARNING",
    title: "DSA + engineering",
    body: "Data structures, algorithms, and the discipline of building software properly.",
  },
  {
    phase: "NEXT",
    title: "Internships + open source",
    body: "Bigger systems, real teams, and code that other people depend on.",
  },
] as const;

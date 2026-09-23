export const site = {
  name: "Darshit N",
  role: "B.Tech CSE Student",
  graduation: "Class of 2029",
  institution: "NIAT × S-VYASA",
  status: "exploring internships — building in public",
  email: "darshitn06@gmail.com",
  github: { label: "GitHub", handle: "darshitn", url: "https://github.com/darshitn" },
  linkedin: {
    label: "LinkedIn",
    handle: "n-darshit-63b6b7382",
    url: "https://www.linkedin.com/in/n-darshit-63b6b7382",
  },
} as const;

export const navLinks = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
] as const;

export const tickerItems = [
  "Multi-agent RAG",
  "Real-time systems",
  "Game simulation",
  "LangSmith tracing",
  "ChromaDB",
  "Web engineering",
  "Open source",
  "Local LLMs",
] as const;

export const exploringTopics = [
  { topic: "Multi-agent RAG", note: "planning, retrieval verification, empirical evals" },
  { topic: "observability", note: "LangSmith tracing, token accounting, latency metrics" },
  { topic: "game engineering", note: "simulation loops, state machines, Phaser 3" },
  { topic: "local LLMs", note: "Ollama — intelligence that runs on-device" },
  { topic: "developer tooling", note: "software that makes software better" },
  { topic: "system design", note: "thinking in trade-offs and failure modes" },
  { topic: "open source", note: "reading more code than I write — for now" },
] as const;

export type ProjectStat = {
  /** Final display value; `countTo` enables the count-up animation. */
  value: string;
  label: string;
  countTo?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
};

export type Project = {
  id: string;
  index: string;
  name: string;
  tagline: string;
  tags: string[];
  tech: string[];
  problem: string;
  built: string;
  how: string;
  challenge: string;
  stats: ProjectStat[];
  visual: "chess" | "assistant" | "recovery" | "kestrel" | "modak";
  badge?: string;
  flagship?: boolean;
  repoUrl?: string;
  liveUrl?: string;
};

export const projects: Project[] = [
  {
    id: "kestrel-assistant",
    index: "P.01",
    name: "Kestrel Multi-Agent Assistant",
    tagline:
      "A grounded multi-agent RAG research assistant for technical documentation — local semantic search, atomic claim verification, citations, and LangSmith tracing.",
    tags: ["Multi-Agent RAG", "ChromaDB", "LLM Evaluation"],
    tech: [
      "Python",
      "ChromaDB",
      "Gemini 3.8 Flash",
      "LangSmith",
      "Streamlit",
      "Pytest",
      "sentence-transformers",
    ],
    problem:
      "Most RAG pipelines fail silently: vector search pulls outdated chunks, models hallucinate plausible citations, and multi-turn queries lose context. I needed a verified, observable assistant that strictly refuses unsupported claims.",
    built:
      "A grounded 4-agent research pipeline (Planner, Retriever, Verifier, Synthesizer). The system queries a persistent Chroma vector store with BM25 keyword boosting and neighbor windowing, decomposes answers into atomic claims for validation, and produces cited markdown with strict four-tier evidence verification.",
    how:
      "The Planner decomposes user prompts and resolves pronouns. The Retriever pulls top-k chunks with adjacent ±1 neighbor context. The Verifier validates claims against evidence, detecting temporal and version conflicts. Synthesizer emits cited output or gracefully refuses with insufficient_evidence. All spans stream into LangSmith for real-time observability.",
    challenge:
      "Eliminating hallucinated citations without sacrificing answer recall. Solved through hybrid vector + keyword ranking, neighbor window re-stitching, and an automated 15-question benchmark that measures factual faithfulness and token accounting across model fallbacks.",
    stats: [
      { value: "81.1%", label: "retrieval recall@8 (LangSmith)", countTo: 81.1, decimals: 1, suffix: "%" },
      { value: "80.8%", label: "measured answer faithfulness", countTo: 80.8, decimals: 1, suffix: "%" },
      { value: "16/16", label: "pytest suite passing" },
      { value: "4", label: "specialized collaborating agents" },
    ],
    visual: "kestrel",
    repoUrl: "https://github.com/darshitn/kestrel-multi-agent-research-assistant",
  },
  {
    id: "modak-mahal",
    index: "P.02",
    name: "Modak Mahal: Festival Rush",
    tagline:
      "An overhead 2D festive restaurant-management game with complete economic loops, queue patience mechanics, and staff automation upgrades.",
    tags: ["Game Engineering", "Simulation", "Interactive Systems"],
    tech: [
      "Phaser 3",
      "TypeScript",
      "Vite",
      "Vitest",
      "HTML5 Canvas",
      "Web Audio",
    ],
    problem:
      "Browser games often suffer from shallow mechanics or clunky mobile controls. I wanted to design a complete, playable 2D management simulation with authentic economic constraints, queueing physics, and dual touch/keyboard controls.",
    built:
      "A festive 2D business simulation game built for the Ganesh Chaturthi Game Design Contest. Players restock authentic ingredients, operate brass steamers, pack gift boxes, manage queueing devotee patience, and hire staff to complete the Grand Pandal 12-box contract before the 10-minute clock expires.",
    how:
      "Built in Phaser 3 with TypeScript. Kitchen stations run asynchronous state machines with sound and particle cues. Customer generation follows a rolling patience decay curve that governs tipping and five-star ratings. A strict working-capital reserve prevents economic soft-locking. Supported by virtual touch joysticks and responsive layout scaling.",
    challenge:
      "Balancing economic velocity: tuning cooking durations, customer patience decay, and upgrade costs so the player must balance staff automation against ingredient restocking without hitting dead-ends.",
    stats: [
      { value: "10 min", label: "festival campaign rush timer" },
      { value: "4", label: "store automation upgrades" },
      { value: "100%", label: "playable in browser & mobile", countTo: 100, suffix: "%" },
    ],
    visual: "modak",
    repoUrl: "https://github.com/darshitn/modak-mahal-festival-rush",
    liveUrl: "https://darshitn.github.io/modak-mahal-festival-rush/",
  },
  {
    id: "revenue-recovery",
    index: "P.03",
    name: "AI Revenue Recovery Agent",
    tagline:
      "An AI Revenue Recovery Agent for failed payments — built for the Razorpay Buildathon, tuned to stop wasting attempts instead of blindly retrying.",
    tags: ["Backend", "AI decision system", "Fintech"],
    tech: [
      "Flask",
      "SQLite",
      "Razorpay Payment Links API",
      "Google Gemini API",
      "Streamlit",
      "HMAC-SHA256",
    ],
    problem:
      "Payment recovery usually means brute force: retry failed payments until something sticks. Every blind retry costs money and trains users to ignore messages. The Buildathon asked a sharper question — can an agent recover revenue without burning attempts?",
    built:
      "A Flask webhook receiver verifies every Razorpay event with HMAC-SHA256, deduplicates through SQLite idempotency, and feeds a cost-aware recovery engine with root-cause classification, cooldowns and explicit stopping rules. Recovery runs through Razorpay Payment Links, Gemini acts only as a non-authoritative explainer, and every decision lands in an immutable audit log with a Streamlit KPI dashboard on top.",
    how:
      "Events flow webhook → signature verification → idempotent dedup → policy engine. The policy classifies root cause, weighs the cost of another attempt, then chooses: send a payment link, wait out a cooldown, or stop. The audit log makes every choice replayable.",
    challenge:
      "Discipline, not intelligence. The agent's value came from knowing when NOT to act — the cooldown and stopping logic that cut wasted attempts with zero recovery loss, measured against a naive retry baseline.",
    stats: [
      {
        value: "41.94%",
        label: "reduction in wasted retry attempts",
        countTo: 41.94,
        decimals: 2,
        suffix: "%",
      },
      {
        value: "100%",
        label: "recovery parity vs naive baseline",
        countTo: 100,
        suffix: "%",
      },
    ],
    visual: "recovery",
    badge: "Razorpay Buildathon",
    flagship: true,
    repoUrl: "https://github.com/darshitn/recoverai-razorpay",
  },
  {
    id: "lan-chess",
    index: "P.04",
    name: "LAN Chess",
    tagline:
      "Real-time multiplayer chess for local networks — server-authoritative gameplay, tournament clocks, and a full offline analysis suite.",
    tags: ["Real-time", "Networking", "Game engineering"],
    tech: [
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "Socket.IO",
      "chess.js",
      "Stockfish WASM",
    ],
    problem:
      "Playing chess with a friend on the same Wi-Fi shouldn't require the internet — yet most tools fall apart the moment latency spikes, a laptop sleeps, or someone edits game state client-side.",
    built:
      "A LAN chess platform where the server owns the truth: rooms joined by 4-character codes, Fischer-increment clocks, spectator mode, premoves, takebacks, draw offers and rematch flows — all built to survive disconnects.",
    how:
      "A React 19 + TypeScript client talks to an Express / Socket.IO authority that validates every move through chess.js before broadcasting it. Game state rehydrates safely after a drop, and Stockfish WASM powers a fully offline analysis suite — move classification, accuracy analysis, opening-book detection and a 1,320-puzzle trainer.",
    challenge:
      "Making dishonest clients irrelevant. Every move, clock tick and draw offer is arbitrated server-side, so the UI is only ever a view — never the source of truth.",
    stats: [
      { value: "94", label: "Vitest tests passing", countTo: 94 },
      { value: "1,320", label: "offline training puzzles", countTo: 1320 },
      { value: "19+6", label: "board & UI themes" },
      { value: "4", label: "character join codes" },
    ],
    visual: "chess",
    repoUrl: "https://github.com/darshitn/lan-chess",
  },
];

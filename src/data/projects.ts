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
  visual: "chess" | "assistant" | "recovery";
  badge?: string;
  flagship?: boolean;
};

export const projects: Project[] = [
  {
    id: "lan-chess",
    index: "P.01",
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
    how: "A React 19 + TypeScript client talks to an Express / Socket.IO authority that validates every move through chess.js before broadcasting it. Game state rehydrates safely after a drop, and Stockfish WASM powers a fully offline analysis suite — move classification, accuracy analysis, opening-book detection and a 1,320-puzzle trainer.",
    challenge:
      "Making dishonest clients irrelevant. Every move, clock tick and draw offer is arbitrated server-side, so the UI is only ever a view — never the source of truth.",
    stats: [
      { value: "94", label: "Vitest tests passing", countTo: 94 },
      { value: "1,320", label: "offline training puzzles", countTo: 1320 },
      { value: "19+6", label: "board & UI themes" },
      { value: "4", label: "character join codes" },
    ],
    visual: "chess",
  },
  {
    id: "ai-assistant",
    index: "P.02",
    name: "Personal AI Assistant",
    tagline:
      "A cross-platform desktop AI companion with hotkey summon, live system telemetry, voice control and a gesture-driven 3D interface.",
    tags: ["Desktop app", "AI systems", "Human interface"],
    tech: [
      "Electron",
      "React",
      "Vite",
      "Tailwind CSS",
      "Python",
      "FastAPI",
      "Google Gemini API",
      "Ollama",
      "WebSockets",
      "MediaPipe",
    ],
    problem:
      "AI assistants live in a browser tab — one more thing to context-switch into. I wanted one that lives on the desktop: summoned instantly, aware of my machine, and usable without touching the mouse.",
    built:
      "An Electron + React desktop app with a frameless glassmorphic interface: Ctrl+Space summon, tray and widget modes, and AI chat backed by Google Gemini — or a fully local Ollama model when I want everything on-device.",
    how: "A Python FastAPI service streams live system telemetry and executes local system actions over WebSockets, while MediaPipe reads hand gestures from the webcam. Wake-word capture, web feeds and a productivity hub sit on top — wrapped in a 3D 'Neural Cosmos' interface.",
    challenge:
      "Keeping a heavy desktop app feeling light: coordinating Electron, a Python service and cloud models in real time, with graceful fallbacks when a model or feed goes offline.",
    stats: [
      { value: "2", label: "AI backends — Gemini cloud + local Ollama" },
      { value: "3", label: "input modes — chat, voice, gesture" },
      { value: "100%", label: "local mode — no cloud required", countTo: 100, suffix: "%" },
    ],
    visual: "assistant",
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
    how: "Events flow webhook → signature verification → idempotent dedup → policy engine. The policy classifies root cause, weighs the cost of another attempt, then chooses: send a payment link, wait out a cooldown, or stop. The audit log makes every choice replayable.",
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
  },
];

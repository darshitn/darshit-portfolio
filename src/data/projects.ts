export type ProjectStat = {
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
  shortName: string;
  tagline: string;
  role: string;
  tags: string[];
  tech: string[];
  problem: string;
  built: string;
  how: string;
  challenge: string;
  decision?: string;
  stats: ProjectStat[];
  reference: { label: string; url: string };
  visual: "chess" | "storage" | "workbench" | "recovery" | "kestrel" | "modak" | "foundry";
  badge?: string;
  flagship?: boolean;
  repoUrl?: string;
  liveUrl?: string;
  langsmithUrl?: string;
};

export const projects: Project[] = [
  {
    id: "lan-chess",
    index: "01",
    name: "LAN Chess",
    shortName: "LAN Chess",
    tagline:
      "I can host a match on my laptop and a friend can join from a phone on the same Wi-Fi. If the phone disconnects, the host pauses both clocks.",
    role: "Full-stack development & real-time networking",
    tags: ["Real-time", "Networking", "Game engineering"],
    tech: [
      "React",
      "TypeScript",
      "Node.js",
      "Socket.IO",
      "Express",
      "chess.js",
      "Stockfish WASM",
    ],
    problem:
      "A laptop going to sleep mid-game can leave two players looking at different clocks.",
    built:
      "I built local multiplayer rooms with spectators and premoves, plus offline play and analysis with Stockfish.",
    how:
      "The host validates moves with chess.js and sends the board and clock state to both browsers over Socket.IO. Stockfish runs separately in a browser worker.",
    challenge:
      "One clock test disconnects Black for ten seconds during Black’s turn. On reconnect, those ten seconds must not come off the clock. A separate test covers both players dropping out at different times.",
    decision:
      "The host keeps both clocks. When a player disconnects, it pauses the match so reconnecting costs neither player time.",
    stats: [
      { value: "1,320", label: "offline tactics puzzles" },
      { value: "5", label: "Stockfish difficulty levels" },
    ],
    visual: "chess",
    reference: { label: "Read the reconnect and clock tests", url: "https://github.com/darshitn/lan-chess/blob/eb91690e372a98d7547ff0154c8677ff8fcb4fc6/server/room-manager.test.ts" },
    repoUrl: "https://github.com/darshitn/lan-chess",
  },
  {
    id: "recoverai",
    index: "02",
    name: "RecoverAI",
    shortName: "RecoverAI",
    tagline: "Testing when to retry failed payments.",
    role: "Backend development",
    tags: ["Payments", "Simulation"],
    tech: ["Python", "Flask", "SQLite", "Razorpay API", "Streamlit"],
    decision: "I tested whether a payment system could make fewer retry attempts and still recover the same payments.",
    problem: "A temporary gateway error can clear. Repeating a hard decline wastes a request. A single retry rule treats both failures alike.",
    built: "For the Razorpay Buildathon, I built a Flask webhook handler that verifies signatures, filters repeat events and records recovery decisions in SQLite.",
    how: "I compared a baseline that retried 49 of 50 failures with a policy that used the failure reason to decide when to retry, pause or stop. Skipping eight hard declines accounted for most of the savings.",
    challenge: "Both policies recovered 18 payments worth ₹34,032 in the same simulation. Wasted attempts dropped from 31 to 18. This small, fixed dataset cannot predict production recovery rates.",
    stats: [],
    visual: "recovery",
    reference: {label: "Inspect the simulation results", url: "https://github.com/darshitn/recoverai-razorpay/blob/main/results_summary.json"},
    repoUrl: "https://github.com/darshitn/recoverai-razorpay",
  },
  {
    id: "agent-workbench",
    index: "03",
    name: "Agent Workbench",
    shortName: "Agent Workbench",
    tagline: "I can switch repositories while a terminal keeps running, then reopen a saved Codex chat with the account that started it.",
    role: "Desktop developer tools",
    tags: ["Developer tools"],
    tech: ["Electron", "Node.js", "node-pty", "xterm.js"],
    problem: "A developer can have several repositories and accounts open at once. Resuming a chat under the wrong profile can separate it from its history.",
    built: "The workspace groups running terminals by project and lets developers browse saved conversations across their Codex profiles.",
    how: "A terminal process keeps running when the visible project changes. When a profile launches Codex, Workbench gives the child process its own storage paths and filters inherited credentials.",
    challenge: "The isolation test supplies token variables from an old profile. It checks that the child receives the new profile’s storage paths and still has the executable search path it needs.",
    decision: "I tied each conversation to its repository and account so switching projects keeps the right history in view.",
    stats: [{ value: "Windows", label: "x64 preview installer" }, { value: "macOS", label: "Intel and Apple silicon previews" }],
    visual: "workbench",
    repoUrl: "https://github.com/darshitn/agent-workbench",
    reference: { label: "Read the profile isolation and history tests", url: "https://github.com/darshitn/agent-workbench/blob/b9a4bbcf3c2feb1cbf9d266cf236f978a25ef5e0/tests/workbench.test.cjs" },
  },
  {
    id: "foundry",
    index: "04",
    name: "Foundry",
    shortName: "Foundry",
    tagline: "A campus lost-and-found desk for matching reports and verifying ownership before pickup.",
    role: "Full-stack web development",
    tags: ["Campus tools", "Matching", "Verification"],
    tech: ["JavaScript", "Node.js", "PostgreSQL"],
    problem: "Two black backpacks turn up in the library. Both fit the description, so a photo alone could send the wrong bag home.",
    built: "Foundry lets the owner and finder file reports independently, compare likely matches and arrange a pickup. A practice mode lets visitors try both roles with fictional reports.",
    how: "The finder records a private detail. If the owner’s answer fits exactly one match, Foundry reserves it and issues an eight-digit pickup code. If several fit, staff review them together.",
    challenge: "The local test suite passed 71 checks. One checks that retrying a request creates no duplicate report. Another checks that a used pickup code cannot complete a second handoff.",
    decision: "A photo suggests a match. A private clue determines whether the desk can release the item.",
    stats: [],
    visual: "foundry",
    reference: {label:"Try the backpack case",url:"https://foundry-pearl-two.vercel.app/#lab/backpacks/challenge"},
    repoUrl:"https://github.com/darshitn/Foundry",
  },
];

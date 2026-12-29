import chess from "../assets/lan-chess.jpg";
import workbench from "../assets/workbench-1440.jpg";
import foundry from "../assets/foundry.png";
import chessSmall from "../assets/chess-640.webp";
import chessLarge from "../assets/chess-1152.webp";
import benchSmall from "../assets/bench-640.webp";
import benchLarge from "../assets/bench-1152.webp";
import deskSmall from "../assets/desk-640.webp";
import deskLarge from "../assets/desk-1152.webp";
import chessPhone from "../assets/projects/sea-guest.jpg";
import foundryPhone from "../assets/projects/desk-mobile.jpg";
import deskBackup from "../assets/foundry-backup.webp?inline";
import phoneBackup from "../assets/foundry-phone-backup.webp?inline";

// Keep the current screenshots visible even if a cached page requests a retired asset.
export function recoverPreview(image: HTMLImageElement, source: string) {
  if (image.src.startsWith("data:")) return;
  if (source !== foundry && source !== foundryPhone) return;
  image.removeAttribute("srcset");
  image.src = source === foundryPhone ? phoneBackup : deskBackup;
}

export const selectedWork = [
  {
    id: "lan-chess",
    name: "LAN Chess",
    tools: ["typescript", "react", "nodejs"],
    image: chess,
    phone: { image: chessPhone, width: 624, height: 1338, alt: "LAN Chess on the guest’s phone, playing Black with the board flipped." },
    preview: [chessSmall, chessLarge],
    dimensions: [1550, 1010],
    alt: "LAN Chess mid-game, with the board, move history and room chat side by side.",
    summary: "A laptop hosts the match and a friend joins on their phone. If the phone loses Wi-Fi mid-turn, should the clock keep ticking?",
    role: "The host keeps time for both players. If either player disconnects, both clocks pause until they reconnect.",
    lesson: "A player who loses Wi-Fi for ten seconds shouldn’t lose ten seconds of thinking time.",
    repo: "https://github.com/darshitn/lan-chess",
    evidence: "Reconnect tests",
    url: "https://github.com/darshitn/lan-chess/blob/eb91690e372a98d7547ff0154c8677ff8fcb4fc6/server/room-manager.test.ts",
  },
  {
    id: "agent-workbench",
    name: "Agent Workbench",
    tools: ["electron", "typescript", "nodejs"],
    image: workbench,
    phone: null,
    preview: [benchSmall, benchLarge],
    dimensions: [1440, 962],
    alt: "Agent Workbench with two example repositories, two profiles and a terminal running in Atlas.",
    summary: "I wanted to check a second repository while a command ran in the first, without mixing up chats from different accounts.",
    role: "The desktop app keeps each chat linked to its original account when you switch projects.",
    lesson: "A new terminal can inherit the previous account’s settings even when the interface shows the right account.",
    repo: "https://github.com/darshitn/agent-workbench",
    evidence: "Account isolation tests",
    url: "https://github.com/darshitn/agent-workbench/blob/b9a4bbcf3c2feb1cbf9d266cf236f978a25ef5e0/tests/workbench.test.cjs",
  },
  {
    id: "foundry",
    name: "Foundry",
    tools: ["javascript", "nodejs", "postgres"],
    image: foundry,
    phone: { image: foundryPhone, width: 780, height: 1660, alt: "Foundry’s mobile recovery desk with a backpack challenge and guided demo." },
    preview: [deskSmall, deskLarge],
    dimensions: [1440, 900],
    alt: "Foundry’s campus recovery desk showing two similar backpacks and a set of practice cases.",
    summary: "Two black backpacks turn up at the campus lost and found. Both look like yours. How should the desk decide which one to return?",
    role: "A private clue must match just one bag before the desk issues a single-use pickup code.",
    lesson: "Even a correct answer can fit two items. When that happens, the safest next step is a staff review.",
    repo: "https://github.com/darshitn/Foundry",
    evidence: "Try the backpack case",
    url: "https://foundry-pearl-two.vercel.app/#lab/backpacks/challenge",
  },
] as const;

export type SelectedProject = (typeof selectedWork)[number];

export const clockText = {
  title: "LAN Chess clock simulation",
  maker: "dn",
  sides: ["White", "Black"],
  actions: ["Press White’s clock to start Black’s turn", "Press Black’s clock to start White’s turn"],
  timeout: " ran out of time",
  offline: "Wi-Fi lost. Both clocks are frozen.",
  turn: " to move",
  start: "Press either dial to start the other clock",
  paused: "Clocks paused",
  reconnect: "Reconnect",
  disconnect: "Simulate Wi-Fi loss",
  pause: "Pause",
  reset: "Reset",
} as const;

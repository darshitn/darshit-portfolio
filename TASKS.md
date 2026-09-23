# Engineering Tasks & Progress Tracker

## Milestone 1: Analyze GitHub & Curate Standout Works
- [x] Query GitHub CLI (`gh repo list darshitn`) to catalog all public and private repositories.
- [x] Inspect deep technical specs for top recent repositories (`kestrel-multi-agent-research-assistant`, `modak-mahal-festival-rush`, `recoverai-razorpay`, `lan-chess`).
- [x] Check user profile README (`darshitn/darshitn`) to confirm selected showcase alignment.
- [x] Formulate project curation plan balancing Multi-Agent RAG, 2D Game Simulation, Fintech Decision Engines, and Real-Time Networking.

## Milestone 2: Update Portfolio Data & Links
- [x] Extend `Project` type in `src/data/projects.ts` with `repoUrl?: string;` and `liveUrl?: string;`.
- [x] Add `kestrel-assistant` case study with verified LangSmith metrics (81.1% recall@k, 80.8% faithfulness, 16/16 pytest).
- [x] Add `modak-mahal` case study with live game link and economic loop metrics.
- [x] Update `lan-chess` and `revenue-recovery` with direct GitHub repository links.
- [x] Update `src/data/site.ts` ticker items and exploration topics with Multi-agent RAG, ChromaDB, LangSmith, and Game simulation.
- [x] Update `src/data/stack.ts` to include TypeScript, Phaser 3, ChromaDB, LangSmith, and automated test frameworks.

## Milestone 3: Interactive Visual Diagrams & Component Integration
- [x] Create `src/components/visuals/KestrelVisual.tsx` depicting the 4-agent grounded RAG topology, vector store, and LangSmith observability benchmark card.
- [x] Create `src/components/visuals/ModakVisual.tsx` depicting the 2D simulation loop, customer queue decay, and store automation upgrades.
- [x] Update `src/sections/ProjectBlock.tsx` to render new visual diagrams.
- [x] Add accessible `Source ↗` and `Play live 🎮` action buttons to project cards.
- [x] Update `src/sections/Work.tsx` heading and intro copy to reflect the four flagship builds.

## Milestone 4: Verification & Quality Control
- [x] Run production build (`tsc --noEmit && vite build`) to confirm zero TypeScript and bundling errors.
- [x] Run local dev server (`npm run dev`) on `http://localhost:5173/`.
- [x] Execute automated browser verification via `browser_subagent`.
- [x] Verify all 4 project cards, buttons, SVG diagrams, and drawer animations in the live browser.
- [x] Validate responsive mobile and desktop viewports.

## Milestone 5: Project Documentation Synchronization
- [x] Create `PROJECT.md` following project discovery specifications.
- [x] Create `ARCHITECTURE.md` with system diagrams and technical decisions.
- [x] Update `ROADMAP.md` with past achievements and upcoming milestones.
- [x] Create `TASKS.md` with granular progress checkboxes.
- [x] Create `AI_INSTRUCTIONS.md` with behavioral and architectural guardrails.
- [x] Update `README.md` with featured builds and reproduction steps.

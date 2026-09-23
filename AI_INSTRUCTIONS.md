# AI Instructions & Engineering Guardrails

## Core Philosophy
1. **Evidence Before Claims**: Never fabricate metrics, stars, users, or certifications. Every statistic shown must trace back to a verifiable test suite, benchmark output, or repo artifact.
2. **Restraint & Craft**: Avoid generic "AI futuristic" tropes (e.g. over-hyped manifesto headlines, nested glassmorphic cards, neon particles everywhere). Maintain the quiet editorial engineer aesthetic.
3. **Keep Code Lightweight**: Respect bundle size budgets. Do not add heavy external component packages or icons when cleanly styled HTML/SVG and native Tailwind CSS achieve the goal with zero bloat.
4. **Accessible by Default**: Ensure visible focus outlines, proper ARIA states (`aria-expanded`, `aria-controls`), and complete degradation for users with `prefers-reduced-motion`.
5. **Types Are Law**: Ensure `tsc --noEmit` passes without errors on any code modifications.

## Project Structure Conventions
- Content edits must happen exclusively in `src/data/` files (`projects.ts`, `site.ts`, `stack.ts`).
- Visual diagrams live in `src/components/visuals/` and must adhere to the 640x400 SVG viewBox and theme diagram tokens.
- Design tokens and variables are declared in `src/styles/global.css` using Tailwind v4 `@theme`.

# Darshit N — Portfolio

A single-page portfolio for **Darshit N** — second-year B.Tech CSE student at NIAT × S-VYASA,
building real-time systems, AI tooling, and developer experiences.

Designed and engineered from scratch. No portfolio templates or pre-built UI component libraries — a custom design system,
hand-built SVG project diagrams, and a canvas "system topology" hero, all typed end to end.

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | React 19 + TypeScript (strict) |
| Build | Vite 7 |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) |
| Animation | `motion` (LazyMotion, `domAnimation`) |
| Fonts | Self-hosted via Fontsource — Bricolage Grotesque, Instrument Sans, IBM Plex Mono, Instrument Serif |

## Getting started

```bash
npm install     # install dependencies
npm run dev     # start the dev server
npm run build   # type-check + production build → dist/
npm run preview # serve the production build locally
```

Requires Node 18+ (built and verified on Node 24).

## Project structure

```
├── index.html              # document head: SEO, Open Graph, JSON-LD
├── public/                 # favicon, robots.txt
└── src/
    ├── App.tsx             # composition root (LazyMotion + MotionConfig)
    ├── main.tsx            # entry, font loading
    ├── components/         # reusable primitives — Nav, NodeField canvas,
    │   └── visuals/        #   Reveal, CountUp, Magnetic… + hand-built SVG
    │                       #   diagrams for each project
    ├── sections/           # Hero, Work, About, Stack, Exploring, Contact, Footer
    ├── data/               # ALL site content, typed — edit here to update the site
    ├── hooks/              # useFinePointer
    ├── lib/                # shared motion easing
    └── styles/global.css   # design tokens (@theme), utilities, keyframes
```

**Content lives in `src/data/`** — projects, stack, links, and status strings are typed
objects rendered by the sections. Nothing is invented: every metric shown on the site
traces to a real, measured result.

### Featured builds:
- **P.01 Kestrel Multi-Agent Assistant**: Grounded 4-agent RAG research assistant (Python, ChromaDB, Gemini 3.8 Flash, LangSmith Tracing, Streamlit) with 81.1% retrieval recall, claim verification, and 16/16 pytest suite.
- **P.02 Modak Mahal: Festival Rush**: 2D business management and simulation game (Phaser 3, TypeScript, Vite, Vitest) for Ganesh Chaturthi Game Design Contest with live playable demo and store automation loops.
- **P.03 AI Revenue Recovery Agent**: Razorpay Buildathon flagship failed payment recovery system with 41.94% reduction in wasted retries and 100% recovery parity.
- **P.04 LAN Chess**: Server-authoritative local network multiplayer chess with Stockfish WASM analysis and 94 Vitest tests passing.

## Design system

Warm porcelain base (`--color-void`) with dark ink text, a restrained rust accent
(`--color-iris`), and slate teal as a secondary note. The hero word and flagship
metrics use a rust-to-teal gradient. The optional dark theme uses graphite,
warm ivory, muted copper, and sea glass teal; its highlighted text is solid
copper. Light is the default, and the navigation switch saves the visitor's
choice locally. One glass surface only (the floating nav).
A recurring blueprint language throughout: mono index labels (`[01] — WORK`), corner
node-dots on panels, hairline borders, rim-lit edges, and fine film grain. Display type is
Bricolage Grotesque with a single italic Instrument Serif accent word; metadata is IBM Plex
Mono.

## Accessibility & performance

- Semantic landmarks, skip link, visible focus rings, keyboard-operable everything
  (focus-trapped mobile menu, `aria-expanded` build-log toggles, `aria-live` copy feedback).
- Full `prefers-reduced-motion` support: every animation degrades — the hero canvas renders
  a static frame, count-ups jump to final values, the live log renders statically.
- The hero canvas pauses when off-screen or when the tab is hidden; node count scales with
  viewport and is capped; device pixel ratio capped at 2.
- Fonts are self-hosted woff2 — no render-blocking third-party CSS.
- JS bundle ≈ 108 KB gzipped; CSS ≈ 9 KB gzipped.

## Deploying

Any static host works — the build is plain files in `dist/`:

- **Vercel / Netlify**: import the repo, build command `npm run build`, output `dist`.
- **GitHub Pages**: set base in `vite.config.ts` if serving from a subpath, then publish `dist/`.

After the domain is live, finish the social/meta layer: add an `og:image` (1200×630),
`og:url`, and a `<link rel="canonical">` in `index.html`, plus a `sitemap.xml` referenced
from `public/robots.txt`.

---

© 2026 Darshit N · [GitHub](https://github.com/darshitn) · [LinkedIn](https://www.linkedin.com/in/n-darshit-63b6b7382) · darshitn06@gmail.com

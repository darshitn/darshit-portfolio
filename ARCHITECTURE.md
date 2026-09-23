# Architecture & Engineering System

## System Architecture
Darshit's portfolio is structured as a client-side, statically generated Single-Page Application (SPA) optimized for low latency, zero runtime dependencies on external backends, and strict accessibility.

```mermaid
flowchart TD
    Index[index.html & Head SEO/OG] --> Main[src/main.tsx - Entry & Fonts]
    Main --> App[src/App.tsx - LazyMotion Root]
    App --> Nav[components/Nav.tsx]
    App --> Hero[sections/Hero.tsx & NodeField Canvas]
    App --> Ticker[components/Ticker.tsx]
    App --> Work[sections/Work.tsx]
    Work --> ProjectBlock[sections/ProjectBlock.tsx]
    ProjectBlock --> Visuals[components/visuals/ - SVG Topology Engines]
    App --> About[sections/About.tsx & Trajectory]
    App --> Stack[sections/Stack.tsx]
    App --> Exploring[sections/Exploring.tsx]
    App --> Contact[sections/Contact.tsx & Footer.tsx]
```

## Frontend
- **Framework**: React 19 + TypeScript (strict mode enabled in `tsconfig.json`).
- **Styling**: Tailwind CSS v4 using modern `@theme` CSS custom properties in `src/styles/global.css`.
- **Motion System**: Motion 12 (`motion/react`) scoped via `LazyMotion` using `domAnimation` to preserve light bundle weight. Supports `MotionConfig reducedMotion="user"`.
- **Canvas Systems**: `NodeField.tsx` renders an offscreen-aware network topology simulation that pauses when hidden or out of viewport.

## Backend & APIs
- **Client-Side Host**: Served via static edge CDN (Vercel / GitHub Pages).
- **External API Integrations**: Contact triggers via standard `mailto:` protocol; project repositories link directly to GitHub APIs and web pages; playable demos link to GitHub Pages iframe/standalone targets.

## Database & Data Layer
- **Type-Safe Static Data Models**: All application data is centralized in `src/data/`:
  - `projects.ts`: Typed array of `Project` schemas including problem, how, challenge, stats, repoUrl, and liveUrl.
  - `site.ts`: Site-wide metadata, navigation, ticker items, and exploration areas.
  - `stack.ts`: Technical competencies, build loop phases, and career journey trajectory.

## AI Components Featured
- **Kestrel Multi-Agent Assistant**: 4-agent grounded RAG system featuring Planner, Retriever (Chroma vector search + BM25 keyword boosting + neighbor windowing), Claim Verifier, and Synthesizer with LangSmith evaluation.
- **RecoverAI Agent**: Cost-aware failed payment recovery engine using Razorpay API, SQLite idempotency keys, and Google Gemini API as non-authoritative explainer.

## Data Flow
1. User navigates to application.
2. `index.html` loads preloaded font subsets and CSS bundles.
3. React mounts `App.tsx` and reads immutable data objects from `src/data/`.
4. Sections render with declarative enter/view transitions (`Reveal.tsx`).
5. Interactive states (e.g. build log expanders, project tabs) are managed via local React state hooks (`useState`, `useReducedMotion`).

## Folder Structure
```
d:\Projects\Portfolio\
├── public/                 # Static assets (favicons, robots.txt)
├── src/
│   ├── components/         # Primitives (Nav, Ticker, CountUp, Reveal, Magnetic)
│   │   └── visuals/        # Interactive/Diagrammatic SVG visualizations
│   │       ├── KestrelVisual.tsx     # Grounded Multi-Agent RAG Topology
│   │       ├── ModakVisual.tsx       # 2D Simulation & Economic Loop
│   │       ├── RecoveryVisual.tsx    # Failed Payment Policy Pipeline
│   │       └── ChessVisual.tsx       # Server-Authoritative Match Topology
│   ├── data/               # Single source of truth for all content
│   │   ├── projects.ts     # Project schemas and case studies
│   │   ├── site.ts         # Navigation and social links
│   │   └── stack.ts        # Skills, stack groups, and trajectory
│   ├── hooks/              # Custom hooks (useFinePointer)
│   ├── lib/                # Shared utilities and motion easing curves
│   ├── sections/           # Top-level page sections (Hero, Work, About, Stack, Contact)
│   ├── styles/             # Global CSS and Tailwind v4 theme configuration
│   ├── App.tsx             # Root application composition
│   └── main.tsx            # DOM mount point
├── PROJECT.md              # Project discovery & specifications
├── ARCHITECTURE.md         # System design and architecture
├── ROADMAP.md              # Milestones and research roadmap
├── TASKS.md                # Granular task tracker
├── AI_INSTRUCTIONS.md      # Engineering rules and guardrails
└── README.md               # User onboarding and repository guide
```

## Deployment & Security
- **Deployment**: Static build output in `dist/` ready for zero-configuration deployment on Vercel, Cloudflare Pages, or GitHub Pages.
- **Security**:
  - Zero arbitrary user inputs or `dangerouslySetInnerHTML`.
  - External links enforce `rel="noreferrer noopener"` to prevent reverse tabnabbing.
  - No secret keys bundled in client code.

## Important Technical Decisions
1. **Handcrafted SVG Diagrams over Static Screenshots**: Ensures responsive crispness at any DPI, lightweight vectors, and consistent visual styling that blends into the blueprint aesthetic.
2. **LazyMotion with `domAnimation`**: Avoids pulling in the entire Framer Motion feature bundle, saving ~30KB gzipped while keeping physics animations smooth.
3. **No Heavy Third-Party UI Libraries**: Prevents class bloat and design inconsistency, ensuring full creative control over layout and performance.

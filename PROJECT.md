# Engineering Portfolio — Project Overview

## Problem
In 2026, most engineering student portfolios look like generic AI prompt outputs: hyperbolic slogans, unverified claims, flashy templates with zero technical substance, and disconnected from real source code. Visitors and technical hiring teams cannot verify whether the candidate actually designed, built, and debugged complex software systems.

## Target Users
- Engineering hiring managers & technical recruiters looking for genuine systems depth and craftsmanship.
- Engineering peers, hackathon organizers, and open-source collaborators.
- Contest evaluators and judges (e.g. Razorpay Buildathon, Game Design Contests).

## Project Goals
- Present Darshit N's engineering work with radical honesty, discipline, and verifiable proof.
- Showcase deep systems across distinct domains: Multi-Agent RAG with empirical evaluation, 2D game loops and simulation state machines, cost-aware fintech decision engines, and low-latency real-time networking.
- Provide direct, friction-free access to live playable web builds and GitHub source code.
- Demonstrate modern web performance, accessible motion, self-hosted typography, and custom hand-built architectural diagrams.

## Core Features
1. **Curated Showcase**: 4 flagship builds (Kestrel Multi-Agent Assistant, Modak Mahal Festival Rush, AI Revenue Recovery Agent, and LAN Chess).
2. **Interactive Build Logs**: Granular expandable drawers detailing The Problem, What Was Built, How It Works, and The Hard Part.
3. **Direct Code & Play Access**: Instant links to source repositories and live playable deployments.
4. **Handcrafted Architectural SVG Visuals**: Custom diagrams illustrating multi-agent pipelines, economic loops, state machines, and match topologies.
5. **Verified Proof Points**: All numbers trace to empirical benchmarks (81.1% LangSmith recall, 41.94% waste reduction, 94 passing tests).
6. **Full Accessibility & Motion Discipline**: Strict `prefers-reduced-motion` compliance, keyboard navigation, and semantic HTML.

## MVP vs Advanced Version
- **MVP**: Single-page responsive portfolio showcasing verified projects, tech stack, and contact links.
- **Advanced (Current)**:
  - Custom SVG architectural diagrams with animated flow markers.
  - Interactive canvas system topology background (`NodeField`).
  - Interactive build log expanders with smooth physics-based height animations.
  - Direct live playable game integration (`modak-mahal-festival-rush`).
  - Strict performance budget (108 KB gzipped JS, self-hosted woff2 fonts).

## Constraints
- **Zero invented metrics**: Every metric and claim must trace directly to an actual codebase, test suite, or benchmark.
- **Performance**: Under 120 KB gzipped JavaScript bundle; no render-blocking third-party font stylesheets.
- **No generic component kits**: No pre-baked UI libraries; clean CSS and React primitives.

## Technical Challenges
- Designing reactive, scalable SVG architectural diagrams that render crisply across mobile and desktop.
- Balancing rich interactive visual design without sacrificing accessibility, page weight, or lighthouse metrics.
- Re-architecting project showcases to reflect rapidly evolving AI and game systems work.

## Chosen Technology Stack
- **Frontend Core**: React 19, TypeScript (strict mode), Vite 7
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`), custom design tokens
- **Animation**: `motion` (LazyMotion with `domAnimation` bundle)
- **Typography**: Self-hosted via Fontsource (Bricolage Grotesque, Instrument Sans, IBM Plex Mono, Instrument Serif)

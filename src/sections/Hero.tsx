import { m, useReducedMotion } from "motion/react";
import { EASE } from "../lib/motion";
import { site } from "../data/site";
import NodeField from "../components/NodeField";
import Magnetic from "../components/Magnetic";
function RevealLine({
  children,
  delay,
  reduce,
}: {
  children: React.ReactNode;
  delay: number;
  reduce: boolean | null;
}) {
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <m.span
        className="block"
        initial={reduce ? { opacity: 0 } : { y: "112%" }}
        animate={reduce ? { opacity: 1 } : { y: "0%" }}
        transition={{ duration: 0.75, delay, ease: EASE }}
      >
        {children}
      </m.span>
    </span>
  );
}

export default function Hero() {
  const reduce = useReducedMotion() ?? false;

  return (
    <section className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden">
      {/* Background system: blueprint grid + node topology field */}
      <div className="grid-bg absolute inset-0" aria-hidden="true" />
      <NodeField className="absolute inset-0 h-full w-full" />
      <div
        className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-b from-transparent to-void"
        aria-hidden="true"
      />

      {/* Vertical edge annotation — writing-mode keeps it out of the text column */}
      <p
        className="absolute left-8 top-1/2 hidden -translate-y-1/2 font-mono text-[10px] uppercase tracking-[0.45em] text-dim/80 [writing-mode:vertical-rl] lg:block"
        aria-hidden="true"
      >
        engineering in public — est. 2026
      </p>

      <div className="relative mx-auto w-full max-w-[1200px] px-6 pb-24 pt-32 md:pt-36">
        {/* Status */}
        <m.p
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14 }}
          animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.05, ease: EASE }}
          className="inline-flex items-center gap-2.5 rounded-full border border-line bg-abyss/70 px-4 py-2"
        >
          <span
            className="h-1.5 w-1.5 rounded-full bg-iris animate-pulse-dot"
            aria-hidden="true"
          />
          <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-fog">
            {site.status}
          </span>
        </m.p>

        {/* Identity */}
        <m.p
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14 }}
          animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12, ease: EASE }}
          className="mt-8 font-mono text-[11px] uppercase tracking-[0.3em] text-dim md:text-xs"
        >
          {site.name} <span className="mx-2 text-iris-soft">·</span> B.Tech CSE —{" "}
          {site.institution} <span className="mx-2 text-iris-soft">·</span> {site.graduation}
        </m.p>

        {/* Statement */}
        <h1 className="mt-6 font-display text-[clamp(2.25rem,8vw,6.75rem)] font-semibold leading-[1.02] tracking-[-0.02em] text-chalk">
          <RevealLine delay={0.18} reduce={reduce}>
            Building software,
          </RevealLine>
          <RevealLine delay={0.28} reduce={reduce}>
            exploring{" "}
            <span className="font-accent text-[1.06em] leading-none text-gradient">
              intelligence,
            </span>
          </RevealLine>
          <RevealLine delay={0.38} reduce={reduce}>
            <span className="text-outline">one system at a time.</span>
          </RevealLine>
        </h1>

        {/* Support */}
        <m.p
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18 }}
          animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5, ease: EASE }}
          className="mt-8 max-w-xl text-lg leading-relaxed text-fog"
        >
          I'm Darshit — a second-year CSE student who takes ideas the full distance: architecture,
          implementation, debugging, refinement. Real-time systems, AI tooling, and interfaces
          built by hand.
        </m.p>

        {/* CTAs */}
        <m.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18 }}
          animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.62, ease: EASE }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Magnetic>
            <a
              href="#work"
              className="group inline-flex items-center gap-2.5 rounded-full bg-chalk px-7 py-4 font-mono text-xs uppercase tracking-[0.2em] text-void transition-all duration-200 hover:bg-[var(--color-button-hover)] active:scale-[0.98]"
            >
              View work
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-300 ease-out group-hover:translate-y-0.5"
              >
                ↓
              </span>
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2.5 rounded-full border border-line-strong px-7 py-4 font-mono text-xs uppercase tracking-[0.2em] text-chalk transition-all duration-200 hover:border-iris-soft hover:text-iris-soft active:scale-[0.98]"
            >
              Let's connect
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-300 ease-out group-hover:translate-x-1"
              >
                →
              </span>
            </a>
          </Magnetic>
        </m.div>
      </div>

      {/* Bottom telemetry */}
      <m.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.9 }}
        className="absolute inset-x-0 bottom-7 flex items-end justify-between px-7"
        aria-hidden="true"
      >
        <div className="flex items-center gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-dim">scroll</span>
          <m.span
            className="block h-10 w-px origin-top bg-gradient-to-b from-iris to-transparent"
            animate={reduce ? {} : { scaleY: [0.2, 1, 0.2] }}
            transition={reduce ? {} : { duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
        <span className="hidden font-mono text-[10px] uppercase tracking-[0.3em] text-dim sm:block">
          portfolio/os — v1.0
        </span>
      </m.div>
    </section>
  );
}

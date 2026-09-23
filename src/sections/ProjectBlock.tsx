import { useState, type ComponentType, type MouseEvent, type ReactNode } from "react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { EASE } from "../lib/motion";
import type { Project, ProjectStat } from "../data/projects";
import CountUp from "../components/CountUp";
import Reveal from "../components/Reveal";
import ChessVisual from "../components/visuals/ChessVisual";
import AssistantVisual from "../components/visuals/AssistantVisual";
import RecoveryVisual from "../components/visuals/RecoveryVisual";
import KestrelVisual from "../components/visuals/KestrelVisual";
import ModakVisual from "../components/visuals/ModakVisual";

const VISUALS: Record<Project["visual"], ComponentType> = {
  chess: ChessVisual,
  assistant: AssistantVisual,
  recovery: RecoveryVisual,
  kestrel: KestrelVisual,
  modak: ModakVisual,
};

/** Stagger-in for the build-log fields once a log opens. */
const logStagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
};
const logField = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
};

const LOG_LABELS: Array<[key: "problem" | "built" | "how" | "challenge", label: string]> = [
  ["problem", "The problem"],
  ["built", "What I built"],
  ["how", "How it works"],
  ["challenge", "The hard part"],
];

function Stat({ stat, big = false, gradient = false }: { stat: ProjectStat; big?: boolean; gradient?: boolean }) {
  return (
    <div>
      <div
        className={`font-display font-semibold tracking-tight ${
          big ? "text-5xl md:text-7xl" : "text-2xl md:text-3xl"
        } ${gradient ? "text-gradient" : "text-chalk"}`}
      >
        {stat.countTo !== undefined ? (
          <CountUp to={stat.countTo} decimals={stat.decimals ?? 0} suffix={stat.suffix ?? ""} />
        ) : (
          stat.value
        )}
      </div>
      <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-dim md:text-[11px]">
        {stat.label}
      </div>
    </div>
  );
}

function VisualPanel({ visual }: { visual: Project["visual"] }) {
  const Visual = VISUALS[visual];
  const onSpot = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <div
      onMouseMove={onSpot}
      className="spot-border node-corners group relative aspect-[16/11] overflow-hidden rounded-2xl border border-line bg-panel/30 rim transition-colors duration-500 hover:border-line-strong"
    >
      <div className="grid-bg absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="absolute inset-0 p-2 transition-transform duration-700 ease-out group-hover:scale-[1.02] md:p-3">
        <Visual />
      </div>
    </div>
  );
}

function TextColumn({ project, children }: { project: Project; children?: ReactNode }) {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const panelId = `${project.id}-build-log`;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] uppercase tracking-[0.25em]">
        <span className="text-iris-soft">{project.index}</span>
        <span className="h-px w-8 bg-line-strong" aria-hidden="true" />
        <span className="text-dim">{project.tags.join(" / ")}</span>
      </div>
      <h3 className="mt-4 font-display text-3xl font-semibold tracking-tight text-chalk md:text-5xl">
        {project.name}
      </h3>
      <p className="mt-4 text-base leading-relaxed text-fog md:text-lg">{project.tagline}</p>

      <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tech stack">
        {project.tech.map((t) => (
          <li
            key={t}
            className="rounded-full border border-line px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-dim transition-all duration-200 hover:-translate-y-0.5 hover:border-line-strong hover:text-iris-soft"
          >
            {t}
          </li>
        ))}
      </ul>

      {children}

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={panelId}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-line bg-abyss/40 px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.2em] text-iris-soft transition-all duration-200 hover:border-line-strong hover:text-chalk active:scale-[0.98]"
        >
          <m.span
            aria-hidden="true"
            key={open ? "open" : "closed"}
            initial={reduceMotion ? false : { scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="inline-block"
          >
            [{open ? "−" : "+"}]
          </m.span>
          {open ? "close build log" : "open build log"}
        </button>

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-1.5 rounded-full border border-magenta/40 bg-magenta/[0.08] px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.2em] text-magenta transition-all duration-200 hover:border-magenta hover:bg-magenta/20 active:scale-[0.98]"
          >
            Play live 🎮
          </a>
        )}

        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.2em] text-dim transition-all duration-200 hover:border-line-strong hover:text-chalk active:scale-[0.98]"
          >
            Source ↗
          </a>
        )}
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <m.div
            id={panelId}
            key="log"
            initial={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            animate={reduceMotion ? { opacity: 1 } : { height: "auto", opacity: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="overflow-hidden"
          >
            <m.div
              variants={reduceMotion ? undefined : logStagger}
              initial={reduceMotion ? false : "hidden"}
              animate="show"
              className="node-corners rim mt-6 rounded-2xl border border-line bg-abyss/60 p-6 md:p-8"
            >
              <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
                {LOG_LABELS.map(([key, label]) => (
                  <m.div key={key} variants={reduceMotion ? undefined : logField}>
                    <h4 className="font-mono text-[10px] uppercase tracking-[0.25em] text-iris-soft">
                      {label}
                    </h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-fog">{project[key]}</p>
                  </m.div>
                ))}
              </div>
              {!project.flagship && (
                <div className="mt-8 flex flex-wrap gap-x-10 gap-y-5 border-t border-line pt-6">
                  {project.stats.map((s) => (
                    <m.div key={s.label} variants={reduceMotion ? undefined : logField}>
                      <Stat stat={s} />
                    </m.div>
                  ))}
                </div>
              )}
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ProjectBlock({
  project,
  flip = false,
}: {
  project: Project;
  flip?: boolean;
}) {
  if (project.flagship) {
    return (
      <Reveal>
        <article className="node-corners relative rounded-3xl border border-iris/25 bg-abyss/50 p-5 rim md:p-10">
          <div className="mb-10 flex flex-wrap items-center gap-3 md:mb-12">
            <span className="rounded-full border border-magenta/40 bg-magenta/[0.07] px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.25em] text-magenta">
              ⚑ {project.badge} — flagship build
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-dim">
              the most technically distinctive thing I've made
            </span>
          </div>

          {/* Metrics as the visual anchor */}
          <div className="grid gap-10 border-b border-line pb-10 sm:grid-cols-2 md:pb-12">
            {project.stats.map((s) => (
              <Stat key={s.label} stat={s} big gradient />
            ))}
          </div>

          <div className="mt-10 grid items-start gap-10 lg:grid-cols-12 lg:gap-12 md:mt-12">
            <div className="lg:col-span-7">
              <VisualPanel visual={project.visual} />
            </div>
            <div className="lg:col-span-5">
              <TextColumn project={project} />
            </div>
          </div>
        </article>
      </Reveal>
    );
  }

  return (
    <Reveal>
      <article className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
        <div className={`lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
          <VisualPanel visual={project.visual} />
        </div>
        <div className="lg:col-span-5">
          <TextColumn project={project} />
        </div>
      </article>
    </Reveal>
  );
}

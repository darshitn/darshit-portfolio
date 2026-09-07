import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import CountUp from "../components/CountUp";
import { buildLoop, journey } from "../data/stack";
import { m, useReducedMotion } from "motion/react";
import { EASE } from "../lib/motion";

export default function About() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="about" className="scroll-mt-28 py-28 md:py-40">
      <div className="mx-auto grid max-w-[1200px] gap-16 px-6 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <SectionHeading index="02" label="About" title={<>Engineer in progress.</>} />
          <Reveal>
            <p className="text-lg leading-relaxed text-fog">
              I'm a second-year B.Tech CSE student at NxtWave of Innovation in Advanced
              Technologies (NIAT), in collaboration with S-VYASA Deemed to be University. I work
              across web development, DSA and AI/ML — and I like taking an idea the full distance.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-5 text-lg leading-relaxed text-fog">
              Right now that energy is pointed at internships, open source and increasingly
              ambitious systems. Still early — but everything on this page was built, broken and
              rebuilt by me.
            </p>
          </Reveal>

          <Reveal delay={0.14}>
            <div className="node-corners rim mt-10 inline-flex flex-wrap items-center gap-x-3 gap-y-2 rounded-2xl border border-line bg-abyss/60 px-6 py-5">
              <span className="mr-2 font-mono text-[10px] uppercase tracking-[0.25em] text-dim">
                my loop
              </span>
              {buildLoop.map((step, i) => (
                <span
                  key={step}
                  className="flex items-center gap-3 font-mono text-xs uppercase tracking-wider text-chalk"
                >
                  {i > 0 && (
                    <span className="text-iris" aria-hidden="true">
                      →
                    </span>
                  )}
                  {step}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="node-corners rim mt-6 flex max-w-md items-center gap-6 rounded-2xl border border-line bg-abyss/60 p-6">
              <div className="font-display text-5xl font-semibold tracking-tight text-gradient">
                <CountUp to={9.78} decimals={2} />
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-dim">
                  CGPA / 10
                </p>
                <p className="mt-1.5 text-sm leading-snug text-fog">
                  Supporting evidence, not the identity — proof I show up consistently, semester
                  after semester.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-dim">
              <span className="text-iris-soft">[—]</span> trajectory
            </p>
          </Reveal>
          {/* Trajectory line draws itself once, top to bottom */}
          <div className="relative mt-8">
            <div className="absolute inset-y-0 left-0 w-px bg-line" aria-hidden="true" />
            <m.div
              className="absolute inset-y-0 left-0 w-px origin-top bg-gradient-to-b from-iris via-iris to-magenta/50"
              initial={reduceMotion ? false : { scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, margin: "-15% 0px" }}
              transition={{ duration: 1.6, ease: EASE }}
              aria-hidden="true"
            />
            <ol>
              {journey.map((j, i) => (
                <li key={j.phase} className="relative pb-10 pl-8 last:pb-0">
                  <span
                    className={`absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full border ${
                      i === journey.length - 1
                        ? "border-iris bg-iris animate-pulse-dot"
                        : "border-iris-soft bg-void"
                    }`}
                    aria-hidden="true"
                  />
                  <Reveal delay={i * 0.06}>
                    <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-iris-soft">
                      {j.phase}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-chalk">
                      {j.title}
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-fog">{j.body}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

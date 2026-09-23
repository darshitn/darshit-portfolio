import { useEffect, useRef, useState } from "react";
import { m, useInView, useReducedMotion } from "motion/react";
import Reveal from "../components/Reveal";
import { exploringTopics } from "../data/site";

type LogLine = { key: number; topic: number; stamp: string };

const stamp = () =>
  new Date().toLocaleTimeString("en-GB", { hour12: false, timeStyle: "medium" });

/** A live-feeling log of current obsessions. Static list under reduced motion; pauses off-screen. */
export default function Exploring() {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { margin: "-10% 0px" });
  const reduceMotion = useReducedMotion();
  const counter = useRef(0);
  const [lines, setLines] = useState<LogLine[]>([]);

  useEffect(() => {
    if (reduceMotion || !inView) return;
    const timer = setInterval(() => {
      const topic = counter.current % exploringTopics.length;
      counter.current += 1;
      setLines((prev) => [...prev, { key: counter.current, topic, stamp: stamp() }].slice(-5));
    }, 1700);
    return () => clearInterval(timer);
  }, [inView, reduceMotion]);

  const visible = reduceMotion
    ? exploringTopics.map((_, topic) => ({ key: topic, topic, stamp: "" })).slice(-5)
    : lines;

  return (
    <section className="py-28 md:py-36" aria-labelledby="exploring-title">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-dim">
                <span className="text-iris-soft">[04]</span> — currently exploring
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2
                id="exploring-title"
                className="mt-4 font-display text-4xl font-semibold tracking-tight text-chalk md:text-5xl"
              >
                What has my attention.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.14}>
            <p className="max-w-sm text-sm leading-relaxed text-fog">
              Logged like the telemetry it is — what I'm probing right now, in no particular
              order.
            </p>
          </Reveal>
        </div>

        <Reveal>
          <div
            ref={ref}
            className="node-corners rim overflow-hidden rounded-2xl border border-line bg-abyss/70"
          >
            <div className="flex items-center justify-between gap-4 border-b border-line bg-chalk/[0.02] px-5 py-3">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-dim/40" />
                <span className="h-2 w-2 rounded-full bg-iris/70" />
                <span className="h-2 w-2 rounded-full bg-magenta/70" />
              </div>
              <p className="font-mono text-[11px] text-dim">tail -f currently.log</p>
              <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-iris-soft">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-iris animate-pulse-dot"
                  aria-hidden="true"
                />
                streaming
              </p>
            </div>

            {/* Animated log — decorative; the real content is in the sr-only list below */}
            <div
              aria-hidden="true"
              className="flex h-56 flex-col justify-end px-5 py-4 font-mono text-[13px] leading-8"
            >
              {visible.map((line) => {
                const item = exploringTopics[line.topic];
                return (
                  <m.p
                    key={line.key}
                    className="truncate"
                    initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                  >
                    {line.stamp && <span className="text-dim">[{line.stamp}] </span>}
                    <span className="text-iris-soft">▸ </span>
                    <span className="text-chalk">{item.topic}</span>
                    <span className="text-fog"> — {item.note}</span>
                  </m.p>
                );
              })}
              <p>
                <span className="text-iris-soft animate-blink">▊</span>
              </p>
            </div>
          </div>

          <ul className="sr-only">
            {exploringTopics.map((item) => (
              <li key={item.topic}>
                {item.topic} — {item.note}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

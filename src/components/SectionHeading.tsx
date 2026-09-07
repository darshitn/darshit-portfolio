import type { ReactNode } from "react";
import Reveal from "./Reveal";

/** Every section opens the same way: a mono index, a label, a display title. */
export default function SectionHeading({
  index,
  label,
  title,
  intro,
}: {
  index: string;
  label: string;
  title: ReactNode;
  intro?: string;
}) {
  return (
    <div className="mb-14 md:mb-20">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-dim">
          <span className="text-iris-soft">[{index}]</span> — {label}
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight text-balance text-chalk md:text-6xl">
          {title}
        </h2>
      </Reveal>
      {intro ? (
        <Reveal delay={0.16}>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-fog md:text-lg">{intro}</p>
        </Reveal>
      ) : null}
    </div>
  );
}

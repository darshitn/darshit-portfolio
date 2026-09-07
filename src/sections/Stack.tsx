import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import { stackGroups } from "../data/stack";

export default function Stack() {
  return (
    <section id="stack" className="scroll-mt-28 py-28 md:py-40">
      <div className="mx-auto max-w-[1200px] px-6">
        <SectionHeading
          index="03"
          label="Stack"
          title={<>Tools that earned their place.</>}
          intro="No logo walls, no progress bars — just what I use to ship things, and what each one is for."
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {stackGroups.map((group, i) => (
            <Reveal key={group.id} delay={i * 0.05}>
              <div className="node-corners rim h-full rounded-2xl border border-line bg-abyss/40 p-6 transition-[border-color,transform] duration-300 ease-out hover:-translate-y-1 hover:border-line-strong">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-mono text-xs uppercase tracking-[0.25em] text-fog">
                    {group.label}
                  </h3>
                  <span className="font-mono text-[10px] text-dim">{group.index}</span>
                </div>
                <ul className="mt-5 space-y-4">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="group/item border-b border-line/60 pb-4 last:border-0 last:pb-0"
                    >
                      <p className="font-medium text-chalk transition-colors duration-200 group-hover/item:text-iris-soft">
                        {item.name}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-dim">{item.note}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}

          <Reveal delay={0.25}>
            <div className="node-corners rim h-full rounded-2xl border border-iris/30 bg-gradient-to-br from-iris/[0.08] to-magenta/[0.04] p-6 transition-[border-color,transform] duration-300 ease-out hover:-translate-y-1 hover:border-iris/60">
              <h3 className="font-mono text-xs uppercase tracking-[0.25em] text-iris-soft">
                Pattern
              </h3>
              <p className="mt-4 font-display text-2xl font-semibold leading-snug tracking-tight text-chalk">
                The server owns the truth.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-fog">
                The client is a view, never the source of it. Both the LAN Chess engine and the
                Recovery Agent are architected around this one rule — it's the pattern I keep
                re-learning, and the one I'm most convinced by.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

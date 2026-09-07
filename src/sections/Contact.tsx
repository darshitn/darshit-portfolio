import { useEffect, useRef, useState } from "react";
import { m, useReducedMotion } from "motion/react";
import Reveal from "../components/Reveal";
import Magnetic from "../components/Magnetic";
import { site } from "../data/site";

export default function Contact() {
  const [copied, setCopied] = useState<"idle" | "ok" | "fail">("idle");
  const timerRef = useRef<number | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(
    () => () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    },
    [],
  );

  const copyEmail = async () => {
    const flash = (state: "ok" | "fail") => {
      setCopied(state);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied("idle"), 2200);
    };
    try {
      await navigator.clipboard.writeText(site.email);
      flash("ok");
    } catch {
      // Clipboard API blocked (non-secure context / permission denied)
      try {
        const area = document.createElement("textarea");
        area.value = site.email;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        document.execCommand("copy");
        area.remove();
        flash("ok");
      } catch {
        flash("fail");
      }
    }
  };

  return (
    <section id="contact" className="relative scroll-mt-28 overflow-hidden py-32 md:py-48">
      <div
        aria-hidden="true"
        className="absolute -bottom-48 left-1/2 h-[480px] w-[880px] -translate-x-1/2 rounded-full bg-iris/10 blur-[130px]"
      />
      <div className="relative mx-auto max-w-[1200px] px-6 text-center">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-dim">
            <span className="text-iris-soft">[05]</span> — contact
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mx-auto mt-6 max-w-4xl font-display text-[clamp(2.6rem,7.5vw,5.75rem)] font-semibold leading-[1.02] tracking-[-0.02em] text-chalk">
            Have an idea worth{" "}
            <span className="font-accent text-[1.05em] text-gradient">building?</span>
          </h2>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-fog">
            Internships, open source, or a strange experiment at 2 AM — if it's interesting, I'm
            listening.
          </p>
        </Reveal>

        <Reveal delay={0.22}>
          <div className="mt-12">
            <Magnetic>
              <a
                href={`mailto:${site.email}`}
                className="link-sweep inline-block font-display text-2xl font-medium tracking-tight text-chalk md:text-4xl"
              >
                {site.email}
              </a>
            </Magnetic>
            <div className="mt-5">
              <button
                type="button"
                onClick={copyEmail}
                className="cursor-pointer rounded-full border border-line px-4 py-2 font-mono text-[10px] uppercase tracking-[0.22em] text-dim transition-colors duration-200 hover:border-line-strong hover:text-chalk active:scale-[0.97]"
              >
                <m.span
                  className="inline-block"
                  key={copied}
                  initial={reduceMotion ? false : { opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.25 }}
                  aria-live="polite"
                >
                  {copied === "ok" ? "copied ✓" : copied === "fail" ? "couldn't copy — it's right above ↑" : "copy email"}
                </m.span>
              </button>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="mt-12 flex flex-wrap justify-center gap-3">
            {(
              [
                { label: site.github.label, handle: `/${site.github.handle}`, url: site.github.url },
                { label: site.linkedin.label, handle: "", url: site.linkedin.url },
              ] as const
            ).map((social) => (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                className="group rounded-full border border-line px-6 py-3 font-mono text-xs uppercase tracking-[0.2em] text-fog transition-colors duration-200 hover:border-iris-soft hover:text-chalk active:scale-[0.98]"
              >
                {social.label}{" "}
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                >
                  ↗
                </span>{" "}
                {social.handle && <span className="text-dim">{social.handle}</span>}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

import type { ReactNode } from "react";
import { m, useReducedMotion } from "motion/react";
import { EASE } from "../lib/motion";

/** Standard scroll-reveal: rise + de-blur, once. Fades only under reduced motion. */
export default function Reveal({
  children,
  className,
  delay = 0,
  y = 26,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <m.div
      className={className}
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
      transition={{ duration: 0.65, delay, ease: EASE }}
    >
      {children}
    </m.div>
  );
}

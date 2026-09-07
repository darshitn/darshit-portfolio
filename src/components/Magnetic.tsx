import { useRef, type MouseEvent, type ReactNode } from "react";
import { m, useReducedMotion, useSpring } from "motion/react";
import useFinePointer from "../hooks/useFinePointer";

/** Wraps a CTA so it leans gently toward the cursor. Fine pointers only. */
export default function Magnetic({
  children,
  className,
  strength = 8,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduceMotion = useReducedMotion();
  const finePointer = useFinePointer();
  const x = useSpring(0, { stiffness: 220, damping: 20, mass: 0.35 });
  const y = useSpring(0, { stiffness: 220, damping: 20, mass: 0.35 });

  if (reduceMotion) return <div className={className}>{children}</div>;

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || !finePointer) return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(Math.max(-strength, Math.min(strength, dx * 0.18)));
    y.set(Math.max(-strength, Math.min(strength, dy * 0.18)));
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <m.div
      ref={ref}
      style={{ x, y }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={className}
    >
      {children}
    </m.div>
  );
}

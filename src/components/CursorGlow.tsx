import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import useFinePointer from "../hooks/useFinePointer";

/** Soft light that trails the pointer. Desktop pointers only, disabled under reduced motion. */
export default function CursorGlow() {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduceMotion = useReducedMotion();
  const finePointer = useFinePointer();

  useEffect(() => {
    if (reduceMotion || !finePointer) return;
    const el = ref.current;
    if (!el) return;

    let raf = 0;
    const pos = { x: -800, y: -800 };
    const target = { x: -800, y: -800 };

    const onMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
    };
    const loop = () => {
      const dx = target.x - pos.x;
      const dy = target.y - pos.y;
      // Skip the style write once converged — idle pointer costs nothing
      if (Math.abs(dx) > 0.3 || Math.abs(dy) > 0.3) {
        pos.x += dx * 0.075;
        pos.y += dy * 0.075;
        el.style.transform = `translate3d(${pos.x - 350}px, ${pos.y - 350}px, 0)`;
      }
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [reduceMotion, finePointer]);

  if (reduceMotion || !finePointer) return null;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[60] h-[700px] w-[700px] rounded-full"
      style={{
        background:
          "radial-gradient(closest-side, rgba(var(--accent-rgb),0.07), rgba(var(--accent-rgb),0.025) 45%, transparent 70%)",
        willChange: "transform",
      }}
    />
  );
}

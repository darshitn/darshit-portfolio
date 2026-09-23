import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

type FieldNode = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  magenta: boolean;
};

const LINK_DIST = 130;
const REACH = 170;

/**
 * The site's signature: a slow "system topology" field of nodes that link
 * when close and lean toward the cursor. Static frame under reduced motion;
 * pauses when off-screen or when the tab is hidden.
 */
export default function NodeField({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let w = 0;
    let h = 0;
    let inView = true;
    let canvasRect: DOMRect | null = null;
    let nodes: FieldNode[] = [];
    let accentRgb = "166, 70, 48";
    let secondaryRgb = "53, 109, 113";
    const readPalette = () => {
      const styles = getComputedStyle(document.documentElement);
      accentRgb = styles.getPropertyValue("--diagram-accent-rgb").trim() || accentRgb;
      secondaryRgb = styles.getPropertyValue("--diagram-alt-rgb").trim() || secondaryRgb;
    };
    // Pointer tracked in client coords; converted with the cached rect (refreshed
    // on scroll/resize) — never inside the per-frame draw.
    const pointer = { x: 0, y: 0, active: false };

    const seed = () => {
      const count = Math.max(26, Math.min(90, Math.round((w * h) / 24000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.16,
        vy: (Math.random() - 0.5) * 0.16,
        r: 0.8 + Math.random() * 1.3,
        magenta: Math.random() < 0.22,
      }));
    };

    const refreshRect = () => {
      canvasRect = canvas.getBoundingClientRect();
    };

    const applySize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
      refreshRect();
      if (reduceMotion) draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      let px = -9999;
      let py = -9999;
      if (pointer.active && canvasRect) {
        px = pointer.x - canvasRect.left;
        py = pointer.y - canvasRect.top;
      }
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        if (!reduceMotion) {
          node.x += node.vx;
          node.y += node.vy;
          if (node.x < -24) node.x = w + 24;
          else if (node.x > w + 24) node.x = -24;
          if (node.y < -24) node.y = h + 24;
          else if (node.y > h + 24) node.y = -24;
        }

        let glow = 0;
        const pdx = px - node.x;
        const pdy = py - node.y;
        const pdist = Math.hypot(pdx, pdy);
        if (pdist < REACH) {
          glow = 1 - pdist / REACH;
          node.x += pdx * 0.0022 * glow;
          node.y += pdy * 0.0022 * glow;
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const other = nodes[j];
          const dx = node.x - other.x;
          const dy = node.y - other.y;
          const dist = Math.hypot(dx, dy);
          if (dist < LINK_DIST) {
            const alpha = (1 - dist / LINK_DIST) * (0.14 + glow * 0.22);
            ctx.strokeStyle = `rgba(${secondaryRgb}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(other.x, other.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = node.magenta
          ? `rgba(${accentRgb}, ${(0.45 + glow * 0.55).toFixed(3)})`
          : `rgba(${secondaryRgb}, ${(0.3 + glow * 0.7).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.r + glow * 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = () => {
      draw();
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (!raf && !document.hidden && inView && !reduceMotion) raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };
    const onPointerOut = (e: PointerEvent) => {
      // Only reset when the pointer genuinely left the window, not on element crossings
      if (!e.relatedTarget) pointer.active = false;
    };
    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };
    const onScroll = () => refreshRect();
    const themeObserver = new MutationObserver(() => {
      readPalette();
      if (reduceMotion) draw();
    });

    const io = new IntersectionObserver((entries) => {
      inView = entries.some((entry) => entry.isIntersecting);
      if (inView) {
        refreshRect();
        start();
      } else {
        stop();
      }
    });

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerout", onPointerOut);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    io.observe(canvas);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    const ro = new ResizeObserver(applySize);
    ro.observe(canvas);

    readPalette();
    applySize();
    if (reduceMotion) draw();
    else start();

    return () => {
      stop();
      io.disconnect();
      themeObserver.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerout", onPointerOut);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reduceMotion]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}

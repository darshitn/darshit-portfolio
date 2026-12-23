import { useEffect, useRef, useState } from "react";
import Mark from "./Mark";

export default function Ripple({ dark }: { dark: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [paused, pause] = useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
  const phase = useRef(0);
  useEffect(() => {
    const el = canvas.current!;
    const ctx = el.getContext("2d")!;
    let w = 0, h = 0, frame = 0, last = 0, visible = false;
    let target = 0, drift = 0;
    function draw() {
      const t = phase.current;
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = dark ? "#789aff" : "#194cff";
      ctx.lineWidth = w < 600 ? .75 : .95;
      // Interpolate the two edges of a twisted ribbon, one strand at a time.
      const count = Math.min(132, Math.round(w / 12 + 40));
      for (let i = 0; i <= count; i++) {
        const u = i / count;
        const bend = Math.sin(u * Math.PI);
        const swell = Math.sin(t + u * 2) * .065 + drift * .06;
        ctx.globalAlpha = .32 + .46 * bend;
        ctx.beginPath();
        ctx.moveTo(-2,h*(.21 + .87*u + swell));
        ctx.bezierCurveTo(
          w*.22,h*(-.31 + 2.11*u + swell),
          w*(.31+drift*.04),h*(1.05 - .66*u + .26*bend),
          w*.53,h*(.79 - .14*u + .29*bend + .045*Math.cos(t)));
        ctx.bezierCurveTo(
          w*.75,h*(.53 + .38*u + .32*bend + .1*Math.cos(t)),
          w*.83,h*(-.25 + 1.25*u - swell),
          w+2,h*(.18 + .94*u - swell));
        ctx.stroke();
      }
    }
    function tick(now: number) {
      if (now - last >= 32) {
        phase.current += Math.min(now - last, 60) * .00055;
        drift += (target - drift) * .08;
        last = now;
        draw();
      }
      frame = requestAnimationFrame(tick);
    }
    const resize = new ResizeObserver(() => {
      const dpr = Math.min(devicePixelRatio, 2);
      w = el.clientWidth; h = el.clientHeight;
      el.width = w*dpr; el.height = h*dpr;
      ctx.setTransform(dpr,0,0,dpr,0,0);
      draw();
    });
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible && !paused) frame = requestAnimationFrame(tick);
    });
    const move = (e: PointerEvent) => { target = 2 * e.clientX / innerWidth - 1 };
    resize.observe(el);
    io.observe(el);
    if (!paused) window.addEventListener("pointermove", move);
    return () => {
      resize.disconnect(); io.disconnect(); cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
    };
  }, [dark, paused]);
  return <>
    <canvas className="ripple" ref={canvas} aria-hidden="true"/>
    <button className="motion-control" onClick={() => pause(!paused)} aria-label={paused ? "Play waves" : "Pause waves"}>
      {paused ? <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M4 2L14 8L4 14Z"/></svg> : <Mark name="pause"/>}
    </button>
  </>;
}

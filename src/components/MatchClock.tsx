import { clockText as labels } from "../data/projects";
import { memo, useEffect, useId, useState } from "react";

type Side = 0 | 1;
type Clock = { time: number[]; side: Side | null; stamp: number; offline: boolean };
const fresh = (): Clock => ({ time: [300000, 300000], side: null, stamp: 0, offline: false });

function settle(clock: Clock, stamp: number) {
  if (clock.side === null || clock.offline) return { ...clock, stamp };
  const time = clock.time.slice();
  time[clock.side] = Math.max(0, time[clock.side] - Math.max(0, stamp - clock.stamp));
  return { ...clock, time, stamp };
}

const pad = (value: number) => String(value).padStart(2, "0");
function display(ms: number) {
  const s = Math.ceil(ms / 1000);
  return pad(Math.floor(s / 60)) + ":" + pad(s % 60);
}

// Hoisted static dial geometry to avoid re-allocating 72 SVG nodes per 200ms tick.
const DIAL_TICKS = Array.from({ length: 60 }, (_, i) => (
  <path
    key={i}
    d={i % 5 ? "M0 -88v4" : "M0 -89v10"}
    transform={"rotate(" + i * 6 + ")"}
    stroke="#2c2923"
    strokeWidth={i % 5 ? 1 : 2.8}
  />
));

const DIAL_NUMBERS = Array.from({ length: 12 }, (_, i) => (
  <text
    key={i}
    x={66 * Math.sin((i * Math.PI) / 6)}
    y={-66 * Math.cos((i * Math.PI) / 6) + 7}
    textAnchor="middle"
    fontSize="21"
    fontWeight="650"
    fill="#292824"
  >
    {i || 12}
  </text>
));

const Dial = memo(function Dial({ time, side }: { time: number; side: Side }) {
  const diff = (300000 - time) / 1000;
  return (
    <svg className="face" viewBox="-100 -100 200 200" aria-hidden="true">
      {DIAL_TICKS}
      {DIAL_NUMBERS}
      <text y="-25" fontSize="7.5" textAnchor="middle" letterSpacing="1.1" fill="#625749">
        {labels.sides[side].toUpperCase()}
      </text>
      <rect x="-23" y="23" width="46" height="17" rx="2" fill="#242220" />
      <text y="35.5" fill="#f6eed8" fontSize="13" fontFamily="IBM Plex Mono,monospace" textAnchor="middle">
        {display(time)}
      </text>
      <path
        d="M-4 9L-3 -39L0 -50L3 -39L4 9Z"
        fill="#201e1a"
        transform={"rotate(" + ((side ? 58 : -61) + diff / 120) + ")"}
      />
      <path
        d="M-2 11L-2 -66L0 -77L2 -66L2 11Z"
        fill="#24211d"
        transform={"rotate(" + ((side ? -53 : 53) + diff / 10) + ")"}
      />
      <g transform={"rotate(" + ((side ? 128 : 224) + Math.floor(diff) * 6) + ")"} fill="#be3522">
        <path d="M-1 24V-81H1V24Z" />
        <circle cy="22" r="3.5" />
      </g>
      <circle r="6" fill="#222" />
      <circle r="3" fill="#d3b891" />
    </svg>
  );
});

export default function MatchClock() {
  const [clock, set] = useState(fresh);
  const id = useId();
  const ended = clock.time.includes(0);
  const running = !clock.offline && !ended && clock.side !== null;

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => set((c) => settle(c, performance.now())), 200);
    return () => clearInterval(timer);
  }, [running]);

  function update(action: Side | "pause" | "link") {
    const now = performance.now();
    set((prev) => {
      const next = settle(prev, now);
      if (next.time.includes(0)) return next;
      if (action === "link") {
        if (!next.offline && next.side === null) next.side = 0;
        next.offline = !next.offline;
      } else if (!next.offline) {
        next.side = action === "pause" ? null : action;
      }
      return next;
    });
  }

  const status = ended
    ? labels.sides[clock.time[0] ? 1 : 0] + labels.timeout
    : clock.offline
      ? labels.offline
      : running
        ? labels.sides[clock.side!] + labels.turn
        : clock.time.every((t) => t === 300000)
          ? labels.start
          : labels.paused;

  return (
    <div className="experiment" role="group" aria-label={labels.title}>
      <div className="instrument" data-offline={clock.offline}>
        <div className="case">
          <span className="maker">{labels.maker}</span>
          <i className="lamp" />
        </div>
        {([0, 1] as const).map((i) => (
          <span className="clock-side" key={i}>
            <button
              type="button"
              className="paddle"
              aria-label={labels.actions[i]}
              aria-describedby={id}
              disabled={ended || clock.offline}
              aria-pressed={clock.side === 1 - i}
              onClick={() => update(i ? 0 : 1)}
            >
              <span className="plunger" />
            </button>
            <span className="bezel" aria-hidden="true">
              <Dial side={i} time={clock.time[i]} />
            </span>
          </span>
        ))}
      </div>
      <div className="clock-status" id={id} role="status">
        {status}
      </div>
      <div className="clock-controls">
        <button type="button" onClick={() => update("link")} disabled={ended}>
          {clock.offline ? labels.reconnect : labels.disconnect}
        </button>
        <button type="button" onClick={() => update("pause")} disabled={!running}>
          {labels.pause}
        </button>
        <button
          type="button"
          onClick={() => set(fresh())}
          disabled={!ended && !clock.offline && clock.side === null && clock.time.every((t) => t === 300000)}
        >
          {labels.reset}
        </button>
      </div>
      <span className="readings" role="timer">
        <span>{labels.sides[0]} {display(clock.time[0])}</span> <span>{labels.sides[1]} {display(clock.time[1])}</span>
      </span>
    </div>
  );
}

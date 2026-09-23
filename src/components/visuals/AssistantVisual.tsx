const WAVE = [6, 11, 17, 23, 15, 9, 13, 21, 27, 19, 11, 7, 15, 25, 31, 23, 13, 9, 17, 25, 19, 11, 7, 10];

/** FIG.02 — companion surface: the assistant window, its telemetry, and the Neural Cosmos. */
export default function AssistantVisual() {
  return (
    <svg
      viewBox="0 0 640 400"
      className="h-full w-full"
      role="img"
      aria-label="Diagram of the Personal AI Assistant: chat window, system telemetry widgets and voice waveform"
    >
      <text x="40" y="36" fill="var(--diagram-muted)" fontSize="9" className="font-mono">
        FIG.02 — COMPANION SURFACE
      </text>

      {/* Assistant window */}
      <rect x="40" y="60" width="300" height="280" rx="14" fill="rgba(var(--diagram-panel-rgb),0.7)" stroke="rgba(var(--diagram-ink-rgb),0.3)" strokeWidth="1" />
      <line x1="40" y1="92" x2="340" y2="92" stroke="rgba(var(--diagram-ink-rgb),0.18)" strokeWidth="1" />
      <circle cx="60" cy="76" r="4" fill="rgba(var(--diagram-ink-rgb),0.35)" />
      <circle cx="74" cy="76" r="4" fill="var(--diagram-accent)" />
      <circle cx="88" cy="76" r="4" fill="var(--diagram-alt)" />
      <text x="104" y="80" fill="var(--diagram-muted)" fontSize="8" className="font-mono">
        assistant — always on
      </text>

      {/* Chat */}
      <rect x="56" y="110" width="150" height="30" rx="10" fill="rgba(var(--diagram-ink-rgb),0.07)" stroke="rgba(var(--diagram-ink-rgb),0.25)" strokeWidth="0.75" />
      <rect x="68" y="122" width="100" height="4" rx="2" fill="rgba(var(--diagram-secondary-rgb),0.4)" />
      <rect x="56" y="152" width="200" height="42" rx="10" fill="rgba(var(--diagram-accent-rgb),0.10)" stroke="rgba(var(--diagram-accent-rgb),0.45)" strokeWidth="0.75" />
      <rect x="68" y="164" width="150" height="4" rx="2" fill="rgba(var(--diagram-accent-deep-rgb),0.55)" />
      <rect x="68" y="174" width="120" height="4" rx="2" fill="rgba(var(--diagram-accent-deep-rgb),0.35)" />
      <rect x="126" y="206" width="198" height="34" rx="10" fill="rgba(var(--diagram-alt-rgb),0.07)" stroke="rgba(var(--diagram-alt-rgb),0.4)" strokeWidth="0.75" />
      <rect x="138" y="220" width="140" height="4" rx="2" fill="rgba(var(--diagram-alt-rgb),0.5)" />

      {/* Input */}
      <rect x="56" y="298" width="212" height="26" rx="13" fill="none" stroke="rgba(var(--diagram-ink-rgb),0.3)" strokeWidth="1" />
      <text x="70" y="315" fill="var(--diagram-muted)" fontSize="9" className="font-mono">
        ctrl+space ▸ summon
      </text>

      {/* Telemetry column */}
      <text x="380" y="76" fill="var(--diagram-muted)" fontSize="9" className="font-mono">
        LIVE TELEMETRY
      </text>
      <circle cx="428" cy="132" r="34" fill="none" stroke="rgba(var(--diagram-ink-rgb),0.18)" strokeWidth="5" />
      <circle
        cx="428"
        cy="132"
        r="34"
        fill="none"
        stroke="var(--diagram-accent)"
        strokeWidth="5"
        strokeLinecap="round"
        strokeDasharray="213.6"
        strokeDashoffset="68"
        transform="rotate(-90 428 132)"
      />
      <text x="428" y="136" fill="var(--diagram-ink)" fontSize="10" textAnchor="middle" className="font-mono">
        CPU
      </text>
      <text x="428" y="186" fill="var(--diagram-muted)" fontSize="8" textAnchor="middle" className="font-mono">
        system monitor
      </text>

      <rect x="500" y="106" width="96" height="6" rx="3" fill="rgba(var(--diagram-ink-rgb),0.15)" />
      <rect x="500" y="106" width="58" height="6" rx="3" fill="var(--diagram-accent-deep)" />
      <text x="500" y="100" fill="var(--diagram-muted)" fontSize="8" className="font-mono">
        MEM
      </text>
      <polyline
        points="500,152 512,146 524,150 536,140 548,147 560,138 572,144 584,136 596,142"
        fill="none"
        stroke="var(--diagram-alt)"
        strokeWidth="1.25"
      />
      <text x="500" y="168" fill="var(--diagram-muted)" fontSize="8" className="font-mono">
        NET
      </text>

      {/* Neural Cosmos rings */}
      <g stroke="rgba(var(--diagram-accent-rgb),0.4)" fill="none">
        <circle cx="560" cy="52" r="7" />
        <circle cx="560" cy="52" r="14" strokeDasharray="3 4" />
        <circle cx="560" cy="52" r="21" strokeDasharray="2 5" />
      </g>
      <circle cx="574" cy="44" r="2.5" fill="var(--diagram-alt)" />
      <text x="560" y="30" fill="var(--diagram-muted)" fontSize="7" textAnchor="middle" className="font-mono">
        NEURAL COSMOS
      </text>

      {/* Waveform */}
      <text x="380" y="238" fill="var(--diagram-muted)" fontSize="9" className="font-mono">
        WAKE-WORD // LISTENING
      </text>
      <line x1="380" y1="290" x2="600" y2="290" stroke="rgba(var(--diagram-ink-rgb),0.2)" strokeWidth="1" />
      {WAVE.map((h, i) => (
        <rect
          key={i}
          x={380 + i * 9.4}
          y={290 - h / 2}
          width="4"
          height={h}
          rx="2"
          fill={i % 5 === 2 ? "var(--diagram-alt)" : "rgba(var(--diagram-accent-rgb),0.65)"}
        />
      ))}
    </svg>
  );
}

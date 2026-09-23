function Node({
  x,
  y,
  w = 100,
  label,
  sub,
  accent = false,
}: {
  x: number;
  y: number;
  w?: number;
  label: string;
  sub?: string;
  accent?: boolean;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height="46"
        rx="8"
        fill={accent ? "rgba(var(--diagram-accent-rgb),0.09)" : "rgba(var(--diagram-ink-rgb),0.04)"}
        stroke={accent ? "var(--diagram-accent)" : "rgba(var(--diagram-ink-rgb),0.3)"}
        strokeWidth="1"
      />
      <text x={x + w / 2} y={sub ? y + 20 : y + 27} fill="var(--diagram-ink)" fontSize="9.5" textAnchor="middle" className="font-mono">
        {label}
      </text>
      {sub ? (
        <text x={x + w / 2} y={y + 35} fill="var(--diagram-muted)" fontSize="7.5" textAnchor="middle" className="font-mono">
          {sub}
        </text>
      ) : null}
    </g>
  );
}

function Arrow({ x, y }: { x: number; y: number }) {
  return <polygon points={`${x - 4},${y - 4} ${x - 4},${y + 4} ${x},${y}`} fill="rgba(var(--diagram-accent-deep-rgb),0.8)" />;
}

/** FIG.03 — recovery pipeline: verify, dedup, decide — and know when to stop. */
export default function RecoveryVisual() {
  return (
    <svg
      viewBox="0 0 640 400"
      className="h-full w-full"
      role="img"
      aria-label="Diagram of the AI Revenue Recovery Agent pipeline: webhook, HMAC verification, SQLite deduplication, cost-aware policy, and outcomes"
    >
      <text x="30" y="40" fill="var(--diagram-muted)" fontSize="9" className="font-mono">
        FIG.03 — RECOVERY PIPELINE
      </text>

      {/* Main pipeline */}
      <Node x={30} y={70} label="WEBHOOK" sub="razorpay events" />
      <Node x={170} y={70} label="HMAC ✓" sub="sha-256 verify" />
      <Node x={310} y={70} label="DEDUP" sub="sqlite · idempotent" />
      <Node x={450} y={70} label="POLICY" sub="cost-aware · root-cause" accent />

      <line x1="130" y1="93" x2="166" y2="93" className="flow" stroke="rgba(var(--diagram-accent-rgb),0.6)" strokeWidth="1" />
      <Arrow x={170} y={93} />
      <line x1="270" y1="93" x2="306" y2="93" className="flow" stroke="rgba(var(--diagram-accent-rgb),0.6)" strokeWidth="1" />
      <Arrow x={310} y={93} />
      <line x1="410" y1="93" x2="446" y2="93" className="flow" stroke="rgba(var(--diagram-accent-rgb),0.6)" strokeWidth="1" />
      <Arrow x={450} y={93} />

      {/* Branch trunk */}
      <path d="M500,116 V150 H355 V210" className="flow" stroke="rgba(var(--diagram-accent-rgb),0.55)" strokeWidth="1" fill="none" />
      <path d="M500,150 H485 V210" className="flow" stroke="rgba(var(--diagram-accent-rgb),0.55)" strokeWidth="1" fill="none" />
      <path d="M500,150 H585 V210" className="flow" stroke="rgba(var(--diagram-alt-rgb),0.55)" strokeWidth="1" fill="none" />
      <Arrow x={355} y={214} />
      <Arrow x={485} y={214} />
      <Arrow x={585} y={214} />

      {/* Outcomes */}
      <Node x={300} y={218} w={110} label="PAYMENT LINK" sub="recover" accent />
      <Node x={440} y={218} w={90} label="COOLDOWN" sub="wait it out" />
      <Node x={545} y={218} w={80} label="STOP" sub="rule-based" />

      {/* Audit log */}
      <rect x="30" y="218" width="200" height="70" rx="8" fill="rgba(var(--diagram-ink-rgb),0.03)" stroke="rgba(var(--diagram-ink-rgb),0.3)" strokeWidth="1" />
      <text x="44" y="242" fill="var(--diagram-ink)" fontSize="9.5" className="font-mono">
        AUDIT LOG
      </text>
      <text x="44" y="256" fill="var(--diagram-muted)" fontSize="7.5" className="font-mono">
        immutable · every decision
      </text>
      <rect x="44" y="264" width="150" height="3" rx="1.5" fill="rgba(var(--diagram-secondary-rgb),0.3)" />
      <rect x="44" y="272" width="120" height="3" rx="1.5" fill="rgba(var(--diagram-secondary-rgb),0.22)" />

      <path d="M310,116 V170 H130 V214" className="flow" stroke="rgba(var(--diagram-ink-rgb),0.35)" strokeWidth="1" fill="none" strokeDasharray="3 5" />
      <Arrow x={130} y={214} />

      {/* Gemini annotation */}
      <text x="330" y="330" fill="var(--diagram-muted)" fontSize="8" className="font-mono">
        gemini — explainer only, never authoritative
      </text>
      <path d="M420,336 L470,300" stroke="rgba(var(--diagram-ink-rgb),0.3)" strokeWidth="0.75" fill="none" />

      <text x="30" y="330" fill="var(--diagram-muted)" fontSize="8" className="font-mono">
        stopping rules · cooldowns
      </text>
    </svg>
  );
}

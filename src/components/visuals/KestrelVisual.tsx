function Node({
  x,
  y,
  w = 105,
  h = 46,
  label,
  sub,
  accent = false,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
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
        height={h}
        rx="8"
        fill={accent ? "rgba(var(--diagram-accent-rgb),0.09)" : "rgba(var(--diagram-ink-rgb),0.04)"}
        stroke={accent ? "var(--diagram-accent)" : "rgba(var(--diagram-ink-rgb),0.3)"}
        strokeWidth="1"
      />
      <text
        x={x + w / 2}
        y={sub ? y + 19 : y + 27}
        fill="var(--diagram-ink)"
        fontSize="9"
        textAnchor="middle"
        className="font-mono font-medium"
      >
        {label}
      </text>
      {sub ? (
        <text
          x={x + w / 2}
          y={y + 33}
          fill="var(--diagram-muted)"
          fontSize="7.5"
          textAnchor="middle"
          className="font-mono"
        >
          {sub}
        </text>
      ) : null}
    </g>
  );
}

function Arrow({ x, y, dir = "right" }: { x: number; y: number; dir?: "right" | "down" | "left" | "up" }) {
  let points = `${x - 4},${y - 4} ${x - 4},${y + 4} ${x},${y}`;
  if (dir === "down") points = `${x - 4},${y - 4} ${x + 4},${y - 4} ${x},${y}`;
  if (dir === "left") points = `${x + 4},${y - 4} ${x + 4},${y + 4} ${x},${y}`;
  if (dir === "up") points = `${x - 4},${y + 4} ${x + 4},${y + 4} ${x},${y}`;
  return <polygon points={points} fill="rgba(var(--diagram-accent-deep-rgb),0.85)" />;
}

/** FIG.01 — grounded multi-agent RAG pipeline: planner, retriever, verifier, synthesizer + langsmith telemetry */
export default function KestrelVisual() {
  return (
    <svg
      viewBox="0 0 640 400"
      className="h-full w-full"
      role="img"
      aria-label="Diagram of Kestrel Multi-Agent Assistant: Planner, Retriever with ChromaDB, Claim Verifier, Cited Synthesizer, and LangSmith tracing"
    >
      <text x="30" y="34" fill="var(--diagram-muted)" fontSize="9" className="font-mono">
        FIG.01 — GROUNDED MULTI-AGENT RAG ARCHITECTURE
      </text>

      {/* Pipeline Agents */}
      {/* 1. Query */}
      <Node x={30} y={64} w={95} label="USER QUERY" sub="multi-turn context" />
      <line x1="125" y1="87" x2="156" y2="87" className="flow" stroke="rgba(var(--diagram-accent-rgb),0.6)" strokeWidth="1" />
      <Arrow x={160} y={87} />

      {/* 2. Planner Agent */}
      <Node x={160} y={64} w={110} label="PLANNER AGENT" sub="query decomp · pronouns" accent />
      <line x1="270" y1="87" x2="306" y2="87" className="flow" stroke="rgba(var(--diagram-accent-rgb),0.6)" strokeWidth="1" />
      <Arrow x={310} y={87} />

      {/* 3. Retriever Agent */}
      <Node x={310} y={64} w={125} label="RETRIEVER AGENT" sub="hybrid bm25 · ±1 window" />
      <line x1="435" y1="87" x2="476" y2="87" className="flow" stroke="rgba(var(--diagram-accent-rgb),0.6)" strokeWidth="1" />
      <Arrow x={480} y={87} />

      {/* 4. Verifier Agent */}
      <Node x={480} y={64} w={130} label="VERIFIER AGENT" sub="atomic claims · 4-tier check" accent />

      {/* Vector Store Connection */}
      <line x1="372" y1="110" x2="372" y2="150" className="flow" stroke="rgba(var(--diagram-accent-rgb),0.55)" strokeWidth="1" />
      <Arrow x={372} y={154} dir="down" />
      <Node x={310} y={154} w={125} label="CHROMA VECTOR DB" sub="all-minilm-l6-v2 · sha-256" accent />

      {/* Verifier down to Synthesizer */}
      <line x1="545" y1="110" x2="545" y2="170" className="flow" stroke="rgba(var(--diagram-accent-rgb),0.55)" strokeWidth="1" />
      <Arrow x={545} y={174} dir="down" />

      {/* 5. Synthesizer Agent */}
      <Node x={480} y={174} w={130} label="SYNTHESIZER AGENT" sub="cited markdown · guardrails" />

      {/* Synthesizer to Verified Response */}
      <line x1="480" y1="197" x2="200" y2="197" className="flow" stroke="rgba(var(--diagram-accent-rgb),0.6)" strokeWidth="1" />
      <Arrow x={196} y={197} dir="left" />

      <Node x={30} y={174} w={165} label="CITED RESPONSE" sub="[chunk_id] · strict evidence only" accent />

      {/* Refusal Fallback Branch */}
      <path
        d="M585,110 V142 H620 V250 H550"
        className="flow"
        stroke="rgba(var(--diagram-alt-rgb),0.55)"
        strokeWidth="1"
        fill="none"
        strokeDasharray="3 3"
      />
      <text x="618" y="200" fill="var(--diagram-muted)" fontSize="7" className="font-mono" textAnchor="end">
        insufficient_evidence refusal
      </text>

      {/* LangSmith Observability Panel */}
      <g>
        <rect
          x="30"
          y="260"
          width="580"
          height="88"
          rx="10"
          fill="rgba(var(--diagram-ink-rgb),0.03)"
          stroke="rgba(var(--diagram-ink-rgb),0.25)"
          strokeWidth="1"
        />
        <text x="46" y="282" fill="var(--diagram-ink)" fontSize="9" className="font-mono font-medium">
          LANGSMITH OBSERVABILITY & BENCHMARKS (15 CORPUS QUESTIONS)
        </text>
        <text x="46" y="297" fill="var(--diagram-muted)" fontSize="7.5" className="font-mono">
          Run: kestrel-eval-improved-401f4c7f · 42 model calls · 71,598 tokens traced
        </text>

        {/* Metric Badges */}
        <g transform="translate(46, 308)">
          <rect x="0" y="0" width="125" height="26" rx="5" fill="rgba(var(--diagram-accent-rgb),0.12)" stroke="var(--diagram-accent)" strokeWidth="0.75" />
          <text x="10" y="13" fill="var(--diagram-ink)" fontSize="8" className="font-mono">RECALL@8: 81.1%</text>
          <text x="10" y="22" fill="var(--diagram-muted)" fontSize="6.5" className="font-mono">bm25 + windowing</text>

          <rect x="135" y="0" width="130" height="26" rx="5" fill="rgba(var(--diagram-accent-rgb),0.12)" stroke="var(--diagram-accent)" strokeWidth="0.75" />
          <text x="145" y="13" fill="var(--diagram-ink)" fontSize="8" className="font-mono">FAITHFULNESS: 80.8%</text>
          <text x="145" y="22" fill="var(--diagram-muted)" fontSize="6.5" className="font-mono">claim-grounded</text>

          <rect x="275" y="0" width="125" height="26" rx="5" fill="rgba(var(--diagram-accent-rgb),0.07)" stroke="rgba(var(--diagram-ink-rgb),0.3)" strokeWidth="0.75" />
          <text x="285" y="13" fill="var(--diagram-ink)" fontSize="8" className="font-mono">RELEVANCE: 78.2%</text>
          <text x="285" y="22" fill="var(--diagram-muted)" fontSize="6.5" className="font-mono">semantic alignment</text>

          <rect x="410" y="0" width="130" height="26" rx="5" fill="rgba(var(--diagram-accent-rgb),0.07)" stroke="rgba(var(--diagram-ink-rgb),0.3)" strokeWidth="0.75" />
          <text x="420" y="13" fill="var(--diagram-ink)" fontSize="8" className="font-mono">TEST SUITE: 16/16</text>
          <text x="420" y="22" fill="var(--diagram-muted)" fontSize="6.5" className="font-mono">pytest passing</text>
        </g>

        {/* Tracing Dotted Connector to Pipeline */}
        <line x1="215" y1="110" x2="215" y2="260" stroke="rgba(var(--diagram-ink-rgb),0.2)" strokeWidth="1" strokeDasharray="2 4" />
        <line x1="545" y1="220" x2="545" y2="260" stroke="rgba(var(--diagram-ink-rgb),0.2)" strokeWidth="1" strokeDasharray="2 4" />
      </g>
    </svg>
  );
}

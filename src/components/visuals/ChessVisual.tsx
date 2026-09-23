const CELL = 26;
const ORIGIN_X = 48;
const ORIGIN_Y = 96;

const squares = Array.from({ length: 64 }, (_, i) => ({
  col: i % 8,
  row: Math.floor(i / 8),
}));

const px = (col: number) => ORIGIN_X + col * CELL;
const py = (row: number) => ORIGIN_Y + row * CELL;
const cx = (col: number) => px(col) + CELL / 2;
const cy = (row: number) => py(row) + CELL / 2;

const IRIS_SQUARES: Array<[number, number]> = [
  [4, 6],
  [4, 4],
];
const MAGENTA_SQUARES: Array<[number, number]> = [
  [6, 7],
  [5, 5],
];

/** FIG.01 — match topology: a board, a server that owns the truth, clients that only watch. */
export default function ChessVisual() {
  return (
    <svg
      viewBox="0 0 640 400"
      className="h-full w-full"
      role="img"
      aria-label="Diagram of LAN Chess: two clients connected to a server-authoritative match service"
    >
      {/* Board */}
      {squares.map(({ col, row }) => (
        <rect
          key={`${col}-${row}`}
          x={px(col)}
          y={py(row)}
          width={CELL}
          height={CELL}
          fill={(col + row) % 2 ? "rgba(var(--diagram-ink-rgb),0.045)" : "rgba(var(--diagram-ink-rgb),0.015)"}
          stroke="rgba(var(--diagram-ink-rgb),0.10)"
          strokeWidth="0.5"
        />
      ))}
      {IRIS_SQUARES.map(([col, row]) => (
        <rect
          key={`i${col}-${row}`}
          x={px(col)}
          y={py(row)}
          width={CELL}
          height={CELL}
          fill="rgba(var(--diagram-accent-rgb),0.28)"
          stroke="rgba(var(--diagram-accent-deep-rgb),0.5)"
          strokeWidth="0.75"
        />
      ))}
      {MAGENTA_SQUARES.map(([col, row]) => (
        <rect
          key={`m${col}-${row}`}
          x={px(col)}
          y={py(row)}
          width={CELL}
          height={CELL}
          fill="rgba(var(--diagram-alt-rgb),0.22)"
          stroke="rgba(var(--diagram-alt-rgb),0.45)"
          strokeWidth="0.75"
        />
      ))}

      {/* Move paths: pawn e2→e4, knight g1→f3 */}
      <path
        d={`M${cx(4)},${cy(6)} L${cx(4)},${cy(4)}`}
        className="flow"
        stroke="rgba(var(--diagram-accent-deep-rgb),0.8)"
        strokeWidth="1.25"
        fill="none"
      />
      <path
        d={`M${cx(6)},${cy(7)} L${cx(5)},${cy(5)}`}
        className="flow"
        stroke="rgba(var(--diagram-alt-rgb),0.7)"
        strokeWidth="1.25"
        fill="none"
      />
      <circle cx={cx(4)} cy={cy(4)} r="5" fill="var(--diagram-accent-deep)" />
      <circle cx={cx(5)} cy={cy(5)} r="5" fill="var(--diagram-alt)" />

      <text x={ORIGIN_X} y={ORIGIN_Y - 12} fill="var(--diagram-muted)" fontSize="9" className="font-mono">
        FIG.01 — MATCH TOPOLOGY
      </text>
      <text
        x={ORIGIN_X}
        y={ORIGIN_Y + 8 * CELL + 22}
        fill="var(--diagram-muted)"
        fontSize="9"
        className="font-mono"
      >
        MOVE e2e4 ✓ VALID · CLOCK FISCHER +INC
      </text>

      {/* Server */}
      <rect x="380" y="172" width="150" height="54" rx="8" fill="rgba(var(--diagram-accent-rgb),0.08)" stroke="var(--diagram-accent)" strokeWidth="1" />
      <text x="455" y="195" fill="var(--diagram-ink)" fontSize="10" textAnchor="middle" className="font-mono">
        SERVER // AUTHORITY
      </text>
      <text x="455" y="211" fill="var(--diagram-muted)" fontSize="8" textAnchor="middle" className="font-mono">
        chess.js · socket.io · clocks
      </text>

      {/* Clients */}
      <rect x="310" y="52" width="112" height="40" rx="8" fill="rgba(var(--diagram-ink-rgb),0.04)" stroke="rgba(var(--diagram-ink-rgb),0.3)" strokeWidth="1" />
      <text x="366" y="76" fill="var(--diagram-secondary)" fontSize="9" textAnchor="middle" className="font-mono">
        CLIENT A
      </text>
      <rect x="488" y="52" width="112" height="40" rx="8" fill="rgba(var(--diagram-ink-rgb),0.04)" stroke="rgba(var(--diagram-ink-rgb),0.3)" strokeWidth="1" />
      <text x="544" y="76" fill="var(--diagram-secondary)" fontSize="9" textAnchor="middle" className="font-mono">
        CLIENT B
      </text>
      <rect x="318" y="296" width="130" height="40" rx="8" fill="rgba(var(--diagram-ink-rgb),0.04)" stroke="rgba(var(--diagram-ink-rgb),0.3)" strokeWidth="1" />
      <text x="383" y="314" fill="var(--diagram-secondary)" fontSize="9" textAnchor="middle" className="font-mono">
        SPECTATORS
      </text>
      <rect x="486" y="296" width="146" height="40" rx="8" fill="rgba(var(--diagram-alt-rgb),0.05)" stroke="rgba(var(--diagram-alt-rgb),0.35)" strokeWidth="1" />
      <text x="559" y="314" fill="var(--diagram-secondary)" fontSize="9" textAnchor="middle" className="font-mono">
        STOCKFISH // WASM
      </text>

      {/* Connections */}
      <path d="M366,92 L420,172" className="flow" stroke="rgba(var(--diagram-accent-rgb),0.55)" strokeWidth="1" fill="none" />
      <path d="M544,92 L490,172" className="flow" stroke="rgba(var(--diagram-accent-rgb),0.55)" strokeWidth="1" fill="none" />
      <path d="M400,296 L440,226" className="flow" stroke="rgba(var(--diagram-accent-rgb),0.4)" strokeWidth="1" fill="none" />
      <path d="M544,296 L505,226" className="flow" stroke="rgba(var(--diagram-alt-rgb),0.4)" strokeWidth="1" fill="none" strokeDasharray="3 5" />

      {/* Annotation */}
      <text x="380" y="150" fill="var(--diagram-muted)" fontSize="8" className="font-mono">
        every move validated server-side
      </text>
      <path d="M418,154 L440,170" stroke="rgba(var(--diagram-ink-rgb),0.35)" strokeWidth="0.75" fill="none" />
    </svg>
  );
}

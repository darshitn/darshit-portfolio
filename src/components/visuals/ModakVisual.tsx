function StationNode({
  x,
  y,
  w = 110,
  h = 48,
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
        y={sub ? y + 20 : y + 28}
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
          y={y + 34}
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

/** FIG.02 — 2D festival simulation loop: stations, queue patience, automation upgrades & grand pandal dispatch */
export default function ModakVisual() {
  return (
    <svg
      viewBox="0 0 640 400"
      className="h-full w-full"
      role="img"
      aria-label="Diagram of Modak Mahal: Festival Rush gameplay simulation loop, station pipeline, customer queue, and automation upgrades"
    >
      <text x="30" y="34" fill="var(--diagram-muted)" fontSize="9" className="font-mono">
        FIG.02 — 2D SIMULATION & ECONOMIC LOOP
      </text>

      {/* Main Kitchen Pipeline */}
      {/* 1. Ingredients */}
      <StationNode x={30} y={64} w={105} label="INGREDIENT SHELF" sub="₹12 restock bundle" />
      <line x1="135" y1="88" x2="166" y2="88" className="flow" stroke="rgba(var(--diagram-accent-rgb),0.6)" strokeWidth="1" />
      <Arrow x={170} y={88} />

      {/* 2. Brass Steamer */}
      <StationNode x={170} y={64} w={115} label="BRASS STEAMER" sub="8s cooking · batch" accent />
      <line x1="285" y1="88" x2="316" y2="88" className="flow" stroke="rgba(var(--diagram-accent-rgb),0.6)" strokeWidth="1" />
      <Arrow x={320} y={88} />

      {/* 3. Packing Bench */}
      <StationNode x={320} y={64} w={115} label="PACKING BENCH" sub="3 gift boxes/batch" />
      <line x1="435" y1="88" x2="476" y2="88" className="flow" stroke="rgba(var(--diagram-accent-rgb),0.6)" strokeWidth="1" />
      <Arrow x={480} y={88} />

      {/* 4. Counter / Devotees */}
      <StationNode x={480} y={64} w={130} label="SERVICE COUNTER" sub="queue patience · tips" accent />

      {/* Devotee Queue & Rating System */}
      <g transform="translate(480, 122)">
        <rect x="0" y="0" width="130" height="48" rx="6" fill="rgba(var(--diagram-ink-rgb),0.03)" stroke="rgba(var(--diagram-ink-rgb),0.2)" strokeWidth="0.75" />
        <text x="8" y="14" fill="var(--diagram-ink)" fontSize="7.5" className="font-mono">PATIENCE DECAY</text>
        {/* Patience meter */}
        <rect x="8" y="19" width="114" height="4" rx="2" fill="rgba(var(--diagram-ink-rgb),0.1)" />
        <rect x="8" y="19" width="82" height="4" rx="2" fill="rgba(var(--diagram-accent-rgb),0.8)" />
        <text x="8" y="34" fill="var(--diagram-muted)" fontSize="7" className="font-mono">★★★★★ 70%+ → +₹3 tip</text>
        <text x="8" y="43" fill="var(--diagram-muted)" fontSize="6.5" className="font-mono">Rolling rating: 4.0 - 5.0</text>
      </g>

      {/* Coin Circulation Flow */}
      <path
        d="M545,170 V205 H90 V115"
        className="flow"
        stroke="rgba(var(--diagram-accent-rgb),0.5)"
        strokeWidth="1"
        fill="none"
        strokeDasharray="4 4"
      />
      <Arrow x={90} y={112} dir="up" />
      <text x="280" y="200" fill="var(--diagram-muted)" fontSize="7.5" className="font-mono" textAnchor="middle">
        coin earnings reinvested into kitchen stock (₹12 min reserve)
      </text>

      {/* Upgrades & Grand Pandal Dispatch Branch */}
      <path d="M480,88 V226 H420" className="flow" stroke="rgba(var(--diagram-accent-rgb),0.55)" strokeWidth="1" fill="none" />
      <Arrow x={416} y={226} dir="left" />

      {/* Upgrade Desk */}
      <StationNode x={280} y={220} w={135} h={52} label="UPGRADE DESK" sub="4 automated tiers" accent />

      {/* Grand Pandal Dispatch */}
      <line x1="280" y1="246" x2="175" y2="246" className="flow" stroke="rgba(var(--diagram-accent-rgb),0.6)" strokeWidth="1" />
      <Arrow x={170} y={246} dir="left" />
      <StationNode x={30} y={220} w={140} h={52} label="GRAND PANDAL" sub="12 boxes dispatch · victory" accent />

      {/* Automation Upgrades Breakdown Grid */}
      <g>
        <rect
          x="30"
          y="288"
          width="580"
          height="80"
          rx="10"
          fill="rgba(var(--diagram-ink-rgb),0.03)"
          stroke="rgba(var(--diagram-ink-rgb),0.25)"
          strokeWidth="1"
        />
        <text x="46" y="308" fill="var(--diagram-ink)" fontSize="9" className="font-mono font-medium">
          SHOP AUTOMATION ARCHITECTURE & TOUCH CONTROLS
        </text>

        {/* 4 Upgrades */}
        <g transform="translate(46, 318)">
          <rect x="0" y="0" width="125" height="38" rx="5" fill="rgba(var(--diagram-accent-rgb),0.08)" stroke="rgba(var(--diagram-ink-rgb),0.2)" strokeWidth="0.75" />
          <text x="10" y="15" fill="var(--diagram-ink)" fontSize="8" className="font-mono">1. CARRY CAPACITY</text>
          <text x="10" y="25" fill="var(--diagram-muted)" fontSize="7" className="font-mono">₹30 · 2x bundle carry</text>
          <text x="10" y="33" fill="var(--diagram-muted)" fontSize="6.5" className="font-mono">6 boxes inventory</text>

          <rect x="135" y="0" width="130" height="38" rx="5" fill="rgba(var(--diagram-accent-rgb),0.08)" stroke="rgba(var(--diagram-ink-rgb),0.2)" strokeWidth="0.75" />
          <text x="145" y="15" fill="var(--diagram-ink)" fontSize="8" className="font-mono">2. HIRE PACKER</text>
          <text x="145" y="25" fill="var(--diagram-muted)" fontSize="7" className="font-mono">₹45 · 1.5x packing</text>
          <text x="145" y="33" fill="var(--diagram-muted)" fontSize="6.5" className="font-mono">automated bench</text>

          <rect x="275" y="0" width="125" height="38" rx="5" fill="rgba(var(--diagram-accent-rgb),0.08)" stroke="rgba(var(--diagram-ink-rgb),0.2)" strokeWidth="0.75" />
          <text x="285" y="15" fill="var(--diagram-ink)" fontSize="8" className="font-mono">3. HIRE CASHIER</text>
          <text x="285" y="25" fill="var(--diagram-muted)" fontSize="7" className="font-mono">₹60 · auto-serve</text>
          <text x="285" y="33" fill="var(--diagram-muted)" fontSize="6.5" className="font-mono">clears queue orders</text>

          <rect x="410" y="0" width="130" height="38" rx="5" fill="rgba(var(--diagram-accent-rgb),0.08)" stroke="rgba(var(--diagram-ink-rgb),0.2)" strokeWidth="0.75" />
          <text x="420" y="15" fill="var(--diagram-ink)" fontSize="8" className="font-mono">4. DUAL STEAMER</text>
          <text x="420" y="25" fill="var(--diagram-muted)" fontSize="7" className="font-mono">₹90 · 2x throughput</text>
          <text x="420" y="33" fill="var(--diagram-muted)" fontSize="6.5" className="font-mono">parallel kitchen</text>
        </g>
      </g>
    </svg>
  );
}

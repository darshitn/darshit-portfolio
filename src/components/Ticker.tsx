/** Slow editorial marquee of focus areas. Motion is disabled by prefers-reduced-motion. */
export default function Ticker({ items }: { items: readonly string[] }) {
  const row = items.join("  ✦  ");
  return (
    <div className="relative overflow-hidden border-y border-line bg-abyss/60 py-4">
      <ul className="sr-only">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <div className="flex w-max animate-marquee" aria-hidden="true">
        {[0, 1].map((i) => (
          <span
            key={i}
            className="whitespace-pre font-mono text-xs uppercase tracking-[0.3em] text-dim md:text-sm"
          >
            {`${row}  ✦  `.repeat(3)}
          </span>
        ))}
      </div>
    </div>
  );
}

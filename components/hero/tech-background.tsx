/**
 * Decorative hero background: masked grid, green/blue glows, an animated node
 * network and a slow scanline. Pure SVG + CSS (no JS), GPU-friendly. It sits
 * on top of the site-wide binary rain and stays transparent so the rain shows.
 */
const nodes: Array<[number, number]> = [
  [120, 140], [310, 90], [520, 210], [760, 120], [980, 230], [1110, 90],
  [200, 380], [430, 460], [690, 360], [900, 470], [1080, 400],
  [90, 640], [330, 690], [580, 610], [820, 700], [1040, 640],
];

const links: Array<[number, number]> = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [0, 6], [2, 7], [2, 8], [3, 8],
  [4, 9], [5, 10], [6, 7], [7, 8], [8, 9], [9, 10], [6, 11], [7, 12],
  [8, 13], [9, 14], [10, 15], [11, 12], [12, 13], [13, 14], [14, 15],
];

/** Links that carry an animated "packet". */
const active = new Set([1, 6, 12, 17, 21]);

export function TechBackground() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-grid mask-radial opacity-60" />
      <div className="absolute top-[-20%] left-1/2 h-[60rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--color-signal)_10%,transparent),transparent_60%)] light:opacity-70" />
      <div className="absolute end-[-10%] bottom-[-30%] h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--color-pulse)_7%,transparent),transparent_60%)]" />

      <svg
        className="absolute inset-0 h-full w-full opacity-70 mask-fade-y"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
      >
        <g stroke="var(--color-line-strong)" strokeWidth="1">
          {links.map(([a, b], i) => {
            const [x1, y1] = nodes[a]!;
            const [x2, y2] = nodes[b]!;
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} opacity={0.55} />;
          })}
        </g>
        <g stroke="var(--color-signal)" strokeWidth="1.25" strokeDasharray="6 194" strokeLinecap="round">
          {links.map(([a, b], i) => {
            if (!active.has(i)) return null;
            const [x1, y1] = nodes[a]!;
            const [x2, y2] = nodes[b]!;
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                className="animate-dash"
                style={{ animationDelay: `${i * -0.7}s` }}
              />
            );
          })}
        </g>
        {nodes.map(([cx, cy], i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r={2.5} fill="var(--color-line-strong)" />
            {i % 3 === 0 && (
              <circle
                cx={cx}
                cy={cy}
                r={3}
                fill="var(--color-signal)"
                className="animate-pulse-dot"
                style={{ transformOrigin: `${cx}px ${cy}px`, animationDelay: `${i * 0.3}s` }}
              />
            )}
          </g>
        ))}
      </svg>

      <div className="absolute inset-x-0 top-0 h-40 animate-scan bg-gradient-to-b from-transparent via-signal/[0.035] to-transparent" />
    </div>
  );
}

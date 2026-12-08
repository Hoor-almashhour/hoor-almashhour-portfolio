/**
 * Atmospheric background for the intro: deep green gradient with glows, faint
 * grid, circuit traces, slowly drifting light lines and falling binary columns.
 * Pure markup + CSS (styles live in globals.css under "Intro screen").
 */

/** Long diagonal "light lines" in a 1440×900 space; each drifts on its own loop. */
const lines: Array<[number, number, number, number]> = [
  [90, 440, 450, 75],
  [90, 685, 705, 70],
  [490, 75, 1350, 470],
  [85, 262, 1320, 828],
  [505, 828, 1260, 75],
  [1440, 120, 1180, 380],
];

/** Small glowing particles that float near the lines. */
const particles: Array<[number, number]> = [
  [245, 285], [885, 240], [510, 540], [1140, 615], [700, 160], [330, 760],
];

const BINARY_COLUMNS = 14;

export function IntroBackground() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="intro-bg absolute inset-0" />
      <div className="intro-grid absolute inset-0" />
      <div className="intro-circuit absolute inset-[8%_6%]" />

      <svg
        className="intro-lines absolute inset-0 h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
      >
        {lines.map(([x1, y1, x2, y2], i) => (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            className="intro-line"
            style={{ animationDelay: `${i * -3.1}s`, animationDuration: `${16 + (i % 3) * 4}s` }}
          />
        ))}
        {particles.map(([cx, cy], i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={2.5}
            className="intro-particle"
            style={{ animationDelay: `${i * -1.7}s` }}
          />
        ))}
      </svg>

      <div className="intro-binary absolute inset-0">
        {Array.from({ length: BINARY_COLUMNS }, (_, i) => (
          <span key={i}>00110001</span>
        ))}
      </div>

      {/* Vignette keeps the centre readable and darkens the corners like the reference */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(0,0,0,0.55)_100%)]" />
    </div>
  );
}

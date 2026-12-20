import type { ReactNode } from "react";

/**
 * Shared gradients for every scientific illustration. Rendered once in the root layout;
 * figures reference them by id (url(#qc-...)).
 * Phase "a" (blue) and phase "b" (cyan) mark the sign of a wavefunction.
 */
export function IllustrationDefs() {
  return (
    <svg width="0" height="0" className="pointer-events-none absolute" aria-hidden="true">
      <defs>
        <radialGradient id="qc-phase-a" cx="38%" cy="32%" r="78%">
          <stop offset="0%" style={{ stopColor: "color-mix(in oklab, var(--primary) 30%, white)" }} />
          <stop offset="100%" style={{ stopColor: "var(--primary)" }} />
        </radialGradient>
        <radialGradient id="qc-phase-b" cx="38%" cy="32%" r="78%">
          <stop offset="0%" style={{ stopColor: "color-mix(in oklab, var(--aqua) 30%, white)" }} />
          <stop offset="100%" style={{ stopColor: "var(--aqua)" }} />
        </radialGradient>
        <radialGradient id="qc-cloud">
          <stop offset="0%" style={{ stopColor: "var(--primary)", stopOpacity: 0.55 }} />
          <stop offset="45%" style={{ stopColor: "var(--primary)", stopOpacity: 0.16 }} />
          <stop offset="100%" style={{ stopColor: "var(--primary)", stopOpacity: 0 }} />
        </radialGradient>
        <radialGradient id="qc-cloud-b">
          <stop offset="0%" style={{ stopColor: "var(--aqua)", stopOpacity: 0.6 }} />
          <stop offset="45%" style={{ stopColor: "var(--aqua)", stopOpacity: 0.18 }} />
          <stop offset="100%" style={{ stopColor: "var(--aqua)", stopOpacity: 0 }} />
        </radialGradient>
        <radialGradient id="qc-negative">
          <stop offset="0%" style={{ stopColor: "var(--negative)", stopOpacity: 0.7 }} />
          <stop offset="55%" style={{ stopColor: "var(--negative)", stopOpacity: 0.22 }} />
          <stop offset="100%" style={{ stopColor: "var(--negative)", stopOpacity: 0 }} />
        </radialGradient>
        <radialGradient id="qc-positive">
          <stop offset="0%" style={{ stopColor: "var(--primary)", stopOpacity: 0.75 }} />
          <stop offset="55%" style={{ stopColor: "var(--primary)", stopOpacity: 0.24 }} />
          <stop offset="100%" style={{ stopColor: "var(--primary)", stopOpacity: 0 }} />
        </radialGradient>
        <linearGradient id="qc-mep-scale" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" style={{ stopColor: "var(--negative)" }} />
          <stop offset="50%" style={{ stopColor: "var(--card)" }} />
          <stop offset="100%" style={{ stopColor: "var(--primary)" }} />
        </linearGradient>
      </defs>
    </svg>
  );
}

export type Phase = "a" | "b";

const phaseStroke = (phase: Phase) => (phase === "a" ? "var(--primary)" : "var(--aqua)");

export function Figure({
  label,
  viewBox,
  children,
  className = "h-full w-full",
}: {
  label: string;
  viewBox: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <svg
      viewBox={viewBox}
      role="img"
      aria-label={label}
      className={`text-muted-foreground ${className}`}
      fill="none"
    >
      {children}
    </svg>
  );
}

/** One teardrop lobe of an orbital, with its tip at (x, y) and pointing "up" before rotation. */
export function Lobe({
  x = 0,
  y = 0,
  angle = 0,
  scale = 1,
  phase = "a",
  outline = false,
}: {
  x?: number;
  y?: number;
  angle?: number;
  scale?: number;
  phase?: Phase;
  outline?: boolean;
}) {
  return (
    <path
      d="M0 0C13 -9 21 -33 0 -44C-21 -33 -13 -9 0 0Z"
      transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}
      fill={outline ? "none" : `url(#qc-phase-${phase})`}
      fillOpacity={0.92}
      stroke={phaseStroke(phase)}
      strokeOpacity={outline ? 0.7 : 0.45}
      strokeWidth={outline ? 1 : 0.75}
      strokeDasharray={outline ? "3 3" : undefined}
      vectorEffect="non-scaling-stroke"
    />
  );
}

/** A filled blob (sphere or ellipsoid) of one phase. */
export function Blob({
  cx,
  cy,
  rx,
  ry = rx,
  phase = "a",
}: {
  cx: number;
  cy: number;
  rx: number;
  ry?: number;
  phase?: Phase;
}) {
  return (
    <ellipse
      cx={cx}
      cy={cy}
      rx={rx}
      ry={ry}
      fill={`url(#qc-phase-${phase})`}
      fillOpacity={0.92}
      stroke={phaseStroke(phase)}
      strokeOpacity={0.45}
      strokeWidth={0.75}
    />
  );
}

export function Nucleus({ cx, cy, r = 2.4 }: { cx: number; cy: number; r?: number }) {
  return <circle cx={cx} cy={cy} r={r} style={{ fill: "var(--foreground)" }} />;
}

/** Thin scientific axis or guide line. */
export function Rule({
  x1,
  y1,
  x2,
  y2,
  dashed = false,
  opacity = 0.55,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  dashed?: boolean;
  opacity?: number;
}) {
  return (
    <line
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      stroke="currentColor"
      strokeWidth={0.8}
      strokeOpacity={opacity}
      strokeDasharray={dashed ? "3 3" : undefined}
    />
  );
}

/** Small annotation text. `math` sets it in italic serif, like a variable in an equation. */
export function Note({
  x,
  y,
  children,
  size = 9,
  anchor = "middle",
  math = false,
  strong = false,
}: {
  x: number;
  y: number;
  children: ReactNode;
  size?: number;
  anchor?: "start" | "middle" | "end";
  math?: boolean;
  strong?: boolean;
}) {
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      textAnchor={anchor}
      className={math ? "font-serif italic" : "font-mono"}
      style={{ fill: strong ? "var(--foreground)" : "var(--muted-foreground)" }}
    >
      {children}
    </text>
  );
}

/** Subscript inside a <Note>. */
export function Sub({ children }: { children: ReactNode }) {
  return (
    <tspan baselineShift="sub" fontSize="70%" fontStyle="normal">
      {children}
    </tspan>
  );
}

/** Spin arrow for an electron on an energy level. */
export function Spin({ x, y, up = true }: { x: number; y: number; up?: boolean }) {
  const tip = up ? y - 13 : y + 13;
  const tail = up ? y + 9 : y - 9;
  const head = up ? tip + 5 : tip - 5;
  return (
    <path
      d={`M${x} ${tail}V${tip}M${x - 3} ${head}L${x} ${tip}L${x + 3} ${head}`}
      style={{ stroke: "var(--foreground)" }}
      strokeWidth={1.3}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

/** Horizontal energy level. */
export function Level({
  x1,
  x2,
  y,
  phase = "a",
}: {
  x1: number;
  x2: number;
  y: number;
  phase?: Phase;
}) {
  return (
    <line
      x1={x1}
      x2={x2}
      y1={y}
      y2={y}
      stroke={phaseStroke(phase)}
      strokeWidth={2.2}
      strokeLinecap="round"
    />
  );
}

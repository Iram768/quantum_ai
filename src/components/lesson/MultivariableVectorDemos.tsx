import { useState } from "react";

import { Tex } from "@/components/site/Tex";
import { Slider } from "@/components/ui/slider";
import { vectorAngleDeg, vectorMagnitude } from "@/lib/function-graph";

/** Lesson 3: 3D-projected surface explorer for f(x, y) = x² + y² with tangent slope indicators. */
export function PartialSurfaceExplorer() {
  const [x, setX] = useState(1.0);
  const [y, setY] = useState(1.5);

  const z = x * x + y * y;
  const dfdx = 2 * x;
  const dfdy = 2 * y;

  // Simple isometric projection (x right-down, y right-up, z up)
  const W = 460;
  const H = 260;
  const cx = 230;
  const cy = 192;
  const project = (px: number, py: number, pz: number) => {
    const sx = cx + (px - py) * 42;
    const sy = cy + (px + py) * 18 - pz * 14;
    return [sx, sy] as const;
  };

  const gridVals = [-2, -1, 0, 1, 2];
  const xSlices = gridVals.map((yv) =>
    gridVals
      .map((xv, i) => {
        const [sx, sy] = project(xv, yv, xv * xv + yv * yv);
        return `${i === 0 ? "M" : "L"}${sx.toFixed(1)} ${sy.toFixed(1)}`;
      })
      .join(""),
  );
  const ySlices = gridVals.map((xv) =>
    gridVals
      .map((yv, i) => {
        const [sx, sy] = project(xv, yv, xv * xv + yv * yv);
        return `${i === 0 ? "M" : "L"}${sx.toFixed(1)} ${sy.toFixed(1)}`;
      })
      .join(""),
  );

  // Tangent segments in x and y directions at (x, y, z)
  const [px0, py0] = project(x, y, z);
  const [tx1, ty1] = project(x - 0.7, y, z - 0.7 * dfdx);
  const [tx2, ty2] = project(x + 0.7, y, z + 0.7 * dfdx);
  const [tya1, tya2] = project(x, y - 0.7, z - 0.7 * dfdy);
  const [tyb1, tyb2] = project(x, y + 0.7, z + 0.7 * dfdy);

  return (
    <div className="paper my-8 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-surface px-5 py-3.5 sm:px-6">
        <div>
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-primary">
            Interactive · 3D Surface
          </p>
          <h3 className="mt-0.5 text-xl">Paraboloid Surface &amp; Partial Slopes</h3>
        </div>
        <div className="rounded-md border bg-card px-3 py-1 text-sm">
          <Tex>{"f(x,y) = x^{2} + y^{2}"}</Tex>
        </div>
      </div>

      <div className="p-5 sm:p-6">
        <div className="rounded-lg border bg-surface p-3 sm:p-4">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label={`3D surface of f(x,y)=x²+y² at x=${x.toFixed(1)}, y=${y.toFixed(1)}, z=${z.toFixed(2)}`}
            className="w-full text-muted-foreground"
            fill="none"
          >
            {/* Base coordinate axes */}
            <line
              x1={project(-2.3, 0, 0)[0]}
              y1={project(-2.3, 0, 0)[1]}
              x2={project(2.4, 0, 0)[0]}
              y2={project(2.4, 0, 0)[1]}
              stroke="currentColor"
              strokeOpacity={0.45}
            />
            <line
              x1={project(0, -2.3, 0)[0]}
              y1={project(0, -2.3, 0)[1]}
              x2={project(0, 2.4, 0)[0]}
              y2={project(0, 2.4, 0)[1]}
              stroke="currentColor"
              strokeOpacity={0.45}
            />
            <text
              x={project(2.5, 0, 0)[0]}
              y={project(2.5, 0, 0)[1] + 4}
              fontSize={11}
              className="font-serif italic"
              fill="currentColor"
            >
              x
            </text>
            <text
              x={project(0, 2.5, 0)[0]}
              y={project(0, 2.5, 0)[1] + 4}
              fontSize={11}
              className="font-serif italic"
              fill="currentColor"
            >
              y
            </text>

            {/* Surface wireframe */}
            {xSlices.map((d, idx) => (
              <path
                key={`xs-${idx}`}
                d={d}
                style={{ stroke: "var(--primary)" }}
                strokeOpacity={0.35}
                strokeWidth={1.2}
              />
            ))}
            {ySlices.map((d, idx) => (
              <path
                key={`ys-${idx}`}
                d={d}
                style={{ stroke: "var(--primary)" }}
                strokeOpacity={0.35}
                strokeWidth={1.2}
              />
            ))}

            {/* Tangent slope lines in x (blue) and y (cyan) */}
            <line
              x1={tx1}
              y1={ty1}
              x2={tx2}
              y2={ty2}
              style={{ stroke: "var(--primary)" }}
              strokeWidth={2.6}
              strokeLinecap="round"
            />
            <line
              x1={tya1}
              y1={tya2}
              x2={tyb1}
              y2={tyb2}
              style={{ stroke: "var(--aqua)" }}
              strokeWidth={2.6}
              strokeLinecap="round"
            />

            {/* Drop line & selected surface point */}
            <line
              x1={px0}
              y1={py0}
              x2={project(x, y, 0)[0]}
              y2={project(x, y, 0)[1]}
              stroke="currentColor"
              strokeOpacity={0.4}
              strokeDasharray="3 3"
            />
            <circle
              cx={px0}
              cy={py0}
              r={5.5}
              style={{ fill: "var(--primary)", stroke: "var(--card)" }}
              strokeWidth={2}
            />
          </svg>
        </div>

        <div className="mt-5 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <div className="flex items-center justify-between text-xs">
                <label
                  htmlFor="partial-x-slider"
                  className="font-mono uppercase tracking-[0.14em] text-muted-foreground"
                >
                  x coordinate
                </label>
                <span className="font-mono tabular-nums text-foreground">{x.toFixed(1)}</span>
              </div>
              <Slider
                id="partial-x-slider"
                aria-label="Partial derivative x value"
                className="mt-2.5"
                min={-2}
                max={2}
                step={0.1}
                value={[x]}
                onValueChange={(value) => setX(value[0] ?? 0)}
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs">
                <label
                  htmlFor="partial-y-slider"
                  className="font-mono uppercase tracking-[0.14em] text-muted-foreground"
                >
                  y coordinate
                </label>
                <span className="font-mono tabular-nums text-foreground">{y.toFixed(1)}</span>
              </div>
              <Slider
                id="partial-y-slider"
                aria-label="Partial derivative y value"
                className="mt-2.5"
                min={-2}
                max={2}
                step={0.1}
                value={[y]}
                onValueChange={(value) => setY(value[0] ?? 0)}
              />
            </div>
          </div>

          <output
            data-testid="partial-surface-output"
            aria-live="polite"
            className="grid grid-cols-3 divide-x rounded-md border bg-surface text-center font-mono text-xs tabular-nums sm:text-sm"
          >
            <div className="px-2 py-2.5">
              <span className="block text-[0.58rem] uppercase tracking-[0.14em] text-muted-foreground">
                f(x, y)
              </span>
              <span className="mt-0.5 block font-medium text-foreground">{z.toFixed(2)}</span>
            </div>
            <div className="px-2 py-2.5">
              <span className="block text-[0.58rem] uppercase tracking-[0.14em] text-muted-foreground">
                ∂f/∂x = 2x
              </span>
              <span className="mt-0.5 block font-medium text-primary">{dfdx.toFixed(2)}</span>
            </div>
            <div className="px-2 py-2.5">
              <span className="block text-[0.58rem] uppercase tracking-[0.14em] text-muted-foreground">
                ∂f/∂y = 2y
              </span>
              <span className="mt-0.5 block font-medium text-aqua">{dfdy.toFixed(2)}</span>
            </div>
          </output>
        </div>
      </div>
    </div>
  );
}

/** Lesson 4: 2D Vector Explorer & Vector Addition A + B. */
export function VectorAdditionDemo() {
  const [ax, setAx] = useState(3);
  const [ay, setAy] = useState(1.5);
  const [bx, setBx] = useState(-1);
  const [by, setBy] = useState(2.5);

  const sx = ax + bx;
  const sy = ay + by;
  const magA = vectorMagnitude(ax, ay);
  const magB = vectorMagnitude(bx, by);
  const magSum = vectorMagnitude(sx, sy);

  const SIZE = 260;
  const PAD = 24;
  const RANGE = 6;
  const toPx = (v: number) => PAD + ((v + RANGE) / (2 * RANGE)) * (SIZE - 2 * PAD);
  const toPy = (v: number) => SIZE - PAD - ((v + RANGE) / (2 * RANGE)) * (SIZE - 2 * PAD);

  const ox = toPx(0);
  const oy = toPy(0);

  return (
    <div className="paper my-8 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-surface px-5 py-3.5 sm:px-6">
        <div>
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-primary">
            Interactive · Vector Addition
          </p>
          <h3 className="mt-0.5 text-xl">2D Vector Explorer &amp; Sum</h3>
        </div>
        <div className="rounded-md border bg-card px-3 py-1 text-sm">
          <Tex>{"\\mathbf{R} = \\mathbf{A} + \\mathbf{B}"}</Tex>
        </div>
      </div>

      <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:items-center">
        <div className="flex justify-center rounded-lg border bg-surface p-3">
          <svg
            viewBox={`0 0 ${SIZE} ${SIZE}`}
            role="img"
            aria-label={`Vector A (${ax},${ay}) plus Vector B (${bx},${by}) equals (${sx},${sy})`}
            className="h-auto w-full max-w-[240px] text-muted-foreground"
            fill="none"
          >
            {[-4, -2, 2, 4].map((tick) => (
              <g key={`va-${tick}`}>
                <line
                  x1={toPx(tick)}
                  x2={toPx(tick)}
                  y1={toPy(-RANGE)}
                  y2={toPy(RANGE)}
                  stroke="currentColor"
                  strokeOpacity={0.14}
                />
                <line
                  x1={toPx(-RANGE)}
                  x2={toPx(RANGE)}
                  y1={toPy(tick)}
                  y2={toPy(tick)}
                  stroke="currentColor"
                  strokeOpacity={0.14}
                />
              </g>
            ))}
            <line x1={toPx(-RANGE)} x2={toPx(RANGE)} y1={oy} y2={oy} stroke="currentColor" />
            <line x1={ox} x2={ox} y1={toPy(-RANGE)} y2={toPy(RANGE)} stroke="currentColor" />

            {/* Tip-to-tail guide for B starting at A */}
            <line
              x1={toPx(ax)}
              y1={toPy(ay)}
              x2={toPx(sx)}
              y2={toPy(sy)}
              style={{ stroke: "var(--aqua)" }}
              strokeOpacity={0.5}
              strokeWidth={1.5}
              strokeDasharray="4 3"
            />
            {/* Vector A */}
            <line
              x1={ox}
              y1={oy}
              x2={toPx(ax)}
              y2={toPy(ay)}
              style={{ stroke: "var(--primary)" }}
              strokeWidth={2.5}
              strokeLinecap="round"
            />
            <circle cx={toPx(ax)} cy={toPy(ay)} r={4} style={{ fill: "var(--primary)" }} />
            {/* Vector B */}
            <line
              x1={ox}
              y1={oy}
              x2={toPx(bx)}
              y2={toPy(by)}
              style={{ stroke: "var(--aqua)" }}
              strokeWidth={2.5}
              strokeLinecap="round"
            />
            <circle cx={toPx(bx)} cy={toPy(by)} r={4} style={{ fill: "var(--aqua)" }} />
            {/* Resultant R = A + B */}
            <line
              x1={ox}
              y1={oy}
              x2={toPx(sx)}
              y2={toPy(sy)}
              style={{ stroke: "var(--foreground)" }}
              strokeWidth={2.8}
              strokeLinecap="round"
            />
            <circle cx={toPx(sx)} cy={toPy(sy)} r={4.5} style={{ fill: "var(--foreground)" }} />
          </svg>
        </div>

        <div className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <div className="flex justify-between text-xs font-mono">
                <label htmlFor="vec-ax">Aₓ</label>
                <span>{ax.toFixed(1)}</span>
              </div>
              <Slider
                id="vec-ax"
                aria-label="Vector A x component"
                className="mt-2"
                min={-3}
                max={3}
                step={0.5}
                value={[ax]}
                onValueChange={(v) => setAx(v[0] ?? 0)}
              />
            </div>
            <div>
              <div className="flex justify-between text-xs font-mono">
                <label htmlFor="vec-ay">Aᵧ</label>
                <span>{ay.toFixed(1)}</span>
              </div>
              <Slider
                id="vec-ay"
                aria-label="Vector A y component"
                className="mt-2"
                min={-3}
                max={3}
                step={0.5}
                value={[ay]}
                onValueChange={(v) => setAy(v[0] ?? 0)}
              />
            </div>
            <div>
              <div className="flex justify-between text-xs font-mono">
                <label htmlFor="vec-bx">Bₓ</label>
                <span>{bx.toFixed(1)}</span>
              </div>
              <Slider
                id="vec-bx"
                aria-label="Vector B x component"
                className="mt-2"
                min={-3}
                max={3}
                step={0.5}
                value={[bx]}
                onValueChange={(v) => setBx(v[0] ?? 0)}
              />
            </div>
            <div>
              <div className="flex justify-between text-xs font-mono">
                <label htmlFor="vec-by">Bᵧ</label>
                <span>{by.toFixed(1)}</span>
              </div>
              <Slider
                id="vec-by"
                aria-label="Vector B y component"
                className="mt-2"
                min={-3}
                max={3}
                step={0.5}
                value={[by]}
                onValueChange={(v) => setBy(v[0] ?? 0)}
              />
            </div>
          </div>

          <output
            data-testid="vector-sum-output"
            aria-live="polite"
            className="grid grid-cols-3 divide-x rounded-md border bg-surface text-center font-mono text-xs tabular-nums"
          >
            <div className="px-2 py-2.5">
              <span className="block text-[0.58rem] uppercase text-primary">|A|</span>
              <span className="mt-0.5 block font-medium">{magA.toFixed(2)}</span>
            </div>
            <div className="px-2 py-2.5">
              <span className="block text-[0.58rem] uppercase text-aqua">|B|</span>
              <span className="mt-0.5 block font-medium">{magB.toFixed(2)}</span>
            </div>
            <div className="px-2 py-2.5">
              <span className="block text-[0.58rem] uppercase text-foreground">
                A+B ({sx.toFixed(1)}, {sy.toFixed(1)})
              </span>
              <span className="mt-0.5 block font-medium">|R| = {magSum.toFixed(2)}</span>
            </div>
          </output>
        </div>
      </div>
    </div>
  );
}

/** Lesson 4: Dot Product and Angle Explorer. */
export function DotProductExplorer() {
  const [angleDeg, setAngleDeg] = useState(60);
  const magA = 3;
  const magB = 2;
  const rad = (angleDeg * Math.PI) / 180;
  const bx = magB * Math.cos(rad);
  const by = magB * Math.sin(rad);
  const dot = magA * bx; // A = (3, 0)

  const SIZE = 220;
  const cx = 60;
  const cy = 150;
  const scale = 36;

  return (
    <div className="paper my-8 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-surface px-5 py-3.5 sm:px-6">
        <div>
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-primary">
            Interactive · Dot Product
          </p>
          <h3 className="mt-0.5 text-xl">Dot Product &amp; Angle Explorer</h3>
        </div>
        <div className="rounded-md border bg-card px-3 py-1 text-sm">
          <Tex>{"\\mathbf{A}\\cdot\\mathbf{B} = |\\mathbf{A}||\\mathbf{B}|\\cos\\theta"}</Tex>
        </div>
      </div>

      <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-[240px_minmax(0,1fr)] lg:items-center">
        <div className="flex justify-center rounded-lg border bg-surface p-3">
          <svg
            viewBox={`0 0 ${SIZE} ${SIZE}`}
            role="img"
            aria-label={`Dot product between vectors separated by ${angleDeg} degrees equals ${dot.toFixed(2)}`}
            className="h-auto w-full max-w-[220px] text-muted-foreground"
            fill="none"
          >
            <line x1={20} y1={cy} x2={200} y2={cy} stroke="currentColor" strokeOpacity={0.35} />
            <line x1={cx} y1={20} x2={cx} y2={200} stroke="currentColor" strokeOpacity={0.35} />
            {/* Vector A along +x */}
            <line
              x1={cx}
              y1={cy}
              x2={cx + magA * scale}
              y2={cy}
              style={{ stroke: "var(--primary)" }}
              strokeWidth={2.8}
              strokeLinecap="round"
            />
            <circle cx={cx + magA * scale} cy={cy} r={4} style={{ fill: "var(--primary)" }} />
            {/* Vector B at angleDeg */}
            <line
              x1={cx}
              y1={cy}
              x2={cx + bx * scale}
              y2={cy - by * scale}
              style={{ stroke: "var(--aqua)" }}
              strokeWidth={2.8}
              strokeLinecap="round"
            />
            <circle
              cx={cx + bx * scale}
              cy={cy - by * scale}
              r={4}
              style={{ fill: "var(--aqua)" }}
            />
            <text
              x={cx + 18}
              y={cy - 10}
              fontSize={10}
              className="font-mono"
              style={{ fill: "var(--foreground)" }}
            >
              θ = {angleDeg}°
            </text>
          </svg>
        </div>

        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-xs font-mono">
              <label htmlFor="dot-angle-slider">Angle θ between A and B</label>
              <span>{angleDeg}°</span>
            </div>
            <Slider
              id="dot-angle-slider"
              aria-label="Angle between vectors"
              className="mt-2.5"
              min={0}
              max={180}
              step={5}
              value={[angleDeg]}
              onValueChange={(v) => setAngleDeg(v[0] ?? 0)}
            />
          </div>

          <output
            data-testid="dot-product-output"
            aria-live="polite"
            className="grid grid-cols-3 divide-x rounded-md border bg-surface text-center font-mono text-xs tabular-nums sm:text-sm"
          >
            <div className="px-2 py-2.5">
              <span className="block text-[0.58rem] uppercase text-muted-foreground">cos θ</span>
              <span className="mt-0.5 block font-medium">{Math.cos(rad).toFixed(2)}</span>
            </div>
            <div className="px-2 py-2.5">
              <span className="block text-[0.58rem] uppercase text-muted-foreground">A · B</span>
              <span className="mt-0.5 block font-medium text-primary">{dot.toFixed(2)}</span>
            </div>
            <div className="px-2 py-2.5">
              <span className="block text-[0.58rem] uppercase text-muted-foreground">
                Alignment
              </span>
              <span className="mt-0.5 block font-medium text-aqua">
                {angleDeg === 90 ? "Orthogonal" : dot > 0 ? "Acute" : "Obtuse"}
              </span>
            </div>
          </output>

          <p className="text-xs leading-relaxed text-muted-foreground">
            Fixed magnitudes: <Tex>{"|\\mathbf{A}|=3"}</Tex> and <Tex>{"|\\mathbf{B}|=2"}</Tex>. At{" "}
            <Tex>{"\\theta = 90^{\\circ}"}</Tex>, the vectors are perpendicular and{" "}
            <Tex>{"\\mathbf{A}\\cdot\\mathbf{B} = 0"}</Tex>. (Note: computed angle from components{" "}
            {vectorAngleDeg(bx, by).toFixed(0)}°.)
          </p>
        </div>
      </div>
    </div>
  );
}

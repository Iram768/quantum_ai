import { useState } from "react";

import { Tex } from "@/components/site/Tex";
import { Slider } from "@/components/ui/slider";
import {
  cubic,
  cubicDerivative,
  definiteIntegralSquare,
  plotPath,
  square,
  squareDerivative,
} from "@/lib/function-graph";
import { cn } from "@/lib/utils";

/** Visual comparison in Section 3: Secant line (two points) vs Tangent line (single point). */
export function SecantTangentVisual() {
  const W = 520;
  const H = 210;
  const toX1 = (x: number) => 36 + (x / 3.2) * 190;
  const toY1 = (y: number) => 172 - (y / 9.5) * 136;

  const toX2 = (x: number) => 296 + (x / 3.2) * 190;
  const toY2 = (y: number) => 172 - (y / 9.5) * 136;

  // Secant between (1, 1) and (2.5, 6.25), slope = 3.5
  const sX1 = 0.5;
  const sY1 = 1 + 3.5 * (sX1 - 1);
  const sX2 = 2.9;
  const sY2 = 1 + 3.5 * (sX2 - 1);

  // Tangent at (1.5, 2.25), slope = 3
  const tX1 = 0.4;
  const tY1 = 2.25 + 3 * (tX1 - 1.5);
  const tX2 = 2.7;
  const tY2 = 2.25 + 3 * (tX2 - 1.5);

  return (
    <figure className="paper my-7 overflow-hidden bg-surface/65 p-4 sm:p-6">
      <p className="mb-3 text-center font-mono text-[0.65rem] uppercase tracking-[0.18em] text-muted-foreground">
        Secant Line (Average Change) vs. Tangent Line (Instantaneous Change) on f(x) = x²
      </p>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label="Comparison of a secant line crossing f(x)=x² at two points and a tangent line touching f(x)=x² at one point"
        className="w-full text-muted-foreground"
        fill="none"
      >
        {/* Left Panel: Secant Line */}
        <line x1={28} y1={172} x2={236} y2={172} stroke="currentColor" strokeOpacity={0.55} />
        <line x1={36} y1={28} x2={36} y2={182} stroke="currentColor" strokeOpacity={0.55} />
        <path
          d={plotPath(square, 0, 3, toX1, toY1, 80)}
          style={{ stroke: "var(--primary)" }}
          strokeWidth={2.2}
        />
        <line
          x1={toX1(sX1)}
          y1={toY1(sY1)}
          x2={toX1(sX2)}
          y2={toY1(sY2)}
          style={{ stroke: "var(--aqua)" }}
          strokeWidth={2}
          strokeDasharray="5 3"
        />
        <circle cx={toX1(1)} cy={toY1(1)} r={4.5} style={{ fill: "var(--aqua)" }} />
        <circle cx={toX1(2.5)} cy={toY1(6.25)} r={4.5} style={{ fill: "var(--aqua)" }} />
        <text
          x={132}
          y={20}
          textAnchor="middle"
          fontSize={10}
          className="font-mono"
          fill="currentColor"
        >
          SECANT · TWO POINTS
        </text>
        <text
          x={132}
          y={196}
          textAnchor="middle"
          fontSize={9}
          className="font-mono"
          style={{ fill: "var(--foreground)" }}
        >
          Average rate over an interval
        </text>

        {/* Divider */}
        <line
          x1={260}
          y1={18}
          x2={260}
          y2={196}
          stroke="currentColor"
          strokeOpacity={0.25}
          strokeDasharray="3 3"
        />

        {/* Right Panel: Tangent Line */}
        <line x1={288} y1={172} x2={496} y2={172} stroke="currentColor" strokeOpacity={0.55} />
        <line x1={296} y1={28} x2={296} y2={182} stroke="currentColor" strokeOpacity={0.55} />
        <path
          d={plotPath(square, 0, 3, toX2, toY2, 80)}
          style={{ stroke: "var(--primary)" }}
          strokeWidth={2.2}
        />
        <line
          x1={toX2(tX1)}
          y1={toY2(tY1)}
          x2={toX2(tX2)}
          y2={toY2(tY2)}
          style={{ stroke: "var(--aqua)" }}
          strokeWidth={2.4}
        />
        <circle
          cx={toX2(1.5)}
          cy={toY2(2.25)}
          r={5}
          style={{ fill: "var(--primary)", stroke: "var(--card)" }}
          strokeWidth={2}
        />
        <text
          x={392}
          y={20}
          textAnchor="middle"
          fontSize={10}
          className="font-mono"
          fill="currentColor"
        >
          TANGENT · ONE POINT
        </text>
        <text
          x={392}
          y={196}
          textAnchor="middle"
          fontSize={9}
          className="font-mono"
          style={{ fill: "var(--primary)" }}
        >
          Instantaneous slope f&apos;(x) = 2x
        </text>
      </svg>
    </figure>
  );
}

/** Interactive 1: Derivative Explorer for f(x) = x² and f'(x) = 2x. */
export function CalcDerivativeExplorer() {
  const [x, setX] = useState(1.5);
  const y = square(x);
  const slope = squareDerivative(x);

  const W = 460;
  const H = 250;
  const PAD = { left: 40, right: 20, top: 18, bottom: 28 };
  const xMin = -4.2;
  const xMax = 4.2;
  const yMin = -3.5;
  const yMax = 17.5;

  const toX = (v: number) => PAD.left + ((v - xMin) / (xMax - xMin)) * (W - PAD.left - PAD.right);
  const toY = (v: number) =>
    H - PAD.bottom - ((v - yMin) / (yMax - yMin)) * (H - PAD.top - PAD.bottom);

  const curve = plotPath(square, -4, 4, toX, toY, 120);
  const span = 1.6;
  const x1 = x - span;
  const y1 = y + slope * (x1 - x);
  const x2 = x + span;
  const y2 = y + slope * (x2 - x);

  const px = toX(x);
  const py = toY(y);

  return (
    <div className="paper my-8 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-surface px-5 py-3.5 sm:px-6">
        <div>
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-primary">
            Interactive 01
          </p>
          <h3 className="mt-0.5 text-xl">Derivative Explorer</h3>
        </div>
        <div className="rounded-md border bg-card px-3 py-1 text-sm">
          <Tex>{"f(x) = x^{2} \\quad \\rightarrow \\quad f'(x) = 2x"}</Tex>
        </div>
      </div>

      <div className="p-5 sm:p-6">
        <div className="rounded-lg border bg-surface p-3 sm:p-4">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label={`Derivative explorer for f(x)=x² at x=${x.toFixed(1)}, f(x)=${y.toFixed(2)}, f'(x)=${slope.toFixed(2)}`}
            className="w-full text-muted-foreground"
            fill="none"
          >
            <defs>
              <clipPath id="calc-deriv-clip">
                <rect
                  x={PAD.left}
                  y={PAD.top}
                  width={W - PAD.left - PAD.right}
                  height={H - PAD.top - PAD.bottom}
                />
              </clipPath>
            </defs>

            {[-4, -2, 2, 4].map((tick) => (
              <g key={`cdx-${tick}`}>
                <line
                  x1={toX(tick)}
                  x2={toX(tick)}
                  y1={PAD.top}
                  y2={H - PAD.bottom}
                  stroke="currentColor"
                  strokeOpacity={0.14}
                />
                <text
                  x={toX(tick)}
                  y={toY(0) + 14}
                  textAnchor="middle"
                  fontSize={10}
                  className="font-mono"
                  fill="currentColor"
                >
                  {tick}
                </text>
              </g>
            ))}
            {[4, 8, 12, 16].map((tick) => (
              <g key={`cdy-${tick}`}>
                <line
                  x1={PAD.left}
                  x2={W - PAD.right}
                  y1={toY(tick)}
                  y2={toY(tick)}
                  stroke="currentColor"
                  strokeOpacity={0.14}
                />
                <text
                  x={toX(0) - 7}
                  y={toY(tick) + 3.5}
                  textAnchor="end"
                  fontSize={10}
                  className="font-mono"
                  fill="currentColor"
                >
                  {tick}
                </text>
              </g>
            ))}

            <line
              x1={PAD.left}
              x2={W - PAD.right}
              y1={toY(0)}
              y2={toY(0)}
              stroke="currentColor"
              strokeWidth={1.1}
            />
            <line
              x1={toX(0)}
              x2={toX(0)}
              y1={PAD.top}
              y2={H - PAD.bottom}
              stroke="currentColor"
              strokeWidth={1.1}
            />

            <g clipPath="url(#calc-deriv-clip)">
              <path d={curve} style={{ stroke: "var(--primary)" }} strokeWidth={2.4} />
              <line
                data-testid="calc-tangent-line"
                x1={toX(x1)}
                y1={toY(y1)}
                x2={toX(x2)}
                y2={toY(y2)}
                style={{ stroke: "var(--aqua)" }}
                strokeWidth={2.4}
                strokeLinecap="round"
              />
            </g>

            <circle cx={px} cy={py} r={10} style={{ fill: "var(--aqua)" }} fillOpacity={0.22} />
            <circle
              cx={px}
              cy={py}
              r={5.2}
              style={{ fill: "var(--primary)", stroke: "var(--card)" }}
              strokeWidth={2}
            />
          </svg>
        </div>

        <div className="mt-5 space-y-4">
          <div>
            <div className="flex items-center justify-between text-xs">
              <label
                htmlFor="calc-deriv-slider"
                className="font-mono uppercase tracking-[0.14em] text-muted-foreground"
              >
                Choose x
              </label>
              <span className="font-mono tabular-nums text-foreground">{x.toFixed(1)}</span>
            </div>
            <Slider
              id="calc-deriv-slider"
              aria-label="Calculus derivative explorer x value"
              className="mt-2.5"
              min={-4}
              max={4}
              step={0.1}
              value={[x]}
              onValueChange={(value) => setX(value[0] ?? 0)}
            />
          </div>

          <output
            data-testid="calc-deriv-output"
            aria-live="polite"
            className="grid grid-cols-3 divide-x rounded-md border bg-surface text-center font-mono text-xs tabular-nums sm:text-sm"
          >
            <div className="px-2 py-2.5">
              <span className="block text-[0.58rem] uppercase tracking-[0.14em] text-muted-foreground">
                x
              </span>
              <span className="mt-0.5 block font-medium text-foreground">{x.toFixed(1)}</span>
            </div>
            <div className="px-2 py-2.5">
              <span className="block text-[0.58rem] uppercase tracking-[0.14em] text-muted-foreground">
                f(x) = x²
              </span>
              <span className="mt-0.5 block font-medium text-primary">{y.toFixed(2)}</span>
            </div>
            <div className="px-2 py-2.5">
              <span className="block text-[0.58rem] uppercase tracking-[0.14em] text-muted-foreground">
                f&apos;(x) = 2x
              </span>
              <span className="mt-0.5 block font-medium text-aqua">{slope.toFixed(2)}</span>
            </div>
          </output>
        </div>
      </div>
    </div>
  );
}

type DerivChoice = "square" | "cubic" | "linear";

const DERIV_OPTIONS: Record<
  DerivChoice,
  {
    buttonLabel: string;
    fnTex: string;
    derivTex: string;
    fn: (x: number) => number;
    deriv: (x: number) => number;
    yMin: number;
    yMax: number;
    yTicks: number[];
    explanation: string;
  }
> = {
  square: {
    buttonLabel: "x²",
    fnTex: "f(x) = x^{2}",
    derivTex: "f'(x) = 2x",
    fn: square,
    deriv: squareDerivative,
    yMin: -8,
    yMax: 12,
    yTicks: [-5, 5, 10],
    explanation:
      "The derivative of x² is the straight line 2x: negative slope for x < 0, zero at x = 0, and positive for x > 0.",
  },
  cubic: {
    buttonLabel: "x³",
    fnTex: "f(x) = x^{3}",
    derivTex: "f'(x) = 3x^{2}",
    fn: cubic,
    deriv: cubicDerivative,
    yMin: -28,
    yMax: 28,
    yTicks: [-20, -10, 10, 20],
    explanation:
      "The derivative of x³ is the parabola 3x²: never negative, matching a curve that rises everywhere except where it flattens at x = 0.",
  },
  linear: {
    buttonLabel: "2x + 1",
    fnTex: "f(x) = 2x + 1",
    derivTex: "f'(x) = 2",
    fn: (x) => 2 * x + 1,
    deriv: () => 2,
    yMin: -7,
    yMax: 9,
    yTicks: [-4, 2, 6],
    explanation:
      "A straight line has constant slope everywhere, so the derivative of 2x + 1 is simply the flat line f'(x) = 2.",
  },
};

/** Interactive 2: Compare Functions and Their Derivatives (x², x³, 2x + 1). */
export function CompareDerivativesDemo() {
  const [choice, setChoice] = useState<DerivChoice>("square");
  const meta = DERIV_OPTIONS[choice];

  const W = 460;
  const H = 250;
  const PAD = { left: 40, right: 20, top: 18, bottom: 28 };
  const xMin = -3.2;
  const xMax = 3.2;

  const toX = (v: number) => PAD.left + ((v - xMin) / (xMax - xMin)) * (W - PAD.left - PAD.right);
  const toY = (v: number) =>
    H - PAD.bottom - ((v - meta.yMin) / (meta.yMax - meta.yMin)) * (H - PAD.top - PAD.bottom);

  const fnPath = plotPath(meta.fn, -3, 3, toX, toY, 120);
  const derivPath = plotPath(meta.deriv, -3, 3, toX, toY, 120);
  const axisY = toY(0);
  const axisX = toX(0);

  return (
    <div className="paper my-8 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b bg-surface px-5 py-3.5 sm:px-6">
        <div>
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-primary">
            Interactive 02
          </p>
          <h3 className="mt-0.5 text-xl">Compare Functions &amp; Their Derivatives</h3>
        </div>

        <div
          className="flex flex-wrap gap-1.5"
          role="group"
          aria-label="Select function to differentiate"
        >
          {(["square", "cubic", "linear"] as const).map((key) => {
            const active = choice === key;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={active}
                onClick={() => setChoice(key)}
                className={cn(
                  "rounded-md border px-3 py-1.5 font-mono text-xs font-medium transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring",
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "bg-card text-foreground/80 hover:border-primary/45 hover:text-primary",
                )}
              >
                {DERIV_OPTIONS[key].buttonLabel}
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-5 sm:p-6">
        <div data-testid="compare-deriv-readout" className="grid gap-3 sm:grid-cols-2">
          <div className="flex items-center justify-between rounded-md border bg-surface px-4 py-2.5 text-sm">
            <span className="font-mono text-[0.64rem] uppercase tracking-[0.14em] text-primary">
              Original f(x)
            </span>
            <Tex>{meta.fnTex}</Tex>
          </div>
          <div className="flex items-center justify-between rounded-md border bg-surface px-4 py-2.5 text-sm">
            <span className="font-mono text-[0.64rem] uppercase tracking-[0.14em] text-aqua">
              Derivative f&apos;(x)
            </span>
            <Tex>{meta.derivTex}</Tex>
          </div>
        </div>

        <div className="mt-4 rounded-lg border bg-surface p-3 sm:p-4">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label={`Comparison graph of ${meta.buttonLabel} and its derivative`}
            className="w-full text-muted-foreground"
            fill="none"
          >
            <defs>
              <clipPath id="compare-deriv-clip">
                <rect
                  x={PAD.left}
                  y={PAD.top}
                  width={W - PAD.left - PAD.right}
                  height={H - PAD.top - PAD.bottom}
                />
              </clipPath>
            </defs>

            {[-3, -2, -1, 1, 2, 3].map((tick) => (
              <g key={`cx-${tick}`}>
                <line
                  x1={toX(tick)}
                  x2={toX(tick)}
                  y1={PAD.top}
                  y2={H - PAD.bottom}
                  stroke="currentColor"
                  strokeOpacity={0.14}
                />
                <text
                  x={toX(tick)}
                  y={Math.min(H - 10, axisY + 14)}
                  textAnchor="middle"
                  fontSize={10}
                  className="font-mono"
                  fill="currentColor"
                >
                  {tick}
                </text>
              </g>
            ))}

            {meta.yTicks.map((tick) => (
              <g key={`cy-${tick}`}>
                <line
                  x1={PAD.left}
                  x2={W - PAD.right}
                  y1={toY(tick)}
                  y2={toY(tick)}
                  stroke="currentColor"
                  strokeOpacity={0.14}
                />
                <text
                  x={axisX - 7}
                  y={toY(tick) + 3.5}
                  textAnchor="end"
                  fontSize={10}
                  className="font-mono"
                  fill="currentColor"
                >
                  {tick}
                </text>
              </g>
            ))}

            <line
              x1={PAD.left}
              x2={W - PAD.right}
              y1={axisY}
              y2={axisY}
              stroke="currentColor"
              strokeWidth={1.1}
            />
            <line
              x1={axisX}
              x2={axisX}
              y1={PAD.top}
              y2={H - PAD.bottom}
              stroke="currentColor"
              strokeWidth={1.1}
            />

            <g clipPath="url(#compare-deriv-clip)">
              <path d={fnPath} style={{ stroke: "var(--primary)" }} strokeWidth={2.5} />
              <path
                d={derivPath}
                style={{ stroke: "var(--aqua)" }}
                strokeWidth={2.2}
                strokeDasharray="6 3"
              />
            </g>
          </svg>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{meta.explanation}</p>
      </div>
    </div>
  );
}

/** Interactive 3: Area Under a Curve for f(x) = x² with adjustable lower and upper limits. */
export function AreaUnderCurveDemo() {
  const [a, setA] = useState(0);
  const [b, setB] = useState(2);

  const area = definiteIntegralSquare(a, b);
  const lo = Math.min(a, b);
  const hi = Math.max(a, b);

  const W = 460;
  const H = 250;
  const PAD = { left: 40, right: 20, top: 18, bottom: 28 };
  const xMin = -3.2;
  const xMax = 3.2;
  const yMin = -1;
  const yMax = 10;

  const toX = (v: number) => PAD.left + ((v - xMin) / (xMax - xMin)) * (W - PAD.left - PAD.right);
  const toY = (v: number) =>
    H - PAD.bottom - ((v - yMin) / (yMax - yMin)) * (H - PAD.top - PAD.bottom);

  const curve = plotPath(square, -3, 3, toX, toY, 120);
  const areaPath =
    lo === hi
      ? ""
      : `${plotPath(square, lo, hi, toX, toY, 80)}L${toX(hi).toFixed(1)} ${toY(0).toFixed(1)}L${toX(lo).toFixed(1)} ${toY(0).toFixed(1)}Z`;

  return (
    <div className="paper my-8 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-surface px-5 py-3.5 sm:px-6">
        <div>
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-primary">
            Interactive 03
          </p>
          <h3 className="mt-0.5 text-xl">Area Under a Curve</h3>
        </div>
        <div className="rounded-md border bg-card px-3 py-1 text-sm">
          <Tex>{`\\int_{${a.toFixed(1)}}^{${b.toFixed(1)}} x^{2}\\,dx`}</Tex>
        </div>
      </div>

      <div className="p-5 sm:p-6">
        <div className="rounded-lg border bg-surface p-3 sm:p-4">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label={`Shaded area under f(x)=x² between ${a.toFixed(1)} and ${b.toFixed(1)}, integral equals ${area.toFixed(2)}`}
            className="w-full text-muted-foreground"
            fill="none"
          >
            {[-3, -2, -1, 1, 2, 3].map((tick) => (
              <g key={`ax-${tick}`}>
                <line
                  x1={toX(tick)}
                  x2={toX(tick)}
                  y1={PAD.top}
                  y2={H - PAD.bottom}
                  stroke="currentColor"
                  strokeOpacity={0.14}
                />
                <text
                  x={toX(tick)}
                  y={toY(0) + 14}
                  textAnchor="middle"
                  fontSize={10}
                  className="font-mono"
                  fill="currentColor"
                >
                  {tick}
                </text>
              </g>
            ))}
            {[3, 6, 9].map((tick) => (
              <g key={`ay-${tick}`}>
                <line
                  x1={PAD.left}
                  x2={W - PAD.right}
                  y1={toY(tick)}
                  y2={toY(tick)}
                  stroke="currentColor"
                  strokeOpacity={0.14}
                />
                <text
                  x={toX(0) - 7}
                  y={toY(tick) + 3.5}
                  textAnchor="end"
                  fontSize={10}
                  className="font-mono"
                  fill="currentColor"
                >
                  {tick}
                </text>
              </g>
            ))}

            {areaPath && (
              <path
                data-testid="shaded-integral-area"
                d={areaPath}
                style={{ fill: a <= b ? "var(--aqua)" : "var(--negative)" }}
                fillOpacity={0.25}
                stroke={a <= b ? "var(--aqua)" : "var(--negative)"}
                strokeWidth={1.2}
              />
            )}

            <line
              x1={PAD.left}
              x2={W - PAD.right}
              y1={toY(0)}
              y2={toY(0)}
              stroke="currentColor"
              strokeWidth={1.1}
            />
            <line
              x1={toX(0)}
              x2={toX(0)}
              y1={PAD.top}
              y2={H - PAD.bottom}
              stroke="currentColor"
              strokeWidth={1.1}
            />
            <path d={curve} style={{ stroke: "var(--primary)" }} strokeWidth={2.4} />
          </svg>
        </div>

        <div className="mt-5 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <div className="flex items-center justify-between text-xs">
                <label
                  htmlFor="int-a-slider"
                  className="font-mono uppercase tracking-[0.14em] text-muted-foreground"
                >
                  Lower limit (a)
                </label>
                <span className="font-mono tabular-nums text-foreground">{a.toFixed(1)}</span>
              </div>
              <Slider
                id="int-a-slider"
                aria-label="Lower integration limit a"
                className="mt-2.5"
                min={-3}
                max={3}
                step={0.5}
                value={[a]}
                onValueChange={(value) => setA(value[0] ?? 0)}
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs">
                <label
                  htmlFor="int-b-slider"
                  className="font-mono uppercase tracking-[0.14em] text-muted-foreground"
                >
                  Upper limit (b)
                </label>
                <span className="font-mono tabular-nums text-foreground">{b.toFixed(1)}</span>
              </div>
              <Slider
                id="int-b-slider"
                aria-label="Upper integration limit b"
                className="mt-2.5"
                min={-3}
                max={3}
                step={0.5}
                value={[b]}
                onValueChange={(value) => setB(value[0] ?? 0)}
              />
            </div>
          </div>

          <output
            data-testid="area-integral-output"
            aria-live="polite"
            className="grid grid-cols-3 divide-x rounded-md border bg-surface text-center font-mono text-xs tabular-nums sm:text-sm"
          >
            <div className="px-2 py-2.5">
              <span className="block text-[0.58rem] uppercase tracking-[0.14em] text-muted-foreground">
                Lower a
              </span>
              <span className="mt-0.5 block font-medium text-foreground">{a.toFixed(1)}</span>
            </div>
            <div className="px-2 py-2.5">
              <span className="block text-[0.58rem] uppercase tracking-[0.14em] text-muted-foreground">
                Upper b
              </span>
              <span className="mt-0.5 block font-medium text-foreground">{b.toFixed(1)}</span>
            </div>
            <div className="px-2 py-2.5">
              <span className="block text-[0.58rem] uppercase tracking-[0.14em] text-muted-foreground">
                Integral
              </span>
              <span className="mt-0.5 block font-medium text-primary">{area.toFixed(2)}</span>
            </div>
          </output>

          {a > b && (
            <p className="border-l-2 border-negative pl-3 text-xs text-muted-foreground">
              Notice that when the lower limit <Tex>{"a"}</Tex> is greater than <Tex>{"b"}</Tex>,
              reversing the limits flips the sign of the definite integral.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/** Interactive 4: Position x(t) = t², Velocity v(t) = 2t, Acceleration a(t) = 2. */
export function KinematicsDemo() {
  const [t, setT] = useState(2);
  const pos = t * t;
  const vel = 2 * t;
  const acc = 2;

  const W = 460;
  const H = 220;
  const toX = (time: number) => 36 + (time / 4) * 396;
  const toY = (val: number, maxVal: number) => 176 - (val / maxVal) * 140;

  return (
    <div className="paper my-8 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-surface px-5 py-3.5 sm:px-6">
        <div>
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-primary">
            Interactive 04
          </p>
          <h3 className="mt-0.5 text-xl">Position, Velocity &amp; Acceleration</h3>
        </div>
        <div className="rounded-md border bg-card px-3 py-1 text-xs sm:text-sm">
          <Tex>{"x(t)=t^{2},\\ v(t)=2t,\\ a(t)=2"}</Tex>
        </div>
      </div>

      <div className="p-5 sm:p-6">
        <div className="rounded-lg border bg-surface p-3 sm:p-4">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label={`Motion curves at time t=${t.toFixed(1)}: position=${pos.toFixed(2)}, velocity=${vel.toFixed(1)}, acceleration=2`}
            className="w-full text-muted-foreground"
            fill="none"
          >
            {[1, 2, 3, 4].map((tick) => (
              <g key={`kt-${tick}`}>
                <line
                  x1={toX(tick)}
                  x2={toX(tick)}
                  y1={28}
                  y2={176}
                  stroke="currentColor"
                  strokeOpacity={0.14}
                />
                <text
                  x={toX(tick)}
                  y={192}
                  textAnchor="middle"
                  fontSize={10}
                  className="font-mono"
                  fill="currentColor"
                >
                  {tick}s
                </text>
              </g>
            ))}

            <line x1={36} x2={436} y1={176} y2={176} stroke="currentColor" strokeWidth={1.1} />
            <line x1={36} x2={36} y1={24} y2={176} stroke="currentColor" strokeWidth={1.1} />

            {/* Position x(t) = t² (scaled to max 16) */}
            <path
              d={plotPath(square, 0, 4, toX, (v) => toY(v, 16), 80)}
              style={{ stroke: "var(--primary)" }}
              strokeWidth={2.4}
            />
            {/* Velocity v(t) = 2t (same 0..16 scale so relative magnitude is faithful) */}
            <path
              d={plotPath(squareDerivative, 0, 4, toX, (v) => toY(v, 16), 40)}
              style={{ stroke: "var(--aqua)" }}
              strokeWidth={2.1}
              strokeDasharray="5 3"
            />
            {/* Acceleration a(t) = 2 */}
            <line
              x1={toX(0)}
              y1={toY(2, 16)}
              x2={toX(4)}
              y2={toY(2, 16)}
              style={{ stroke: "var(--foreground)" }}
              strokeOpacity={0.65}
              strokeWidth={1.8}
            />

            {/* Vertical time cursor */}
            <line
              x1={toX(t)}
              y1={24}
              x2={toX(t)}
              y2={176}
              stroke="currentColor"
              strokeOpacity={0.35}
              strokeDasharray="3 3"
            />
            <circle cx={toX(t)} cy={toY(pos, 16)} r={4.8} style={{ fill: "var(--primary)" }} />
            <circle cx={toX(t)} cy={toY(vel, 16)} r={4.4} style={{ fill: "var(--aqua)" }} />
            <circle cx={toX(t)} cy={toY(acc, 16)} r={4} style={{ fill: "var(--foreground)" }} />

            <text
              x={428}
              y={40}
              textAnchor="end"
              fontSize={9.5}
              className="font-mono"
              style={{ fill: "var(--primary)" }}
            >
              x(t) = t²
            </text>
            <text
              x={428}
              y={102}
              textAnchor="end"
              fontSize={9.5}
              className="font-mono"
              style={{ fill: "var(--aqua)" }}
            >
              v(t) = 2t
            </text>
            <text
              x={428}
              y={152}
              textAnchor="end"
              fontSize={9.5}
              className="font-mono"
              style={{ fill: "var(--foreground)" }}
            >
              a(t) = 2
            </text>
          </svg>
        </div>

        <div className="mt-5 space-y-4">
          <div>
            <div className="flex items-center justify-between text-xs">
              <label
                htmlFor="kinematics-slider"
                className="font-mono uppercase tracking-[0.14em] text-muted-foreground"
              >
                Time (t)
              </label>
              <span className="font-mono tabular-nums text-foreground">{t.toFixed(1)} s</span>
            </div>
            <Slider
              id="kinematics-slider"
              aria-label="Time t"
              className="mt-2.5"
              min={0}
              max={4}
              step={0.1}
              value={[t]}
              onValueChange={(value) => setT(value[0] ?? 0)}
            />
          </div>

          <output
            data-testid="kinematics-output"
            aria-live="polite"
            className="grid grid-cols-3 divide-x rounded-md border bg-surface text-center font-mono text-xs tabular-nums sm:text-sm"
          >
            <div className="px-2 py-2.5">
              <span className="block text-[0.58rem] uppercase tracking-[0.14em] text-muted-foreground">
                Position x(t)
              </span>
              <span className="mt-0.5 block font-medium text-primary">{pos.toFixed(2)}</span>
            </div>
            <div className="px-2 py-2.5">
              <span className="block text-[0.58rem] uppercase tracking-[0.14em] text-muted-foreground">
                Velocity v(t)
              </span>
              <span className="mt-0.5 block font-medium text-aqua">{vel.toFixed(1)}</span>
            </div>
            <div className="px-2 py-2.5">
              <span className="block text-[0.58rem] uppercase tracking-[0.14em] text-muted-foreground">
                Accel. a(t)
              </span>
              <span className="mt-0.5 block font-medium text-foreground">{acc.toFixed(1)}</span>
            </div>
          </output>
        </div>
      </div>
    </div>
  );
}

import { useState } from "react";

import { Tex } from "@/components/site/Tex";
import { Slider } from "@/components/ui/slider";
import { plotPath, square, squareDerivative } from "@/lib/function-graph";

const W = 400;
const H = 260;
const PAD = { left: 38, right: 16, top: 18, bottom: 28 };
const X_RANGE = [-4.4, 4.4] as const;
const Y_RANGE = [-4, 18] as const;

const toX = (x: number) =>
  PAD.left + ((x - X_RANGE[0]) / (X_RANGE[1] - X_RANGE[0])) * (W - PAD.left - PAD.right);
const toY = (y: number) =>
  H - PAD.bottom - ((y - Y_RANGE[0]) / (Y_RANGE[1] - Y_RANGE[0])) * (H - PAD.top - PAD.bottom);

const CURVE = plotPath(square, -4.1, 4.1, toX, toY, 120);

export function DerivativeExplorer() {
  const [x, setX] = useState(1.5);
  const y = square(x);
  const slope = squareDerivative(x);

  const span = 1.6;
  const x1 = x - span;
  const y1 = y + slope * (x1 - x);
  const x2 = x + span;
  const y2 = y + slope * (x2 - x);

  const px = toX(x);
  const py = toY(y);

  const slopeDescription =
    slope > 0 ? "increasing upward" : slope < 0 ? "decreasing downward" : "flat (minimum)";

  return (
    <article className="paper flex flex-col p-6 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-primary">
            Visual 02
          </p>
          <h3 className="mt-1.5 text-2xl leading-snug">Derivative Explorer</h3>
        </div>
        <div className="rounded-md border bg-surface px-3 py-1.5 text-sm">
          <Tex>{"f'(x) = 2x"}</Tex>
        </div>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        The derivative <Tex>{"f'(x)"}</Tex> gives the instantaneous rate of change—the slope of the
        tangent line touching <Tex>{"f(x) = x^{2}"}</Tex> at point <Tex>{"x"}</Tex>.
      </p>

      <div className="mt-5 rounded-lg border bg-surface p-3 sm:p-4">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label={`Derivative explorer for f(x) = x squared at x = ${x.toFixed(1)}, slope f prime of x = ${slope.toFixed(2)}`}
          className="w-full text-muted-foreground"
          fill="none"
        >
          <defs>
            <clipPath id="deriv-plot-clip">
              <rect
                x={PAD.left}
                y={PAD.top}
                width={W - PAD.left - PAD.right}
                height={H - PAD.top - PAD.bottom}
              />
            </clipPath>
          </defs>
          {[-4, -2, 2, 4].map((tick) => (
            <g key={`dx-${tick}`}>
              <line
                x1={toX(tick)}
                x2={toX(tick)}
                y1={toY(Y_RANGE[1])}
                y2={toY(Y_RANGE[0])}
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
            <g key={`dy-${tick}`}>
              <line
                x1={toX(X_RANGE[0])}
                x2={toX(X_RANGE[1])}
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
            x1={toX(X_RANGE[0])}
            x2={toX(X_RANGE[1])}
            y1={toY(0)}
            y2={toY(0)}
            stroke="currentColor"
            strokeWidth={1.1}
          />
          <line
            x1={toX(0)}
            x2={toX(0)}
            y1={toY(Y_RANGE[0])}
            y2={toY(Y_RANGE[1])}
            stroke="currentColor"
            strokeWidth={1.1}
          />

          <g clipPath="url(#deriv-plot-clip)">
            <path d={CURVE} style={{ stroke: "var(--primary)" }} strokeWidth={2.3} />
            {/* Tangent line showing slope f'(x) = 2x */}
            <line
              data-testid="deriv-tangent"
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
            r={5}
            style={{ fill: "var(--primary)", stroke: "var(--card)" }}
            strokeWidth={2}
          />
          <text
            x={toX(X_RANGE[1]) - 4}
            y={toY(Y_RANGE[1]) + 14}
            textAnchor="end"
            fontSize={9.5}
            className="font-mono"
            style={{ fill: "var(--aqua)" }}
          >
            tangent slope = {slope.toFixed(1)} ({slopeDescription})
          </text>
        </svg>
      </div>

      <div className="mt-5 space-y-4">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs">
            <label
              htmlFor="deriv-x-slider"
              className="font-mono uppercase tracking-[0.16em] text-muted-foreground"
            >
              Value of x
            </label>
            <span className="font-mono tabular-nums text-foreground">{x.toFixed(1)}</span>
          </div>
          <Slider
            id="deriv-x-slider"
            aria-label="Derivative explorer x value"
            className="mt-2.5"
            min={-4}
            max={4}
            step={0.1}
            value={[x]}
            onValueChange={(value) => setX(value[0] ?? 0)}
          />
        </div>

        <output
          data-testid="deriv-explorer-output"
          aria-live="polite"
          className="grid grid-cols-3 divide-x rounded-md border bg-surface text-center font-mono text-sm tabular-nums"
        >
          <div className="px-2 py-2.5">
            <span className="block text-[0.6rem] uppercase tracking-[0.14em] text-muted-foreground">
              x
            </span>
            <span className="mt-0.5 block font-medium text-foreground">{x.toFixed(1)}</span>
          </div>
          <div className="px-2 py-2.5">
            <span className="block text-[0.6rem] uppercase tracking-[0.14em] text-muted-foreground">
              f(x) = x²
            </span>
            <span className="mt-0.5 block font-medium text-primary">{y.toFixed(2)}</span>
          </div>
          <div className="px-2 py-2.5">
            <span className="block text-[0.6rem] uppercase tracking-[0.14em] text-muted-foreground">
              Slope f&apos;(x)
            </span>
            <span className="mt-0.5 block font-medium text-aqua">{slope.toFixed(2)}</span>
          </div>
        </output>
      </div>
    </article>
  );
}

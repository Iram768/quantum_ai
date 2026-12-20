import { useState } from "react";

import { Slider } from "@/components/ui/slider";
import { plotPath, square } from "@/lib/function-graph";

const W = 400;
const H = 300;
const PAD = { left: 34, right: 14, top: 14, bottom: 28 };
const X_RANGE = [-3.3, 3.3] as const;
const Y_RANGE = [-0.8, 10] as const;

const toX = (x: number) =>
  PAD.left + ((x - X_RANGE[0]) / (X_RANGE[1] - X_RANGE[0])) * (W - PAD.left - PAD.right);
const toY = (y: number) =>
  H - PAD.bottom - ((y - Y_RANGE[0]) / (Y_RANGE[1] - Y_RANGE[0])) * (H - PAD.top - PAD.bottom);

const CURVE = plotPath(square, -3.12, 3.12, toX, toY, 120);

/** Interactive graph of f(x) = x²: the slider moves the highlighted point along the curve. */
export function FunctionGraph() {
  const [x, setX] = useState(1.5);
  const y = square(x);
  const px = toX(x);
  const py = toY(y);

  return (
    <div className="rounded-lg border bg-surface p-4 sm:p-6">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={`Graph of f(x) = x squared with the point x = ${x.toFixed(1)}, f(x) = ${y.toFixed(2)} highlighted`}
        className="w-full text-muted-foreground"
        fill="none"
      >
        {[-3, -2, -1, 1, 2, 3].map((tick) => (
          <g key={`x${tick}`}>
            <line x1={toX(tick)} x2={toX(tick)} y1={toY(Y_RANGE[1])} y2={toY(Y_RANGE[0])} stroke="currentColor" strokeOpacity={0.14} />
            <text x={toX(tick)} y={toY(0) + 15} textAnchor="middle" fontSize={10} className="font-mono" fill="currentColor">
              {tick}
            </text>
          </g>
        ))}
        {[2, 4, 6, 8].map((tick) => (
          <g key={`y${tick}`}>
            <line x1={toX(X_RANGE[0])} x2={toX(X_RANGE[1])} y1={toY(tick)} y2={toY(tick)} stroke="currentColor" strokeOpacity={0.14} />
            <text x={toX(0) - 7} y={toY(tick) + 3.5} textAnchor="end" fontSize={10} className="font-mono" fill="currentColor">
              {tick}
            </text>
          </g>
        ))}
        <line x1={toX(X_RANGE[0])} x2={toX(X_RANGE[1])} y1={toY(0)} y2={toY(0)} stroke="currentColor" strokeWidth={1.1} />
        <line x1={toX(0)} x2={toX(0)} y1={toY(Y_RANGE[0])} y2={toY(Y_RANGE[1])} stroke="currentColor" strokeWidth={1.1} />
        <text x={toX(X_RANGE[1]) - 2} y={toY(0) - 7} textAnchor="end" fontSize={13} className="font-serif italic" fill="currentColor">
          x
        </text>
        <text x={toX(0) + 8} y={toY(Y_RANGE[1]) + 11} fontSize={13} className="font-serif italic" fill="currentColor">
          f(x)
        </text>

        <path d={CURVE} style={{ stroke: "var(--primary)" }} strokeWidth={2.4} strokeLinecap="round" />

        <g style={{ stroke: "var(--aqua)" }} strokeWidth={1.3} strokeDasharray="4 3">
          <line x1={px} y1={py} x2={px} y2={toY(0)} />
          <line x1={px} y1={py} x2={toX(0)} y2={py} />
        </g>
        <circle cx={px} cy={py} r={11} style={{ fill: "var(--primary)" }} fillOpacity={0.18} />
        <circle
          data-testid="graph-point"
          cx={px}
          cy={py}
          r={5.5}
          style={{ fill: "var(--primary)", stroke: "var(--card)" }}
          strokeWidth={2}
        />
      </svg>

      <div className="mt-4 grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
        <div>
          <label id="x-slider-label" className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-muted-foreground">
            Choose a value of x
          </label>
          <Slider
            aria-label="Value of x"
            className="mt-3"
            min={-3}
            max={3}
            step={0.1}
            value={[x]}
            onValueChange={(value) => setX(value[0] ?? 0)}
          />
        </div>
        <output
          aria-live="polite"
          className="flex gap-5 rounded-md border bg-card px-4 py-2.5 font-mono text-sm tabular-nums"
        >
          <span>x = {x.toFixed(1)}</span>
          <span className="text-primary">f(x) = {y.toFixed(2)}</span>
        </output>
      </div>
    </div>
  );
}

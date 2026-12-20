import { useState } from "react";

import { Tex } from "@/components/site/Tex";
import { Slider } from "@/components/ui/slider";
import { plotPath, square } from "@/lib/function-graph";

const W = 400;
const H = 260;
const PAD = { left: 38, right: 16, top: 18, bottom: 28 };
const X_RANGE = [-5.4, 5.4] as const;
const Y_RANGE = [-1.5, 27] as const;

const toX = (x: number) =>
  PAD.left + ((x - X_RANGE[0]) / (X_RANGE[1] - X_RANGE[0])) * (W - PAD.left - PAD.right);
const toY = (y: number) =>
  H - PAD.bottom - ((y - Y_RANGE[0]) / (Y_RANGE[1] - Y_RANGE[0])) * (H - PAD.top - PAD.bottom);

const CURVE = plotPath(square, -5, 5, toX, toY, 120);

export function FunctionExplorer() {
  const [x, setX] = useState(2);
  const y = square(x);
  const px = toX(x);
  const py = toY(y);

  return (
    <article className="paper flex flex-col p-6 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-primary">
            Visual 01
          </p>
          <h3 className="mt-1.5 text-2xl leading-snug">Mathematical Function Explorer</h3>
        </div>
        <div className="rounded-md border bg-surface px-3 py-1.5 text-sm">
          <Tex>{"f(x) = x^{2}"}</Tex>
        </div>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        Move the slider to change the input value and watch how the output{" "}
        <Tex>{"f(x) = x^{2}"}</Tex> traces a parabola across the coordinate plane.
      </p>

      <div className="mt-5 rounded-lg border bg-surface p-3 sm:p-4">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label={`Interactive graph of f(x) = x squared at x = ${x.toFixed(1)}, f(x) = ${y.toFixed(2)}`}
          className="w-full text-muted-foreground"
          fill="none"
        >
          {[-4, -2, 2, 4].map((tick) => (
            <g key={`x-${tick}`}>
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
                y={toY(0) + 15}
                textAnchor="middle"
                fontSize={10}
                className="font-mono"
                fill="currentColor"
              >
                {tick}
              </text>
            </g>
          ))}
          {[5, 10, 15, 20, 25].map((tick) => (
            <g key={`y-${tick}`}>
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
          <text
            x={toX(X_RANGE[1]) - 2}
            y={toY(0) - 6}
            textAnchor="end"
            fontSize={12}
            className="font-serif italic"
            fill="currentColor"
          >
            x
          </text>
          <text
            x={toX(0) + 8}
            y={toY(Y_RANGE[1]) + 10}
            fontSize={12}
            className="font-serif italic"
            fill="currentColor"
          >
            f(x)
          </text>

          <path d={CURVE} style={{ stroke: "var(--primary)" }} strokeWidth={2.4} />

          <g style={{ stroke: "var(--aqua)" }} strokeWidth={1.3} strokeDasharray="4 3">
            <line x1={px} y1={py} x2={px} y2={toY(0)} />
            <line x1={px} y1={py} x2={toX(0)} y2={py} />
          </g>
          <circle cx={px} cy={py} r={10} style={{ fill: "var(--primary)" }} fillOpacity={0.18} />
          <circle
            data-testid="fn-explorer-point"
            cx={px}
            cy={py}
            r={5}
            style={{ fill: "var(--primary)", stroke: "var(--card)" }}
            strokeWidth={2}
          />
        </svg>
      </div>

      <div className="mt-5 space-y-4">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs">
            <label
              htmlFor="fn-x-slider"
              className="font-mono uppercase tracking-[0.16em] text-muted-foreground"
            >
              Value of x
            </label>
            <span className="font-mono tabular-nums text-foreground">{x.toFixed(1)}</span>
          </div>
          <Slider
            id="fn-x-slider"
            aria-label="Function explorer x value"
            className="mt-2.5"
            min={-5}
            max={5}
            step={0.1}
            value={[x]}
            onValueChange={(value) => setX(value[0] ?? 0)}
          />
        </div>

        <output
          data-testid="fn-explorer-output"
          aria-live="polite"
          className="grid grid-cols-2 divide-x rounded-md border bg-surface text-center font-mono text-sm tabular-nums"
        >
          <div className="px-3 py-2.5">
            <span className="block text-[0.62rem] uppercase tracking-[0.16em] text-muted-foreground">
              Input x
            </span>
            <span className="mt-0.5 block font-medium text-foreground">{x.toFixed(1)}</span>
          </div>
          <div className="px-3 py-2.5">
            <span className="block text-[0.62rem] uppercase tracking-[0.16em] text-muted-foreground">
              Output f(x) = x²
            </span>
            <span className="mt-0.5 block font-medium text-primary">{y.toFixed(2)}</span>
          </div>
        </output>
      </div>
    </article>
  );
}

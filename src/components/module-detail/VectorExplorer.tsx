import { useState } from "react";

import { Tex } from "@/components/site/Tex";
import { Slider } from "@/components/ui/slider";
import { vectorAngleDeg, vectorMagnitude } from "@/lib/function-graph";

const SIZE = 260;
const PAD = 28;
const RANGE = 5;

const toPx = (v: number) => PAD + ((v + RANGE) / (2 * RANGE)) * (SIZE - 2 * PAD);
const toPy = (v: number) => SIZE - PAD - ((v + RANGE) / (2 * RANGE)) * (SIZE - 2 * PAD);

export function VectorExplorer() {
  const [vx, setVx] = useState(3);
  const [vy, setVy] = useState(4);

  const mag = vectorMagnitude(vx, vy);
  const angle = vectorAngleDeg(vx, vy);

  const ox = toPx(0);
  const oy = toPy(0);
  const tx = toPx(vx);
  const ty = toPy(vy);

  // Compute arrowhead points in SVG screen coordinates
  const dx = tx - ox;
  const dy = ty - oy;
  const len = Math.hypot(dx, dy);
  const ux = len > 0 ? dx / len : 0;
  const uy = len > 0 ? dy / len : 0;
  const headLen = 9;
  const headWidth = 4.5;
  const arrowPoints =
    len > 6
      ? `${tx.toFixed(1)},${ty.toFixed(1)} ${(tx - headLen * ux - headWidth * uy).toFixed(1)},${(ty - headLen * uy + headWidth * ux).toFixed(1)} ${(tx - headLen * ux + headWidth * uy).toFixed(1)},${(ty - headLen * uy - headWidth * ux).toFixed(1)}`
      : null;

  return (
    <article className="paper flex flex-col p-6 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-primary">
            Visual 03
          </p>
          <h3 className="mt-1.5 text-2xl leading-snug">Vector Explorer</h3>
        </div>
        <div className="rounded-md border bg-surface px-3 py-1.5 text-sm">
          <Tex>{"|\\mathbf{v}| = \\sqrt{x^{2}+y^{2}}"}</Tex>
        </div>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        Adjust the <Tex>{"x"}</Tex> and <Tex>{"y"}</Tex> components to inspect how direction and
        magnitude define a two-dimensional vector.
      </p>

      <div className="mt-5 flex justify-center rounded-lg border bg-surface p-3 sm:p-4">
        <svg
          viewBox={`0 0 ${SIZE} ${SIZE}`}
          role="img"
          aria-label={`2D vector with x component ${vx.toFixed(1)}, y component ${vy.toFixed(1)}, and magnitude ${mag.toFixed(2)}`}
          className="h-auto w-full max-w-[270px] text-muted-foreground"
          fill="none"
        >
          {[-4, -2, 2, 4].map((tick) => (
            <g key={`vgrid-${tick}`}>
              <line
                x1={toPx(tick)}
                x2={toPx(tick)}
                y1={toPy(RANGE)}
                y2={toPy(-RANGE)}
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
              <text
                x={toPx(tick)}
                y={oy + 13}
                textAnchor="middle"
                fontSize={9}
                className="font-mono"
                fill="currentColor"
              >
                {tick}
              </text>
              <text
                x={ox - 6}
                y={toPy(tick) + 3}
                textAnchor="end"
                fontSize={9}
                className="font-mono"
                fill="currentColor"
              >
                {tick}
              </text>
            </g>
          ))}

          {/* Principal axes */}
          <line
            x1={toPx(-RANGE)}
            x2={toPx(RANGE)}
            y1={oy}
            y2={oy}
            stroke="currentColor"
            strokeWidth={1.1}
          />
          <line
            x1={ox}
            x2={ox}
            y1={toPy(-RANGE)}
            y2={toPy(RANGE)}
            stroke="currentColor"
            strokeWidth={1.1}
          />
          <text
            x={toPx(RANGE) - 2}
            y={oy - 6}
            textAnchor="end"
            fontSize={11}
            className="font-serif italic"
            fill="currentColor"
          >
            x
          </text>
          <text
            x={ox + 7}
            y={toPy(RANGE) + 10}
            fontSize={11}
            className="font-serif italic"
            fill="currentColor"
          >
            y
          </text>

          {/* Component projections */}
          {vx !== 0 && (
            <line
              x1={ox}
              y1={oy}
              x2={tx}
              y2={oy}
              style={{ stroke: "var(--aqua)" }}
              strokeWidth={1.8}
              strokeDasharray="4 3"
            />
          )}
          {vy !== 0 && (
            <line
              x1={tx}
              y1={oy}
              x2={tx}
              y2={ty}
              style={{ stroke: "var(--aqua)" }}
              strokeWidth={1.8}
              strokeDasharray="4 3"
            />
          )}

          {/* Right angle indicator at projection corner */}
          {Math.abs(vx) >= 0.5 && Math.abs(vy) >= 0.5 && (
            <path
              d={`M${tx + (vx > 0 ? -7 : 7)} ${oy}V${oy + (vy > 0 ? -7 : 7)}H${tx}`}
              style={{ stroke: "var(--aqua)" }}
              strokeOpacity={0.7}
              strokeWidth={1}
            />
          )}

          {/* Vector arrow */}
          <line
            data-testid="vector-line"
            x1={ox}
            y1={oy}
            x2={len > 6 ? tx - ux * 4 : tx}
            y2={len > 6 ? ty - uy * 4 : ty}
            style={{ stroke: "var(--primary)" }}
            strokeWidth={2.6}
            strokeLinecap="round"
          />
          {arrowPoints && <polygon points={arrowPoints} style={{ fill: "var(--primary)" }} />}
          <circle cx={ox} cy={oy} r={3} style={{ fill: "var(--foreground)" }} />
          {len === 0 && <circle cx={ox} cy={oy} r={5} style={{ fill: "var(--primary)" }} />}
        </svg>
      </div>

      <div className="mt-5 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <div className="flex items-center justify-between text-xs">
              <label
                htmlFor="vec-x-slider"
                className="font-mono uppercase tracking-[0.14em] text-muted-foreground"
              >
                x component
              </label>
              <span className="font-mono tabular-nums text-foreground">{vx.toFixed(1)}</span>
            </div>
            <Slider
              id="vec-x-slider"
              aria-label="Vector x component"
              className="mt-2.5"
              min={-5}
              max={5}
              step={0.5}
              value={[vx]}
              onValueChange={(value) => setVx(value[0] ?? 0)}
            />
          </div>
          <div>
            <div className="flex items-center justify-between text-xs">
              <label
                htmlFor="vec-y-slider"
                className="font-mono uppercase tracking-[0.14em] text-muted-foreground"
              >
                y component
              </label>
              <span className="font-mono tabular-nums text-foreground">{vy.toFixed(1)}</span>
            </div>
            <Slider
              id="vec-y-slider"
              aria-label="Vector y component"
              className="mt-2.5"
              min={-5}
              max={5}
              step={0.5}
              value={[vy]}
              onValueChange={(value) => setVy(value[0] ?? 0)}
            />
          </div>
        </div>

        <output
          data-testid="vector-explorer-output"
          aria-live="polite"
          className="grid grid-cols-4 divide-x rounded-md border bg-surface text-center font-mono text-xs tabular-nums sm:text-sm"
        >
          <div className="px-1.5 py-2.5">
            <span className="block text-[0.58rem] uppercase tracking-[0.14em] text-muted-foreground">
              x
            </span>
            <span className="mt-0.5 block font-medium text-foreground">{vx.toFixed(1)}</span>
          </div>
          <div className="px-1.5 py-2.5">
            <span className="block text-[0.58rem] uppercase tracking-[0.14em] text-muted-foreground">
              y
            </span>
            <span className="mt-0.5 block font-medium text-foreground">{vy.toFixed(1)}</span>
          </div>
          <div className="px-1.5 py-2.5">
            <span className="block text-[0.58rem] uppercase tracking-[0.14em] text-muted-foreground">
              |v|
            </span>
            <span className="mt-0.5 block font-medium text-primary">{mag.toFixed(2)}</span>
          </div>
          <div className="px-1.5 py-2.5">
            <span className="block text-[0.58rem] uppercase tracking-[0.14em] text-muted-foreground">
              Angle
            </span>
            <span className="mt-0.5 block font-medium text-aqua">{angle.toFixed(0)}°</span>
          </div>
        </output>
      </div>
    </article>
  );
}

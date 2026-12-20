import { ArrowRight } from "lucide-react";
import { useState } from "react";

import { Tex } from "@/components/site/Tex";
import { Slider } from "@/components/ui/slider";
import { plotPath } from "@/lib/function-graph";
import { cn } from "@/lib/utils";

/** Interactive inline widget for Section 3: y = 3x + 1. */
export function DependentVariableDemo() {
  const [x, setX] = useState(2);
  const y = 3 * x + 1;

  return (
    <div className="paper my-7 bg-surface/65 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-primary">
          Try It Yourself · Independent vs. Dependent
        </p>
        <div className="rounded border bg-card px-2.5 py-1 text-sm">
          <Tex>{"y = 3x + 1"}</Tex>
        </div>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
        <div>
          <div className="flex items-center justify-between text-xs">
            <label
              htmlFor="dep-x-slider"
              className="font-mono uppercase tracking-[0.14em] text-muted-foreground"
            >
              Independent variable (x)
            </label>
            <span className="font-mono tabular-nums text-foreground">{x.toFixed(1)}</span>
          </div>
          <Slider
            id="dep-x-slider"
            aria-label="Independent variable x"
            className="mt-2.5"
            min={-5}
            max={5}
            step={0.5}
            value={[x]}
            onValueChange={(value) => setX(value[0] ?? 0)}
          />
        </div>

        <output
          data-testid="dep-var-output"
          aria-live="polite"
          className="flex items-center gap-4 rounded-lg border bg-card px-4 py-3 font-mono text-sm tabular-nums"
        >
          <span>
            <span className="block text-[0.6rem] uppercase tracking-[0.14em] text-muted-foreground">
              Input x
            </span>
            <span className="font-medium text-foreground">{x.toFixed(1)}</span>
          </span>
          <ArrowRight className="size-4 text-aqua" aria-hidden="true" />
          <span>
            <span className="block text-[0.6rem] uppercase tracking-[0.14em] text-muted-foreground">
              Output y
            </span>
            <span className="font-medium text-primary">{y.toFixed(1)}</span>
          </span>
        </output>
      </div>
    </div>
  );
}

/** Interactive 1: Function Machine for f(x) = 2x + 3 with both number input and slider. */
export function FunctionMachineDemo() {
  const [x, setX] = useState(4);
  const output = 2 * x + 3;

  const handleNumberChange = (raw: string) => {
    const parsed = Number(raw);
    if (!Number.isNaN(parsed)) {
      setX(Math.max(-20, Math.min(20, parsed)));
    }
  };

  return (
    <div className="paper my-8 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-surface px-5 py-3.5 sm:px-6">
        <div>
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-primary">
            Interactive 01
          </p>
          <h3 className="mt-0.5 text-xl">Function Machine</h3>
        </div>
        <div className="rounded-md border bg-card px-3 py-1 text-sm">
          <Tex>{"f(x) = 2x + 3"}</Tex>
        </div>
      </div>

      <div className="p-5 sm:p-7">
        {/* Visual Flow: Input -> Rule -> Output */}
        <div className="grid items-center gap-3 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1.25fr)_auto_minmax(0,1fr)]">
          <div className="rounded-lg border bg-surface px-4 py-4 text-center">
            <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-muted-foreground">
              Input
            </p>
            <p
              data-testid="machine-input-display"
              className="mt-1 font-mono text-2xl font-medium tabular-nums text-foreground"
            >
              {x}
            </p>
          </div>

          <ArrowRight
            className="mx-auto size-5 rotate-90 text-aqua sm:rotate-0"
            aria-hidden="true"
          />

          <div className="rounded-lg border-2 border-primary/40 bg-primary/[0.06] px-4 py-4 text-center">
            <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-primary">
              Function Rule
            </p>
            <p className="mt-1 text-base font-medium text-foreground">
              <Tex>{`2(${x}) + 3`}</Tex>
            </p>
          </div>

          <ArrowRight
            className="mx-auto size-5 rotate-90 text-aqua sm:rotate-0"
            aria-hidden="true"
          />

          <output
            data-testid="machine-output"
            aria-live="polite"
            className="rounded-lg border border-aqua/60 bg-aqua/10 px-4 py-4 text-center"
          >
            <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-primary">
              Output f(x)
            </p>
            <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-primary">
              {Number.isInteger(output) ? output : output.toFixed(2)}
            </p>
          </output>
        </div>

        {/* Controls */}
        <div className="mt-6 grid gap-4 border-t pt-5 sm:grid-cols-[minmax(0,1fr)_8rem] sm:items-end">
          <div>
            <div className="flex items-center justify-between text-xs">
              <label
                htmlFor="machine-slider"
                className="font-mono uppercase tracking-[0.14em] text-muted-foreground"
              >
                Slide to change x
              </label>
              <span className="font-mono tabular-nums text-foreground">{x}</span>
            </div>
            <Slider
              id="machine-slider"
              aria-label="Function machine input slider"
              className="mt-2.5"
              min={-10}
              max={10}
              step={1}
              value={[Math.max(-10, Math.min(10, x))]}
              onValueChange={(value) => setX(value[0] ?? 0)}
            />
          </div>

          <div>
            <label
              htmlFor="machine-number-input"
              className="block font-mono text-[0.64rem] uppercase tracking-[0.14em] text-muted-foreground"
            >
              Or type x
            </label>
            <input
              id="machine-number-input"
              type="number"
              min={-20}
              max={20}
              step={1}
              value={x}
              onChange={(e) => handleNumberChange(e.target.value)}
              className="mt-1.5 h-9 w-full rounded-md border bg-card px-3 font-mono text-sm tabular-nums text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

type GraphChoice = "linear" | "quadratic" | "cubic";

const GRAPH_FUNCTIONS: Record<
  GraphChoice,
  {
    label: string;
    tex: string;
    fn: (x: number) => number;
    yMin: number;
    yMax: number;
    yTicks: number[];
    note: string;
  }
> = {
  linear: {
    label: "Linear",
    tex: "f(x) = 2x",
    fn: (x) => 2 * x,
    yMin: -8,
    yMax: 8,
    yTicks: [-6, -3, 3, 6],
    note: "A straight line through the origin with constant slope 2: every step of +1 in x raises f(x) by +2.",
  },
  quadratic: {
    label: "Quadratic",
    tex: "f(x) = x^{2}",
    fn: (x) => x * x,
    yMin: -1.5,
    yMax: 12,
    yTicks: [3, 6, 9],
    note: "A symmetric U-shaped parabola: both positive and negative inputs produce positive outputs.",
  },
  cubic: {
    label: "Cubic",
    tex: "f(x) = x^{3}",
    fn: (x) => x * x * x,
    yMin: -30,
    yMax: 30,
    yTicks: [-20, -10, 10, 20],
    note: "An S-shaped curve: negative inputs stay negative, positive inputs grow rapidly, and the slope flattens at x = 0.",
  },
};

/** Interactive 2: Live Function Graph switcher (2x, x², x³). */
export function LiveFunctionGraphDemo() {
  const [choice, setChoice] = useState<GraphChoice>("linear");
  const [x, setX] = useState(1.5);

  const meta = GRAPH_FUNCTIONS[choice];
  const y = meta.fn(x);

  const W = 460;
  const H = 260;
  const PAD = { left: 40, right: 20, top: 18, bottom: 28 };
  const xMin = -3.4;
  const xMax = 3.4;

  const toX = (val: number) =>
    PAD.left + ((val - xMin) / (xMax - xMin)) * (W - PAD.left - PAD.right);
  const toY = (val: number) =>
    H - PAD.bottom - ((val - meta.yMin) / (meta.yMax - meta.yMin)) * (H - PAD.top - PAD.bottom);

  const curve = plotPath(meta.fn, -3.1, 3.1, toX, toY, 140);
  const px = toX(x);
  const py = toY(y);
  const axisY = toY(0);
  const axisX = toX(0);

  return (
    <div className="paper my-8 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b bg-surface px-5 py-3.5 sm:px-6">
        <div>
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-primary">
            Interactive 02
          </p>
          <h3 className="mt-0.5 text-xl">Live Function Graph</h3>
        </div>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Select function">
          {(["linear", "quadratic", "cubic"] as const).map((key) => {
            const item = GRAPH_FUNCTIONS[key];
            const active = choice === key;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={active}
                onClick={() => setChoice(key)}
                className={cn(
                  "rounded-md border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring",
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "bg-card text-foreground/80 hover:border-primary/45 hover:text-primary",
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
          <div className="rounded border bg-surface px-3 py-1">
            <Tex>{meta.tex}</Tex>
          </div>
          <p className="text-xs text-muted-foreground sm:max-w-md sm:text-right">{meta.note}</p>
        </div>

        <div className="mt-4 rounded-lg border bg-surface p-3 sm:p-4">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label={`${meta.label} graph for ${meta.tex} at x = ${x.toFixed(1)}, y = ${y.toFixed(2)}`}
            className="w-full text-muted-foreground"
            fill="none"
          >
            <defs>
              <clipPath id="live-fn-clip">
                <rect
                  x={PAD.left}
                  y={PAD.top}
                  width={W - PAD.left - PAD.right}
                  height={H - PAD.top - PAD.bottom}
                />
              </clipPath>
            </defs>

            {[-3, -2, -1, 1, 2, 3].map((tick) => (
              <g key={`lx-${tick}`}>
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
              <g key={`ly-${tick}`}>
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

            <g clipPath="url(#live-fn-clip)">
              <path d={curve} style={{ stroke: "var(--primary)" }} strokeWidth={2.5} />
              <line
                x1={px}
                y1={py}
                x2={px}
                y2={axisY}
                style={{ stroke: "var(--aqua)" }}
                strokeWidth={1.3}
                strokeDasharray="4 3"
              />
              <line
                x1={px}
                y1={py}
                x2={axisX}
                y2={py}
                style={{ stroke: "var(--aqua)" }}
                strokeWidth={1.3}
                strokeDasharray="4 3"
              />
              <circle cx={px} cy={py} r={10} style={{ fill: "var(--aqua)" }} fillOpacity={0.22} />
              <circle
                data-testid="live-graph-point"
                cx={px}
                cy={py}
                r={5.2}
                style={{ fill: "var(--primary)", stroke: "var(--card)" }}
                strokeWidth={2}
              />
            </g>
          </svg>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
          <div>
            <div className="flex items-center justify-between text-xs">
              <label
                htmlFor="live-graph-slider"
                className="font-mono uppercase tracking-[0.14em] text-muted-foreground"
              >
                Choose x
              </label>
              <span className="font-mono tabular-nums text-foreground">{x.toFixed(1)}</span>
            </div>
            <Slider
              id="live-graph-slider"
              aria-label="Live function graph x value"
              className="mt-2.5"
              min={-3}
              max={3}
              step={0.1}
              value={[x]}
              onValueChange={(value) => setX(value[0] ?? 0)}
            />
          </div>

          <output
            data-testid="live-graph-output"
            aria-live="polite"
            className="flex gap-5 rounded-md border bg-surface px-4 py-2.5 font-mono text-sm tabular-nums"
          >
            <span>x = {x.toFixed(1)}</span>
            <span className="font-medium text-primary">y = {y.toFixed(2)}</span>
          </output>
        </div>
      </div>
    </div>
  );
}

/** Interactive 3: Domain and Range Explorer for f(x) = x². */
export function DomainRangeExplorerDemo() {
  const [x, setX] = useState(-2.5);
  const y = x * x;

  const W = 460;
  const H = 250;
  const PAD = { left: 42, right: 20, top: 18, bottom: 30 };
  const xMin = -4.2;
  const xMax = 4.2;
  const yMin = -2.2;
  const yMax = 17.5;

  const toX = (val: number) =>
    PAD.left + ((val - xMin) / (xMax - xMin)) * (W - PAD.left - PAD.right);
  const toY = (val: number) =>
    H - PAD.bottom - ((val - yMin) / (yMax - yMin)) * (H - PAD.top - PAD.bottom);

  const curve = plotPath((val) => val * val, -4, 4, toX, toY, 120);
  const px = toX(x);
  const py = toY(y);

  return (
    <div className="paper my-8 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-surface px-5 py-3.5 sm:px-6">
        <div>
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-primary">
            Interactive 03
          </p>
          <h3 className="mt-0.5 text-xl">Domain &amp; Range Explorer</h3>
        </div>
        <div className="rounded-md border bg-card px-3 py-1 text-sm">
          <Tex>{"f(x) = x^{2}"}</Tex>
        </div>
      </div>

      <div className="p-5 sm:p-6">
        <div className="rounded-lg border bg-surface p-3 sm:p-4">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label={`Domain and range graph for f(x) = x squared showing non-negative range at x = ${x.toFixed(1)}, f(x) = ${y.toFixed(2)}`}
            className="w-full text-muted-foreground"
            fill="none"
          >
            {/* Highlighted non-negative range band (y >= 0) */}
            <rect
              x={PAD.left}
              y={PAD.top}
              width={W - PAD.left - PAD.right}
              height={toY(0) - PAD.top}
              style={{ fill: "var(--aqua)" }}
              fillOpacity={0.08}
            />
            <line
              x1={toX(0)}
              x2={toX(0)}
              y1={toY(0)}
              y2={PAD.top}
              style={{ stroke: "var(--aqua)" }}
              strokeWidth={3.2}
              strokeOpacity={0.75}
            />

            {[-4, -2, 2, 4].map((tick) => (
              <text
                key={`drx-${tick}`}
                x={toX(tick)}
                y={toY(0) + 15}
                textAnchor="middle"
                fontSize={10}
                className="font-mono"
                fill="currentColor"
              >
                {tick}
              </text>
            ))}
            {[4, 8, 12, 16].map((tick) => (
              <g key={`dry-${tick}`}>
                <line
                  x1={PAD.left}
                  x2={W - PAD.right}
                  y1={toY(tick)}
                  y2={toY(tick)}
                  stroke="currentColor"
                  strokeOpacity={0.14}
                />
                <text
                  x={toX(0) - 8}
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
              strokeWidth={1.2}
            />
            <line
              x1={toX(0)}
              x2={toX(0)}
              y1={toY(yMin)}
              y2={toY(yMax)}
              stroke="currentColor"
              strokeWidth={1.1}
            />

            <text
              x={W - PAD.right - 4}
              y={PAD.top + 14}
              textAnchor="end"
              fontSize={9.5}
              className="font-mono"
              style={{ fill: "var(--primary)" }}
            >
              Range: y ≥ 0 (never negative)
            </text>
            <text
              x={W - PAD.right - 4}
              y={H - 8}
              textAnchor="end"
              fontSize={9}
              className="font-mono"
              fill="currentColor"
            >
              Domain: all real x
            </text>

            <path d={curve} style={{ stroke: "var(--primary)" }} strokeWidth={2.5} />
            <line
              x1={px}
              y1={py}
              x2={px}
              y2={toY(0)}
              style={{ stroke: "var(--aqua)" }}
              strokeWidth={1.3}
              strokeDasharray="4 3"
            />
            <line
              x1={px}
              y1={py}
              x2={toX(0)}
              y2={py}
              style={{ stroke: "var(--aqua)" }}
              strokeWidth={1.3}
              strokeDasharray="4 3"
            />
            <circle cx={px} cy={py} r={10} style={{ fill: "var(--primary)" }} fillOpacity={0.18} />
            <circle
              cx={px}
              cy={py}
              r={5.2}
              style={{ fill: "var(--primary)", stroke: "var(--card)" }}
              strokeWidth={2}
            />
          </svg>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
          <div>
            <div className="flex items-center justify-between text-xs">
              <label
                htmlFor="dr-slider"
                className="font-mono uppercase tracking-[0.14em] text-muted-foreground"
              >
                Explore input x
              </label>
              <span className="font-mono tabular-nums text-foreground">{x.toFixed(1)}</span>
            </div>
            <Slider
              id="dr-slider"
              aria-label="Domain and range explorer x value"
              className="mt-2.5"
              min={-4}
              max={4}
              step={0.1}
              value={[x]}
              onValueChange={(value) => setX(value[0] ?? 0)}
            />
          </div>

          <output
            data-testid="dr-output"
            aria-live="polite"
            className="flex gap-5 rounded-md border bg-surface px-4 py-2.5 font-mono text-sm tabular-nums"
          >
            <span>x = {x.toFixed(1)}</span>
            <span className="font-medium text-primary">f(x) = {y.toFixed(2)}</span>
          </output>
        </div>

        <p className="mt-4 border-l-2 border-aqua pl-4 text-sm leading-relaxed text-muted-foreground">
          {x < 0
            ? `Multiplying a negative number by itself (${x.toFixed(1)} × ${x.toFixed(1)}) gives a positive output (${y.toFixed(2)}).`
            : x === 0
              ? "At x = 0, the output hits its lowest possible value: f(0) = 0."
              : `Squaring a positive number (${x.toFixed(1)} × ${x.toFixed(1)}) gives a positive output (${y.toFixed(2)}).`}{" "}
          No real number squared is ever negative, so the range is <Tex>{"[0,\\,\\infty)"}</Tex>.
        </p>
      </div>
    </div>
  );
}

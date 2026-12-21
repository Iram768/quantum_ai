import { useState } from "react";

import { Tex } from "@/components/site/Tex";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { plotPath } from "@/lib/function-graph";
import { cn } from "@/lib/utils";

/** Lesson 7: Interactive Coin-Flip Probability Simulator. */
export function CoinFlipSimulator() {
  const [heads, setHeads] = useState(0);
  const [tails, setTails] = useState(0);

  const total = heads + tails;
  const probHeads = total > 0 ? heads / total : 0;

  const flip = (count: number) => {
    let h = 0;
    let t = 0;
    for (let i = 0; i < count; i += 1) {
      if (Math.random() < 0.5) h += 1;
      else t += 1;
    }
    setHeads((prev) => prev + h);
    setTails((prev) => prev + t);
  };

  return (
    <div className="paper my-8 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-surface px-5 py-3.5 sm:px-6">
        <div>
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-primary">
            Interactive · Discrete Probability
          </p>
          <h3 className="mt-0.5 text-xl">Coin-Flip Probability Simulator</h3>
        </div>
        <span className="font-mono text-xs text-muted-foreground">Theoretical P(H) = 0.50</span>
      </div>

      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap gap-2">
          <Button type="button" size="sm" onClick={() => flip(1)}>
            Flip 1×
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            className="bg-card"
            onClick={() => flip(10)}
          >
            Flip 10×
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            className="bg-card"
            onClick={() => flip(100)}
          >
            Flip 100×
          </Button>
          <Button
            type="button"
            size="sm"
            variant="ghost"
            onClick={() => {
              setHeads(0);
              setTails(0);
            }}
          >
            Reset
          </Button>
        </div>

        <output
          data-testid="coin-flip-output"
          aria-live="polite"
          className="mt-5 grid grid-cols-3 divide-x rounded-md border bg-surface text-center font-mono text-xs tabular-nums sm:text-sm"
        >
          <div className="px-2 py-2.5">
            <span className="block text-[0.58rem] uppercase text-muted-foreground">Heads</span>
            <span className="mt-0.5 block font-medium text-primary">{heads}</span>
          </div>
          <div className="px-2 py-2.5">
            <span className="block text-[0.58rem] uppercase text-muted-foreground">Tails</span>
            <span className="mt-0.5 block font-medium text-aqua">{tails}</span>
          </div>
          <div className="px-2 py-2.5">
            <span className="block text-[0.58rem] uppercase text-muted-foreground">
              Observed P(H)
            </span>
            <span className="mt-0.5 block font-medium text-foreground">
              {total > 0 ? probHeads.toFixed(3) : "—"} ({total} flips)
            </span>
          </div>
        </output>
      </div>
    </div>
  );
}

/** Lesson 7: Normalized Gaussian Probability Distribution & Normalization Explorer. */
export function NormalDistributionExplorer() {
  const [mu, setMu] = useState(0);
  const [sigma, setSigma] = useState(1);

  const pdf = (x: number) =>
    (1 / (sigma * Math.sqrt(2 * Math.PI))) * Math.exp(-0.5 * ((x - mu) / sigma) ** 2);

  const W = 460;
  const H = 230;
  const PAD = { left: 36, right: 16, top: 18, bottom: 28 };
  const toX = (x: number) => PAD.left + ((x + 4) / 8) * (W - PAD.left - PAD.right);
  const toY = (y: number) => H - PAD.bottom - (y / 0.85) * (H - PAD.top - PAD.bottom);

  const curve = plotPath(pdf, -4, 4, toX, toY, 140);
  const area = `${curve}L${toX(4).toFixed(1)} ${toY(0).toFixed(1)}L${toX(-4).toFixed(1)} ${toY(0).toFixed(1)}Z`;

  return (
    <div className="paper my-8 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-surface px-5 py-3.5 sm:px-6">
        <div>
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-primary">
            Interactive · Normalization
          </p>
          <h3 className="mt-0.5 text-xl">Normal Distribution &amp; Normalization Explorer</h3>
        </div>
        <div className="rounded-md border bg-card px-3 py-1 text-xs">
          <Tex>{"\\int_{-\\infty}^{\\infty} p(x)\\,dx = 1"}</Tex>
        </div>
      </div>

      <div className="p-5 sm:p-6">
        <div className="rounded-lg border bg-surface p-3 sm:p-4">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label={`Normal distribution with mean ${mu.toFixed(1)} and standard deviation ${sigma.toFixed(1)}`}
            className="w-full text-muted-foreground"
            fill="none"
          >
            <path d={area} style={{ fill: "var(--aqua)" }} fillOpacity={0.22} />
            <line x1={PAD.left} x2={W - PAD.right} y1={toY(0)} y2={toY(0)} stroke="currentColor" />
            <line
              x1={toX(0)}
              x2={toX(0)}
              y1={PAD.top}
              y2={toY(0)}
              stroke="currentColor"
              strokeOpacity={0.3}
            />
            <path d={curve} style={{ stroke: "var(--primary)" }} strokeWidth={2.4} />
          </svg>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <div className="flex justify-between text-xs font-mono">
              <label htmlFor="norm-mu">Mean (μ)</label>
              <span>{mu.toFixed(1)}</span>
            </div>
            <Slider
              id="norm-mu"
              aria-label="Distribution mean mu"
              className="mt-2"
              min={-2}
              max={2}
              step={0.2}
              value={[mu]}
              onValueChange={(v) => setMu(v[0] ?? 0)}
            />
          </div>
          <div>
            <div className="flex justify-between text-xs font-mono">
              <label htmlFor="norm-sigma">Spread (σ)</label>
              <span>{sigma.toFixed(1)}</span>
            </div>
            <Slider
              id="norm-sigma"
              aria-label="Distribution standard deviation sigma"
              className="mt-2"
              min={0.5}
              max={2}
              step={0.1}
              value={[sigma]}
              onValueChange={(v) => setSigma(v[0] ?? 1)}
            />
          </div>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
          Narrowing <Tex>{"\\sigma"}</Tex> makes the peak taller while keeping total shaded area
          strictly equal to <Tex>{"1.000"}</Tex>.
        </p>
      </div>
    </div>
  );
}

/** Lesson 7: Normalized 1D Particle-in-a-Box Wavefunction Probability Density |ψ_n(x)|² on [0, 1]. */
export function WavefunctionProbabilityDemo() {
  const [n, setN] = useState(1);
  const [b, setB] = useState(0.5);

  const psi = (x: number) => Math.SQRT2 * Math.sin(n * Math.PI * x);
  const probDensity = (x: number) => 2 * Math.sin(n * Math.PI * x) ** 2;
  // Exact integral of 2 sin²(nπx) from 0 to b: b - sin(2nπb) / (2nπ)
  const probInInterval = b - Math.sin(2 * n * Math.PI * b) / (2 * n * Math.PI);

  const W = 460;
  const H = 230;
  const PAD = { left: 38, right: 18, top: 18, bottom: 28 };
  const toX = (x: number) => PAD.left + x * (W - PAD.left - PAD.right);
  const toY = (y: number) => H - PAD.bottom - (y / 2.2) * (H - PAD.top - PAD.bottom);

  const densityCurve = plotPath(probDensity, 0, 1, toX, toY, 120);
  const psiCurve = plotPath((x) => Math.abs(psi(x)), 0, 1, toX, toY, 120);
  const shaded =
    b > 0
      ? `${plotPath(probDensity, 0, b, toX, toY, 80)}L${toX(b).toFixed(1)} ${toY(0).toFixed(1)}L${toX(0).toFixed(1)} ${toY(0).toFixed(1)}Z`
      : "";

  return (
    <div className="paper my-8 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-surface px-5 py-3.5 sm:px-6">
        <div>
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-primary">
            Interactive · Quantum Probability
          </p>
          <h3 className="mt-0.5 text-xl">Normalized Wavefunction Probability Density</h3>
        </div>
        <div className="flex gap-1.5" role="group" aria-label="Quantum state n">
          {[1, 2, 3].map((state) => (
            <button
              key={state}
              type="button"
              aria-pressed={n === state}
              onClick={() => setN(state)}
              className={cn(
                "rounded border px-2.5 py-1 font-mono text-xs transition-colors",
                n === state
                  ? "border-primary bg-primary text-primary-foreground"
                  : "bg-card text-foreground/80 hover:border-primary/45",
              )}
            >
              n = {state}
            </button>
          ))}
        </div>
      </div>

      <div className="p-5 sm:p-6">
        <div className="rounded-lg border bg-surface p-3 sm:p-4">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label={`Normalized probability density for n=${n}, probability on [0, ${b.toFixed(2)}] is ${probInInterval.toFixed(3)}`}
            className="w-full text-muted-foreground"
            fill="none"
          >
            {shaded && <path d={shaded} style={{ fill: "var(--aqua)" }} fillOpacity={0.28} />}
            <line x1={PAD.left} x2={W - PAD.right} y1={toY(0)} y2={toY(0)} stroke="currentColor" />
            <line x1={PAD.left} x2={PAD.left} y1={PAD.top} y2={toY(0)} stroke="currentColor" />
            <path d={psiCurve} stroke="currentColor" strokeOpacity={0.35} strokeDasharray="4 3" />
            <path d={densityCurve} style={{ stroke: "var(--primary)" }} strokeWidth={2.5} />
          </svg>
        </div>

        <div className="mt-5 space-y-3">
          <div>
            <div className="flex justify-between text-xs font-mono">
              <label htmlFor="wf-b-slider">Interval [0, b] upper bound (L = 1)</label>
              <span>b = {b.toFixed(2)}</span>
            </div>
            <Slider
              id="wf-b-slider"
              aria-label="Upper position bound b"
              className="mt-2"
              min={0}
              max={1}
              step={0.05}
              value={[b]}
              onValueChange={(v) => setB(v[0] ?? 0.5)}
            />
          </div>

          <output
            data-testid="wf-prob-output"
            aria-live="polite"
            className="grid grid-cols-2 divide-x rounded-md border bg-surface text-center font-mono text-xs tabular-nums sm:text-sm"
          >
            <div className="px-2 py-2.5">
              <span className="block text-[0.58rem] uppercase text-muted-foreground">
                P(0 ≤ x ≤ {b.toFixed(2)})
              </span>
              <span className="mt-0.5 block font-medium text-primary">
                {(probInInterval * 100).toFixed(1)}% ({probInInterval.toFixed(3)})
              </span>
            </div>
            <div className="px-2 py-2.5">
              <span className="block text-[0.58rem] uppercase text-muted-foreground">
                Total ∫₀¹ |ψₙ|² dx
              </span>
              <span className="mt-0.5 block font-medium text-aqua">1.000 (Normalized)</span>
            </div>
          </output>
        </div>
      </div>
    </div>
  );
}

/** Lesson 8: First-order ODE y'(x) = 2x with adjustable initial condition y(0) = C. */
export function FirstOrderOdeExplorer() {
  const [c, setC] = useState(1);

  const W = 460;
  const H = 220;
  const PAD = { left: 40, right: 16, top: 18, bottom: 28 };
  const toX = (x: number) => PAD.left + ((x + 3) / 6) * (W - PAD.left - PAD.right);
  const toY = (y: number) => H - PAD.bottom - ((y + 4) / 16) * (H - PAD.top - PAD.bottom);

  return (
    <div className="paper my-8 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-surface px-5 py-3.5 sm:px-6">
        <div>
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-primary">
            Interactive · Initial Conditions
          </p>
          <h3 className="mt-0.5 text-xl">First-Order ODE Solution Family</h3>
        </div>
        <div className="rounded-md border bg-card px-3 py-1 text-sm">
          <Tex>{`y(x) = x^{2} ${c >= 0 ? "+" : "-"} ${Math.abs(c).toFixed(1)}`}</Tex>
        </div>
      </div>

      <div className="p-5 sm:p-6">
        <div className="rounded-lg border bg-surface p-3 sm:p-4">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label={`Solution y(x) = x² + ${c.toFixed(1)}`}
            className="w-full text-muted-foreground"
            fill="none"
          >
            {[-2, 0, 2].map((otherC) => (
              <path
                key={otherC}
                d={plotPath((x) => x * x + otherC, -3, 3, toX, toY, 80)}
                stroke="currentColor"
                strokeOpacity={0.18}
                strokeDasharray="3 3"
              />
            ))}
            <line x1={PAD.left} x2={W - PAD.right} y1={toY(0)} y2={toY(0)} stroke="currentColor" />
            <line x1={toX(0)} x2={toX(0)} y1={PAD.top} y2={H - PAD.bottom} stroke="currentColor" />
            <path
              d={plotPath((x) => x * x + c, -3, 3, toX, toY, 100)}
              style={{ stroke: "var(--primary)" }}
              strokeWidth={2.6}
            />
            <circle cx={toX(0)} cy={toY(c)} r={5} style={{ fill: "var(--aqua)" }} />
          </svg>
        </div>

        <div className="mt-4">
          <div className="flex justify-between text-xs font-mono">
            <label htmlFor="ode-c-slider">Initial condition y(0) = C</label>
            <span>C = {c.toFixed(1)}</span>
          </div>
          <Slider
            id="ode-c-slider"
            aria-label="Initial condition constant C"
            className="mt-2"
            min={-3}
            max={5}
            step={0.5}
            value={[c]}
            onValueChange={(v) => setC(v[0] ?? 0)}
          />
        </div>
      </div>
    </div>
  );
}

/** Lesson 8: Exponential Growth & Decay y(t) = y₀ e^(kt). */
export function ExponentialOdeDemo() {
  const [k, setK] = useState(-0.6);
  const [y0, setY0] = useState(4);

  const W = 460;
  const H = 220;
  const PAD = { left: 40, right: 16, top: 18, bottom: 28 };
  const toX = (t: number) => PAD.left + (t / 4) * (W - PAD.left - PAD.right);
  const toY = (y: number) => H - PAD.bottom - (Math.min(16, y) / 16) * (H - PAD.top - PAD.bottom);

  return (
    <div className="paper my-8 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-surface px-5 py-3.5 sm:px-6">
        <div>
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-primary">
            Interactive · Growth &amp; Decay
          </p>
          <h3 className="mt-0.5 text-xl">Exponential ODE Explorer</h3>
        </div>
        <div className="rounded-md border bg-card px-3 py-1 text-sm">
          <Tex>{`y(t) = ${y0.toFixed(1)}\\,e^{${k.toFixed(1)}t}`}</Tex>
        </div>
      </div>

      <div className="p-5 sm:p-6">
        <div className="rounded-lg border bg-surface p-3 sm:p-4">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label={`Exponential curve y(t) = ${y0} e^(${k}t)`}
            className="w-full text-muted-foreground"
            fill="none"
          >
            <line x1={PAD.left} x2={W - PAD.right} y1={toY(0)} y2={toY(0)} stroke="currentColor" />
            <line x1={PAD.left} x2={PAD.left} y1={PAD.top} y2={toY(0)} stroke="currentColor" />
            <path
              d={plotPath((t) => y0 * Math.exp(k * t), 0, 4, toX, toY, 100)}
              style={{ stroke: k >= 0 ? "var(--primary)" : "var(--aqua)" }}
              strokeWidth={2.6}
            />
          </svg>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <div className="flex justify-between text-xs font-mono">
              <label htmlFor="exp-k-slider">Rate constant k</label>
              <span>{k.toFixed(1)}</span>
            </div>
            <Slider
              id="exp-k-slider"
              aria-label="Rate constant k"
              className="mt-2"
              min={-1.2}
              max={0.6}
              step={0.1}
              value={[k]}
              onValueChange={(v) => setK(v[0] ?? 0)}
            />
          </div>
          <div>
            <div className="flex justify-between text-xs font-mono">
              <label htmlFor="exp-y0-slider">Initial value y₀</label>
              <span>{y0.toFixed(1)}</span>
            </div>
            <Slider
              id="exp-y0-slider"
              aria-label="Initial value y0"
              className="mt-2"
              min={1}
              max={6}
              step={0.5}
              value={[y0]}
              onValueChange={(v) => setY0(v[0] ?? 1)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/** Lesson 8: Second-order Harmonic Oscillator ODE d²x/dt² + ω²x = 0. */
export function HarmonicOdeDemo() {
  const [amp, setAmp] = useState(1.2);
  const [omega, setOmega] = useState(2.0);

  const W = 460;
  const H = 210;
  const PAD = { left: 36, right: 16, top: 18, bottom: 26 };
  const toX = (t: number) => PAD.left + (t / 6) * (W - PAD.left - PAD.right);
  const toY = (x: number) => H / 2 - (x / 2.2) * (H / 2 - PAD.top);

  return (
    <div className="paper my-8 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-surface px-5 py-3.5 sm:px-6">
        <div>
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-primary">
            Interactive · Second-Order ODE
          </p>
          <h3 className="mt-0.5 text-xl">Harmonic Oscillator Solution</h3>
        </div>
        <div className="rounded-md border bg-card px-3 py-1 text-sm">
          <Tex>{`x(t) = ${amp.toFixed(1)}\\cos(${omega.toFixed(1)}t)`}</Tex>
        </div>
      </div>

      <div className="p-5 sm:p-6">
        <div className="rounded-lg border bg-surface p-3 sm:p-4">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label={`Harmonic oscillation with amplitude ${amp.toFixed(1)} and angular frequency ${omega.toFixed(1)}`}
            className="w-full text-muted-foreground"
            fill="none"
          >
            <line x1={PAD.left} x2={W - PAD.right} y1={H / 2} y2={H / 2} stroke="currentColor" />
            <line
              x1={PAD.left}
              x2={PAD.left}
              y1={PAD.top}
              y2={H - PAD.bottom}
              stroke="currentColor"
            />
            <path
              d={plotPath((t) => amp * Math.cos(omega * t), 0, 6, toX, toY, 160)}
              style={{ stroke: "var(--primary)" }}
              strokeWidth={2.4}
            />
          </svg>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <div className="flex justify-between text-xs font-mono">
              <label htmlFor="harm-amp">Amplitude A</label>
              <span>{amp.toFixed(1)}</span>
            </div>
            <Slider
              id="harm-amp"
              aria-label="Oscillator amplitude"
              className="mt-2"
              min={0.4}
              max={2.0}
              step={0.2}
              value={[amp]}
              onValueChange={(v) => setAmp(v[0] ?? 1)}
            />
          </div>
          <div>
            <div className="flex justify-between text-xs font-mono">
              <label htmlFor="harm-omega">Angular frequency ω</label>
              <span>{omega.toFixed(1)} rad/s</span>
            </div>
            <Slider
              id="harm-omega"
              aria-label="Angular frequency omega"
              className="mt-2"
              min={1}
              max={5}
              step={0.5}
              value={[omega]}
              onValueChange={(v) => setOmega(v[0] ?? 2)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

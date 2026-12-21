import { useState } from "react";

import { Tex } from "@/components/site/Tex";
import { Slider } from "@/components/ui/slider";
import { plotPath } from "@/lib/function-graph";
import { cn } from "@/lib/utils";

/** Lesson 9: Kinetic Energy, Spring Potential Energy, and Force F(x) = -dU/dx. */
export function EnergyForceLab() {
  const [mass, setMass] = useState(2);
  const [velocity, setVelocity] = useState(3);
  const [k, setK] = useState(4);
  const [x, setX] = useState(1.5);

  const kinetic = 0.5 * mass * velocity * velocity;
  const potential = 0.5 * k * x * x;
  const force = -k * x;

  const W = 460;
  const H = 220;
  const PAD = { left: 40, right: 16, top: 18, bottom: 26 };
  const toX = (pos: number) => PAD.left + ((pos + 3) / 6) * (W - PAD.left - PAD.right);
  const toY = (val: number) => H / 2 - (val / 22) * (H / 2 - PAD.top);

  return (
    <div className="paper my-8 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-surface px-5 py-3.5 sm:px-6">
        <div>
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-primary">
            Interactive · Energy &amp; Force
          </p>
          <h3 className="mt-0.5 text-xl">Kinetic Energy, Potential &amp; Force Explorer</h3>
        </div>
        <div className="rounded-md border bg-card px-3 py-1 text-xs">
          <Tex>{"F(x) = -\\dfrac{dU}{dx} = -kx"}</Tex>
        </div>
      </div>

      <div className="p-5 sm:p-6">
        <div className="rounded-lg border bg-surface p-3 sm:p-4">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label={`Potential energy U=${potential.toFixed(1)} J and restoring force F=${force.toFixed(1)} N at x=${x.toFixed(1)} m`}
            className="w-full text-muted-foreground"
            fill="none"
          >
            <line x1={PAD.left} x2={W - PAD.right} y1={toY(0)} y2={toY(0)} stroke="currentColor" />
            <line x1={toX(0)} x2={toX(0)} y1={PAD.top} y2={H - PAD.bottom} stroke="currentColor" />
            {/* U(x) = ½kx² */}
            <path
              d={plotPath((pos) => 0.5 * k * pos * pos, -3, 3, toX, toY, 100)}
              style={{ stroke: "var(--primary)" }}
              strokeWidth={2.4}
            />
            {/* F(x) = -kx */}
            <path
              d={plotPath((pos) => -k * pos, -3, 3, toX, toY, 40)}
              style={{ stroke: "var(--aqua)" }}
              strokeWidth={2}
              strokeDasharray="5 3"
            />
            <circle cx={toX(x)} cy={toY(potential)} r={5} style={{ fill: "var(--primary)" }} />
            <circle cx={toX(x)} cy={toY(force)} r={4.5} style={{ fill: "var(--aqua)" }} />
          </svg>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex justify-between text-xs font-mono">
              <label htmlFor="ef-m">Mass m (kg)</label>
              <span>{mass}</span>
            </div>
            <Slider
              id="ef-m"
              aria-label="Mass in kg"
              className="mt-2"
              min={1}
              max={6}
              step={0.5}
              value={[mass]}
              onValueChange={(v) => setMass(v[0] ?? 1)}
            />
          </div>
          <div>
            <div className="flex justify-between text-xs font-mono">
              <label htmlFor="ef-v">Speed v (m/s)</label>
              <span>{velocity}</span>
            </div>
            <Slider
              id="ef-v"
              aria-label="Velocity in meters per second"
              className="mt-2"
              min={0}
              max={6}
              step={0.5}
              value={[velocity]}
              onValueChange={(v) => setVelocity(v[0] ?? 0)}
            />
          </div>
          <div>
            <div className="flex justify-between text-xs font-mono">
              <label htmlFor="ef-k">Spring k (N/m)</label>
              <span>{k}</span>
            </div>
            <Slider
              id="ef-k"
              aria-label="Spring constant k"
              className="mt-2"
              min={1}
              max={6}
              step={0.5}
              value={[k]}
              onValueChange={(v) => setK(v[0] ?? 1)}
            />
          </div>
          <div>
            <div className="flex justify-between text-xs font-mono">
              <label htmlFor="ef-x">Position x (m)</label>
              <span>{x.toFixed(1)}</span>
            </div>
            <Slider
              id="ef-x"
              aria-label="Spring displacement x"
              className="mt-2"
              min={-2.5}
              max={2.5}
              step={0.1}
              value={[x]}
              onValueChange={(v) => setX(v[0] ?? 0)}
            />
          </div>
        </div>

        <output
          data-testid="energy-force-output"
          aria-live="polite"
          className="mt-4 grid grid-cols-3 divide-x rounded-md border bg-surface text-center font-mono text-xs tabular-nums sm:text-sm"
        >
          <div className="px-2 py-2.5">
            <span className="block text-[0.58rem] uppercase text-muted-foreground">K = ½mv²</span>
            <span className="mt-0.5 block font-medium text-foreground">{kinetic.toFixed(1)} J</span>
          </div>
          <div className="px-2 py-2.5">
            <span className="block text-[0.58rem] uppercase text-muted-foreground">U = ½kx²</span>
            <span className="mt-0.5 block font-medium text-primary">{potential.toFixed(2)} J</span>
          </div>
          <div className="px-2 py-2.5">
            <span className="block text-[0.58rem] uppercase text-muted-foreground">F = −kx</span>
            <span className="mt-0.5 block font-medium text-aqua">{force.toFixed(1)} N</span>
          </div>
        </output>
      </div>
    </div>
  );
}

/** Lesson 9: Energy Conservation in a Mass-Spring System (E = K + U). */
export function SpringConservationDemo() {
  const [phaseDeg, setPhaseDeg] = useState(45);
  const totalE = 18; // J
  const rad = (phaseDeg * Math.PI) / 180;
  const xFrac = Math.cos(rad);
  const potential = totalE * xFrac * xFrac;
  const kinetic = totalE - potential;

  return (
    <div className="paper my-8 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-surface px-5 py-3.5 sm:px-6">
        <div>
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-primary">
            Interactive · Conservation of Energy
          </p>
          <h3 className="mt-0.5 text-xl">Mass-Spring Energy Exchange</h3>
        </div>
        <div className="rounded-md border bg-card px-3 py-1 text-sm">
          <Tex>{"E = K + U = 18\\ \\text{J}"}</Tex>
        </div>
      </div>

      <div className="space-y-4 p-5 sm:p-6">
        <div>
          <div className="flex justify-between text-xs font-mono">
            <label htmlFor="spring-phase">Oscillation phase</label>
            <span>
              {phaseDeg}° (x/A = {xFrac.toFixed(2)})
            </span>
          </div>
          <Slider
            id="spring-phase"
            aria-label="Spring oscillation phase"
            className="mt-2"
            min={0}
            max={180}
            step={5}
            value={[phaseDeg]}
            onValueChange={(v) => setPhaseDeg(v[0] ?? 0)}
          />
        </div>

        <div className="space-y-2.5">
          <div>
            <div className="flex justify-between font-mono text-xs">
              <span>Kinetic Energy K</span>
              <span>{kinetic.toFixed(2)} J</span>
            </div>
            <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-surface">
              <div
                className="h-full bg-aqua transition-all"
                style={{ width: `${(kinetic / totalE) * 100}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between font-mono text-xs">
              <span>Potential Energy U</span>
              <span>{potential.toFixed(2)} J</span>
            </div>
            <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-surface">
              <div
                className="h-full bg-primary transition-all"
                style={{ width: `${(potential / totalE) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Lesson 10: Wave Explorer with independent f & λ (showing v = fλ, k = 2π/λ, ω = 2πf). */
export function WavePropertiesLab() {
  const [amp, setAmp] = useState(1.2);
  const [freq, setFreq] = useState(2.0);
  const [lambda, setLambda] = useState(3.0);

  const speed = freq * lambda;
  const k = (2 * Math.PI) / lambda;
  const omega = 2 * Math.PI * freq;

  const W = 460;
  const H = 220;
  const PAD = { left: 36, right: 16, top: 20, bottom: 26 };
  const toX = (x: number) => PAD.left + (x / 8) * (W - PAD.left - PAD.right);
  const toY = (y: number) => H / 2 - (y / 2.2) * (H / 2 - PAD.top);

  return (
    <div className="paper my-8 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-surface px-5 py-3.5 sm:px-6">
        <div>
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-primary">
            Interactive · Wave Parameters
          </p>
          <h3 className="mt-0.5 text-xl">Wave Properties Explorer</h3>
        </div>
        <div className="rounded-md border bg-card px-3 py-1 text-sm">
          <Tex>{`v = f\\lambda = ${speed.toFixed(1)}\\ \\text{m/s}`}</Tex>
        </div>
      </div>

      <div className="p-5 sm:p-6">
        <div className="rounded-lg border bg-surface p-3 sm:p-4">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label={`Sine wave with amplitude ${amp.toFixed(1)}, wavelength ${lambda.toFixed(1)}, frequency ${freq.toFixed(1)}`}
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
              d={plotPath((x) => amp * Math.sin(k * x), 0, 8, toX, toY, 180)}
              style={{ stroke: "var(--primary)" }}
              strokeWidth={2.5}
            />
          </svg>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <div>
            <div className="flex justify-between text-xs font-mono">
              <label htmlFor="wp-amp">Amplitude A (m)</label>
              <span>{amp.toFixed(1)}</span>
            </div>
            <Slider
              id="wp-amp"
              aria-label="Wave amplitude"
              className="mt-2"
              min={0.2}
              max={2.0}
              step={0.1}
              value={[amp]}
              onValueChange={(v) => setAmp(v[0] ?? 1)}
            />
          </div>
          <div>
            <div className="flex justify-between text-xs font-mono">
              <label htmlFor="wp-freq">Frequency f (Hz)</label>
              <span>{freq.toFixed(1)}</span>
            </div>
            <Slider
              id="wp-freq"
              aria-label="Wave frequency"
              className="mt-2"
              min={0.5}
              max={5.0}
              step={0.5}
              value={[freq]}
              onValueChange={(v) => setFreq(v[0] ?? 1)}
            />
          </div>
          <div>
            <div className="flex justify-between text-xs font-mono">
              <label htmlFor="wp-lambda">Wavelength λ (m)</label>
              <span>{lambda.toFixed(1)}</span>
            </div>
            <Slider
              id="wp-lambda"
              aria-label="Wave wavelength"
              className="mt-2"
              min={1.0}
              max={6.0}
              step={0.5}
              value={[lambda]}
              onValueChange={(v) => setLambda(v[0] ?? 2)}
            />
          </div>
        </div>

        <output
          data-testid="wave-prop-output"
          aria-live="polite"
          className="mt-4 grid grid-cols-3 divide-x rounded-md border bg-surface text-center font-mono text-xs tabular-nums sm:text-sm"
        >
          <div className="px-2 py-2.5">
            <span className="block text-[0.58rem] uppercase text-muted-foreground">
              Speed v = fλ
            </span>
            <span className="mt-0.5 block font-medium text-primary">{speed.toFixed(1)} m/s</span>
          </div>
          <div className="px-2 py-2.5">
            <span className="block text-[0.58rem] uppercase text-muted-foreground">k = 2π/λ</span>
            <span className="mt-0.5 block font-medium text-aqua">{k.toFixed(2)} rad/m</span>
          </div>
          <div className="px-2 py-2.5">
            <span className="block text-[0.58rem] uppercase text-muted-foreground">ω = 2πf</span>
            <span className="mt-0.5 block font-medium text-foreground">
              {omega.toFixed(1)} rad/s
            </span>
          </div>
        </output>
      </div>
    </div>
  );
}

/** Lesson 10: Standing Wave Demonstration with Nodes & Antinodes. */
export function StandingWaveDemo() {
  const [n, setN] = useState(2);

  const W = 460;
  const H = 200;
  const PAD = { left: 28, right: 28, top: 24, bottom: 26 };
  const toX = (x: number) => PAD.left + x * (W - PAD.left - PAD.right);
  const toY = (y: number) => H / 2 - y * 62;

  const nodes = Array.from({ length: n + 1 }, (_, i) => i / n);

  return (
    <div className="paper my-8 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-surface px-5 py-3.5 sm:px-6">
        <div>
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-primary">
            Interactive · Standing Waves
          </p>
          <h3 className="mt-0.5 text-xl">Standing Wave Harmonics (Nodes &amp; Antinodes)</h3>
        </div>
        <div className="flex gap-1.5" role="group" aria-label="Harmonic number">
          {[1, 2, 3, 4].map((harmonic) => (
            <button
              key={harmonic}
              type="button"
              aria-pressed={n === harmonic}
              onClick={() => setN(harmonic)}
              className={cn(
                "rounded border px-2.5 py-1 font-mono text-xs transition-colors",
                n === harmonic
                  ? "border-primary bg-primary text-primary-foreground"
                  : "bg-card text-foreground/80 hover:border-primary/45",
              )}
            >
              n = {harmonic}
            </button>
          ))}
        </div>
      </div>

      <div className="p-5 sm:p-6">
        <div className="rounded-lg border bg-surface p-3 sm:p-4">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label={`Standing wave harmonic n=${n} with ${n + 1} nodes and ${n} antinodes`}
            className="w-full text-muted-foreground"
            fill="none"
          >
            <line
              x1={PAD.left}
              x2={W - PAD.right}
              y1={H / 2}
              y2={H / 2}
              stroke="currentColor"
              strokeOpacity={0.4}
            />
            <path
              d={plotPath((x) => Math.sin(n * Math.PI * x), 0, 1, toX, toY, 140)}
              style={{ stroke: "var(--primary)" }}
              strokeWidth={2.5}
            />
            <path
              d={plotPath((x) => -Math.sin(n * Math.PI * x), 0, 1, toX, toY, 140)}
              style={{ stroke: "var(--aqua)" }}
              strokeWidth={1.6}
              strokeDasharray="4 3"
            />
            {nodes.map((nx) => (
              <circle
                key={nx}
                cx={toX(nx)}
                cy={H / 2}
                r={4.5}
                style={{ fill: "var(--foreground)" }}
              />
            ))}
          </svg>
        </div>

        <p className="mt-3 font-mono text-xs text-muted-foreground">
          Harmonic n = {n}: <strong className="text-foreground">{n + 1} nodes</strong> (fixed zero
          points) and{" "}
          <strong className="text-primary">
            {n} antinode{n > 1 ? "s" : ""}
          </strong>{" "}
          (maximum oscillation).
        </p>
      </div>
    </div>
  );
}

/** Lesson 10: Constructive & Destructive Wave Interference Demonstration. */
export function WaveInterferenceDemo() {
  const [phaseDeg, setPhaseDeg] = useState(0);
  const phi = (phaseDeg * Math.PI) / 180;

  const W = 460;
  const H = 210;
  const PAD = { left: 28, right: 20, top: 20, bottom: 24 };
  const toX = (x: number) => PAD.left + (x / (4 * Math.PI)) * (W - PAD.left - PAD.right);
  const toY = (y: number) => H / 2 - y * 36;

  return (
    <div className="paper my-8 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-surface px-5 py-3.5 sm:px-6">
        <div>
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-primary">
            Interactive · Superposition
          </p>
          <h3 className="mt-0.5 text-xl">Constructive &amp; Destructive Interference</h3>
        </div>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setPhaseDeg(0)}
            className={cn(
              "rounded border px-2.5 py-1 font-mono text-xs",
              phaseDeg === 0
                ? "border-primary bg-primary text-primary-foreground"
                : "bg-card text-foreground/80",
            )}
          >
            In Phase (0°)
          </button>
          <button
            type="button"
            onClick={() => setPhaseDeg(180)}
            className={cn(
              "rounded border px-2.5 py-1 font-mono text-xs",
              phaseDeg === 180
                ? "border-primary bg-primary text-primary-foreground"
                : "bg-card text-foreground/80",
            )}
          >
            Out of Phase (180°)
          </button>
        </div>
      </div>

      <div className="p-5 sm:p-6">
        <div className="rounded-lg border bg-surface p-3 sm:p-4">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label={`Interference of two waves with phase difference ${phaseDeg} degrees`}
            className="w-full text-muted-foreground"
            fill="none"
          >
            <line
              x1={PAD.left}
              x2={W - PAD.right}
              y1={H / 2}
              y2={H / 2}
              stroke="currentColor"
              strokeOpacity={0.35}
            />
            <path
              d={plotPath((x) => Math.sin(x), 0, 4 * Math.PI, toX, toY, 120)}
              stroke="currentColor"
              strokeOpacity={0.4}
              strokeDasharray="3 3"
            />
            <path
              d={plotPath((x) => Math.sin(x + phi), 0, 4 * Math.PI, toX, toY, 120)}
              style={{ stroke: "var(--aqua)" }}
              strokeOpacity={0.75}
              strokeDasharray="4 3"
            />
            <path
              d={plotPath((x) => Math.sin(x) + Math.sin(x + phi), 0, 4 * Math.PI, toX, toY, 120)}
              style={{ stroke: "var(--primary)" }}
              strokeWidth={2.6}
            />
          </svg>
        </div>

        <div className="mt-4">
          <div className="flex justify-between text-xs font-mono">
            <label htmlFor="interf-phi">Phase difference Δφ</label>
            <span>
              {phaseDeg}° (
              {phaseDeg === 0
                ? "Constructive"
                : phaseDeg === 180
                  ? "Destructive cancellation"
                  : "Partial interference"}
              )
            </span>
          </div>
          <Slider
            id="interf-phi"
            aria-label="Phase difference in degrees"
            className="mt-2"
            min={0}
            max={180}
            step={15}
            value={[phaseDeg]}
            onValueChange={(v) => setPhaseDeg(v[0] ?? 0)}
          />
        </div>
      </div>
    </div>
  );
}

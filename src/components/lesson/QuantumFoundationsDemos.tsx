import { useState } from "react";

import { Tex } from "@/components/site/Tex";
import { Slider } from "@/components/ui/slider";
import { plotPath } from "@/lib/function-graph";
import { cn } from "@/lib/utils";

const H_PLANCK = 6.626e-34; // J·s
const H_EV_S = 4.136e-15; // eV·s
const HBAR_EV_S = 6.582e-16; // eV·s
const C_LIGHT = 2.998e8; // m/s
const M_ELECTRON = 9.109e-31; // kg

/** Lesson 1: Microscopic Scale Explorer. */
export function ScaleExplorerDemo() {
  const scales = [
    {
      label: "Everyday Apple",
      size: "~0.08 m (8 cm)",
      regime: "Classical Mechanics",
      detail:
        "Continuous trajectories; de Broglie wavelength is ~10⁻³⁴ m, completely unobservable.",
      barPct: 100,
    },
    {
      label: "Water Molecule (H₂O)",
      size: "~2.8 × 10⁻¹⁰ m (2.8 Å)",
      regime: "Quantum Chemistry",
      detail:
        "Bond lengths, dipole moment, and vibrations are governed by quantum electronic structure.",
      barPct: 58,
    },
    {
      label: "Hydrogen Atom",
      size: "~1.06 × 10⁻¹⁰ m (2a₀)",
      regime: "Quantum Mechanics",
      detail: "Electron occupies a quantized 1s probability cloud rather than a classical orbit.",
      barPct: 44,
    },
    {
      label: "Atomic Nucleus",
      size: "~10⁻¹⁵ m (1 fm)",
      regime: "Nuclear / Quantum",
      detail:
        "Protons and neutrons bound in a femtometer-scale core 100,000× smaller than the atom.",
      barPct: 22,
    },
  ];
  const [idx, setIdx] = useState(2);
  const current = scales[idx] ?? scales[0]!;

  return (
    <div className="paper my-8 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-surface px-5 py-3.5 sm:px-6">
        <div>
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-primary">
            Interactive · Physical Scales
          </p>
          <h3 className="mt-0.5 text-xl">From Everyday Objects to Atoms</h3>
        </div>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Select physical scale">
          {scales.map((item, i) => (
            <button
              key={item.label}
              type="button"
              aria-pressed={idx === i}
              onClick={() => setIdx(i)}
              className={cn(
                "rounded border px-2.5 py-1 font-mono text-xs transition-colors",
                idx === i
                  ? "border-primary bg-primary text-primary-foreground"
                  : "bg-card text-foreground/80 hover:border-primary/45",
              )}
            >
              {item.label.split(" ")[0]}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4 p-5 sm:p-6">
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded border bg-surface p-3.5">
            <span className="block font-mono text-[0.6rem] uppercase tracking-[0.14em] text-muted-foreground">
              Object
            </span>
            <span className="mt-1 block font-serif text-lg">{current.label}</span>
          </div>
          <div className="rounded border bg-surface p-3.5">
            <span className="block font-mono text-[0.6rem] uppercase tracking-[0.14em] text-muted-foreground">
              Typical Size
            </span>
            <span className="mt-1 block font-mono text-sm font-medium text-primary">
              {current.size}
            </span>
          </div>
          <div className="rounded border bg-surface p-3.5">
            <span className="block font-mono text-[0.6rem] uppercase tracking-[0.14em] text-muted-foreground">
              Governing Physics
            </span>
            <span className="mt-1 block font-mono text-sm font-medium text-aqua">
              {current.regime}
            </span>
          </div>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-surface">
          <div
            className="h-full bg-primary transition-all"
            style={{ width: `${current.barPct}%` }}
          />
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">{current.detail}</p>
      </div>
    </div>
  );
}

/** Lesson 1: Interactive Historical Timeline of Quantum Theory. */
export function QuantumTimelineDemo() {
  const events = [
    {
      year: "1900",
      scientist: "Max Planck",
      milestone: "Energy Quanta in Blackbody Radiation",
      summary:
        "Proposed oscillators emit and absorb energy in discrete packets E = nhf, resolving the ultraviolet catastrophe.",
    },
    {
      year: "1905",
      scientist: "Albert Einstein",
      milestone: "Light Quanta & Photoelectric Effect",
      summary: "Explained electron emission using light packets (photons) with energy E = hf.",
    },
    {
      year: "1913",
      scientist: "Niels Bohr",
      milestone: "Quantized Atomic Energy Levels",
      summary:
        "Explained discrete hydrogen line spectra by restricting atomic electrons to quantized energy states.",
    },
    {
      year: "1924",
      scientist: "Louis de Broglie",
      milestone: "Matter Waves",
      summary:
        "Proposed that moving particles possess wavelength λ = h / p, later confirmed by electron diffraction.",
    },
    {
      year: "1925–1926",
      scientist: "Heisenberg & Schrödinger",
      milestone: "Modern Quantum Mechanics",
      summary:
        "Formulated matrix mechanics, wave mechanics (Ĥψ = Eψ), and the uncertainty principle.",
    },
  ];
  const [selected, setSelected] = useState(0);
  const item = events[selected] ?? events[0]!;

  return (
    <div className="paper my-8 overflow-hidden">
      <div className="border-b bg-surface px-5 py-3.5 sm:px-6">
        <p className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-primary">
          Interactive · Historical Development
        </p>
        <h3 className="mt-0.5 text-xl">Key Milestones in Quantum Theory</h3>
      </div>
      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Historical year">
          {events.map((ev, i) => (
            <button
              key={ev.year}
              type="button"
              aria-pressed={selected === i}
              onClick={() => setSelected(i)}
              className={cn(
                "rounded-md border px-3 py-1.5 font-mono text-xs transition-colors",
                selected === i
                  ? "border-primary bg-primary text-primary-foreground"
                  : "bg-surface text-foreground/85 hover:border-primary/45",
              )}
            >
              {ev.year}
            </button>
          ))}
        </div>
        <div className="mt-5 rounded-lg border bg-surface/65 p-5">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-primary">
            {item.year} · {item.scientist}
          </p>
          <h4 className="mt-1.5 font-serif text-xl">{item.milestone}</h4>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.summary}</p>
        </div>
      </div>
    </div>
  );
}

/** Lesson 2: Classical Continuous vs Quantum Discrete & Probabilistic View. */
export function ClassicalVsQuantumDemo() {
  const [mode, setMode] = useState<"classical" | "quantum">("quantum");

  return (
    <div className="paper my-8 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b bg-surface px-5 py-3.5 sm:px-6">
        <div>
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-primary">
            Interactive · Paradigm Comparison
          </p>
          <h3 className="mt-0.5 text-xl">Classical vs. Quantum Predictions</h3>
        </div>
        <div className="flex gap-1.5">
          <button
            type="button"
            aria-pressed={mode === "classical"}
            onClick={() => setMode("classical")}
            className={cn(
              "rounded border px-3 py-1 font-mono text-xs",
              mode === "classical"
                ? "border-primary bg-primary text-primary-foreground"
                : "bg-card text-foreground/80",
            )}
          >
            Classical
          </button>
          <button
            type="button"
            aria-pressed={mode === "quantum"}
            onClick={() => setMode("quantum")}
            className={cn(
              "rounded border px-3 py-1 font-mono text-xs",
              mode === "quantum"
                ? "border-primary bg-primary text-primary-foreground"
                : "bg-card text-foreground/80",
            )}
          >
            Quantum
          </button>
        </div>
      </div>

      <div className="grid gap-6 p-5 sm:grid-cols-2 sm:p-6">
        <div className="rounded-lg border bg-surface p-4">
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-muted-foreground">
            Energy Spectrum
          </p>
          <svg viewBox="0 0 200 130" className="mt-2 w-full text-muted-foreground" fill="none">
            <line x1={30} y1={15} x2={30} y2={115} stroke="currentColor" />
            <text x={20} y={24} fontSize={10} className="font-serif italic" fill="currentColor">
              E
            </text>
            {mode === "classical" ? (
              <>
                <rect x={55} y={22} width={95} height={85} rx={4} fill="url(#qc-cloud)" />
                <text
                  x={102}
                  y={68}
                  textAnchor="middle"
                  fontSize={10}
                  className="font-mono"
                  fill="currentColor"
                >
                  Continuous
                </text>
              </>
            ) : (
              [100, 80, 52, 24].map((y, idx) => (
                <g key={y}>
                  <line
                    x1={55}
                    x2={150}
                    y1={y}
                    y2={y}
                    style={{ stroke: "var(--primary)" }}
                    strokeWidth={2.5}
                  />
                  <text x={160} y={y + 3} fontSize={9} className="font-mono" fill="currentColor">
                    E{idx + 1}
                  </text>
                </g>
              ))
            )}
          </svg>
        </div>

        <div className="flex flex-col justify-center space-y-3 text-sm">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-primary">
            {mode === "classical" ? "Deterministic & Continuous" : "Probabilistic & Quantized"}
          </p>
          <p className="leading-relaxed text-muted-foreground">
            {mode === "classical"
              ? "In classical mechanics, a particle follows a single exact trajectory (x(t), p(t)) and can hold any continuous energy."
              : "In quantum mechanics, bound states have discrete allowed energies Eₙ and measurements follow precise probability distributions |ψ(x)|²."}
          </p>
        </div>
      </div>
    </div>
  );
}

/** Lesson 3: Conceptual Double-Slit Experiment Visualization. */
export function DoubleSlitDemo() {
  const [slitMode, setSlitMode] = useState<"both" | "single" | "measured">("both");

  const W = 460;
  const H = 200;
  const intensity = (y: number) => {
    const env = Math.exp(-(((y - 100) / 58) ** 2));
    if (slitMode === "both") {
      return env * Math.cos((y - 100) * 0.17) ** 2;
    }
    return env * 0.65;
  };
  const curve = plotPath(
    intensity,
    18,
    182,
    (y) => 310 + intensity(y) * 115,
    (y) => y,
    130,
  );

  return (
    <div className="paper my-8 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-surface px-5 py-3.5 sm:px-6">
        <div>
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-primary">
            Interactive · Conceptual Model
          </p>
          <h3 className="mt-0.5 text-xl">Double-Slit Interference Explorer</h3>
        </div>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Slit configuration">
          {(
            [
              ["both", "Both Slits Open"],
              ["single", "Single Slit"],
              ["measured", "Which-Path Measured"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              aria-pressed={slitMode === key}
              onClick={() => setSlitMode(key)}
              className={cn(
                "rounded border px-2.5 py-1 font-mono text-xs",
                slitMode === key
                  ? "border-primary bg-primary text-primary-foreground"
                  : "bg-card text-foreground/80",
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-5 sm:p-6">
        <div className="rounded-lg border bg-surface p-3 sm:p-4">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label={`Double-slit screen pattern in ${slitMode} mode`}
            className="w-full text-muted-foreground"
            fill="none"
          >
            {/* Barrier */}
            <line
              x1={120}
              y1={20}
              x2={120}
              y2={68}
              style={{ stroke: "var(--foreground)" }}
              strokeWidth={3}
            />
            <line
              x1={120}
              y1={84}
              x2={120}
              y2={116}
              style={{ stroke: "var(--foreground)" }}
              strokeWidth={3}
            />
            <line
              x1={120}
              y1={slitMode === "single" ? 116 : 132}
              x2={120}
              y2={180}
              style={{ stroke: "var(--foreground)" }}
              strokeWidth={3}
            />
            {/* Waves */}
            {[28, 56, 84, 112].map((r) => (
              <g key={r}>
                <path
                  d={`M120 ${76 - r} A${r} ${r} 0 0 1 120 ${76 + r}`}
                  style={{ stroke: "var(--primary)" }}
                  strokeOpacity={0.35}
                />
                {slitMode !== "single" && (
                  <path
                    d={`M120 ${124 - r} A${r} ${r} 0 0 1 120 ${124 + r}`}
                    style={{ stroke: "var(--aqua)" }}
                    strokeOpacity={0.35}
                  />
                )}
              </g>
            ))}
            {/* Screen & Intensity */}
            <line x1={310} y1={18} x2={310} y2={182} style={{ stroke: "var(--foreground)" }} />
            <path
              d={`${curve}L310 182L310 18Z`}
              style={{ fill: "var(--aqua)", stroke: "var(--primary)" }}
              fillOpacity={0.28}
              strokeWidth={2}
            />
          </svg>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
          {slitMode === "both"
            ? "With both slits open and no which-path measurement, probability amplitudes interfere constructively and destructively—producing bright and dark fringes."
            : "Without two-path coherence (single slit or which-path detection), the interference fringes vanish into a smooth single-hump distribution."}
        </p>
      </div>
    </div>
  );
}

/** Lesson 4: Photoelectric Effect Simulator (E = hf, Kmax = hf - phi). */
export function PhotoelectricSimDemo() {
  const [freq14, setFreq14] = useState(8.0); // × 10^14 Hz
  const [intensity, setIntensity] = useState(60); // %
  const [phiEv, setPhiEv] = useState(2.3); // eV (e.g. Potassium ~2.3 eV)

  const photonEv = H_EV_S * freq14 * 1e14;
  const kMax = Math.max(0, photonEv - phiEv);
  const emitted = photonEv >= phiEv;
  const threshold14 = phiEv / (H_EV_S * 1e14);

  return (
    <div className="paper my-8 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-surface px-5 py-3.5 sm:px-6">
        <div>
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-primary">
            Interactive · Photoelectric Effect
          </p>
          <h3 className="mt-0.5 text-xl">Photon Energy &amp; Electron Emission</h3>
        </div>
        <div className="rounded-md border bg-card px-3 py-1 text-sm">
          <Tex>{"K_{\\max} = hf - \\phi"}</Tex>
        </div>
      </div>

      <div className="space-y-4 p-5 sm:p-6">
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <div className="flex justify-between text-xs font-mono">
              <label htmlFor="pe-freq">Frequency f (×10¹⁴ Hz)</label>
              <span>{freq14.toFixed(1)}</span>
            </div>
            <Slider
              id="pe-freq"
              aria-label="Light frequency"
              className="mt-2"
              min={3}
              max={15}
              step={0.5}
              value={[freq14]}
              onValueChange={(v) => setFreq14(v[0] ?? 8)}
            />
          </div>
          <div>
            <div className="flex justify-between text-xs font-mono">
              <label htmlFor="pe-int">Intensity</label>
              <span>{intensity}%</span>
            </div>
            <Slider
              id="pe-int"
              aria-label="Light intensity"
              className="mt-2"
              min={10}
              max={100}
              step={10}
              value={[intensity]}
              onValueChange={(v) => setIntensity(v[0] ?? 50)}
            />
          </div>
          <div>
            <div className="flex justify-between text-xs font-mono">
              <label htmlFor="pe-phi">Work function φ (eV)</label>
              <span>{phiEv.toFixed(1)} eV</span>
            </div>
            <Slider
              id="pe-phi"
              aria-label="Metal work function"
              className="mt-2"
              min={1.8}
              max={4.5}
              step={0.1}
              value={[phiEv]}
              onValueChange={(v) => setPhiEv(v[0] ?? 2.3)}
            />
          </div>
        </div>

        <output
          data-testid="photoelectric-output"
          aria-live="polite"
          className="grid grid-cols-2 divide-x divide-y rounded-md border bg-surface text-center font-mono text-xs tabular-nums sm:grid-cols-4 sm:divide-y-0 sm:text-sm"
        >
          <div className="px-2 py-2.5">
            <span className="block text-[0.58rem] uppercase text-muted-foreground">
              Photon E = hf
            </span>
            <span className="mt-0.5 block font-medium text-primary">{photonEv.toFixed(2)} eV</span>
          </div>
          <div className="px-2 py-2.5">
            <span className="block text-[0.58rem] uppercase text-muted-foreground">
              Threshold f₀
            </span>
            <span className="mt-0.5 block font-medium">{threshold14.toFixed(2)}×10¹⁴ Hz</span>
          </div>
          <div className="px-2 py-2.5">
            <span className="block text-[0.58rem] uppercase text-muted-foreground">Max Kₘₐₓ</span>
            <span className="mt-0.5 block font-medium text-aqua">{kMax.toFixed(2)} eV</span>
          </div>
          <div className="px-2 py-2.5">
            <span className="block text-[0.58rem] uppercase text-muted-foreground">Emission</span>
            <span className="mt-0.5 block font-medium">
              {emitted ? `Yes (~${Math.round(intensity / 10)} e⁻/unit)` : "No emission"}
            </span>
          </div>
        </output>
      </div>
    </div>
  );
}

/** Lesson 5: de Broglie Wavelength Calculator (λ = h / mv). */
export function DeBroglieCalculatorDemo() {
  const [speedExp, setSpeedExp] = useState(6); // 10^6 m/s for electron
  const [particle, setParticle] = useState<"electron" | "proton" | "baseball">("electron");

  const mass = particle === "electron" ? M_ELECTRON : particle === "proton" ? 1.673e-27 : 0.145;
  const speed = particle === "baseball" ? 30 : 10 ** speedExp;
  const momentum = mass * speed;
  const lambda = H_PLANCK / momentum;

  return (
    <div className="paper my-8 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-surface px-5 py-3.5 sm:px-6">
        <div>
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-primary">
            Interactive · Matter Waves
          </p>
          <h3 className="mt-0.5 text-xl">de Broglie Wavelength Calculator</h3>
        </div>
        <div className="flex gap-1.5">
          {(["electron", "proton", "baseball"] as const).map((p) => (
            <button
              key={p}
              type="button"
              aria-pressed={particle === p}
              onClick={() => setParticle(p)}
              className={cn(
                "rounded border px-2.5 py-1 font-mono text-xs capitalize",
                particle === p
                  ? "border-primary bg-primary text-primary-foreground"
                  : "bg-card text-foreground/80",
              )}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4 p-5 sm:p-6">
        {particle !== "baseball" && (
          <div>
            <div className="flex justify-between text-xs font-mono">
              <label htmlFor="db-speed">Particle speed (10^{speedExp} m/s)</label>
              <span>{speed.toExponential(1)} m/s</span>
            </div>
            <Slider
              id="db-speed"
              aria-label="Particle speed exponent"
              className="mt-2"
              min={4}
              max={7}
              step={0.5}
              value={[speedExp]}
              onValueChange={(v) => setSpeedExp(v[0] ?? 6)}
            />
          </div>
        )}

        <output
          data-testid="debroglie-output"
          aria-live="polite"
          className="grid grid-cols-3 divide-x rounded-md border bg-surface text-center font-mono text-xs tabular-nums sm:text-sm"
        >
          <div className="px-2 py-2.5">
            <span className="block text-[0.58rem] uppercase text-muted-foreground">Mass m</span>
            <span className="mt-0.5 block font-medium">{mass.toExponential(2)} kg</span>
          </div>
          <div className="px-2 py-2.5">
            <span className="block text-[0.58rem] uppercase text-muted-foreground">Momentum p</span>
            <span className="mt-0.5 block font-medium text-aqua">{momentum.toExponential(2)}</span>
          </div>
          <div className="px-2 py-2.5">
            <span className="block text-[0.58rem] uppercase text-muted-foreground">λ = h / p</span>
            <span className="mt-0.5 block font-medium text-primary">
              {lambda.toExponential(2)} m
            </span>
          </div>
        </output>
      </div>
    </div>
  );
}

/** Lesson 6: Wave Packet & Uncertainty Principle Explorer (Δx Δp ≥ ħ/2). */
export function WavePacketUncertaintyDemo() {
  const [sigmaX, setSigmaX] = useState(1.0); // nm
  const minDeltaP = HBAR_EV_S / (2 * sigmaX * 1e-9); // in eV·s/m

  const W = 460;
  const H = 190;
  const toX = (x: number) => 30 + ((x + 4) / 8) * 400;
  const toY = (y: number) => 105 - y * 68;
  const psi = (x: number) => Math.exp(-((x / sigmaX) ** 2) / 2) * Math.cos(8 * x);

  return (
    <div className="paper my-8 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-surface px-5 py-3.5 sm:px-6">
        <div>
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-primary">
            Interactive · Uncertainty Relation
          </p>
          <h3 className="mt-0.5 text-xl">Wave Packet Width vs. Momentum Spread</h3>
        </div>
        <div className="rounded-md border bg-card px-3 py-1 text-xs">
          <Tex>{"\\Delta x\\,\\Delta p \\ge \\dfrac{\\hbar}{2}"}</Tex>
        </div>
      </div>

      <div className="space-y-4 p-5 sm:p-6">
        <div className="rounded-lg border bg-surface p-3">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full text-muted-foreground" fill="none">
            <line x1={30} x2={430} y1={105} y2={105} stroke="currentColor" strokeOpacity={0.45} />
            <path
              d={plotPath(psi, -4, 4, toX, toY, 180)}
              style={{ stroke: "var(--primary)" }}
              strokeWidth={2.2}
            />
          </svg>
        </div>

        <div>
          <div className="flex justify-between text-xs font-mono">
            <label htmlFor="wp-dx">Position spread Δx (nm)</label>
            <span>{sigmaX.toFixed(2)} nm</span>
          </div>
          <Slider
            id="wp-dx"
            aria-label="Wave packet spatial width"
            className="mt-2"
            min={0.2}
            max={2.5}
            step={0.1}
            value={[sigmaX]}
            onValueChange={(v) => setSigmaX(v[0] ?? 1)}
          />
        </div>

        <output
          data-testid="uncertainty-output"
          aria-live="polite"
          className="grid grid-cols-2 divide-x rounded-md border bg-surface text-center font-mono text-xs tabular-nums sm:text-sm"
        >
          <div className="px-2 py-2.5">
            <span className="block text-[0.58rem] uppercase text-muted-foreground">Δx</span>
            <span className="mt-0.5 block font-medium text-primary">{sigmaX.toFixed(2)} nm</span>
          </div>
          <div className="px-2 py-2.5">
            <span className="block text-[0.58rem] uppercase text-muted-foreground">
              Minimum Δp ≥ ħ / (2Δx)
            </span>
            <span className="mt-0.5 block font-medium text-aqua">
              {minDeltaP.toExponential(2)} eV·s/m
            </span>
          </div>
        </output>
      </div>
    </div>
  );
}

/** Lesson 7: Quantized Atomic Energy Levels & Photon Transitions. */
export function EnergyLevelsDemo() {
  const levels = [
    { n: 1, energyEv: -13.6 },
    { n: 2, energyEv: -3.4 },
    { n: 3, energyEv: -1.51 },
    { n: 4, energyEv: -0.85 },
  ];
  const [initialN, setInitialN] = useState(3);
  const [finalN, setFinalN] = useState(2);

  const eInit = levels[initialN - 1]!.energyEv;
  const eFinal = levels[finalN - 1]!.energyEv;
  const deltaE = Math.abs(eFinal - eInit);
  const kind = finalN < initialN ? "Emission" : finalN > initialN ? "Absorption" : "No transition";
  const freq = deltaE > 0 ? deltaE / H_EV_S : 0;
  const lambdaNm = freq > 0 ? (C_LIGHT / freq) * 1e9 : 0;

  return (
    <div className="paper my-8 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-surface px-5 py-3.5 sm:px-6">
        <div>
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-primary">
            Interactive · Hydrogen Energy Levels
          </p>
          <h3 className="mt-0.5 text-xl">Atomic Transitions &amp; Photon Energy</h3>
        </div>
        <div className="rounded-md border bg-card px-3 py-1 text-sm">
          <Tex>{"\\Delta E = hf"}</Tex>
        </div>
      </div>

      <div className="space-y-4 p-5 sm:p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <p className="font-mono text-xs uppercase text-muted-foreground">Initial level</p>
            <div className="mt-2 flex gap-1.5">
              {[1, 2, 3, 4].map((n) => (
                <button
                  key={`init-${n}`}
                  type="button"
                  aria-pressed={initialN === n}
                  onClick={() => setInitialN(n)}
                  className={cn(
                    "rounded border px-3 py-1 font-mono text-xs",
                    initialN === n
                      ? "border-primary bg-primary text-primary-foreground"
                      : "bg-card text-foreground/80",
                  )}
                >
                  n = {n}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="font-mono text-xs uppercase text-muted-foreground">Final level</p>
            <div className="mt-2 flex gap-1.5">
              {[1, 2, 3, 4].map((n) => (
                <button
                  key={`fin-${n}`}
                  type="button"
                  aria-pressed={finalN === n}
                  onClick={() => setFinalN(n)}
                  className={cn(
                    "rounded border px-3 py-1 font-mono text-xs",
                    finalN === n
                      ? "border-aqua bg-aqua text-primary-foreground"
                      : "bg-card text-foreground/80",
                  )}
                >
                  n = {n}
                </button>
              ))}
            </div>
          </div>
        </div>

        <output
          data-testid="energy-levels-output"
          aria-live="polite"
          className="grid grid-cols-3 divide-x rounded-md border bg-surface text-center font-mono text-xs tabular-nums sm:text-sm"
        >
          <div className="px-2 py-2.5">
            <span className="block text-[0.58rem] uppercase text-muted-foreground">Process</span>
            <span className="mt-0.5 block font-medium text-primary">{kind}</span>
          </div>
          <div className="px-2 py-2.5">
            <span className="block text-[0.58rem] uppercase text-muted-foreground">ΔE</span>
            <span className="mt-0.5 block font-medium">{deltaE.toFixed(2)} eV</span>
          </div>
          <div className="px-2 py-2.5">
            <span className="block text-[0.58rem] uppercase text-muted-foreground">
              Wavelength λ
            </span>
            <span className="mt-0.5 block font-medium text-aqua">
              {lambdaNm > 0 ? `${lambdaNm.toFixed(0)} nm` : "—"}
            </span>
          </div>
        </output>
      </div>
    </div>
  );
}

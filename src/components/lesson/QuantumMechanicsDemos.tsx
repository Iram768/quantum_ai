import { useState } from "react";

import { Tex } from "@/components/site/Tex";
import { Slider } from "@/components/ui/slider";
import { plotPath } from "@/lib/function-graph";
import { cn } from "@/lib/utils";

/** Lesson 8: Wavefunction ψ(x) vs Probability Density |ψ(x)|² + Superposition. */
export function WavefunctionSuperpositionDemo() {
  const [mode, setMode] = useState<"n1" | "n2" | "super">("n2");

  const psi = (x: number) => {
    const p1 = Math.SQRT2 * Math.sin(Math.PI * x);
    const p2 = Math.SQRT2 * Math.sin(2 * Math.PI * x);
    if (mode === "n1") return p1;
    if (mode === "n2") return p2;
    return (p1 + p2) / Math.SQRT2;
  };
  const prob = (x: number) => psi(x) ** 2;

  const W = 460;
  const H = 220;
  const toX = (x: number) => 34 + x * 392;
  const toY = (y: number) => 112 - y * 36;

  return (
    <div className="paper my-8 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-surface px-5 py-3.5 sm:px-6">
        <div>
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-primary">
            Interactive · Wavefunctions
          </p>
          <h3 className="mt-0.5 text-xl">Wavefunction ψ(x) vs. |ψ(x)|²</h3>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              ["n1", "State n = 1"],
              ["n2", "State n = 2"],
              ["super", "Superposition (ψ₁ + ψ₂)/√2"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              aria-pressed={mode === key}
              onClick={() => setMode(key)}
              className={cn(
                "rounded border px-2.5 py-1 font-mono text-xs",
                mode === key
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
        <div className="rounded-lg border bg-surface p-3">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full text-muted-foreground" fill="none">
            <line x1={34} x2={426} y1={112} y2={112} stroke="currentColor" strokeOpacity={0.5} />
            <path
              d={plotPath(psi, 0, 1, toX, toY, 140)}
              style={{ stroke: "var(--primary)" }}
              strokeWidth={2.4}
            />
            <path
              d={plotPath(prob, 0, 1, toX, toY, 140)}
              style={{ stroke: "var(--aqua)" }}
              strokeWidth={2}
              strokeDasharray="5 3"
            />
          </svg>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
          Solid blue: <Tex>{"\\psi(x)"}</Tex> (can be positive or negative). Dashed cyan:{" "}
          <Tex>{"|\\psi(x)|^{2}"}</Tex> (probability density, always non-negative).
        </p>
      </div>
    </div>
  );
}

/** Lesson 10: Particle in a 1D Box (Schrödinger Equation). */
export function SchrodingerWellDemo() {
  const [n, setN] = useState(2);
  const [lengthNm, setLengthNm] = useState(1.0);

  // E_n = n² h² / (8 m_e L²), converted to eV
  const L = lengthNm * 1e-9;
  const energyEv = (n * n * 6.626e-34 ** 2) / (8 * 9.109e-31 * L * L * 1.602e-19);

  const W = 460;
  const H = 200;
  const toX = (x: number) => 40 + x * 380;
  const toY = (y: number) => 110 - y * 48;

  return (
    <div className="paper my-8 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-surface px-5 py-3.5 sm:px-6">
        <div>
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-primary">
            Interactive · 1D Infinite Potential Well
          </p>
          <h3 className="mt-0.5 text-xl">Schrödinger Equation Solutions</h3>
        </div>
        <div className="flex gap-1.5">
          {[1, 2, 3, 4].map((state) => (
            <button
              key={state}
              type="button"
              aria-pressed={n === state}
              onClick={() => setN(state)}
              className={cn(
                "rounded border px-2.5 py-1 font-mono text-xs",
                n === state
                  ? "border-primary bg-primary text-primary-foreground"
                  : "bg-card text-foreground/80",
              )}
            >
              n = {state}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4 p-5 sm:p-6">
        <div className="rounded-lg border bg-surface p-3">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full text-muted-foreground" fill="none">
            <line
              x1={40}
              y1={20}
              x2={40}
              y2={175}
              style={{ stroke: "var(--foreground)" }}
              strokeWidth={2}
            />
            <line
              x1={420}
              y1={20}
              x2={420}
              y2={175}
              style={{ stroke: "var(--foreground)" }}
              strokeWidth={2}
            />
            <line x1={40} y1={110} x2={420} y2={110} stroke="currentColor" strokeOpacity={0.4} />
            <path
              d={plotPath((x) => Math.sin(n * Math.PI * x), 0, 1, toX, toY, 140)}
              style={{ stroke: "var(--primary)" }}
              strokeWidth={2.4}
            />
            <path
              d={plotPath((x) => Math.sin(n * Math.PI * x) ** 2, 0, 1, toX, toY, 140)}
              style={{ stroke: "var(--aqua)" }}
              strokeWidth={2}
              strokeDasharray="4 3"
            />
          </svg>
        </div>

        <div>
          <div className="flex justify-between text-xs font-mono">
            <label htmlFor="well-L">Box width L (nm)</label>
            <span>{lengthNm.toFixed(1)} nm</span>
          </div>
          <Slider
            id="well-L"
            aria-label="Potential well width L"
            className="mt-2"
            min={0.5}
            max={2.0}
            step={0.1}
            value={[lengthNm]}
            onValueChange={(v) => setLengthNm(v[0] ?? 1)}
          />
        </div>

        <output
          data-testid="well-output"
          aria-live="polite"
          className="grid grid-cols-3 divide-x rounded-md border bg-surface text-center font-mono text-xs tabular-nums sm:text-sm"
        >
          <div className="px-2 py-2.5">
            <span className="block text-[0.58rem] uppercase text-muted-foreground">State</span>
            <span className="mt-0.5 block font-medium">n = {n}</span>
          </div>
          <div className="px-2 py-2.5">
            <span className="block text-[0.58rem] uppercase text-muted-foreground">Nodes</span>
            <span className="mt-0.5 block font-medium text-aqua">{n - 1} interior</span>
          </div>
          <div className="px-2 py-2.5">
            <span className="block text-[0.58rem] uppercase text-muted-foreground">Energy Eₙ</span>
            <span className="mt-0.5 block font-medium text-primary">{energyEv.toFixed(2)} eV</span>
          </div>
        </output>
      </div>
    </div>
  );
}

/** Lesson 11: Stationary vs Non-Stationary Time Evolution. */
export function TimeEvolutionDemo() {
  const [t, setT] = useState(0);
  const [stateType, setStateType] = useState<"stationary" | "superposition">("superposition");

  const prob = (x: number) => {
    const p1 = Math.SQRT2 * Math.sin(Math.PI * x);
    if (stateType === "stationary") return p1 * p1;
    const p2 = Math.SQRT2 * Math.sin(2 * Math.PI * x);
    // | (p1 e^{-iE1 t} + p2 e^{-iE2 t}) / sqrt(2) |^2 = 0.5 * (p1^2 + p2^2 + 2 p1 p2 cos(dE t))
    return 0.5 * (p1 * p1 + p2 * p2 + 2 * p1 * p2 * Math.cos(t));
  };

  const W = 460;
  const H = 190;
  const toX = (x: number) => 36 + x * 388;
  const toY = (y: number) => 162 - y * 36;

  return (
    <div className="paper my-8 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-surface px-5 py-3.5 sm:px-6">
        <div>
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-primary">
            Interactive · Time Evolution
          </p>
          <h3 className="mt-0.5 text-xl">Stationary vs. Superposition States</h3>
        </div>
        <div className="flex gap-1.5">
          <button
            type="button"
            aria-pressed={stateType === "stationary"}
            onClick={() => setStateType("stationary")}
            className={cn(
              "rounded border px-2.5 py-1 font-mono text-xs",
              stateType === "stationary"
                ? "border-primary bg-primary text-primary-foreground"
                : "bg-card text-foreground/80",
            )}
          >
            Single Eigenstate
          </button>
          <button
            type="button"
            aria-pressed={stateType === "superposition"}
            onClick={() => setStateType("superposition")}
            className={cn(
              "rounded border px-2.5 py-1 font-mono text-xs",
              stateType === "superposition"
                ? "border-primary bg-primary text-primary-foreground"
                : "bg-card text-foreground/80",
            )}
          >
            Two-State Superposition
          </button>
        </div>
      </div>

      <div className="space-y-4 p-5 sm:p-6">
        <div className="rounded-lg border bg-surface p-3">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full text-muted-foreground" fill="none">
            <line x1={36} x2={424} y1={162} y2={162} stroke="currentColor" />
            <path
              d={plotPath(prob, 0, 1, toX, toY, 140)}
              style={{ stroke: "var(--primary)" }}
              strokeWidth={2.5}
            />
          </svg>
        </div>

        <div>
          <div className="flex justify-between text-xs font-mono">
            <label htmlFor="time-phase">Relative phase ΔE·t / ħ (rad)</label>
            <span>{t.toFixed(2)} rad</span>
          </div>
          <Slider
            id="time-phase"
            aria-label="Time evolution phase"
            className="mt-2"
            min={0}
            max={6.28}
            step={0.314}
            value={[t]}
            onValueChange={(v) => setT(v[0] ?? 0)}
          />
        </div>
      </div>
    </div>
  );
}

/** Lesson 12: Quantum Operator Action Explorer. */
export function OperatorActionLab() {
  const [op, setOp] = useState<"deriv" | "pos" | "momentum">("momentum");
  const [fnChoice, setFnChoice] = useState<"poly" | "plane">("plane");

  const outcome =
    op === "pos"
      ? fnChoice === "poly"
        ? { res: "x \\cdot (x^{2}) = x^{3}", eigen: "Not an eigenfunction" }
        : { res: "x \\cdot e^{ikx}", eigen: "Not an eigenfunction" }
      : op === "deriv"
        ? fnChoice === "poly"
          ? { res: "\\dfrac{d}{dx}(x^{2}) = 2x", eigen: "Not an eigenfunction" }
          : { res: "\\dfrac{d}{dx}(e^{ikx}) = ik\\,e^{ikx}", eigen: "Eigenfunction (λ = ik)" }
        : fnChoice === "poly"
          ? { res: "-i\\hbar \\dfrac{d}{dx}(x^{2}) = -2i\\hbar x", eigen: "Not an eigenfunction" }
          : {
              res: "-i\\hbar \\dfrac{d}{dx}(e^{ikx}) = (\\hbar k)\\,e^{ikx}",
              eigen: "Eigenfunction! (p = ħk)",
            };

  return (
    <div className="paper my-8 overflow-hidden">
      <div className="border-b bg-surface px-5 py-3.5 sm:px-6">
        <p className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-primary">
          Interactive · Quantum Operators
        </p>
        <h3 className="mt-0.5 text-xl">Apply Operators to Functions</h3>
      </div>

      <div className="space-y-4 p-5 sm:p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <p className="font-mono text-xs uppercase text-muted-foreground">Select Operator</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {(
                [
                  ["pos", "Position x̂"],
                  ["deriv", "Derivative d/dx"],
                  ["momentum", "Momentum p̂ₓ"],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={op === key}
                  onClick={() => setOp(key)}
                  className={cn(
                    "rounded border px-2.5 py-1 font-mono text-xs",
                    op === key
                      ? "border-primary bg-primary text-primary-foreground"
                      : "bg-card text-foreground/80",
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="font-mono text-xs uppercase text-muted-foreground">Select Function</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <button
                type="button"
                aria-pressed={fnChoice === "poly"}
                onClick={() => setFnChoice("poly")}
                className={cn(
                  "rounded border px-2.5 py-1 font-mono text-xs",
                  fnChoice === "poly"
                    ? "border-aqua bg-aqua text-primary-foreground"
                    : "bg-card text-foreground/80",
                )}
              >
                f(x) = x²
              </button>
              <button
                type="button"
                aria-pressed={fnChoice === "plane"}
                onClick={() => setFnChoice("plane")}
                className={cn(
                  "rounded border px-2.5 py-1 font-mono text-xs",
                  fnChoice === "plane"
                    ? "border-aqua bg-aqua text-primary-foreground"
                    : "bg-card text-foreground/80",
                )}
              >
                ψ(x) = e^(ikx)
              </button>
            </div>
          </div>
        </div>

        <output
          data-testid="operator-output"
          aria-live="polite"
          className="block rounded-lg border bg-surface p-4 text-center"
        >
          <div className="text-base sm:text-lg">
            <Tex block>{outcome.res}</Tex>
          </div>
          <p className="mt-2 font-mono text-xs text-primary">{outcome.eigen}</p>
        </output>
      </div>
    </div>
  );
}

/** Lesson 13: Eigenfunction Tester & Particle-in-a-Box Spectrum. */
export function EigenstateBoxDemo() {
  const [candidate, setCandidate] = useState<"sin" | "exp" | "quad">("sin");

  const info =
    candidate === "sin"
      ? {
          tex: "-\\dfrac{\\hbar^{2}}{2m}\\dfrac{d^{2}}{dx^{2}}\\sin(kx) = \\left(\\dfrac{\\hbar^{2}k^{2}}{2m}\\right)\\sin(kx)",
          status: "Eigenfunction of kinetic energy! Constant eigenvalue E = ħ²k² / 2m.",
        }
      : candidate === "exp"
        ? {
            tex: "-\\dfrac{\\hbar^{2}}{2m}\\dfrac{d^{2}}{dx^{2}}(e^{3x}) = -\\dfrac{9\\hbar^{2}}{2m}e^{3x}",
            status: "Eigenfunction of d²/dx² (though unbounded unless restricted).",
          }
        : {
            tex: "-\\dfrac{\\hbar^{2}}{2m}\\dfrac{d^{2}}{dx^{2}}(x^{2}) = -\\dfrac{\\hbar^{2}}{m} \\neq \\lambda x^{2}",
            status: "NOT an eigenfunction: applying the operator changes x² into a constant.",
          };

  return (
    <div className="paper my-8 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-surface px-5 py-3.5 sm:px-6">
        <div>
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-primary">
            Interactive · Eigenvalue Check
          </p>
          <h3 className="mt-0.5 text-xl">Is It an Eigenfunction?</h3>
        </div>
        <div className="flex gap-1.5">
          {(
            [
              ["sin", "sin(kx)"],
              ["exp", "e^(3x)"],
              ["quad", "x²"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              aria-pressed={candidate === key}
              onClick={() => setCandidate(key)}
              className={cn(
                "rounded border px-2.5 py-1 font-mono text-xs",
                candidate === key
                  ? "border-primary bg-primary text-primary-foreground"
                  : "bg-card text-foreground/80",
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-5 text-center sm:p-6">
        <div className="overflow-x-auto rounded-lg border bg-surface p-4">
          <Tex block>{info.tex}</Tex>
        </div>
        <p className="mt-3 font-mono text-xs text-primary">{info.status}</p>
      </div>
    </div>
  );
}

/** Lesson 14: Normalization Constant & Expectation Value Explorer. */
export function ExpectationValueDemo() {
  const [normA, setNormA] = useState(1.41); // sqrt(2) ≈ 1.414
  const totalProb = 0.5 * normA * normA; // integral_0^1 A² sin²(πx) dx = A²/2

  return (
    <div className="paper my-8 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-surface px-5 py-3.5 sm:px-6">
        <div>
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-primary">
            Interactive · Normalization &amp; ⟨x⟩
          </p>
          <h3 className="mt-0.5 text-xl">Normalization Constant Explorer</h3>
        </div>
        <div className="rounded-md border bg-card px-3 py-1 text-xs">
          <Tex>{"\\psi(x) = A\\sin(\\pi x)\\ \\text{on } [0, 1]"}</Tex>
        </div>
      </div>

      <div className="space-y-4 p-5 sm:p-6">
        <div>
          <div className="flex justify-between text-xs font-mono">
            <label htmlFor="norm-A-slider">Normalization constant A (exact: √2 ≈ 1.41)</label>
            <span>A = {normA.toFixed(2)}</span>
          </div>
          <Slider
            id="norm-A-slider"
            aria-label="Normalization constant A"
            className="mt-2"
            min={0.5}
            max={2.0}
            step={0.01}
            value={[normA]}
            onValueChange={(v) => setNormA(v[0] ?? 1.41)}
          />
        </div>

        <output
          data-testid="norm-expectation-output"
          aria-live="polite"
          className="grid grid-cols-3 divide-x rounded-md border bg-surface text-center font-mono text-xs tabular-nums sm:text-sm"
        >
          <div className="px-2 py-2.5">
            <span className="block text-[0.58rem] uppercase text-muted-foreground">
              ∫₀¹ |ψ(x)|² dx
            </span>
            <span className="mt-0.5 block font-medium text-primary">{totalProb.toFixed(3)}</span>
          </div>
          <div className="px-2 py-2.5">
            <span className="block text-[0.58rem] uppercase text-muted-foreground">Status</span>
            <span className="mt-0.5 block font-medium text-aqua">
              {Math.abs(totalProb - 1) < 0.02 ? "Normalized!" : "Not normalized"}
            </span>
          </div>
          <div className="px-2 py-2.5">
            <span className="block text-[0.58rem] uppercase text-muted-foreground">
              Expectation ⟨x⟩
            </span>
            <span className="mt-0.5 block font-medium">0.50 (Center)</span>
          </div>
        </output>
      </div>
    </div>
  );
}

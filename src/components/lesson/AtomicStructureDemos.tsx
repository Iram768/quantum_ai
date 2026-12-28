import { useMemo, useState } from "react";

import { Orbital3DViewer } from "./Orbital3DViewer";

export { Orbital3DViewer };

const ELEMENTS_30 = [
  { z: 1, sym: "H", name: "Hydrogen", mass: 1 },
  { z: 2, sym: "He", name: "Helium", mass: 4 },
  { z: 3, sym: "Li", name: "Lithium", mass: 7 },
  { z: 4, sym: "Be", name: "Beryllium", mass: 9 },
  { z: 5, sym: "B", name: "Boron", mass: 11 },
  { z: 6, sym: "C", name: "Carbon", mass: 12 },
  { z: 7, sym: "N", name: "Nitrogen", mass: 14 },
  { z: 8, sym: "O", name: "Oxygen", mass: 16 },
  { z: 9, sym: "F", name: "Fluorine", mass: 19 },
  { z: 10, sym: "Ne", name: "Neon", mass: 20 },
  { z: 11, sym: "Na", name: "Sodium", mass: 23 },
  { z: 12, sym: "Mg", name: "Magnesium", mass: 24 },
  { z: 13, sym: "Al", name: "Aluminium", mass: 27 },
  { z: 14, sym: "Si", name: "Silicon", mass: 28 },
  { z: 15, sym: "P", name: "Phosphorus", mass: 31 },
  { z: 16, sym: "S", name: "Sulfur", mass: 32 },
  { z: 17, sym: "Cl", name: "Chlorine", mass: 35 },
  { z: 18, sym: "Ar", name: "Argon", mass: 40 },
  { z: 19, sym: "K", name: "Potassium", mass: 39 },
  { z: 20, sym: "Ca", name: "Calcium", mass: 40 },
  { z: 21, sym: "Sc", name: "Scandium", mass: 45 },
  { z: 22, sym: "Ti", name: "Titanium", mass: 48 },
  { z: 23, sym: "V", name: "Vanadium", mass: 51 },
  { z: 24, sym: "Cr", name: "Chromium", mass: 52 },
  { z: 25, sym: "Mn", name: "Manganese", mass: 55 },
  { z: 26, sym: "Fe", name: "Iron", mass: 56 },
  { z: 27, sym: "Co", name: "Cobalt", mass: 59 },
  { z: 28, sym: "Ni", name: "Nickel", mass: 59 },
  { z: 29, sym: "Cu", name: "Copper", mass: 64 },
  { z: 30, sym: "Zn", name: "Zinc", mass: 65 },
];

export function AtomBuilderDemo() {
  const [protons, setProtons] = useState(6);
  const [neutrons, setNeutrons] = useState(6);
  const [electrons, setElectrons] = useState(6);
  const [modelView, setModelView] = useState<"quantum" | "bohr">("quantum");

  const elem = ELEMENTS_30[protons - 1] ?? ELEMENTS_30[0]!;
  const massNumber = protons + neutrons;
  const charge = protons - electrons;
  const chargeLabel =
    charge === 0 ? "Neutral atom" : charge > 0 ? `Cation (+${charge})` : `Anion (${charge})`;

  return (
    <div className="paper my-6 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-surface px-5 py-3">
        <div>
          <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-primary">
            Interactive Atom Builder
          </p>
          <p className="text-xs text-muted-foreground">
            Adjust protons (Z), neutrons (N), and electrons to explore isotopes and ions
          </p>
        </div>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setModelView("quantum")}
            className={`rounded border px-2.5 py-1 text-xs font-medium ${
              modelView === "quantum"
                ? "border-primary bg-primary text-primary-foreground"
                : "bg-card text-muted-foreground"
            }`}
          >
            Quantum Cloud
          </button>
          <button
            type="button"
            onClick={() => setModelView("bohr")}
            className={`rounded border px-2.5 py-1 text-xs font-medium ${
              modelView === "bohr"
                ? "border-primary bg-primary text-primary-foreground"
                : "bg-card text-muted-foreground"
            }`}
          >
            Bohr Shells (Schematic)
          </button>
        </div>
      </div>

      <div className="grid gap-6 p-5 sm:grid-cols-2">
        <div className="flex flex-col items-center justify-center rounded-lg border bg-background/70 p-4">
          <svg
            viewBox="0 0 220 220"
            className="h-48 w-48"
            aria-label="Atomic structure illustration"
          >
            {modelView === "quantum" ? (
              <>
                <defs>
                  <radialGradient id="cloudGrad" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="rgba(57,191,212,0.55)" />
                    <stop offset="55%" stopColor="rgba(40,120,199,0.22)" />
                    <stop offset="100%" stopColor="rgba(40,120,199,0)" />
                  </radialGradient>
                </defs>
                <circle
                  cx="110"
                  cy="110"
                  r={Math.min(95, 34 + electrons * 4.5)}
                  fill="url(#cloudGrad)"
                />
              </>
            ) : (
              <>
                <circle
                  cx="110"
                  cy="110"
                  r="42"
                  fill="none"
                  stroke="rgba(40,120,199,0.35)"
                  strokeDasharray="4 3"
                />
                {electrons > 2 && (
                  <circle
                    cx="110"
                    cy="110"
                    r="76"
                    fill="none"
                    stroke="rgba(40,120,199,0.35)"
                    strokeDasharray="4 3"
                  />
                )}
                {Array.from({ length: Math.min(2, electrons) }).map((_, i) => {
                  const a = i * Math.PI;
                  return (
                    <circle
                      key={`k-${i}`}
                      cx={110 + 42 * Math.cos(a)}
                      cy={110 + 42 * Math.sin(a)}
                      r="4"
                      fill="#2878C7"
                    />
                  );
                })}
                {Array.from({ length: Math.max(0, Math.min(8, electrons - 2)) }).map((_, i) => {
                  const a = (i / Math.max(1, Math.min(8, electrons - 2))) * Math.PI * 2;
                  return (
                    <circle
                      key={`l-${i}`}
                      cx={110 + 76 * Math.cos(a)}
                      cy={110 + 76 * Math.sin(a)}
                      r="4"
                      fill="#39BFD4"
                    />
                  );
                })}
              </>
            )}
            {/* Nucleus */}
            <circle cx="110" cy="110" r="14" fill="#14243A" />
            <text
              x="110"
              y="114"
              textAnchor="middle"
              fill="#F8FAFC"
              fontSize="10"
              fontFamily="monospace"
            >
              {protons}p {neutrons}n
            </text>
          </svg>
          <p className="mt-2 text-center text-xs text-muted-foreground">
            {modelView === "quantum"
              ? "Quantum model: electrons occupy a diffuse probability cloud, not fixed circular tracks."
              : "Bohr schematic: useful for counting shells, though real electrons do not follow fixed rings."}
          </p>
        </div>

        <div className="space-y-4">
          <div className="rounded-md border bg-surface/70 p-3.5">
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.14em] text-primary">
              Nuclide Summary
            </p>
            <p className="mt-1 text-xl font-semibold text-foreground">
              <sup>{massNumber}</sup>
              {elem.sym} ({elem.name})
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Atomic number Z = {protons} · Mass number A = {massNumber} · {chargeLabel}
            </p>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <div className="flex justify-between font-mono">
                <span>Protons (Z)</span>
                <span>{protons}</span>
              </div>
              <input
                type="range"
                min={1}
                max={10}
                value={protons}
                onChange={(e) => setProtons(Number(e.target.value))}
                className="w-full accent-primary"
              />
            </div>
            <div>
              <div className="flex justify-between font-mono">
                <span>Neutrons (N)</span>
                <span>{neutrons}</span>
              </div>
              <input
                type="range"
                min={0}
                max={12}
                value={neutrons}
                onChange={(e) => setNeutrons(Number(e.target.value))}
                className="w-full accent-primary"
              />
            </div>
            <div>
              <div className="flex justify-between font-mono">
                <span>Electrons</span>
                <span>{electrons}</span>
              </div>
              <input
                type="range"
                min={0}
                max={12}
                value={electrons}
                onChange={(e) => setElectrons(Number(e.target.value))}
                className="w-full accent-primary"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const ATOMIC_MODELS = [
  {
    year: "1808",
    scientist: "John Dalton",
    model: "Indivisible Solid Sphere",
    summary:
      "Proposed that each element consists of identical, indivisible atoms that combine in fixed whole-number ratios.",
    limitation: "Could not explain electricity, subatomic particles, or isotopes.",
  },
  {
    year: "1897",
    scientist: "J. J. Thomson",
    model: "Plum Pudding Model",
    summary:
      "Discovered the electron via cathode rays and pictured negatively charged electrons embedded in a diffuse positive sphere.",
    limitation:
      "Disproved by Rutherford's alpha-scattering experiment showing a dense central nucleus.",
  },
  {
    year: "1911",
    scientist: "Ernest Rutherford",
    model: "Nuclear Model",
    summary:
      "Demonstrated that almost all atomic mass and positive charge sit in a tiny central nucleus surrounded by mostly empty space.",
    limitation:
      "Classical electromagnetism predicted orbiting electrons should radiate energy and spiral into the nucleus.",
  },
  {
    year: "1913",
    scientist: "Niels Bohr",
    model: "Quantized Circular Orbits",
    summary:
      "Restricted electrons to discrete angular-momentum orbits, accurately predicting hydrogen's line spectrum.",
    limitation:
      "Failed for multi-electron atoms and treated electrons as following definite classical trajectories.",
  },
  {
    year: "1926",
    scientist: "Erwin Schrödinger",
    model: "Quantum Mechanical Orbital Model",
    summary:
      "Replaced fixed orbits with 3D wavefunctions ψ(r,θ,φ) whose squared magnitude |ψ|² gives electron probability density.",
    limitation: "Requires relativistic Dirac corrections for heavy nuclei and spin-orbit coupling.",
  },
];

export function AtomicTimelineDemo() {
  const [idx, setIdx] = useState(4);
  const item = ATOMIC_MODELS[idx] ?? ATOMIC_MODELS[0]!;

  return (
    <div className="paper my-6 overflow-hidden">
      <div className="border-b bg-surface px-5 py-3">
        <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-primary">
          Historical Timeline of Atomic Models
        </p>
      </div>
      <div className="p-5">
        <div className="flex flex-wrap gap-2">
          {ATOMIC_MODELS.map((m, i) => (
            <button
              key={m.year}
              type="button"
              onClick={() => setIdx(i)}
              className={`rounded-md border px-3 py-1.5 font-mono text-xs transition-colors ${
                idx === i
                  ? "border-primary bg-primary text-primary-foreground"
                  : "bg-card text-foreground hover:border-primary/45"
              }`}
            >
              {m.year} · {m.scientist.split(" ").pop()}
            </button>
          ))}
        </div>
        <div className="mt-4 rounded-md border bg-surface/65 p-4">
          <p className="font-mono text-[0.66rem] uppercase tracking-[0.14em] text-primary">
            {item.year} — {item.scientist}
          </p>
          <h4 className="mt-1 text-lg font-semibold text-foreground">{item.model}</h4>
          <p className="mt-2 text-sm leading-relaxed text-foreground/90">{item.summary}</p>
          <p className="mt-2 text-xs text-muted-foreground">
            <strong>Key limitation:</strong> {item.limitation}
          </p>
        </div>
      </div>
    </div>
  );
}

export function HydrogenLevelsDemo() {
  const [ni, setNi] = useState(3);
  const [nf, setNf] = useState(2);

  const Ei = -13.6 / (ni * ni);
  const Ef = -13.6 / (nf * nf);
  const dE = Math.abs(Ef - Ei);
  const lambdaNm = dE > 0 ? 1239.84 / dE : 0;
  const kind =
    ni > nf
      ? "Emission (photon released)"
      : ni < nf
        ? "Absorption (photon absorbed)"
        : "No transition";
  const series =
    Math.min(ni, nf) === 1
      ? "Lyman series (UV)"
      : Math.min(ni, nf) === 2
        ? "Balmer series (Visible / Near-UV)"
        : "Paschen / Brackett series (IR)";

  return (
    <div className="paper my-6 overflow-hidden">
      <div className="border-b bg-surface px-5 py-3">
        <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-primary">
          Hydrogen Energy-Level &amp; Transition Explorer
        </p>
        <p className="text-xs text-muted-foreground">
          Eₙ = −13.6 / n² eV · Compare initial state nᵢ and final state n_f
        </p>
      </div>
      <div className="grid gap-6 p-5 sm:grid-cols-2">
        <svg viewBox="0 0 260 210" className="h-52 w-full rounded border bg-background/70">
          {[1, 2, 3, 4, 5, 6].map((n) => {
            const e = -13.6 / (n * n);
            // Map -13.6..0 to y=185..25
            const y = 25 + ((0 - e) / 13.6) * 160;
            const active = n === ni || n === nf;
            return (
              <g key={n}>
                <line
                  x1="40"
                  x2="185"
                  y1={y}
                  y2={y}
                  stroke={active ? "#2878C7" : "#94A3B8"}
                  strokeWidth={active ? 2.5 : 1.2}
                />
                <text x="16" y={y + 4} fontSize="10" fontFamily="monospace" fill="#334155">
                  n={n}
                </text>
                <text x="192" y={y + 4} fontSize="9.5" fontFamily="monospace" fill="#475569">
                  {e.toFixed(2)} eV
                </text>
              </g>
            );
          })}
          {ni !== nf && (
            <line
              x1="112"
              x2="112"
              y1={25 + ((0 - Ei) / 13.6) * 160}
              y2={25 + ((0 - Ef) / 13.6) * 160}
              stroke="#0EA5E9"
              strokeWidth="2.5"
              strokeDasharray="4 2"
            />
          )}
        </svg>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3 text-xs">
            <label className="space-y-1">
              <span className="font-mono text-muted-foreground">Initial nᵢ = {ni}</span>
              <input
                type="range"
                min={1}
                max={6}
                value={ni}
                onChange={(e) => setNi(Number(e.target.value))}
                className="w-full accent-primary"
              />
            </label>
            <label className="space-y-1">
              <span className="font-mono text-muted-foreground">Final n_f = {nf}</span>
              <input
                type="range"
                min={1}
                max={6}
                value={nf}
                onChange={(e) => setNf(Number(e.target.value))}
                className="w-full accent-primary"
              />
            </label>
          </div>
          <div className="space-y-1.5 rounded-md border bg-surface/70 p-3.5 text-xs">
            <p className="font-semibold text-foreground">{kind}</p>
            <p className="text-muted-foreground">
              Eᵢ = {Ei.toFixed(3)} eV (degeneracy nᵢ² = {ni * ni})
            </p>
            <p className="text-muted-foreground">
              E_f = {Ef.toFixed(3)} eV (degeneracy n_f² = {nf * nf})
            </p>
            {ni !== nf && (
              <>
                <p className="font-mono text-primary">
                  |ΔE| = {dE.toFixed(3)} eV · λ ≈ {lambdaNm.toFixed(1)} nm
                </p>
                <p className="text-muted-foreground">{series}</p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

const SUBSHELL_LETTERS = ["s", "p", "d", "f"] as const;

export function QuantumNumberValidatorDemo() {
  const [n, setN] = useState(2);
  const [l, setL] = useState(1);
  const [ml, setMl] = useState(0);
  const [ms, setMs] = useState<0.5 | -0.5>(0.5);

  const lValid = l >= 0 && l <= n - 1;
  const mlValid = Math.abs(ml) <= l;
  const allValid = n >= 1 && lValid && mlValid;
  const subshell = `${n}${SUBSHELL_LETTERS[l] ?? `l=${l}`}`;
  const Lmag = Math.sqrt(l * (l + 1)).toFixed(3);

  return (
    <div className="paper my-6 overflow-hidden">
      <div className="border-b bg-surface px-5 py-3">
        <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-primary">
          Interactive Quantum Number Validator
        </p>
        <p className="text-xs text-muted-foreground">
          Test combinations of (n, l, mₗ, mₛ) to see allowed vs. forbidden electron states
        </p>
      </div>
      <div className="grid gap-5 p-5 sm:grid-cols-2">
        <div className="space-y-3 text-xs">
          <div>
            <span className="font-mono text-muted-foreground">Principal n (1–4):</span>
            <div className="mt-1 flex gap-1.5">
              {[1, 2, 3, 4].map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setN(v)}
                  className={`rounded border px-3 py-1 font-mono ${
                    n === v ? "border-primary bg-primary text-primary-foreground" : "bg-card"
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>
          <div>
            <span className="font-mono text-muted-foreground">Azimuthal l (0–3):</span>
            <div className="mt-1 flex gap-1.5">
              {[0, 1, 2, 3].map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setL(v)}
                  className={`rounded border px-3 py-1 font-mono ${
                    l === v ? "border-primary bg-primary text-primary-foreground" : "bg-card"
                  }`}
                >
                  {v} ({SUBSHELL_LETTERS[v]})
                </button>
              ))}
            </div>
          </div>
          <div>
            <span className="font-mono text-muted-foreground">Magnetic mₗ (−3 to +3):</span>
            <div className="mt-1 flex flex-wrap gap-1">
              {[-3, -2, -1, 0, 1, 2, 3].map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setMl(v)}
                  className={`rounded border px-2.5 py-1 font-mono ${
                    ml === v ? "border-primary bg-primary text-primary-foreground" : "bg-card"
                  }`}
                >
                  {v > 0 ? `+${v}` : v}
                </button>
              ))}
            </div>
          </div>
          <div>
            <span className="font-mono text-muted-foreground">Spin mₛ:</span>
            <div className="mt-1 flex gap-1.5">
              {[0.5, -0.5].map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setMs(v as 0.5 | -0.5)}
                  className={`rounded border px-3 py-1 font-mono ${
                    ms === v ? "border-primary bg-primary text-primary-foreground" : "bg-card"
                  }`}
                >
                  {v > 0 ? "+1/2 (↑)" : "−1/2 (↓)"}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div
          className={`flex flex-col justify-center rounded-md border p-4 text-xs leading-relaxed ${
            allValid ? "border-aqua/60 bg-aqua/10" : "border-negative/60 bg-negative/10"
          }`}
        >
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em]">
            {allValid ? `Valid State · ${subshell} orbital` : "Forbidden Combination"}
          </p>
          {!lValid && (
            <p className="mt-2 text-foreground">
              Rule violation: l must satisfy 0 ≤ l ≤ n − 1. For n = {n}, l cannot exceed {n - 1}.
            </p>
          )}
          {lValid && !mlValid && (
            <p className="mt-2 text-foreground">
              Rule violation: mₗ must satisfy −l ≤ mₗ ≤ +l. For l = {l}, mₗ must be between −{l} and
              +{l}.
            </p>
          )}
          {allValid && (
            <div className="mt-2 space-y-1 text-foreground">
              <p>
                Orbital angular momentum: |<strong>L</strong>| = √({l}·{l + 1})ℏ = {Lmag}ℏ
              </p>
              <p>z-projection: L_z = {ml}ℏ</p>
              <p>
                Radial nodes: {n - l - 1} · Angular nodes: {l} · Total nodes: {n - 1}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const SHELL_LETTERS = ["K", "L", "M", "N", "O"];

export function ShellCapacityExplorerDemo() {
  const [n, setN] = useState(3);
  const subshells = Array.from({ length: n }, (_, l) => {
    const letter = SUBSHELL_LETTERS[l] ?? `l=${l}`;
    const orbitals = 2 * l + 1;
    return { l, label: `${n}${letter}`, orbitals, maxE: orbitals * 2 };
  });

  return (
    <div className="paper my-6 overflow-hidden">
      <div className="border-b bg-surface px-5 py-3">
        <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-primary">
          Principal Shell &amp; Capacity Explorer
        </p>
      </div>
      <div className="p-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs text-muted-foreground">Select shell n:</span>
          {[1, 2, 3, 4, 5].map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setN(v)}
              className={`rounded border px-3 py-1 font-mono text-xs ${
                n === v ? "border-primary bg-primary text-primary-foreground" : "bg-card"
              }`}
            >
              n = {v} ({SHELL_LETTERS[v - 1]})
            </button>
          ))}
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <div className="rounded border bg-surface/65 p-3 text-xs">
            <p className="font-mono text-muted-foreground">Subshells in shell</p>
            <p className="mt-1 text-lg font-semibold text-foreground">{n}</p>
          </div>
          <div className="rounded border bg-surface/65 p-3 text-xs">
            <p className="font-mono text-muted-foreground">Total orbitals (n²)</p>
            <p className="mt-1 text-lg font-semibold text-foreground">{n * n}</p>
          </div>
          <div className="rounded border bg-surface/65 p-3 text-xs">
            <p className="font-mono text-muted-foreground">Max electrons (2n²)</p>
            <p className="mt-1 text-lg font-semibold text-foreground">{2 * n * n}</p>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {subshells.map((s) => (
            <div key={s.label} className="rounded border bg-card px-3 py-2 text-xs">
              <span className="font-mono font-semibold text-primary">{s.label}</span>
              <span className="ml-2 text-muted-foreground">
                {s.orbitals} orbital{s.orbitals > 1 ? "s" : ""} · {s.maxE} e⁻ max
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ZeemanOrientationDemo() {
  const [l, setL] = useState(1);
  const [field, setField] = useState(1.2);
  const mValues = Array.from({ length: 2 * l + 1 }, (_, i) => i - l);

  return (
    <div className="paper my-6 overflow-hidden">
      <div className="border-b bg-surface px-5 py-3">
        <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-primary">
          Space Quantization &amp; Zeeman Splitting Explorer
        </p>
      </div>
      <div className="grid gap-5 p-5 sm:grid-cols-2">
        <div className="space-y-4 text-xs">
          <div>
            <span className="font-mono text-muted-foreground">Subshell l:</span>
            <div className="mt-1 flex gap-1.5">
              {[0, 1, 2, 3].map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setL(v)}
                  className={`rounded border px-3 py-1 font-mono ${
                    l === v ? "border-primary bg-primary text-primary-foreground" : "bg-card"
                  }`}
                >
                  l={v} ({SUBSHELL_LETTERS[v]})
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="flex justify-between font-mono text-muted-foreground">
              <span>External Magnetic Field B</span>
              <span>{field.toFixed(1)} T</span>
            </div>
            <input
              type="range"
              min={0}
              max={3}
              step={0.2}
              value={field}
              onChange={(e) => setField(Number(e.target.value))}
              className="mt-1 w-full accent-primary"
            />
          </div>
          <p className="text-muted-foreground">
            {field === 0
              ? `At B = 0 T, all ${2 * l + 1} orbitals are degenerate (same energy).`
              : `At B = ${field.toFixed(1)} T, orbital magnetic moments split into ${2 * l + 1} distinct energy levels proportional to mₗ.`}
          </p>
        </div>

        <div className="rounded border bg-background/70 p-4">
          <p className="mb-2 font-mono text-[0.64rem] uppercase tracking-[0.14em] text-primary">
            Allowed Projections (L_z = mₗℏ)
          </p>
          <div className="space-y-2">
            {[...mValues].reverse().map((m) => {
              const shift = m * field * 6;
              return (
                <div key={m} className="flex items-center justify-between text-xs">
                  <span className="font-mono text-foreground">mₗ = {m > 0 ? `+${m}` : m}</span>
                  <div
                    className="h-0.5 flex-1 mx-3 bg-primary transition-transform"
                    style={{ transform: `translateY(${-shift}px)` }}
                  />
                  <span className="font-mono text-muted-foreground">L_z = {m}ℏ</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export function SternGerlachSpinDemo() {
  const [beam, setBeam] = useState<"mixed" | "up" | "down">("mixed");
  return (
    <div className="paper my-6 overflow-hidden">
      <div className="border-b bg-surface px-5 py-3">
        <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-primary">
          Stern–Gerlach Spin Quantization Explorer
        </p>
      </div>
      <div className="grid gap-5 p-5 sm:grid-cols-[1fr_14rem]">
        <svg viewBox="0 0 320 150" className="h-40 w-full rounded border bg-background/70">
          <rect x="14" y="60" width="38" height="30" rx="4" fill="#14243A" />
          <text
            x="33"
            y="79"
            textAnchor="middle"
            fill="#F8FAFC"
            fontSize="9"
            fontFamily="monospace"
          >
            Oven
          </text>
          <polygon points="105,30 165,30 150,62 120,62" fill="#2878C7" opacity="0.25" />
          <polygon points="105,120 165,120 150,88 120,88" fill="#0EA5E9" opacity="0.25" />
          <text
            x="135"
            y="24"
            textAnchor="middle"
            fontSize="9"
            fontFamily="monospace"
            fill="#334155"
          >
            Inhomogeneous B
          </text>
          <line x1="52" x2="120" y1="75" y2="75" stroke="#14243A" strokeWidth="2" />
          {(beam === "mixed" || beam === "up") && (
            <>
              <path d="M 120 75 Q 190 72 275 40" fill="none" stroke="#2878C7" strokeWidth="2.5" />
              <circle cx="282" cy="40" r="5" fill="#2878C7" />
              <text x="292" y="43" fontSize="9.5" fontFamily="monospace" fill="#2878C7">
                mₛ=+½
              </text>
            </>
          )}
          {(beam === "mixed" || beam === "down") && (
            <>
              <path d="M 120 75 Q 190 78 275 110" fill="none" stroke="#DC6048" strokeWidth="2.5" />
              <circle cx="282" cy="110" r="5" fill="#DC6048" />
              <text x="292" y="113" fontSize="9.5" fontFamily="monospace" fill="#DC6048">
                mₛ=−½
              </text>
            </>
          )}
        </svg>

        <div className="space-y-3 text-xs">
          <p className="font-mono text-muted-foreground">Select incoming spin state:</p>
          <div className="flex flex-col gap-1.5">
            {[
              { id: "mixed", label: "Unpolarized Ag beam (50/50)" },
              { id: "up", label: "Pure mₛ = +½ (spin-up)" },
              { id: "down", label: "Pure mₛ = −½ (spin-down)" },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setBeam(opt.id as "mixed" | "up" | "down")}
                className={`rounded border px-3 py-1.5 text-left ${
                  beam === opt.id
                    ? "border-primary bg-primary/10 text-primary font-medium"
                    : "bg-card"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
          <p className="text-muted-foreground">
            Discrete spots—not a continuous smear—prove spin projection S_z = ±½ℏ is quantized.
          </p>
        </div>
      </div>
    </div>
  );
}

type SubshellDef = { label: string; boxes: number };
const AUFBAU_SUBSHELLS: SubshellDef[] = [
  { label: "1s", boxes: 1 },
  { label: "2s", boxes: 1 },
  { label: "2p", boxes: 3 },
  { label: "3s", boxes: 1 },
  { label: "3p", boxes: 3 },
  { label: "4s", boxes: 1 },
  { label: "3d", boxes: 5 },
];

function computeConfiguration(z: number): Record<string, Array<{ up: boolean; down: boolean }>> {
  const counts: Record<string, number> = {};
  let rem = z;
  for (const sub of AUFBAU_SUBSHELLS) {
    const cap = sub.boxes * 2;
    const take = Math.min(rem, cap);
    counts[sub.label] = take;
    rem -= take;
  }
  // Accurate ground-state anomalies: Cr (24) and Cu (29)
  if (z === 24) {
    counts["4s"] = 1;
    counts["3d"] = 5;
  } else if (z === 29) {
    counts["4s"] = 1;
    counts["3d"] = 10;
  }

  const boxesMap: Record<string, Array<{ up: boolean; down: boolean }>> = {};
  for (const sub of AUFBAU_SUBSHELLS) {
    const e = counts[sub.label] ?? 0;
    const arr = Array.from({ length: sub.boxes }, () => ({ up: false, down: false }));
    for (let i = 0; i < Math.min(e, sub.boxes); i++) arr[i]!.up = true;
    for (let i = sub.boxes; i < e; i++) arr[i - sub.boxes]!.down = true;
    boxesMap[sub.label] = arr;
  }
  return boxesMap;
}

export function ElectronConfigBuilderDemo() {
  const [z, setZ] = useState(24);
  const elem = ELEMENTS_30[z - 1] ?? ELEMENTS_30[0]!;
  const boxesMap = useMemo(() => computeConfiguration(z), [z]);

  const configString = AUFBAU_SUBSHELLS.map((sub) => {
    const arr = boxesMap[sub.label] ?? [];
    const count = arr.reduce((acc, b) => acc + (b.up ? 1 : 0) + (b.down ? 1 : 0), 0);
    return count > 0 ? `${sub.label}${count}` : "";
  })
    .filter(Boolean)
    .join(" ");

  const isException = z === 24 || z === 29;

  return (
    <div className="paper my-6 overflow-hidden">
      <div className="border-b bg-surface px-5 py-3">
        <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-primary">
          Interactive Electron Configuration &amp; Orbital Box Diagram
        </p>
        <p className="text-xs text-muted-foreground">
          Select an element (Z = 1–30) to inspect Pauli pairing, Hund&apos;s rule, and Cr/Cu
          exceptions
        </p>
      </div>
      <div className="space-y-4 p-5">
        <div className="flex flex-wrap items-center gap-3">
          <label className="font-mono text-xs text-muted-foreground">
            Element Z = {z} ({elem.sym} — {elem.name}):
          </label>
          <input
            type="range"
            min={1}
            max={30}
            value={z}
            onChange={(e) => setZ(Number(e.target.value))}
            className="w-48 accent-primary"
          />
          <div className="flex gap-1.5">
            {[6, 7, 10, 24, 29].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setZ(preset)}
                className={`rounded border px-2 py-0.5 font-mono text-xs ${
                  z === preset ? "border-primary bg-primary text-primary-foreground" : "bg-card"
                }`}
              >
                {ELEMENTS_30[preset - 1]?.sym} ({preset})
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-md border bg-surface/70 p-3.5 text-sm">
          <span className="font-mono text-xs uppercase tracking-[0.12em] text-primary">
            Ground-State Configuration:
          </span>{" "}
          <span className="font-mono font-semibold text-foreground">{configString}</span>
          {isException && (
            <p className="mt-1.5 text-xs text-muted-foreground">
              <strong>Note:</strong> {elem.name} adopts {z === 24 ? "3d⁵ 4s¹" : "3d¹⁰ 4s¹"} rather
              than the naive {z === 24 ? "3d⁴ 4s²" : "3d⁹ 4s²"} because of the subtle balance
              between 4s–3d orbital energies, reduced inter-electron repulsion, and exchange
              stabilization.
            </p>
          )}
        </div>

        <div className="flex flex-wrap gap-3">
          {AUFBAU_SUBSHELLS.map((sub) => {
            const arr = boxesMap[sub.label] ?? [];
            const hasAny = arr.some((b) => b.up || b.down);
            if (!hasAny && sub.label !== "1s") return null;
            return (
              <div key={sub.label} className="rounded border bg-background/70 p-2">
                <p className="mb-1 text-center font-mono text-[0.65rem] text-muted-foreground">
                  {sub.label}
                </p>
                <div className="flex gap-1">
                  {arr.map((b, i) => (
                    <div
                      key={i}
                      className="flex h-8 w-8 items-center justify-center rounded border bg-card font-mono text-xs font-semibold text-primary"
                    >
                      {b.up ? "↑" : ""}
                      {b.down ? "↓" : ""}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

type RadialOrbital = "1s" | "2s" | "2p" | "3s" | "3p" | "3d";

function radialR(orb: RadialOrbital, r: number): number {
  switch (orb) {
    case "1s":
      return 2 * Math.exp(-r);
    case "2s":
      return (1 / Math.sqrt(8)) * (2 - r) * Math.exp(-r / 2);
    case "2p":
      return (1 / Math.sqrt(24)) * r * Math.exp(-r / 2);
    case "3s":
      return (2 / (81 * Math.sqrt(3))) * (27 - 18 * r + 2 * r * r) * Math.exp(-r / 3);
    case "3p":
      return (4 / (81 * Math.sqrt(6))) * (6 - r) * r * Math.exp(-r / 3);
    case "3d":
      return (4 / (81 * Math.sqrt(30))) * r * r * Math.exp(-r / 3);
  }
}

const RADIAL_META: Record<RadialOrbital, { n: number; l: number; rMp: string; rAvg: string }> = {
  "1s": { n: 1, l: 0, rMp: "1.00 a₀", rAvg: "1.50 a₀" },
  "2s": { n: 2, l: 0, rMp: "5.24 a₀", rAvg: "6.00 a₀" },
  "2p": { n: 2, l: 1, rMp: "4.00 a₀", rAvg: "5.00 a₀" },
  "3s": { n: 3, l: 0, rMp: "13.07 a₀", rAvg: "13.50 a₀" },
  "3p": { n: 3, l: 1, rMp: "12.00 a₀", rAvg: "12.50 a₀" },
  "3d": { n: 3, l: 2, rMp: "9.00 a₀", rAvg: "10.50 a₀" },
};

export function RadialDistributionPlotDemo() {
  const [orb, setOrb] = useState<RadialOrbital>("2s");
  const [plotKind, setPlotKind] = useState<"rdf" | "R" | "R2">("rdf");
  const meta = RADIAL_META[orb];
  const maxR = meta.n === 1 ? 8 : meta.n === 2 ? 14 : 24;

  const { pathD, zeroY } = useMemo(() => {
    const N = 160;
    const pts: Array<{ x: number; y: number }> = [];
    for (let i = 0; i <= N; i++) {
      const r = (i / N) * maxR;
      const R = radialR(orb, r);
      const val = plotKind === "rdf" ? r * r * R * R : plotKind === "R2" ? R * R : R;
      pts.push({ x: r, y: val });
    }
    let minY = 0;
    let maxY = 1e-6;
    for (const p of pts) {
      if (p.y < minY) minY = p.y;
      if (p.y > maxY) maxY = p.y;
    }
    const padX = 36;
    const padY = 16;
    const W = 380;
    const H = 190;
    const spanY = Math.max(1e-6, maxY - minY);
    const toSx = (r: number) => padX + (r / maxR) * (W - padX - 14);
    const toSy = (v: number) => H - 24 - ((v - minY) / spanY) * (H - 24 - padY);
    const d = pts
      .map((p, i) => `${i === 0 ? "M" : "L"}${toSx(p.x).toFixed(1)},${toSy(p.y).toFixed(1)}`)
      .join(" ");
    return { pathD: d, zeroY: toSy(0) };
  }, [orb, plotKind, maxR]);

  return (
    <div className="paper my-6 overflow-hidden">
      <div className="border-b bg-surface px-5 py-3">
        <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-primary">
          Radial Wavefunction &amp; Radial Probability Distribution P(r) = r²|Rₙₗ(r)|²
        </p>
      </div>
      <div className="grid gap-5 p-5 sm:grid-cols-[minmax(0,1fr)_14.5rem]">
        <svg viewBox="0 0 380 190" className="h-52 w-full rounded border bg-background/70">
          <line x1="36" x2="366" y1={zeroY} y2={zeroY} stroke="#94A3B8" strokeWidth="1" />
          <line x1="36" x2="36" y1="12" y2="166" stroke="#94A3B8" strokeWidth="1" />
          <path d={pathD} fill="none" stroke="#2878C7" strokeWidth="2.4" />
          <text
            x="200"
            y="183"
            textAnchor="middle"
            fontSize="10"
            fontFamily="monospace"
            fill="#475569"
          >
            Radius r / a₀ (0 to {maxR})
          </text>
        </svg>

        <div className="space-y-3 text-xs">
          <div>
            <p className="mb-1 font-mono text-muted-foreground">Orbital:</p>
            <div className="flex flex-wrap gap-1">
              {(Object.keys(RADIAL_META) as RadialOrbital[]).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setOrb(k)}
                  className={`rounded border px-2 py-1 font-mono ${
                    orb === k ? "border-primary bg-primary text-primary-foreground" : "bg-card"
                  }`}
                >
                  {k}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-1 font-mono text-muted-foreground">Quantity plotted:</p>
            <div className="flex flex-col gap-1">
              {[
                { id: "rdf", label: "Radial prob. P(r) = r²|R(r)|²" },
                { id: "R2", label: "Radial density |R(r)|²" },
                { id: "R", label: "Radial wavefunction R(r)" },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPlotKind(opt.id as "rdf" | "R" | "R2")}
                  className={`rounded border px-2.5 py-1 text-left ${
                    plotKind === opt.id
                      ? "border-primary bg-primary/10 text-primary font-medium"
                      : "bg-card"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
          <div className="rounded border bg-surface/70 p-2.5 text-muted-foreground">
            <p>Radial nodes (n−l−1): {meta.n - meta.l - 1}</p>
            <p>Most probable r: {meta.rMp}</p>
            <p>Average ⟨r⟩: {meta.rAvg}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

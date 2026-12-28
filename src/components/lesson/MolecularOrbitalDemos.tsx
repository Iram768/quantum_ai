import { RotateCcw } from "lucide-react";
import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";

import { MolecularOrbital3DViewer } from "./MolecularOrbital3DViewer";

export { MolecularOrbital3DViewer };

// 1. Potential Energy Curve Explorer (Morse model for H2)
export function PotentialEnergyCurveDemo() {
  const [R, setR] = useState(0.74); // Angstroms
  const De = 436; // kJ/mol
  const Re = 0.74; // Angstroms
  const a = 1.94; // A^-1

  const morse = (r: number) => De * (Math.pow(1 - Math.exp(-a * (r - Re)), 2) - 1);
  const currentE = morse(R);

  const pathD = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 120; i++) {
      const r = 0.35 + (i / 120) * 2.65;
      const e = Math.min(320, morse(r));
      const sx = 42 + ((r - 0.35) / 2.65) * 320;
      const sy = 165 - ((e + 460) / 780) * 145;
      pts.push(`${i === 0 ? "M" : "L"}${sx.toFixed(1)},${sy.toFixed(1)}`);
    }
    return pts.join(" ");
  }, []);

  const curSx = 42 + ((R - 0.35) / 2.65) * 320;
  const curSy = 165 - ((Math.min(320, currentE) + 460) / 780) * 145;
  const zeroY = 165 - (460 / 780) * 145;
  const eqSx = 42 + ((Re - 0.35) / 2.65) * 320;
  const eqSy = 165 - ((-De + 460) / 780) * 145;

  const regime =
    R < 0.62
      ? "Short-range nuclear–nuclear & Pauli repulsion dominates (energy rises steeply)."
      : R <= 0.88
        ? "Near equilibrium bond length Rₑ = 0.74 Å: attraction and repulsion balance at minimum energy!"
        : R < 2.0
          ? "Attractive electron–nuclear interaction pulls atoms together as they approach."
          : "Dissociated limit: two separated hydrogen atoms with negligible interaction (E ≈ 0).";

  return (
    <div className="paper my-6 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-surface px-5 py-3">
        <div>
          <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-primary">
            Illustrative Potential Energy Curve (H₂ Model)
          </p>
          <p className="text-xs text-muted-foreground">
            Adjust internuclear distance R to explore equilibrium Rₑ and dissociation energy Dₑ
          </p>
        </div>
        <Button type="button" variant="outline" size="sm" onClick={() => setR(0.74)}>
          <RotateCcw className="size-3.5" />
          Reset Rₑ
        </Button>
      </div>

      <div className="grid gap-5 p-5 sm:grid-cols-[minmax(0,1fr)_15rem]">
        <svg viewBox="0 0 380 190" className="h-52 w-full rounded border bg-background/70">
          <line x1="42" x2="366" y1={zeroY} y2={zeroY} stroke="#94A3B8" strokeDasharray="4 3" />
          <line x1="42" x2="42" y1="14" y2="170" stroke="#94A3B8" strokeWidth="1" />
          <path d={pathD} fill="none" stroke="#2878C7" strokeWidth="2.4" />
          <line x1={eqSx} x2={eqSx} y1={zeroY} y2={eqSy} stroke="#0EA5E9" strokeDasharray="3 2" />
          <circle cx={eqSx} cy={eqSy} r="3.5" fill="#0EA5E9" />
          <circle cx={curSx} cy={curSy} r="5.5" fill="#14243A" />
          <text x="12" y={zeroY + 3} fontSize="9.5" fontFamily="monospace" fill="#475569">
            0
          </text>
          <text
            x="200"
            y="183"
            textAnchor="middle"
            fontSize="9.5"
            fontFamily="monospace"
            fill="#475569"
          >
            Internuclear Distance R (Å)
          </text>
          <text x={eqSx + 5} y={eqSy + 11} fontSize="9" fontFamily="monospace" fill="#0284C7">
            Rₑ=0.74 Å (−436 kJ/mol)
          </text>
        </svg>

        <div className="space-y-3 text-xs">
          <div>
            <div className="flex justify-between font-mono">
              <span>Distance R</span>
              <span>{R.toFixed(2)} Å</span>
            </div>
            <input
              type="range"
              min={0.4}
              max={2.8}
              step={0.02}
              value={R}
              onChange={(e) => setR(Number(e.target.value))}
              className="mt-1 w-full accent-primary"
            />
          </div>
          <div className="rounded border bg-surface/70 p-3 space-y-1.5">
            <p className="font-mono text-primary">E(R) = {currentE.toFixed(1)} kJ/mol</p>
            <p className="text-muted-foreground">Bond dissociation Dₑ = 436 kJ/mol</p>
            <p className="text-foreground/90 leading-relaxed">{regime}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// 2. Valence Bond vs Molecular Orbital Comparison
export function VbVsMoExplorerDemo() {
  const [theory, setTheory] = useState<"mo" | "vb">("mo");
  const [molecule, setMolecule] = useState<"H2" | "O2">("O2");

  return (
    <div className="paper my-6 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-surface px-5 py-3">
        <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-primary">
          Valence Bond (VB) vs. Molecular Orbital (MO) Explorer
        </p>
        <div className="flex gap-1.5">
          {(["H2", "O2"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMolecule(m)}
              className={`rounded border px-2.5 py-1 font-mono text-xs ${
                molecule === m ? "border-primary bg-primary text-primary-foreground" : "bg-card"
              }`}
            >
              {m === "H2" ? "H₂" : "O₂"}
            </button>
          ))}
        </div>
      </div>
      <div className="p-5 space-y-4">
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setTheory("vb")}
            className={`rounded border px-3 py-2 text-xs font-medium ${
              theory === "vb"
                ? "border-primary bg-primary/10 text-primary"
                : "bg-card text-muted-foreground"
            }`}
          >
            Valence Bond (Localized Electron Pair)
          </button>
          <button
            type="button"
            onClick={() => setTheory("mo")}
            className={`rounded border px-3 py-2 text-xs font-medium ${
              theory === "mo"
                ? "border-primary bg-primary/10 text-primary"
                : "bg-card text-muted-foreground"
            }`}
          >
            Molecular Orbital (Delocalized MOs)
          </button>
        </div>

        <div className="rounded-md border bg-surface/65 p-4 text-sm leading-relaxed">
          {molecule === "H2" && theory === "vb" && (
            <p>
              <strong>VB description of H₂:</strong> Pairs one electron on atom A with one on atom B
              in a localized covalent bond: Ψ_VB ∝ 1s_A(1)1s_B(2) + 1s_B(1)1s_A(2). Accurately
              avoids excessive ionic character at dissociation, though it lacks individual
              delocalized orbital energies for photoelectron spectroscopy.
            </p>
          )}
          {molecule === "H2" && theory === "mo" && (
            <p>
              <strong>MO description of H₂:</strong> Combines 1s_A and 1s_B into a delocalized
              bonding σ₁ₛ orbital spanning both nuclei and a higher-energy σ*₁ₛ antibonding orbital.
              Both electrons occupy σ₁ₛ (BO = 1), naturally predicting ionization energies and UV
              electronic excitation (σ₁ₛ → σ*₁ₛ).
            </p>
          )}
          {molecule === "O2" && theory === "vb" && (
            <p>
              <strong>VB/Lewis limitation on O₂:</strong> Standard Lewis/VB structures (:O=O:) pair
              all 12 valence electrons into a double bond and four lone pairs—incorrectly predicting
              that O₂ is <strong>diamagnetic</strong>! Experimentally, liquid O₂ sticks between
              magnet poles.
            </p>
          )}
          {molecule === "O2" && theory === "mo" && (
            <p>
              <strong>MO triumph on O₂:</strong> Filling the valence MOs gives
              (σ₂ₛ)²(σ*₂ₛ)²(σ₂ₚ)²(π₂ₚ)⁴(π*₂ₚ)². By Hund&apos;s rule, the last two electrons occupy
              the two degenerate π*₂ₚ orbitals singly with <strong>parallel spins</strong>—directly
              predicting BO = 2 and <strong>paramagnetism</strong>!
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

// 3. Atomic Orbital Overlap Explorer
export function OrbitalOverlapLab() {
  const [pair, setPair] = useState<"ss" | "sp-head" | "sp-side" | "pp-head" | "pp-side">("sp-side");
  const [dist, setDist] = useState(1.8);

  const info = {
    ss: {
      title: "1s + 1s Head-On (σ symmetry)",
      S: Math.exp(-dist * 0.45).toFixed(2),
      note: "Positive overlap S_AB > 0 whenever phases match; decreases smoothly as distance R increases.",
    },
    "sp-head": {
      title: "s + p_z Head-On Along Bond Axis (σ symmetry)",
      S: (0.75 * Math.exp(-dist * 0.4)).toFixed(2),
      note: "The positive lobe of p_z overlaps constructively with s along the internuclear axis (S_AB ≠ 0).",
    },
    "sp-side": {
      title: "s + pₓ Perpendicular Orientation (Symmetry-Forbidden!)",
      S: "0.00",
      note: "Exact cancellation! The + lobe overlap above the axis cancels the − lobe overlap below the axis, giving S_AB = 0 at ALL distances.",
    },
    "pp-head": {
      title: "p_z + p_z Head-On (σ symmetry)",
      S: (0.85 * Math.exp(-dist * 0.38)).toFixed(2),
      note: "Strongest p–p overlap along the internuclear axis, forming σ₂ₚ / σ*₂ₚ.",
    },
    "pp-side": {
      title: "pₓ + pₓ Side-by-Side (π symmetry)",
      S: (0.55 * Math.exp(-dist * 0.45)).toFixed(2),
      note: "Parallel p orbitals overlap both above and below the internuclear axis, forming π₂ₚ / π*₂ₚ.",
    },
  }[pair];

  return (
    <div className="paper my-6 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-surface px-5 py-3">
        <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-primary">
          Atomic Orbital Overlap Integral Explorer (S_AB)
        </p>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => {
            setPair("sp-head");
            setDist(1.8);
          }}
        >
          <RotateCcw className="size-3.5" />
          Reset
        </Button>
      </div>
      <div className="grid gap-5 p-5 sm:grid-cols-2">
        <div className="space-y-3 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ["ss", "s + s"],
                ["sp-head", "s + p_z (head-on)"],
                ["sp-side", "s + pₓ (orthogonal)"],
                ["pp-head", "p_z + p_z (σ)"],
                ["pp-side", "pₓ + pₓ (π)"],
              ] as const
            ).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                onClick={() => setPair(k)}
                className={`rounded border px-2.5 py-1 font-mono ${
                  pair === k ? "border-primary bg-primary text-primary-foreground" : "bg-card"
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
          <div>
            <div className="flex justify-between font-mono text-muted-foreground">
              <span>Internuclear Separation R</span>
              <span>{dist.toFixed(1)} a₀</span>
            </div>
            <input
              type="range"
              min={1.0}
              max={5.0}
              step={0.2}
              value={dist}
              onChange={(e) => setDist(Number(e.target.value))}
              className="mt-1 w-full accent-primary"
            />
          </div>
        </div>

        <div className="rounded-md border bg-surface/70 p-4 text-xs leading-relaxed">
          <p className="font-semibold text-foreground">{info.title}</p>
          <p className="mt-1.5 font-mono text-sm text-primary">
            Conceptual Overlap |S_AB| ≈ {info.S}
          </p>
          <p className="mt-2 text-muted-foreground">{info.note}</p>
        </div>
      </div>
    </div>
  );
}

// 4. Wavefunction Interference Explorer
export function WaveInterferenceMoDemo() {
  const [phase, setPhase] = useState<1 | -1>(1);
  const [R, setR] = useState(2.0);

  const { pathA, pathB, pathSum, pathDens } = useMemo(() => {
    const toPath = (fn: (z: number) => number) => {
      const pts: string[] = [];
      for (let i = 0; i <= 120; i++) {
        const z = -4.5 + (i / 120) * 9.0;
        const sx = 20 + ((z + 4.5) / 9.0) * 340;
        const sy = 105 - fn(z) * 48;
        pts.push(`${i === 0 ? "M" : "L"}${sx.toFixed(1)},${sy.toFixed(1)}`);
      }
      return pts.join(" ");
    };
    const phiA = (z: number) => Math.exp(-Math.abs(z + R / 2));
    const phiB = (z: number) => phase * Math.exp(-Math.abs(z - R / 2));
    const sum = (z: number) => 0.72 * (phiA(z) + phiB(z));
    const dens = (z: number) => Math.pow(sum(z), 2);
    return {
      pathA: toPath(phiA),
      pathB: toPath(phiB),
      pathSum: toPath(sum),
      pathDens: toPath(dens),
    };
  }, [phase, R]);

  return (
    <div className="paper my-6 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-surface px-5 py-3">
        <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-primary">
          1D Wavefunction Interference Explorer (φ_A ± φ_B)
        </p>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setPhase(1)}
            className={`rounded border px-2.5 py-1 text-xs font-medium ${
              phase === 1 ? "border-primary bg-primary text-primary-foreground" : "bg-card"
            }`}
          >
            In-Phase (φ_A + φ_B)
          </button>
          <button
            type="button"
            onClick={() => setPhase(-1)}
            className={`rounded border px-2.5 py-1 text-xs font-medium ${
              phase === -1 ? "border-primary bg-primary text-primary-foreground" : "bg-card"
            }`}
          >
            Out-of-Phase (φ_A − φ_B)
          </button>
        </div>
      </div>

      <div className="p-5 space-y-3">
        <svg viewBox="0 0 380 175" className="h-48 w-full rounded border bg-background/70">
          <line x1="20" x2="360" y1="105" y2="105" stroke="#94A3B8" strokeWidth="1" />
          <path d={pathA} fill="none" stroke="#94A3B8" strokeDasharray="4 3" strokeWidth="1.4" />
          <path d={pathB} fill="none" stroke="#CBD5E1" strokeDasharray="4 3" strokeWidth="1.4" />
          <path d={pathSum} fill="none" stroke="#2878C7" strokeWidth="2.2" />
          <path d={pathDens} fill="none" stroke="#0EA5E9" strokeWidth="2.4" />
        </svg>
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap gap-3 text-muted-foreground">
            <span>Dashed grey: φ_A, φ_B</span>
            <span className="text-[#2878C7] font-medium">Solid blue: ψ = N(φ_A ± φ_B)</span>
            <span className="text-sky-600 font-medium">Cyan: |ψ|² (probability density)</span>
          </div>
          <label className="flex items-center gap-2 font-mono">
            <span>R = {R.toFixed(1)} a₀</span>
            <input
              type="range"
              min={1.0}
              max={4.0}
              step={0.2}
              value={R}
              onChange={(e) => setR(Number(e.target.value))}
              className="w-28 accent-primary"
            />
          </label>
        </div>
      </div>
    </div>
  );
}

// 5 & 6. Bonding and Antibonding Wrappers
export function BondingOrbitalViewerDemo() {
  return <MolecularOrbital3DViewer initialOrbital="sigma1s" />;
}

export function AntibondingOrbitalViewerDemo() {
  return <MolecularOrbital3DViewer initialOrbital="sigma1s*" />;
}

// 7. Interactive MO Energy Diagram Generator (H2 through F2)
type MoleculeId = "H2" | "He2" | "Li2" | "Be2" | "B2" | "C2" | "N2" | "O2" | "F2";

type MOLevelDef = { id: string; label: string; kind: "b" | "a"; slots: number; deg: number };

const H_HE_LEVELS: MOLevelDef[] = [
  { id: "s1s*", label: "σ*₁ₛ", kind: "a", slots: 2, deg: 1 },
  { id: "s1s", label: "σ₁ₛ", kind: "b", slots: 2, deg: 1 },
];

const MIXED_2_LEVELS: MOLevelDef[] = [
  { id: "s2p*", label: "σ*₂ₚ", kind: "a", slots: 2, deg: 1 },
  { id: "p2p*", label: "π*₂ₚ", kind: "a", slots: 4, deg: 2 },
  { id: "s2p", label: "σ₂ₚ", kind: "b", slots: 2, deg: 1 },
  { id: "p2p", label: "π₂ₚ", kind: "b", slots: 4, deg: 2 },
  { id: "s2s*", label: "σ*₂ₛ", kind: "a", slots: 2, deg: 1 },
  { id: "s2s", label: "σ₂ₛ", kind: "b", slots: 2, deg: 1 },
];

const UNMIXED_2_LEVELS: MOLevelDef[] = [
  { id: "s2p*", label: "σ*₂ₚ", kind: "a", slots: 2, deg: 1 },
  { id: "p2p*", label: "π*₂ₚ", kind: "a", slots: 4, deg: 2 },
  { id: "p2p", label: "π₂ₚ", kind: "b", slots: 4, deg: 2 },
  { id: "s2p", label: "σ₂ₚ", kind: "b", slots: 2, deg: 1 },
  { id: "s2s*", label: "σ*₂ₛ", kind: "a", slots: 2, deg: 1 },
  { id: "s2s", label: "σ₂ₛ", kind: "b", slots: 2, deg: 1 },
];

const MOLECULE_DEFAULTS: Record<
  MoleculeId,
  { valenceE: number; levels: MOLevelDef[]; note: string }
> = {
  H2: {
    valenceE: 2,
    levels: H_HE_LEVELS,
    note: "2 valence electrons in σ₁ₛ → BO = 1, diamagnetic.",
  },
  He2: { valenceE: 4, levels: H_HE_LEVELS, note: "2 in σ₁ₛ and 2 in σ*₁ₛ → BO = 0 (unstable)." },
  Li2: {
    valenceE: 2,
    levels: MIXED_2_LEVELS,
    note: "2 valence electrons in σ₂ₛ → BO = 1, diamagnetic.",
  },
  Be2: { valenceE: 4, levels: MIXED_2_LEVELS, note: "σ₂ₛ² σ*₂ₛ² → BO = 0." },
  B2: {
    valenceE: 6,
    levels: MIXED_2_LEVELS,
    note: "s–p mixing places π₂ₚ below σ₂ₚ! 2 unpaired electrons in π₂ₚ → BO = 1, paramagnetic.",
  },
  C2: {
    valenceE: 8,
    levels: MIXED_2_LEVELS,
    note: "s–p mixing places π₂ₚ below σ₂ₚ → (π₂ₚ)⁴, BO = 2, diamagnetic (two π bonds!).",
  },
  N2: {
    valenceE: 10,
    levels: MIXED_2_LEVELS,
    note: "s–p mixing places π₂ₚ below σ₂ₚ → (π₂ₚ)⁴(σ₂ₚ)², BO = 3, diamagnetic.",
  },
  O2: {
    valenceE: 12,
    levels: UNMIXED_2_LEVELS,
    note: "Large 2s–2p gap keeps σ₂ₚ below π₂ₚ → (π*₂ₚ)² has 2 unpaired spins: BO = 2, paramagnetic!",
  },
  F2: {
    valenceE: 14,
    levels: UNMIXED_2_LEVELS,
    note: "σ₂ₚ below π₂ₚ → (π*₂ₚ)⁴, BO = 1, diamagnetic.",
  },
};

export function MoDiagramGeneratorDemo({
  defaultMolecule = "O2",
}: {
  defaultMolecule?: MoleculeId;
}) {
  const [mol, setMol] = useState<MoleculeId>(defaultMolecule);
  const [electronCount, setElectronCount] = useState<number>(
    MOLECULE_DEFAULTS[defaultMolecule].valenceE,
  );

  const spec = MOLECULE_DEFAULTS[mol];
  const maxE = spec.levels.reduce((s, l) => s + l.slots, 0);

  const selectMol = (m: MoleculeId) => {
    setMol(m);
    setElectronCount(MOLECULE_DEFAULTS[m].valenceE);
  };

  // Fill from bottom (last index in levels array is lowest energy)
  const filledLevels = useMemo(() => {
    const rev = [...spec.levels].reverse();
    let rem = electronCount;
    const map: Record<string, number> = {};
    for (const lvl of rev) {
      const take = Math.min(rem, lvl.slots);
      map[lvl.id] = take;
      rem -= take;
    }
    return map;
  }, [spec.levels, electronCount]);

  let nb = 0;
  let na = 0;
  let unpaired = 0;
  for (const lvl of spec.levels) {
    const c = filledLevels[lvl.id] ?? 0;
    if (lvl.kind === "b") nb += c;
    else na += c;
    if (lvl.deg === 1) unpaired += c === 1 ? 1 : 0;
    else unpaired += c <= 2 ? c : 4 - c;
  }
  const bo = (nb - na) / 2;

  return (
    <div className="paper my-6 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-surface px-5 py-3">
        <div>
          <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-primary">
            Interactive Molecular Orbital Energy Diagram Generator
          </p>
          <p className="text-xs text-muted-foreground">
            Includes s–p mixing ordering (B₂, C₂, N₂) vs. unmixed ordering (O₂, F₂)
          </p>
        </div>
        <Button type="button" variant="outline" size="sm" onClick={() => selectMol(mol)}>
          <RotateCcw className="size-3.5" />
          Reset Electrons
        </Button>
      </div>

      <div className="p-5 space-y-4">
        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(MOLECULE_DEFAULTS) as MoleculeId[]).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => selectMol(m)}
              className={`rounded border px-2.5 py-1 font-mono text-xs ${
                mol === m ? "border-primary bg-primary text-primary-foreground" : "bg-card"
              }`}
            >
              {m}
            </button>
          ))}
        </div>

        <div className="grid gap-5 md:grid-cols-[minmax(0,1fr)_15rem]">
          <div className="rounded-lg border bg-background/70 p-4 space-y-2.5">
            {spec.levels.map((lvl) => {
              const c = filledLevels[lvl.id] ?? 0;
              const boxes = Array.from({ length: lvl.deg }, (_, i) => {
                const up = c > i;
                const down = c > i + lvl.deg;
                return { up, down };
              });
              return (
                <div key={lvl.id} className="flex items-center justify-between gap-3 text-xs">
                  <span className="w-12 font-mono font-semibold text-primary">{lvl.label}</span>
                  <div className="flex gap-2">
                    {boxes.map((b, idx) => (
                      <div
                        key={idx}
                        className="flex h-7 w-12 items-center justify-center rounded border bg-card font-mono text-xs font-semibold text-foreground"
                      >
                        {b.up ? "↑" : ""}
                        {b.down ? "↓" : ""}
                      </div>
                    ))}
                  </div>
                  <span className="w-20 text-right font-mono text-muted-foreground">
                    {lvl.kind === "b" ? "Bonding" : "Antibond."}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between rounded border bg-surface/70 px-3 py-2">
              <span className="font-mono">Valence e⁻: {electronCount}</span>
              <div className="flex gap-1">
                <button
                  type="button"
                  onClick={() => setElectronCount((c) => Math.max(0, c - 1))}
                  className="rounded border bg-card px-2 py-0.5 font-mono"
                >
                  −
                </button>
                <button
                  type="button"
                  onClick={() => setElectronCount((c) => Math.min(maxE, c + 1))}
                  className="rounded border bg-card px-2 py-0.5 font-mono"
                >
                  +
                </button>
              </div>
            </div>
            <div className="rounded border bg-surface/70 p-3 space-y-1">
              <p>
                Bonding N_b = {nb} · Antibonding N_a = {na}
              </p>
              <p className="font-mono text-sm font-semibold text-primary">
                Bond Order = {bo.toFixed(1)}
              </p>
              <p>
                Magnetic character:{" "}
                <strong>
                  {unpaired > 0 ? `Paramagnetic (${unpaired} unpaired)` : "Diamagnetic"}
                </strong>
              </p>
            </div>
            <p className="text-muted-foreground leading-relaxed">{spec.note}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function H2MoExplorerDemo() {
  return <MoDiagramGeneratorDemo defaultMolecule="H2" />;
}

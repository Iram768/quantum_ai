import type { ReactNode } from "react";

import { plotPath } from "@/lib/function-graph";

import { Blob, Figure, Level, Lobe, Note, Nucleus, Rule, Spin, Sub } from "./primitives";

const VIEW = "0 0 320 190";
const PRIMARY = "var(--primary)";
const AQUA = "var(--aqua)";

/** Module 01: Function graph, coordinate axes, vector arrow and wave. */
function FoundationsArt() {
  const toX = (x: number) => 36 + (x * 246) / (4 * Math.PI);
  const toY = (y: number) => 104 - 46 * y;
  return (
    <>
      {/* Subtle graph grid */}
      {[96, 158, 220, 282].map((x) => (
        <Rule key={`gx-${x}`} x1={x} y1={24} x2={x} y2={166} opacity={0.14} dashed />
      ))}
      {[58, 150].map((y) => (
        <Rule key={`gy-${y}`} x1={24} y1={y} x2={296} y2={y} opacity={0.14} dashed />
      ))}
      {/* Axes */}
      <Rule x1={24} y1={104} x2={298} y2={104} opacity={0.65} />
      <Rule x1={36} y1={170} x2={36} y2={20} opacity={0.65} />
      <path
        d="M292 100L298 104L292 108M32 26L36 20L40 26"
        stroke="currentColor"
        strokeOpacity={0.65}
        strokeWidth={0.9}
      />
      {/* Secondary function curve: decaying cosine */}
      <path
        d={plotPath((x) => Math.cos(x) * Math.exp(-x * 0.08), 0, 4 * Math.PI, toX, toY, 120)}
        stroke={AQUA}
        strokeWidth={1.6}
        strokeDasharray="4 3"
      />
      {/* Primary sine wave */}
      <path
        d={plotPath(Math.sin, 0, 4 * Math.PI, toX, toY, 120)}
        stroke={PRIMARY}
        strokeWidth={2.4}
      />
      {/* Highlighted wavelength bracket */}
      <path
        d={`M${toX(0)} 44V38H${toX(2 * Math.PI)}V44`}
        stroke={PRIMARY}
        strokeOpacity={0.7}
        strokeWidth={1}
      />
      <Note x={toX(Math.PI)} y={33} math size={12} strong>
        λ
      </Note>
      {/* Vector arrow in lower left quadrant */}
      <path
        d="M36 104L118 72M110 71L118 72L113 79"
        style={{ stroke: "var(--foreground)" }}
        strokeWidth={1.3}
      />
      <circle cx={36} cy={104} r={2.2} style={{ fill: "var(--foreground)" }} />
      <Note x={94} y={67} math size={10} strong>
        v
      </Note>
      <Note x={294} y={120} math size={11}>
        x
      </Note>
      <Note x={46} y={28} math size={11}>
        f(x)
      </Note>
      <Note x={292} y={32} anchor="end" size={8.5}>
        y = A sin(kx)
      </Note>
    </>
  );
}

/** Module 02: Double-slit interference pattern alongside a quantum wavefunction. */
function QuantumMechanicsArt() {
  const waveX = (x: number) => 242 + x * 17;
  const psi = (x: number) => Math.exp(-(x * x) / 2.8) * Math.cos(5 * x);
  const env = (x: number) => Math.exp(-(x * x) / 2.8);
  const fringe = (y: number) => Math.cos((y - 95) * 0.14) ** 2 * Math.exp(-(((y - 95) / 56) ** 2));

  return (
    <>
      {/* Left panel: Double-slit barrier & wavefronts */}
      <Note x={22} y={22} anchor="start" size={8}>
        DOUBLE-SLIT
      </Note>
      {/* Incoming plane waves */}
      {[20, 32, 44].map((x) => (
        <Rule key={x} x1={x} y1={52} x2={x} y2={138} opacity={0.45} />
      ))}
      {/* Barrier with two slits */}
      <line
        x1={58}
        y1={34}
        x2={58}
        y2={68}
        style={{ stroke: "var(--foreground)" }}
        strokeWidth={3}
        strokeLinecap="round"
      />
      <line
        x1={58}
        y1={80}
        x2={58}
        y2={110}
        style={{ stroke: "var(--foreground)" }}
        strokeWidth={3}
        strokeLinecap="round"
      />
      <line
        x1={58}
        y1={122}
        x2={58}
        y2={156}
        style={{ stroke: "var(--foreground)" }}
        strokeWidth={3}
        strokeLinecap="round"
      />
      {/* Expanding circular wavefronts from both slits */}
      {[18, 34, 50, 66, 82].map((r) => (
        <g key={r}>
          <path
            d={`M58 ${74 - r} A${r} ${r} 0 0 1 58 ${74 + r}`}
            stroke={PRIMARY}
            strokeOpacity={Math.max(0.18, 0.72 - r * 0.006)}
            strokeWidth={1.1}
          />
          <path
            d={`M58 ${116 - r} A${r} ${r} 0 0 1 58 ${116 + r}`}
            stroke={AQUA}
            strokeOpacity={Math.max(0.18, 0.72 - r * 0.006)}
            strokeWidth={1.1}
          />
        </g>
      ))}
      {/* Detector screen & interference intensity curve */}
      <line
        x1={146}
        y1={32}
        x2={146}
        y2={158}
        style={{ stroke: "var(--foreground)" }}
        strokeWidth={1.2}
      />
      <path
        d={`${plotPath(
          (t) => fringe(t),
          36,
          154,
          (y) => 146 + fringe(y) * 28,
          (y) => y,
          100,
        )}L146 154L146 36Z`}
        fill={AQUA}
        fillOpacity={0.28}
        stroke={PRIMARY}
        strokeWidth={1.4}
      />

      {/* Divider */}
      <Rule x1={186} y1={24} x2={186} y2={168} dashed opacity={0.35} />

      {/* Right panel: Quantum wavepacket */}
      <Note x={198} y={22} anchor="start" size={8}>
        WAVEFUNCTION
      </Note>
      <Rule x1={198} y1={72} x2={302} y2={72} opacity={0.55} />
      <path
        d={plotPath(psi, -2.5, 2.5, waveX, (y) => 72 - 30 * y, 120)}
        stroke={PRIMARY}
        strokeWidth={2}
      />
      <Rule x1={198} y1={146} x2={302} y2={146} opacity={0.55} />
      <path
        d={`${plotPath(
          (x) => env(x) ** 2,
          -2.5,
          2.5,
          waveX,
          (y) => 146 - 30 * y,
          120,
        )}L${waveX(2.5)} 146L${waveX(-2.5)} 146Z`}
        fill={AQUA}
        fillOpacity={0.26}
        stroke={AQUA}
        strokeWidth={1.6}
      />
      <Note x={298} y={48} anchor="end" math size={11} strong>
        ψ(x)
      </Note>
      <Note x={298} y={120} anchor="end" math size={11} strong>
        |ψ(x)|²
      </Note>
    </>
  );
}

/** Module 03: 1s, 2p and 3d atomic orbitals with accurate symmetry and nodal planes. */
function AtomicStructureArt() {
  return (
    <>
      {[60, 160, 260].map((cx) => (
        <g key={cx}>
          <Rule x1={cx - 42} y1={84} x2={cx + 42} y2={84} opacity={0.35} />
          <Rule x1={cx} y1={34} x2={cx} y2={134} opacity={0.35} />
        </g>
      ))}
      {/* 1s orbital */}
      <circle cx={60} cy={84} r={38} fill="url(#qc-cloud)" />
      <Blob cx={60} cy={84} rx={24} phase="a" />
      <Nucleus cx={60} cy={84} r={2} />

      {/* 2p orbital */}
      <Rule x1={118} y1={84} x2={202} y2={84} dashed opacity={0.65} />
      <Lobe x={160} y={84} scale={1.06} phase="a" />
      <Lobe x={160} y={84} angle={180} scale={1.06} phase="b" />
      <Nucleus cx={160} cy={84} r={2.2} />

      {/* 3d orbital */}
      {[45, 135, 225, 315].map((angle, i) => (
        <Lobe key={angle} x={260} y={84} angle={angle} scale={0.96} phase={i % 2 ? "b" : "a"} />
      ))}
      <Nucleus cx={260} cy={84} r={2.2} />

      {(
        [
          [60, "1s", "n=1, ℓ=0"],
          [160, "2p", "n=2, ℓ=1"],
          [260, "3d", "n=3, ℓ=2"],
        ] as const
      ).map(([x, label, qn]) => (
        <g key={label}>
          <Note x={x} y={156} math size={15} strong>
            {label}
          </Note>
          <Note x={x} y={172} size={8}>
            {qn}
          </Note>
        </g>
      ))}
    </>
  );
}

/** Module 04 (featured): Bonding vs antibonding orbital comparison + MO energy diagram. */
function MolecularOrbitalArt() {
  return (
    <>
      {/* Left half: Bonding vs antibonding spatial comparison */}
      <Note x={86} y={20} size={8} strong>
        ORBITAL OVERLAP
      </Note>
      {/* Antibonding σ* (top) */}
      <Rule x1={86} y1={34} x2={86} y2={86} dashed opacity={0.7} />
      <Blob cx={62} cy={60} rx={19} ry={16} phase="a" />
      <Blob cx={110} cy={60} rx={19} ry={16} phase="b" />
      <Nucleus cx={60} cy={60} r={2.2} />
      <Nucleus cx={112} cy={60} r={2.2} />
      <Note x={144} y={63} anchor="start" math size={11} strong>
        σ*
      </Note>
      <Note x={86} y={96} size={7.5}>
        destructive · node
      </Note>

      {/* Bonding σ (bottom) */}
      <ellipse cx={86} cy={136} rx={52} ry={24} fill="url(#qc-cloud)" />
      <Blob cx={86} cy={136} rx={42} ry={18} phase="a" />
      <Nucleus cx={64} cy={136} r={2.2} />
      <Nucleus cx={108} cy={136} r={2.2} />
      <Note x={144} y={139} anchor="start" math size={11} strong>
        σ
      </Note>
      <Note x={86} y={168} size={7.5}>
        constructive · bonding
      </Note>

      {/* Divider */}
      <Rule x1={168} y1={24} x2={168} y2={170} dashed opacity={0.35} />

      {/* Right half: MO Energy-Level Diagram (H₂) */}
      <Note x={246} y={20} size={8} strong>
        MO ENERGY DIAGRAM
      </Note>
      <path
        d="M188 160V36M184 42L188 36L192 42"
        stroke="currentColor"
        strokeOpacity={0.6}
        strokeWidth={0.9}
      />
      <Note x={182} y={40} anchor="end" math size={10}>
        E
      </Note>
      {/* Correlation lines */}
      <Rule x1={219} y1={98} x2={233} y2={58} dashed opacity={0.55} />
      <Rule x1={275} y1={98} x2={261} y2={58} dashed opacity={0.55} />
      <Rule x1={219} y1={98} x2={233} y2={138} dashed opacity={0.55} />
      <Rule x1={275} y1={98} x2={261} y2={138} dashed opacity={0.55} />
      {/* Atomic orbital levels */}
      <Level x1={196} x2={219} y={98} phase="a" />
      <Level x1={275} x2={298} y={98} phase="a" />
      <Spin x={208} y={98} up />
      <Spin x={286} y={98} up={false} />
      {/* Molecular orbital levels */}
      <Level x1={233} x2={261} y={58} phase="b" />
      <Level x1={233} x2={261} y={138} phase="a" />
      <Spin x={243} y={138} up />
      <Spin x={251} y={138} up={false} />
      {/* Labels */}
      <Note x={247} y={48} math size={11} strong>
        σ*<Sub>1s</Sub>
      </Note>
      <Note x={247} y={158} math size={11} strong>
        σ<Sub>1s</Sub>
      </Note>
      <Note x={208} y={118} size={7.5}>
        1s
      </Note>
      <Note x={286} y={118} size={7.5}>
        1s
      </Note>
      <Note x={247} y={172} size={7.5}>
        BO = 1 · H₂
      </Note>
    </>
  );
}

/** Module 05: Molecular geometries (tetrahedral & bent) and electron density contours. */
function ChemicalBondingArt() {
  const bond = { stroke: "var(--foreground)", strokeWidth: 1.8, strokeLinecap: "round" as const };
  return (
    <>
      {/* Tetrahedral CH₄ */}
      <g transform="translate(86 86)">
        <line x1={0} y1={0} x2={0} y2={-48} style={bond} />
        <line x1={0} y1={0} x2={-42} y2={28} style={bond} />
        <path d="M0 0L40 32L32 39Z" style={{ fill: "var(--foreground)" }} />
        <line x1={0} y1={0} x2={46} y2={-12} style={bond} strokeDasharray="2.5 3.5" />
        <path d="M0 -20A20 20 0 0 0 -17 11" stroke={AQUA} strokeWidth={1.2} />
        <Note x={-32} y={-8} size={8.5}>
          109.5°
        </Note>
        <circle cx={0} cy={0} r={10} fill="url(#qc-phase-a)" />
        {[
          [0, -48],
          [-42, 28],
          [38, 35],
          [46, -12],
        ].map(([cx, cy]) => (
          <circle
            key={`${cx}-${cy}`}
            cx={cx}
            cy={cy}
            r={6}
            style={{ fill: "var(--card)", stroke: "var(--foreground)" }}
            strokeWidth={1.3}
          />
        ))}
        <Note x={0} y={66} size={9} strong>
          Tetrahedral (sp³)
        </Note>
      </g>

      <Rule x1={164} y1={24} x2={164} y2={168} dashed opacity={0.35} />

      {/* Electron density contours ρ(r) around a covalent bond */}
      <g transform="translate(242 84)">
        <ellipse cx={0} cy={0} rx={58} ry={40} fill="url(#qc-cloud)" />
        {[
          [52, 35, 0.35],
          [40, 26, 0.55],
          [28, 17, 0.78],
        ].map(([rx, ry, op]) => (
          <ellipse
            key={rx}
            cx={0}
            cy={0}
            rx={rx}
            ry={ry}
            stroke={PRIMARY}
            strokeWidth={0.95}
            strokeOpacity={op}
            strokeDasharray={rx === 52 ? "3 3" : undefined}
          />
        ))}
        <line x1={-16} y1={0} x2={16} y2={0} stroke={AQUA} strokeWidth={2.5} />
        <Nucleus cx={-16} cy={0} r={3} />
        <Nucleus cx={16} cy={0} r={3} />
        <Note x={0} y={68} math size={11} strong>
          ρ(r) density
        </Note>
      </g>
    </>
  );
}

/** Module 06: Potential energy surface with energy minimum and SCF calculation block. */
function ComputationalChemArt() {
  const toX = (r: number) => 28 + r * 42;
  const toY = (v: number) => 142 - v * 84;
  const morse = (r: number) => (1 - Math.exp(-1.55 * (r - 1.25))) ** 2;
  return (
    <>
      <Rule x1={28} y1={24} x2={28} y2={156} opacity={0.65} />
      <Rule x1={28} y1={156} x2={212} y2={156} opacity={0.65} />
      <Rule x1={28} y1={toY(1)} x2={208} y2={toY(1)} dashed opacity={0.45} />
      <Rule x1={toX(1.25)} y1={142} x2={toX(1.25)} y2={156} dashed opacity={0.55} />
      {/* Vibrational energy levels inside well */}
      {[0.14, 0.34, 0.56].map((v) => (
        <Rule
          key={v}
          x1={toX(1.25) - 20 - v * 28}
          y1={toY(v)}
          x2={toX(1.25) + 22 + v * 36}
          y2={toY(v)}
          opacity={0.35}
        />
      ))}
      <path d={plotPath(morse, 0.72, 4.1, toX, toY, 120)} stroke={PRIMARY} strokeWidth={2.2} />
      <circle cx={toX(1.25)} cy={142} r={4} fill={AQUA} stroke={PRIMARY} strokeWidth={1.2} />
      <Note x={36} y={32} math size={11} strong>
        E(R)
      </Note>
      <Note x={208} y={170} math size={11}>
        R
      </Note>
      <Note x={toX(1.25)} y={170} math size={10} strong>
        R<Sub>e</Sub>
      </Note>
      <Note x={206} y={50} anchor="end" size={7.5}>
        dissociation
      </Note>

      {/* Right side: compact SCF workflow card */}
      <rect
        x={224}
        y={32}
        width={80}
        height={118}
        rx={6}
        style={{ fill: "var(--card)" }}
        stroke="currentColor"
        strokeOpacity={0.35}
      />
      <Note x={264} y={49} size={7.5} strong>
        SCF LOOP
      </Note>
      {["Basis Set", "Fock Mat.", "Solve C", "Converge"].map((step, i) => (
        <g key={step} transform={`translate(232 ${60 + i * 21})`}>
          <rect
            width={64}
            height={14}
            rx={3}
            style={{ fill: i === 3 ? "var(--primary)" : "var(--surface)" }}
            fillOpacity={i === 3 ? 0.14 : 1}
            stroke={i === 3 ? PRIMARY : "var(--border)"}
            strokeWidth={0.8}
          />
          <Note x={32} y={10} size={6.5} strong={i === 3}>
            {step}
          </Note>
        </g>
      ))}
    </>
  );
}

/** Module 07: Molecular electrostatic potential map alongside an IR spectrum. */
function MolecularPropertiesArt() {
  const irPath = plotPath(
    (x) => {
      const p1 = 0.72 * Math.exp(-(((x - 0.18) / 0.04) ** 2));
      const p2 = 0.34 * Math.exp(-(((x - 0.42) / 0.025) ** 2));
      const p3 = 0.85 * Math.exp(-(((x - 0.64) / 0.03) ** 2));
      const p4 = 0.5 * Math.exp(-(((x - 0.82) / 0.035) ** 2));
      return 1 - (p1 + p2 + p3 + p4);
    },
    0,
    1,
    (t) => 168 + t * 130,
    (y) => 136 - y * 92,
    140,
  );
  return (
    <>
      {/* Left: MEP map */}
      <Note x={80} y={22} size={8} strong>
        MEP MAP (H₂O)
      </Note>
      <ellipse
        cx={80}
        cy={88}
        rx={52}
        ry={42}
        style={{ fill: "var(--card)" }}
        stroke="currentColor"
        strokeOpacity={0.35}
      />
      <circle cx={80} cy={68} r={34} fill="url(#qc-negative)" />
      <circle cx={54} cy={104} r={24} fill="url(#qc-positive)" />
      <circle cx={106} cy={104} r={24} fill="url(#qc-positive)" />
      <Note x={80} y={69} size={8} strong>
        δ−
      </Note>
      <Note x={54} y={108} size={7.5} strong>
        δ+
      </Note>
      <Note x={106} y={108} size={7.5} strong>
        δ+
      </Note>
      <rect x={42} y={144} width={76} height={6} rx={3} fill="url(#qc-mep-scale)" />
      <Note x={34} y={150} size={8}>
        −
      </Note>
      <Note x={126} y={150} size={8}>
        +
      </Note>

      <Rule x1={150} y1={24} x2={150} y2={166} dashed opacity={0.35} />

      {/* Right: IR Spectrum */}
      <Note x={232} y={22} size={8} strong>
        IR SPECTRUM
      </Note>
      <Rule x1={168} y1={38} x2={168} y2={140} opacity={0.65} />
      <Rule x1={168} y1={140} x2={298} y2={140} opacity={0.65} />
      <path d={irPath} stroke={PRIMARY} strokeWidth={1.8} />
      <Note x={190} y={128} size={6.5}>
        O–H
      </Note>
      <Note x={251} y={134} size={6.5}>
        C=O
      </Note>
      <Note x={233} y={158} size={7.5}>
        Wavenumber (cm⁻¹)
      </Note>
      <Note x={162} y={48} anchor="end" size={7}>
        %T
      </Note>
    </>
  );
}

/** Module 08: Gaussian / GaussView-style computational chemistry interface & workflow. */
function PracticalCompArt() {
  const ring = [0, 1, 2, 3, 4, 5].map((i) => {
    const a = (Math.PI / 3) * i - Math.PI / 2;
    return [92 + 30 * Math.cos(a), 102 + 30 * Math.sin(a)] as const;
  });
  const hexagon = `${ring.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("")}Z`;
  return (
    <>
      <rect
        x={22}
        y={18}
        width={276}
        height={154}
        rx={9}
        style={{ fill: "var(--card)" }}
        stroke="currentColor"
        strokeOpacity={0.45}
      />
      <Rule x1={22} y1={42} x2={298} y2={42} opacity={0.45} />
      <Rule x1={166} y1={42} x2={166} y2={172} opacity={0.4} />
      {[36, 48, 60].map((cx) => (
        <circle key={cx} cx={cx} cy={30} r={3} fill="currentColor" fillOpacity={0.35} />
      ))}
      <Note x={286} y={33} anchor="end" size={7.5}>
        benzene.gjf
      </Note>

      {/* Aromatic ring structure */}
      <circle cx={92} cy={102} r={44} fill="url(#qc-cloud)" />
      <path d={hexagon} style={{ stroke: "var(--foreground)" }} strokeWidth={1.6} />
      <circle cx={92} cy={102} r={17} stroke={AQUA} strokeWidth={1.3} strokeDasharray="3 3" />
      {ring.map(([x, y]) => (
        <circle
          key={`${x.toFixed(1)}-${y.toFixed(1)}`}
          cx={x}
          cy={y}
          r={5.5}
          fill="url(#qc-phase-a)"
        />
      ))}
      <Note x={92} y={156} size={7.5}>
        C₆H₆ · Optimised
      </Note>

      {/* Gaussian input / workflow panel */}
      <Note x={178} y={62} anchor="start" size={8} strong>
        #p opt freq
      </Note>
      <Note x={178} y={76} anchor="start" size={8} strong>
        b3lyp/6-31g(d)
      </Note>
      <Rule x1={178} y1={86} x2={284} y2={86} opacity={0.3} />
      {["01 Build", "02 Optimise", "03 Freq & MO", "04 Interpret"].map((label, idx) => (
        <g key={label} transform={`translate(178 ${96 + idx * 17})`}>
          <circle
            cx={4}
            cy={4}
            r={3}
            fill={idx === 3 ? AQUA : PRIMARY}
            fillOpacity={idx === 3 ? 1 : 0.75}
          />
          <Note x={14} y={7} anchor="start" size={7.5}>
            {label}
          </Note>
        </g>
      ))}
    </>
  );
}

const OVERVIEW_ART: Record<string, () => ReactNode> = {
  "01": FoundationsArt,
  "02": QuantumMechanicsArt,
  "03": AtomicStructureArt,
  "04": MolecularOrbitalArt,
  "05": ChemicalBondingArt,
  "06": ComputationalChemArt,
  "07": MolecularPropertiesArt,
  "08": PracticalCompArt,
};

/** Detailed scientific illustration for the Study Modules overview cards and module detail headers. */
export function ModuleOverviewArt({ id, label }: { id: string; label: string }) {
  const Art = OVERVIEW_ART[id];
  if (!Art) return null;
  return (
    <Figure label={label} viewBox={VIEW}>
      <Art />
    </Figure>
  );
}

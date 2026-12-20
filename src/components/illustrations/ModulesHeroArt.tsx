import { Tex } from "@/components/site/Tex";

import { Blob, Level, Lobe, Note, Nucleus, Rule, Spin } from "./primitives";

/**
 * Editorial scientific illustration for the Study Modules hero:
 * atomic orbitals drawn over coordinate axes combining into molecular orbitals.
 */
export function ModulesHeroArt() {
  return (
    <figure className="relative mx-auto aspect-[4/3] w-full max-w-[34rem]">
      <svg
        viewBox="-220 -165 440 330"
        role="img"
        aria-label="Atomic orbitals combining on coordinate axes to form bonding and antibonding molecular orbitals"
        className="h-full w-full animate-float text-muted-foreground"
        fill="none"
      >
        {/* Subtle coordinate grid & axes */}
        {[-160, -80, 0, 80, 160].map((x) => (
          <line
            key={`gx-${x}`}
            x1={x}
            y1={-150}
            x2={x}
            y2={150}
            stroke="currentColor"
            strokeOpacity={x === 0 ? 0.45 : 0.14}
            strokeWidth={x === 0 ? 0.8 : 0.5}
            strokeDasharray={x === 0 ? undefined : "2 5"}
          />
        ))}
        {[-120, -60, 0, 60, 120].map((y) => (
          <line
            key={`gy-${y}`}
            x1={-205}
            y1={y}
            x2={205}
            y2={y}
            stroke="currentColor"
            strokeOpacity={y === 0 ? 0.45 : 0.14}
            strokeWidth={y === 0 ? 0.8 : 0.5}
            strokeDasharray={y === 0 ? undefined : "2 5"}
          />
        ))}
        {/* Axis arrows */}
        <path
          d="M199 -4L205 0L199 4M-4 -144L0 -150L4 -144"
          stroke="currentColor"
          strokeOpacity={0.55}
          strokeWidth={0.8}
        />
        <Note x={198} y={14} math size={11}>
          x
        </Note>
        <Note x={10} y={-141} math size={11}>
          z
        </Note>

        {/* Reference concentric circles around origin */}
        {[64, 118].map((r) => (
          <circle
            key={r}
            cx={0}
            cy={0}
            r={r}
            stroke="currentColor"
            strokeOpacity={0.18}
            strokeWidth={0.7}
            strokeDasharray="3 5"
          />
        ))}

        {/* Top-left & Top-right: 2p atomic orbital precursors */}
        <g transform="translate(-122 -58)">
          <circle r={34} fill="url(#qc-cloud)" className="animate-glow" />
          <Lobe x={0} y={0} angle={-90} scale={0.92} phase="a" />
          <Lobe x={0} y={0} angle={90} scale={0.92} phase="b" />
          <Nucleus cx={0} cy={0} r={2.4} />
          <Note x={0} y={36} math size={10}>
            2p
            <tspan baselineShift="sub" fontSize="70%">
              A
            </tspan>
          </Note>
        </g>

        <g transform="translate(122 -58)">
          <circle r={34} fill="url(#qc-cloud-b)" className="animate-glow" />
          <Lobe x={0} y={0} angle={90} scale={0.92} phase="a" />
          <Lobe x={0} y={0} angle={-90} scale={0.92} phase="b" />
          <Nucleus cx={0} cy={0} r={2.4} />
          <Note x={0} y={36} math size={10}>
            2p
            <tspan baselineShift="sub" fontSize="70%">
              B
            </tspan>
          </Note>
        </g>

        {/* Guiding dashed MO correlation lines */}
        <Rule x1={-88} y1={-58} x2={-48} y2={-96} dashed opacity={0.42} />
        <Rule x1={88} y1={-58} x2={48} y2={-96} dashed opacity={0.42} />
        <Rule x1={-88} y1={-58} x2={-48} y2={42} dashed opacity={0.42} />
        <Rule x1={88} y1={-58} x2={48} y2={42} dashed opacity={0.42} />

        {/* Upper center: antibonding orbital (σ*) with nodal plane */}
        <g transform="translate(0 -92)">
          <Rule x1={0} y1={-34} x2={0} y2={34} dashed opacity={0.65} />
          <Blob cx={-34} cy={0} rx={22} ry={17} phase="a" />
          <Blob cx={34} cy={0} rx={22} ry={17} phase="b" />
          <Nucleus cx={-36} cy={0} r={2.4} />
          <Nucleus cx={36} cy={0} r={2.4} />
          <Note x={0} y={-28} math size={10} strong>
            σ* (antibonding)
          </Note>
        </g>

        {/* Lower center: bonding molecular orbital (σ) */}
        <g transform="translate(0 46)">
          <ellipse cx={0} cy={0} rx={68} ry={34} fill="url(#qc-cloud)" className="animate-glow" />
          <Blob cx={0} cy={0} rx={52} ry={22} phase="a" />
          <Nucleus cx={-26} cy={0} r={2.8} />
          <Nucleus cx={26} cy={0} r={2.8} />
          {/* subtle orbital phase contour */}
          <ellipse
            cx={0}
            cy={0}
            rx={62}
            ry={28}
            stroke="var(--aqua)"
            strokeOpacity={0.45}
            strokeWidth={0.9}
            strokeDasharray="4 4"
          />
          <Note x={0} y={40} math size={10} strong>
            σ (bonding)
          </Note>
        </g>

        {/* Compact energy level mini-diagram in bottom right corner */}
        <g transform="translate(110 72)">
          <Rule x1={0} y1={48} x2={0} y2={-42} opacity={0.5} />
          <path
            d="M-3 -37L0 -42L3 -37"
            stroke="currentColor"
            strokeOpacity={0.6}
            strokeWidth={0.8}
          />
          <Note x={-7} y={-36} anchor="end" math size={9}>
            E
          </Note>
          <Level x1={14} x2={52} y={-24} phase="b" />
          <Level x1={14} x2={52} y={28} phase="a" />
          <Spin x={29} y={28} up />
          <Spin x={37} y={28} up={false} />
          <Note x={58} y={-21} anchor="start" size={7.5}>
            LUMO
          </Note>
          <Note x={58} y={31} anchor="start" size={7.5}>
            HOMO
          </Note>
        </g>
      </svg>

      {/* Clean scientific callout pills matching the homepage HeroAtom */}
      <figcaption className="pointer-events-none absolute inset-0 text-foreground">
        <span className="paper absolute left-0 top-1 px-3 py-1.5 text-[0.7rem] sm:left-1 sm:text-xs">
          <Tex>{"\\psi_{\\mathrm{MO}} = \\sum_i c_i\\,\\phi_i"}</Tex>
        </span>
        <span className="paper absolute bottom-2 left-0 px-3 py-1.5 text-[0.7rem] sm:left-1 sm:text-xs">
          <Tex>{"\\hat{H}\\psi = E\\psi"}</Tex>
        </span>
        <span className="absolute right-1 top-3 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-muted-foreground sm:right-2">
          Stage 01 · MO Theory
        </span>
      </figcaption>
    </figure>
  );
}

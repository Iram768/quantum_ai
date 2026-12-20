import { Blob, Figure, Lobe, Note, Nucleus, Rule, Sub } from "./primitives";

const VIEW = "0 0 320 180";

/** A p orbital drawn on three coordinate axes, with its nodal plane. */
export function ElectronOrbitalArt() {
  return (
    <Figure label="A p atomic orbital with two lobes of opposite phase on x, y and z axes" viewBox={VIEW}>
      <circle cx={160} cy={90} r={84} fill="url(#qc-cloud)" />
      <Rule x1={56} y1={90} x2={264} y2={90} />
      <Rule x1={160} y1={8} x2={160} y2={172} />
      <Rule x1={104} y1={134} x2={216} y2={46} opacity={0.35} />
      <ellipse
        cx={160}
        cy={90}
        rx={66}
        ry={17}
        stroke="currentColor"
        strokeOpacity={0.5}
        strokeDasharray="3 3"
        strokeWidth={0.8}
      />
      <Lobe x={160} y={90} scale={1.6} />
      <Lobe x={160} y={90} angle={180} scale={1.6} phase="b" />
      <Nucleus cx={160} cy={90} />
      <Note x={270} y={94} anchor="start" math size={12}>
        x
      </Note>
      <Note x={222} y={44} anchor="start" math size={12}>
        y
      </Note>
      <Note x={168} y={16} anchor="start" math size={12}>
        z
      </Note>
      <Note x={234} y={112} anchor="start" size={8}>
        nodal plane
      </Note>
    </Figure>
  );
}

/** Bonding (top) and antibonding (bottom) combinations of two s orbitals. */
export function BondingArt() {
  return (
    <Figure label="A bonding molecular orbital above an antibonding orbital with a node between the nuclei" viewBox={VIEW}>
      <Blob cx={170} cy={48} rx={72} ry={25} />
      <Nucleus cx={140} cy={48} />
      <Nucleus cx={200} cy={48} />
      <Blob cx={132} cy={130} rx={33} ry={25} />
      <Blob cx={208} cy={130} rx={33} ry={25} phase="b" />
      <Rule x1={170} y1={96} x2={170} y2={166} dashed />
      <Nucleus cx={140} cy={130} />
      <Nucleus cx={200} cy={130} />
      <Note x={46} y={53} math size={16} strong>
        σ
      </Note>
      <Note x={46} y={135} math size={16} strong>
        σ*
      </Note>
      <Note x={258} y={52} anchor="start" size={8}>
        bonding
      </Note>
      <Note x={250} y={134} anchor="start" size={8}>
        antibonding
      </Note>
      <Note x={170} y={176} size={8}>
        node
      </Note>
    </Figure>
  );
}

/** Electrostatic potential of water: electron-rich oxygen, electron-poor hydrogens. */
export function PotentialArt() {
  return (
    <Figure
      label="Molecular electrostatic potential of water, negative near oxygen and positive near the hydrogens"
      viewBox={VIEW}
    >
      <path
        d="M160 18C204 18 222 56 232 82C252 88 262 106 256 124C250 144 226 150 206 140C190 132 176 122 160 122C144 122 130 132 114 140C94 150 70 144 64 124C58 106 68 88 88 82C98 56 116 18 160 18Z"
        style={{ fill: "var(--card)" }}
        stroke="currentColor"
        strokeOpacity={0.35}
      />
      <circle cx={160} cy={64} r={56} fill="url(#qc-negative)" />
      <circle cx={102} cy={112} r={44} fill="url(#qc-positive)" />
      <circle cx={218} cy={112} r={44} fill="url(#qc-positive)" />
      <path d="M160 72L112 110M160 72L208 110" style={{ stroke: "var(--foreground)" }} strokeWidth={2} />
      <circle cx={160} cy={72} r={10} style={{ fill: "var(--negative)" }} />
      {[112, 208].map((cx) => (
        <circle
          key={cx}
          cx={cx}
          cy={110}
          r={6.5}
          style={{ fill: "var(--card)", stroke: "var(--foreground)" }}
          strokeWidth={1.3}
        />
      ))}
      <Note x={160} y={50} size={9} strong>
        O
      </Note>
      <Note x={96} y={128} size={9} strong>
        H
      </Note>
      <Note x={224} y={128} size={9} strong>
        H
      </Note>
      <rect x={110} y={164} width={100} height={5} rx={2.5} fill="url(#qc-mep-scale)" />
      <Note x={100} y={170} anchor="end" math size={11}>
        δ<Sub>−</Sub>
      </Note>
      <Note x={220} y={170} anchor="start" math size={11}>
        δ<Sub>+</Sub>
      </Note>
    </Figure>
  );
}

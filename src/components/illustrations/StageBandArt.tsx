import { plotPath } from "@/lib/function-graph";

import { Blob, Figure, Lobe, Note, Nucleus, Rule } from "./primitives";

const VIEW = "0 0 280 130";

export function FoundationsBandArt() {
  const wave = plotPath(
    (x) => Math.sin(x * 2) * Math.exp(-(((x - 2) / 1.8) ** 2)),
    0,
    4,
    (x) => 24 + x * 34,
    (y) => 66 - y * 36,
    90,
  );
  return (
    <Figure label="Wavefunction and 1s orbital representing theoretical foundations" viewBox={VIEW}>
      <Rule x1={20} y1={66} x2={164} y2={66} />
      <path d={wave} stroke="var(--primary)" strokeWidth={2} />
      <Note x={92} y={114} math size={11}>
        ψ(x)
      </Note>
      <circle cx={220} cy={66} r={34} fill="url(#qc-cloud)" />
      <Blob cx={220} cy={66} rx={20} phase="a" />
      <Nucleus cx={220} cy={66} r={2} />
      <Note x={220} y={114} math size={11}>
        1s
      </Note>
    </Figure>
  );
}

export function ElectronicStructureBandArt() {
  return (
    <Figure
      label="Bonding and pi molecular orbitals representing molecular electronic structure"
      viewBox={VIEW}
    >
      {/* Left: bonding sigma */}
      <ellipse cx={76} cy={62} rx={52} ry={26} fill="url(#qc-cloud)" />
      <Blob cx={76} cy={62} rx={42} ry={18} phase="a" />
      <Nucleus cx={54} cy={62} r={2.2} />
      <Nucleus cx={98} cy={62} r={2.2} />
      <Note x={76} y={112} math size={12}>
        σ
      </Note>
      {/* Right: pi orbital */}
      <Rule x1={164} y1={62} x2={252} y2={62} dashed opacity={0.55} />
      <Lobe x={190} y={62} scale={0.72} phase="a" />
      <Lobe x={190} y={62} angle={180} scale={0.72} phase="b" />
      <Lobe x={226} y={62} scale={0.72} phase="a" />
      <Lobe x={226} y={62} angle={180} scale={0.72} phase="b" />
      <Nucleus cx={190} cy={62} r={2} />
      <Nucleus cx={226} cy={62} r={2} />
      <Note x={208} y={112} math size={12}>
        π
      </Note>
    </Figure>
  );
}

export function ComputationalBandArt() {
  const morse = (r: number) => (1 - Math.exp(-1.5 * (r - 1.1))) ** 2;
  return (
    <Figure
      label="Potential energy surface minimum and calculation bars representing computational applications"
      viewBox={VIEW}
    >
      <Rule x1={26} y1={22} x2={26} y2={98} />
      <Rule x1={26} y1={98} x2={160} y2={98} />
      <path
        d={plotPath(
          morse,
          0.65,
          3.6,
          (r) => 26 + r * 36,
          (v) => 88 - v * 58,
          90,
        )}
        stroke="var(--primary)"
        strokeWidth={2}
      />
      <circle cx={26 + 1.1 * 36} cy={88} r={3.5} fill="var(--aqua)" />
      <Note x={92} y={114} size={8.5}>
        PES minimum
      </Note>
      {/* SCF bars */}
      {[56, 36, 22, 12].map((h, i) => (
        <rect
          key={h}
          x={182 + i * 20}
          y={94 - h}
          width={12}
          height={h}
          rx={2}
          fill={i === 3 ? "var(--aqua)" : "var(--primary)"}
          fillOpacity={0.35 + i * 0.2}
        />
      ))}
      <Rule x1={176} y1={94} x2={262} y2={94} />
      <Note x={219} y={114} size={8.5}>
        SCF convergence
      </Note>
    </Figure>
  );
}

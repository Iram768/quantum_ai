import type { ReactNode } from "react";

import { plotPath } from "@/lib/function-graph";

import { Blob, Figure, Level, Lobe, Note, Nucleus, Rule, Spin, Sub } from "./primitives";

const VIEW = "0 0 240 140";
const PRIMARY = "var(--primary)";
const AQUA = "var(--aqua)";

function Wave() {
  const toX = (x: number) => 30 + (x * 188) / (4 * Math.PI);
  const toY = (y: number) => 70 - 38 * y;
  return (
    <>
      <Rule x1={18} y1={70} x2={226} y2={70} />
      <Rule x1={30} y1={14} x2={30} y2={126} />
      {[1, 2, 3, 4].map((k) => (
        <Rule key={k} x1={toX(k * Math.PI)} y1={67} x2={toX(k * Math.PI)} y2={73} />
      ))}
      <path
        d={plotPath(Math.cos, 0, 4 * Math.PI, toX, toY)}
        stroke={AQUA}
        strokeWidth={1.2}
        strokeDasharray="4 3"
      />
      <path d={plotPath(Math.sin, 0, 4 * Math.PI, toX, toY)} stroke={PRIMARY} strokeWidth={2} />
      <Note x={224} y={84} math>
        x
      </Note>
      <Note x={38} y={20} math>
        y
      </Note>
      <Note x={222} y={22} anchor="end" size={8}>
        y = A sin(kx)
      </Note>
    </>
  );
}

function WavePacket() {
  const toX = (x: number) => 120 + x * 28;
  const psi = (x: number) => Math.exp(-(x * x) / 2) * Math.cos(5 * x);
  const density = (x: number) => Math.exp(-(x * x));
  const area = `${plotPath(density, -3.6, 3.6, toX, (y) => 122 - 34 * y)}L${toX(3.6)} 122L${toX(-3.6)} 122Z`;
  return (
    <>
      <Rule x1={14} y1={52} x2={226} y2={52} />
      <Rule x1={14} y1={122} x2={226} y2={122} />
      <path d={area} fill={AQUA} fillOpacity={0.22} stroke={AQUA} strokeWidth={1.4} />
      <path
        d={plotPath(psi, -3.6, 3.6, toX, (y) => 52 - 34 * y, 160)}
        stroke={PRIMARY}
        strokeWidth={1.8}
      />
      <Note x={20} y={24} anchor="start" math size={11}>
        ψ(x)
      </Note>
      <Note x={20} y={100} anchor="start" math size={11}>
        |ψ(x)|²
      </Note>
    </>
  );
}

function OrbitalShapes() {
  return (
    <>
      <circle cx={48} cy={64} r={30} fill="url(#qc-cloud)" />
      <Blob cx={48} cy={64} rx={19} />
      <Lobe x={120} y={64} scale={0.8} />
      <Lobe x={120} y={64} angle={180} scale={0.8} phase="b" />
      <Nucleus cx={120} cy={64} r={1.8} />
      {[45, 135, 225, 315].map((angle, i) => (
        <Lobe key={angle} x={192} y={64} angle={angle} scale={0.66} phase={i % 2 ? "b" : "a"} />
      ))}
      <Nucleus cx={192} cy={64} r={1.8} />
      <Note x={48} y={128} math size={13} strong>
        s
      </Note>
      <Note x={120} y={128} math size={13} strong>
        p
      </Note>
      <Note x={192} y={128} math size={13} strong>
        d
      </Note>
    </>
  );
}

function SigmaPi() {
  return (
    <>
      <Blob cx={46} cy={64} rx={31} ry={16} />
      <Nucleus cx={33} cy={64} r={1.8} />
      <Nucleus cx={59} cy={64} r={1.8} />
      <Blob cx={104} cy={64} rx={14} ry={15} />
      <Blob cx={136} cy={64} rx={14} ry={15} phase="b" />
      <Rule x1={120} y1={38} x2={120} y2={90} dashed />
      <Nucleus cx={104} cy={64} r={1.8} />
      <Nucleus cx={136} cy={64} r={1.8} />
      <Rule x1={170} y1={64} x2={220} y2={64} dashed />
      <Blob cx={195} cy={50} rx={27} ry={9} />
      <Blob cx={195} cy={78} rx={27} ry={9} phase="b" />
      <Nucleus cx={182} cy={64} r={1.8} />
      <Nucleus cx={208} cy={64} r={1.8} />
      <Note x={46} y={126} math size={13} strong>
        σ
      </Note>
      <Note x={120} y={126} math size={13} strong>
        σ*
      </Note>
      <Note x={195} y={126} math size={13} strong>
        π
      </Note>
    </>
  );
}

function Geometry() {
  const bond = { stroke: "var(--foreground)", strokeWidth: 1.6, strokeLinecap: "round" as const };
  return (
    <>
      <line x1={82} y1={70} x2={82} y2={28} style={bond} />
      <line x1={82} y1={70} x2={44} y2={94} style={bond} />
      <path d="M82 70L118 100L112 106Z" style={{ fill: "var(--foreground)" }} />
      <line x1={82} y1={70} x2={124} y2={60} style={bond} strokeDasharray="2 3.5" />
      <path d="M82 52A18 18 0 0 0 66.5 79.5" stroke={AQUA} strokeWidth={1.2} />
      <Note x={50} y={60} size={8}>
        109.5°
      </Note>
      <circle cx={82} cy={70} r={9} fill="url(#qc-phase-a)" />
      {[
        [82, 28],
        [44, 94],
        [116, 104],
        [124, 60],
      ].map(([cx, cy]) => (
        <circle
          key={`${cx}-${cy}`}
          cx={cx}
          cy={cy}
          r={5.5}
          style={{ fill: "var(--card)", stroke: "var(--foreground)" }}
          strokeWidth={1.2}
        />
      ))}
      <ellipse cx={190} cy={68} rx={38} ry={30} fill="url(#qc-cloud)" />
      {[
        [36, 28],
        [27, 19],
        [18, 11],
      ].map(([rx, ry]) => (
        <ellipse
          key={rx}
          cx={190}
          cy={68}
          rx={rx}
          ry={ry}
          stroke={PRIMARY}
          strokeWidth={0.8}
          strokeOpacity={0.7}
          strokeDasharray="3 2.5"
        />
      ))}
      <Nucleus cx={181} cy={68} r={2} />
      <Nucleus cx={199} cy={68} r={2} />
      <Note x={190} y={126} math size={11}>
        ρ(r)
      </Note>
    </>
  );
}

function EnergySurface() {
  const toX = (r: number) => 30 + r * 45;
  const toY = (v: number) => 108 - v * 62;
  const morse = (r: number) => (1 - Math.exp(-1.6 * (r - 1.2))) ** 2;
  return (
    <>
      <Rule x1={30} y1={14} x2={30} y2={122} />
      <Rule x1={30} y1={122} x2={228} y2={122} />
      <Rule x1={30} y1={toY(1)} x2={226} y2={toY(1)} dashed />
      <Rule x1={toX(1.2)} y1={108} x2={toX(1.2)} y2={122} dashed />
      <path d={plotPath(morse, 0.73, 4.3, toX, toY, 120)} stroke={PRIMARY} strokeWidth={2} />
      <circle cx={toX(1.2)} cy={108} r={3.2} fill={AQUA} />
      <Note x={38} y={22} math size={11}>
        E
      </Note>
      <Note x={224} y={134} math size={11}>
        R
      </Note>
      <Note x={toX(1.2)} y={134} math size={10}>
        R<Sub>e</Sub>
      </Note>
      <Note x={224} y={40} anchor="end" size={8}>
        dissociation limit
      </Note>
    </>
  );
}

function Frontier() {
  return (
    <>
      <Level x1={26} x2={86} y={40} phase="b" />
      <Level x1={26} x2={86} y={98} />
      <Spin x={50} y={98} />
      <Spin x={62} y={98} up={false} />
      <path
        d="M104 46V92M100 51L104 46L108 51M100 87L104 92L108 87"
        stroke="currentColor"
        strokeWidth={1}
      />
      <Note x={112} y={72} anchor="start" math size={11}>
        ΔE
      </Note>
      <Note x={26} y={30} anchor="start" size={8}>
        LUMO
      </Note>
      <Note x={26} y={122} anchor="start" size={8}>
        HOMO
      </Note>
      <ellipse
        cx={186}
        cy={64}
        rx={40}
        ry={32}
        style={{ fill: "var(--card)" }}
        stroke="currentColor"
        strokeOpacity={0.4}
      />
      <circle cx={186} cy={50} r={26} fill="url(#qc-negative)" />
      <circle cx={166} cy={78} r={20} fill="url(#qc-positive)" />
      <circle cx={206} cy={78} r={20} fill="url(#qc-positive)" />
      <rect x={156} y={110} width={60} height={4} rx={2} fill="url(#qc-mep-scale)" />
      <Note x={150} y={115} size={8}>
        −
      </Note>
      <Note x={222} y={115} size={8}>
        +
      </Note>
    </>
  );
}

function Workstation() {
  const ring = [0, 1, 2, 3, 4, 5].map((i) => {
    const a = (Math.PI / 3) * i - Math.PI / 2;
    return [84 + 25 * Math.cos(a), 82 + 25 * Math.sin(a)] as const;
  });
  const hexagon = `${ring.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("")}Z`;
  return (
    <>
      <rect
        x={18}
        y={12}
        width={204}
        height={116}
        rx={7}
        style={{ fill: "var(--card)" }}
        stroke="currentColor"
        strokeOpacity={0.5}
      />
      <Rule x1={18} y1={32} x2={222} y2={32} />
      <Rule x1={148} y1={32} x2={148} y2={128} />
      {[30, 40, 50].map((cx) => (
        <circle key={cx} cx={cx} cy={22} r={2.6} fill="currentColor" fillOpacity={0.4} />
      ))}
      <path d={hexagon} style={{ stroke: "var(--foreground)" }} strokeWidth={1.4} />
      <circle cx={84} cy={82} r={14} stroke={AQUA} strokeWidth={1} strokeDasharray="3 2.5" />
      {ring.map(([x, y]) => (
        <circle key={`${x.toFixed(1)}-${y.toFixed(1)}`} cx={x} cy={y} r={5} fill="url(#qc-phase-a)" />
      ))}
      <Note x={156} y={48} anchor="start" size={7} strong>
        #p opt freq
      </Note>
      <Note x={156} y={60} anchor="start" size={7} strong>
        b3lyp/6-31g(d)
      </Note>
      {[74, 84, 94, 104].map((y, i) => (
        <rect
          key={y}
          x={156}
          y={y}
          width={[52, 40, 56, 30][i] ?? 40}
          height={3}
          rx={1.5}
          fill="currentColor"
          fillOpacity={0.3}
        />
      ))}
      <rect x={156} y={114} width={22} height={3} rx={1.5} fill={PRIMARY} />
    </>
  );
}

const ART: Record<string, () => ReactNode> = {
  "01": Wave,
  "02": WavePacket,
  "03": OrbitalShapes,
  "04": SigmaPi,
  "05": Geometry,
  "06": EnergySurface,
  "07": Frontier,
  "08": Workstation,
};

/** The illustration for a study module, keyed by its two-digit id. */
export function ModuleArt({ id, label }: { id: string; label: string }) {
  const Art = ART[id];
  if (!Art) return null;
  return (
    <Figure label={label} viewBox={VIEW}>
      <Art />
    </Figure>
  );
}

import { plotPath } from "@/lib/function-graph";

import { Blob, Figure, Level, Lobe, Note, Nucleus, Rule, Spin, Sub } from "./primitives";

const VIEW = "0 0 480 260";
const PRIMARY = "var(--primary)";
const AQUA = "var(--aqua)";

export function AtomicOrbitalsFigure() {
  return (
    <Figure label="1s, 2p and 3d atomic orbitals drawn side by side" viewBox={VIEW}>
      {[90, 240, 390].map((cx) => (
        <g key={cx}>
          <Rule x1={cx - 62} y1={108} x2={cx + 62} y2={108} opacity={0.35} />
          <Rule x1={cx} y1={40} x2={cx} y2={176} opacity={0.35} />
        </g>
      ))}
      <circle cx={90} cy={108} r={58} fill="url(#qc-cloud)" />
      <Blob cx={90} cy={108} rx={32} />
      <Rule x1={178} y1={108} x2={302} y2={108} dashed />
      <Lobe x={240} y={108} scale={1.4} />
      <Lobe x={240} y={108} angle={180} scale={1.4} phase="b" />
      <Nucleus cx={240} cy={108} />
      {[45, 135, 225, 315].map((angle, i) => (
        <Lobe key={angle} x={390} y={108} angle={angle} scale={1.3} phase={i % 2 ? "b" : "a"} />
      ))}
      <Nucleus cx={390} cy={108} />
      {(
        [
          [90, "1s", "n = 1, ℓ = 0"],
          [240, "2p", "n = 2, ℓ = 1"],
          [390, "3d", "n = 3, ℓ = 2"],
        ] as const
      ).map(([x, name, numbers]) => (
        <g key={name}>
          <Note x={x} y={214} math size={19} strong>
            {name}
          </Note>
          <Note x={x} y={236} size={10}>
            {numbers}
          </Note>
        </g>
      ))}
    </Figure>
  );
}

export function WavefunctionFigure() {
  const toX = (t: number) => 80 + t * 340;
  const psi = (t: number) => Math.sin(2 * Math.PI * t);
  const density = (t: number) => psi(t) ** 2;
  const area = `${plotPath(density, 0, 1, toX, (y) => 224 - 62 * y)}Z`;
  return (
    <Figure
      label="The wavefunction of a particle in a box above its probability density"
      viewBox={VIEW}
    >
      <Rule x1={80} y1={14} x2={80} y2={224} />
      <Rule x1={420} y1={14} x2={420} y2={224} />
      <Rule x1={80} y1={72} x2={420} y2={72} />
      <Rule x1={80} y1={224} x2={420} y2={224} />
      <Rule x1={250} y1={22} x2={250} y2={224} dashed opacity={0.4} />
      <path d={plotPath(psi, 0, 1, toX, (y) => 72 - 44 * y)} stroke={PRIMARY} strokeWidth={2.4} />
      <path d={area} fill={AQUA} fillOpacity={0.22} stroke={AQUA} strokeWidth={2} />
      <Note x={68} y={44} anchor="end" math size={15} strong>
        ψ(x)
      </Note>
      <Note x={68} y={186} anchor="end" math size={15} strong>
        |ψ(x)|²
      </Note>
      <Note x={80} y={244} math size={12}>
        0
      </Note>
      <Note x={420} y={244} math size={12}>
        L
      </Note>
      <Note x={250} y={244} size={9}>
        node
      </Note>
      <Note x={172} y={18} size={9}>
        +
      </Note>
      <Note x={336} y={126} size={9}>
        −
      </Note>
    </Figure>
  );
}

export function MolecularOrbitalsFigure() {
  const A = 195;
  const B = 305;
  const toX = (x: number) => x;
  const phi = (centre: number) => (x: number) => Math.exp(-Math.abs(x - centre) / 30);
  const phiA = phi(A);
  const phiB = phi(B);
  const sum = (x: number) => 0.82 * (phiA(x) + phiB(x));
  const difference = (x: number) => phiA(x) - phiB(x);
  const top = (y: number) => 108 - 54 * y;
  const bottom = (y: number) => 200 - 44 * y;
  return (
    <Figure
      label="Two atomic orbitals adding to form a bonding orbital and subtracting to form an antibonding orbital"
      viewBox={VIEW}
    >
      <Rule x1={110} y1={108} x2={460} y2={108} />
      <Rule x1={110} y1={200} x2={460} y2={200} />
      <path d={plotPath(phiA, 110, 460, toX, top, 140)} stroke="currentColor" strokeDasharray="3 3" />
      <path d={plotPath(phiB, 110, 460, toX, top, 140)} stroke="currentColor" strokeDasharray="3 3" />
      <path
        d={`${plotPath(sum, 110, 460, toX, top, 140)}L460 108L110 108Z`}
        fill={PRIMARY}
        fillOpacity={0.14}
        stroke={PRIMARY}
        strokeWidth={2.2}
      />
      <path d={plotPath(difference, 110, 460, toX, bottom, 140)} stroke={AQUA} strokeWidth={2.2} />
      <Rule x1={250} y1={150} x2={250} y2={250} dashed />
      {[A, B].map((x) => (
        <g key={x}>
          <Nucleus cx={x} cy={108} r={3} />
          <Nucleus cx={x} cy={200} r={3} />
        </g>
      ))}
      <Note x={A} y={126} math size={12}>
        A
      </Note>
      <Note x={B} y={126} math size={12}>
        B
      </Note>
      <Note x={16} y={76} anchor="start" math size={15} strong>
        φ<Sub>A</Sub> + φ<Sub>B</Sub>
      </Note>
      <Note x={16} y={94} anchor="start" size={9}>
        constructive
      </Note>
      <Note x={16} y={190} anchor="start" math size={15} strong>
        φ<Sub>A</Sub> − φ<Sub>B</Sub>
      </Note>
      <Note x={16} y={208} anchor="start" size={9}>
        destructive
      </Note>
      <Note x={258} y={246} anchor="start" size={9}>
        node
      </Note>
    </Figure>
  );
}

export function EnergyLevelFigure() {
  return (
    <Figure label="Molecular orbital energy-level diagram of the hydrogen molecule" viewBox={VIEW}>
      <path d="M52 232V26M47 33L52 26L57 33" stroke="currentColor" strokeWidth={1} />
      <Note x={40} y={32} anchor="end" math size={15} strong>
        E
      </Note>
      {[
        [178, 132, 212, 186],
        [178, 132, 212, 72],
        [322, 132, 288, 186],
        [322, 132, 288, 72],
      ].map(([x1, y1, x2, y2]) => (
        <Rule key={`${x1}-${y2}`} x1={x1 ?? 0} y1={y1 ?? 0} x2={x2 ?? 0} y2={y2 ?? 0} dashed />
      ))}
      <Level x1={108} x2={178} y={132} />
      <Level x1={322} x2={392} y={132} />
      <Level x1={212} x2={288} y={186} />
      <Level x1={212} x2={288} y={72} phase="b" />
      <Spin x={143} y={132} />
      <Spin x={357} y={132} up={false} />
      <Spin x={242} y={186} />
      <Spin x={258} y={186} up={false} />
      <Note x={250} y={52} math size={15} strong>
        σ*<Sub>1s</Sub>
      </Note>
      <Note x={250} y={220} math size={15} strong>
        σ<Sub>1s</Sub>
      </Note>
      <Note x={143} y={162} math size={13}>
        1s
      </Note>
      <Note x={357} y={162} math size={13}>
        1s
      </Note>
      <Note x={143} y={248} size={10}>
        H atom
      </Note>
      <Note x={250} y={248} size={10}>
        H₂ molecule
      </Note>
      <Note x={357} y={248} size={10}>
        H atom
      </Note>
      <Note x={300} y={76} anchor="start" size={9}>
        antibonding
      </Note>
      <Note x={300} y={190} anchor="start" size={9}>
        bonding
      </Note>
    </Figure>
  );
}

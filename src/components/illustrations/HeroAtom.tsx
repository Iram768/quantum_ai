import { Tex } from "@/components/site/Tex";

import { Lobe } from "./primitives";

const A0 = 40; // one Bohr radius, in drawing units

/**
 * Points sampled from the hydrogen 1s radial distribution P(r) ∝ r² e^(−2r/a₀), in a random
 * direction and projected onto the page. A fixed seed keeps the drawing identical on every render.
 */
function sampleCloud(count: number) {
  let seed = 20261219;
  const random = () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return (((t ^ (t >>> 14)) >>> 0) + 0.5) / 4294967296;
  };
  const paths = ["", ""];
  for (let i = 0; i < count; i += 1) {
    const r = (-(Math.log(random()) + Math.log(random()) + Math.log(random())) / 2) * A0;
    const cosTheta = 2 * random() - 1;
    const phi = 2 * Math.PI * random();
    if (r > 186) continue;
    const planar = r * Math.sqrt(1 - cosTheta * cosTheta);
    const x = planar * Math.cos(phi);
    const y = planar * Math.sin(phi);
    paths[i % 2] += `M${x.toFixed(1)} ${y.toFixed(1)}h0`;
  }
  return paths;
}

const [CLOUD_A = "", CLOUD_B = ""] = sampleCloud(1500);

export function HeroAtom() {
  return (
    <figure className="relative mx-auto aspect-square w-full max-w-[34rem]">
      <svg
        viewBox="-200 -200 400 400"
        role="img"
        aria-label="A hydrogen atom: a nucleus surrounded by the 1s electron probability cloud, drawn on coordinate axes"
        className="h-full w-full animate-float text-muted-foreground"
        fill="none"
      >
        {/* fine coordinate lines */}
        {[1, 2, 3, 4].map((n) => (
          <circle
            key={n}
            r={n * A0}
            stroke="currentColor"
            strokeOpacity={n === 1 ? 0 : 0.28}
            strokeWidth={0.6}
            strokeDasharray="2 4"
          />
        ))}
        <path
          d="M-190 0H190M0 190V-190M-122 122L122 -122"
          stroke="currentColor"
          strokeOpacity={0.45}
          strokeWidth={0.7}
        />
        <path
          d="M184 -4L190 0L184 4M-4 -184L0 -190L4 -184"
          stroke="currentColor"
          strokeOpacity={0.6}
          strokeWidth={0.8}
        />
        {[-4, -3, -2, -1, 1, 2, 3, 4].map((n) => (
          <path
            key={n}
            d={`M${n * A0} -3V3M-3 ${n * A0}H3`}
            stroke="currentColor"
            strokeOpacity={0.5}
            strokeWidth={0.7}
          />
        ))}

        {/* electron probability cloud */}
        <circle r={180} fill="url(#qc-cloud)" className="animate-glow" />
        <path d={CLOUD_A} style={{ stroke: "var(--primary)" }} strokeWidth={1.7} strokeLinecap="round" strokeOpacity={0.6} />
        <path d={CLOUD_B} style={{ stroke: "var(--aqua)" }} strokeWidth={1.7} strokeLinecap="round" strokeOpacity={0.7} />

        {/* subtle outline of a 2p orbital, the next shape electrons can take */}
        <Lobe scale={3.5} outline phase="b" />
        <Lobe scale={3.5} angle={180} outline phase="b" />

        {/* most probable radius, r = a0 */}
        <circle r={A0} style={{ stroke: "var(--primary)" }} strokeWidth={1.1} />
        <path d={`M0 0L${(A0 * 0.94).toFixed(1)} ${(-A0 * 0.342).toFixed(1)}`} style={{ stroke: "var(--foreground)" }} strokeWidth={0.8} />

        {/* nucleus */}
        <circle r={11} style={{ fill: "var(--card)" }} fillOpacity={0.6} />
        <circle r={4.5} style={{ fill: "var(--foreground)" }} />

        <g className="font-serif italic" style={{ fill: "var(--muted-foreground)" }} fontSize={13}>
          <text x={176} y={18}>x</text>
          <text x={10} y={-178}>z</text>
          <text x={126} y={-114}>y</text>
        </g>
        <g className="font-mono" style={{ fill: "var(--muted-foreground)" }} fontSize={8.5}>
          <text x={A0 * 2 + 3} y={13}>2a₀</text>
          <text x={A0 * 3 + 3} y={13}>3a₀</text>
          <text x={A0 * 4 + 3} y={13}>4a₀</text>
          <text x={-12} y={-A0 * 3 + 3} textAnchor="end">3a₀</text>
        </g>
        <text x={18} y={-18} className="font-serif italic" style={{ fill: "var(--foreground)" }} fontSize={12}>
          r = a₀
        </text>
      </svg>

      <figcaption className="pointer-events-none absolute inset-0 text-foreground">
        <span className="paper absolute left-0 top-2 px-3 py-2 text-[0.7rem] sm:left-2 sm:text-xs">
          <Tex>{"\\psi_{1s}(r)=\\dfrac{1}{\\sqrt{\\pi a_0^{3}}}\\,e^{-r/a_0}"}</Tex>
        </span>
        <span className="paper absolute bottom-3 right-0 px-3 py-2 text-[0.7rem] sm:right-2 sm:text-xs">
          <Tex>{"E_1=-13.6\\ \\text{eV}"}</Tex>
        </span>
        <span className="paper absolute bottom-3 left-0 px-3 py-2 text-[0.7rem] sm:left-2 sm:text-xs">
          <Tex>{"a_0=0.529\\ \\text{\\AA}"}</Tex>
        </span>
        <span className="absolute right-1 top-4 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-muted-foreground sm:right-3">
          Hydrogen · 1s
        </span>
      </figcaption>
    </figure>
  );
}

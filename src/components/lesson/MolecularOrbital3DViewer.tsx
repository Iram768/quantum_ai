import { RotateCcw } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import { Button } from "@/components/ui/button";

export type MOKey = "sigma1s" | "sigma1s*" | "sigma2p" | "sigma2p*" | "pi2p" | "pi2p*";

type MOSpec = {
  key: MOKey;
  label: string;
  symmetry: string;
  kind: "Bonding" | "Antibonding";
  nodalPlanes: string;
  psi: (x: number, y: number, z: number, R: number) => number;
};

// Internuclear axis is z; nuclei sit at (0, 0, -R/2) and (0, 0, +R/2)
const MO_SPECS: Record<MOKey, MOSpec> = {
  sigma1s: {
    key: "sigma1s",
    label: "σ₁ₛ (Bonding)",
    symmetry: "σ (cylindrically symmetric around z-axis)",
    kind: "Bonding",
    nodalPlanes: "0 nodal planes between nuclei",
    psi: (x, y, z, R) => {
      const rA = Math.hypot(x, y, z + R / 2);
      const rB = Math.hypot(x, y, z - R / 2);
      return Math.exp(-rA) + Math.exp(-rB);
    },
  },
  "sigma1s*": {
    key: "sigma1s*",
    label: "σ*₁ₛ (Antibonding)",
    symmetry: "σ* (cylindrically symmetric, nodal plane at z = 0)",
    kind: "Antibonding",
    nodalPlanes: "1 perpendicular nodal plane at z = 0 between nuclei",
    psi: (x, y, z, R) => {
      const rA = Math.hypot(x, y, z + R / 2);
      const rB = Math.hypot(x, y, z - R / 2);
      return Math.exp(-rA) - Math.exp(-rB);
    },
  },
  sigma2p: {
    key: "sigma2p",
    label: "σ₂ₚ (Bonding)",
    symmetry: "σ (head-on 2p_z + 2p_z constructive overlap)",
    kind: "Bonding",
    nodalPlanes: "2 nodal planes near nuclei (z ≈ ±R/2), constructive center",
    psi: (x, y, z, R) => {
      const zA = z + R / 2;
      const zB = z - R / 2;
      const rA = Math.hypot(x, y, zA);
      const rB = Math.hypot(x, y, zB);
      // Point inner lobes toward each other
      return zA * Math.exp(-rA / 2) - zB * Math.exp(-rB / 2);
    },
  },
  "sigma2p*": {
    key: "sigma2p*",
    label: "σ*₂ₚ (Antibonding)",
    symmetry: "σ* (head-on 2p_z − 2p_z destructive overlap)",
    kind: "Antibonding",
    nodalPlanes: "3 nodal planes including z = 0 between nuclei",
    psi: (x, y, z, R) => {
      const zA = z + R / 2;
      const zB = z - R / 2;
      const rA = Math.hypot(x, y, zA);
      const rB = Math.hypot(x, y, zB);
      return zA * Math.exp(-rA / 2) + zB * Math.exp(-rB / 2);
    },
  },
  pi2p: {
    key: "pi2p",
    label: "π₂ₚ (Bonding)",
    symmetry: "π (side-by-side 2pₓ + 2pₓ overlap)",
    kind: "Bonding",
    nodalPlanes: "1 nodal plane containing the internuclear z-axis (x = 0)",
    psi: (x, y, z, R) => {
      const rA = Math.hypot(x, y, z + R / 2);
      const rB = Math.hypot(x, y, z - R / 2);
      return x * (Math.exp(-rA / 2) + Math.exp(-rB / 2));
    },
  },
  "pi2p*": {
    key: "pi2p*",
    label: "π*₂ₚ (Antibonding)",
    symmetry: "π* (side-by-side 2pₓ − 2pₓ destructive overlap)",
    kind: "Antibonding",
    nodalPlanes: "2 perpendicular nodal planes: x = 0 (along axis) and z = 0 (between nuclei)",
    psi: (x, y, z, R) => {
      const rA = Math.hypot(x, y, z + R / 2);
      const rB = Math.hypot(x, y, z - R / 2);
      return x * (Math.exp(-rA / 2) - Math.exp(-rB / 2));
    },
  },
};

type SamplePt = { x: number; y: number; z: number; sign: 1 | -1; mag: number };

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function sampleMOPoints(spec: MOSpec, count = 1700): SamplePt[] {
  const is2p = spec.key.includes("2p");
  const R = is2p ? 3.2 : 1.6;
  const Lz = is2p ? 7.5 : 4.2;
  const Lxy = is2p ? 5.6 : 3.2;
  const rand = mulberry32(spec.key.length * 97 + spec.label.charCodeAt(0) * 19);

  let maxSq = 1e-12;
  for (let i = 0; i < 500; i++) {
    const x = (rand() * 2 - 1) * Lxy * 0.7;
    const y = (rand() * 2 - 1) * Lxy * 0.7;
    const z = (rand() * 2 - 1) * Lz * 0.7;
    const v = spec.psi(x, y, z, R);
    if (v * v > maxSq) maxSq = v * v;
  }

  const pts: SamplePt[] = [];
  let attempts = 0;
  while (pts.length < count && attempts < count * 80) {
    attempts++;
    const x = (rand() * 2 - 1) * Lxy;
    const y = (rand() * 2 - 1) * Lxy;
    const z = (rand() * 2 - 1) * Lz;
    const v = spec.psi(x, y, z, R);
    const prob = (v * v) / maxSq;
    if (rand() < Math.min(1, prob * 1.15)) {
      pts.push({
        x: x / Lz,
        y: y / Lz,
        z: z / Lz,
        sign: v >= 0 ? 1 : -1,
        mag: Math.min(1, Math.sqrt(prob)),
      });
    }
  }
  return pts;
}

export function MolecularOrbital3DViewer({
  initialOrbital = "sigma1s",
}: {
  initialOrbital?: MOKey;
}) {
  const [mo, setMo] = useState<MOKey>(initialOrbital);
  const [mode, setMode] = useState<"phase" | "density">("phase");
  const [showNodes, setShowNodes] = useState(true);
  const [yaw, setYaw] = useState(0.5);
  const [pitch, setPitch] = useState(0.35);
  const [zoom, setZoom] = useState(1.0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const dragRef = useRef({ active: false, lastX: 0, lastY: 0 });

  const spec = MO_SPECS[mo];
  const points = useMemo(() => sampleMOPoints(spec), [spec]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const cx = w / 2;
    const cy = h / 2;
    const scale = Math.min(w, h) * 0.44 * zoom;
    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);
    const cosP = Math.cos(pitch);
    const sinP = Math.sin(pitch);

    // Map z (internuclear axis) horizontally so diatomic bonds read naturally
    const project = (x: number, y: number, z: number) => {
      const rx = z * cosY - y * sinY;
      const ry = z * sinY + y * cosY;
      const rz = x * cosP - ry * sinP;
      const depth = ry * cosP + x * sinP + 2.6;
      const persp = 2.4 / Math.max(0.6, depth);
      return {
        sx: cx + rx * scale * persp,
        sy: cy - rz * scale * persp,
        depth,
        persp,
      };
    };

    // Internuclear z-axis line
    const z0 = project(0, 0, -0.95);
    const z1 = project(0, 0, 0.95);
    ctx.strokeStyle = "rgba(100, 116, 139, 0.38)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(z0.sx, z0.sy);
    ctx.lineTo(z1.sx, z1.sy);
    ctx.stroke();

    // Optional nodal plane guides
    if (showNodes && (mo.includes("*") || mo.startsWith("pi"))) {
      ctx.strokeStyle = "rgba(15, 23, 42, 0.32)";
      ctx.setLineDash([4, 4]);
      if (mo.includes("*")) {
        // Perpendicular plane at z = 0
        ctx.beginPath();
        for (let i = 0; i <= 40; i++) {
          const a = (i / 40) * Math.PI * 2;
          const p = project(0.62 * Math.cos(a), 0.62 * Math.sin(a), 0);
          if (i === 0) ctx.moveTo(p.sx, p.sy);
          else ctx.lineTo(p.sx, p.sy);
        }
        ctx.stroke();
      }
      if (mo.startsWith("pi")) {
        // Plane x = 0 containing internuclear axis
        const c1 = project(0, -0.5, -0.8);
        const c2 = project(0, -0.5, 0.8);
        const c3 = project(0, 0.5, 0.8);
        const c4 = project(0, 0.5, -0.8);
        ctx.beginPath();
        ctx.moveTo(c1.sx, c1.sy);
        ctx.lineTo(c2.sx, c2.sy);
        ctx.lineTo(c3.sx, c3.sy);
        ctx.lineTo(c4.sx, c4.sy);
        ctx.closePath();
        ctx.stroke();
      }
      ctx.setLineDash([]);
    }

    const projected = points
      .map((pt) => ({ ...pt, ...project(pt.x, pt.y, pt.z) }))
      .sort((a, b) => b.depth - a.depth);

    for (const pt of projected) {
      const r = 1.4 + pt.mag * 1.35 * pt.persp;
      if (mode === "phase") {
        ctx.fillStyle =
          pt.sign > 0
            ? `rgba(40, 120, 199, ${0.32 + pt.mag * 0.55})`
            : `rgba(220, 96, 72, ${0.32 + pt.mag * 0.55})`;
      } else {
        ctx.fillStyle = `rgba(14, 165, 233, ${0.22 + pt.mag * 0.65})`;
      }
      ctx.beginPath();
      ctx.arc(pt.sx, pt.sy, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Draw two nuclei along z-axis
    const Rnorm = mo.includes("2p") ? 3.2 / 7.5 / 2 : 1.6 / 4.2 / 2;
    for (const sign of [-1, 1]) {
      const np = project(0, 0, sign * Rnorm);
      ctx.fillStyle = "#14243A";
      ctx.beginPath();
      ctx.arc(np.sx, np.sy, 4, 0, Math.PI * 2);
      ctx.fill();
    }
  }, [points, yaw, pitch, zoom, mode, showNodes, mo]);

  return (
    <div className="paper my-6 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-surface px-5 py-3">
        <div>
          <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-primary">
            Interactive 3D Molecular Orbital Viewer
          </p>
          <p className="text-xs text-muted-foreground">
            Drag to rotate · Zoom · Toggle phase (ψ) vs. probability density (|ψ|²) and nodal planes
          </p>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => {
            setYaw(0.5);
            setPitch(0.35);
            setZoom(1.0);
          }}
        >
          <RotateCcw className="size-3.5" />
          Reset View
        </Button>
      </div>

      <div className="grid gap-5 p-5 lg:grid-cols-[minmax(0,1fr)_16rem]">
        <div className="flex flex-col items-center justify-center rounded-lg border bg-background/70 p-3">
          <canvas
            ref={canvasRef}
            width={460}
            height={300}
            className="h-auto w-full max-w-[460px] cursor-grab touch-none active:cursor-grabbing"
            onPointerDown={(e) => {
              dragRef.current = { active: true, lastX: e.clientX, lastY: e.clientY };
              (e.target as HTMLElement).setPointerCapture(e.pointerId);
            }}
            onPointerMove={(e) => {
              if (!dragRef.current.active) return;
              const dx = e.clientX - dragRef.current.lastX;
              const dy = e.clientY - dragRef.current.lastY;
              dragRef.current.lastX = e.clientX;
              dragRef.current.lastY = e.clientY;
              setYaw((y) => y + dx * 0.01);
              setPitch((p) => Math.max(-1.45, Math.min(1.45, p + dy * 0.01)));
            }}
            onPointerUp={() => {
              dragRef.current.active = false;
            }}
          />
          <div className="mt-2 flex flex-wrap items-center justify-center gap-4 text-xs text-muted-foreground">
            {mode === "phase" ? (
              <>
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block size-2.5 rounded-full bg-[#2878C7]" />
                  Positive phase (ψ &gt; 0)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block size-2.5 rounded-full bg-[#DC6048]" />
                  Negative phase (ψ &lt; 0)
                </span>
              </>
            ) : (
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block size-2.5 rounded-full bg-sky-500" />
                Probability density |ψ|² (always ≥ 0)
              </span>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <p className="mb-1.5 font-mono text-[0.64rem] uppercase tracking-[0.14em] text-muted-foreground">
              Select Molecular Orbital
            </p>
            <div className="flex flex-wrap gap-1.5">
              {(Object.keys(MO_SPECS) as MOKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setMo(key)}
                  className={`rounded border px-2 py-1 font-mono text-xs ${
                    mo === key
                      ? "border-primary bg-primary text-primary-foreground"
                      : "bg-card text-foreground hover:border-primary/50"
                  }`}
                >
                  {MO_SPECS[key].label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => setMode("phase")}
                className={`rounded border px-2.5 py-1.5 text-xs font-medium ${
                  mode === "phase"
                    ? "border-primary bg-primary/10 text-primary"
                    : "bg-card text-muted-foreground"
                }`}
              >
                Phase (ψ)
              </button>
              <button
                type="button"
                onClick={() => setMode("density")}
                className={`rounded border px-2.5 py-1.5 text-xs font-medium ${
                  mode === "density"
                    ? "border-primary bg-primary/10 text-primary"
                    : "bg-card text-muted-foreground"
                }`}
              >
                Density |ψ|²
              </button>
            </div>
            <label className="flex cursor-pointer items-center gap-2 pt-1 text-xs text-foreground">
              <input
                type="checkbox"
                checked={showNodes}
                onChange={(e) => setShowNodes(e.target.checked)}
                className="accent-primary"
              />
              Show nodal plane guides
            </label>
          </div>

          <div>
            <div className="flex justify-between font-mono text-[0.66rem] text-muted-foreground">
              <span>Zoom</span>
              <span>{zoom.toFixed(2)}×</span>
            </div>
            <input
              type="range"
              min={0.65}
              max={1.55}
              step={0.05}
              value={zoom}
              onChange={(e) => setZoom(Number(e.target.value))}
              className="mt-1 w-full accent-primary"
            />
          </div>

          <div className="rounded-md border bg-surface/70 p-3 text-xs leading-relaxed">
            <p className="font-mono text-[0.64rem] uppercase tracking-[0.14em] text-primary">
              {spec.label}
            </p>
            <p className="mt-1 text-foreground">{spec.symmetry}</p>
            <p className="mt-1 text-muted-foreground">{spec.nodalPlanes}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

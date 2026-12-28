import { RotateCcw } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import { Button } from "@/components/ui/button";

type OrbitalKey =
  | "1s"
  | "2s"
  | "2px"
  | "2py"
  | "2pz"
  | "3s"
  | "3pz"
  | "3dz2"
  | "3dxz"
  | "3dyz"
  | "3dx2y2"
  | "3dxy"
  | "4fz3";

type OrbitalSpec = {
  key: OrbitalKey;
  label: string;
  n: number;
  l: number;
  mlLabel: string;
  maxR: number;
  nodalNote: string;
  psi: (x: number, y: number, z: number) => number;
};

const ORBITAL_SPECS: Record<OrbitalKey, OrbitalSpec> = {
  "1s": {
    key: "1s",
    label: "1s",
    n: 1,
    l: 0,
    mlLabel: "0",
    maxR: 6,
    nodalNote: "No radial or angular nodes (spherically symmetric).",
    psi: (x, y, z) => {
      const r = Math.hypot(x, y, z);
      return Math.exp(-r);
    },
  },
  "2s": {
    key: "2s",
    label: "2s",
    n: 2,
    l: 0,
    mlLabel: "0",
    maxR: 12,
    nodalNote: "1 spherical radial node at r = 2a₀ where ψ flips sign.",
    psi: (x, y, z) => {
      const r = Math.hypot(x, y, z);
      return (2 - r) * Math.exp(-r / 2);
    },
  },
  "2px": {
    key: "2px",
    label: "2px",
    n: 2,
    l: 1,
    mlLabel: "±1 (x)",
    maxR: 11,
    nodalNote: "1 angular nodal plane (yz-plane, x = 0).",
    psi: (x, y, z) => {
      const r = Math.hypot(x, y, z);
      return x * Math.exp(-r / 2);
    },
  },
  "2py": {
    key: "2py",
    label: "2py",
    n: 2,
    l: 1,
    mlLabel: "±1 (y)",
    maxR: 11,
    nodalNote: "1 angular nodal plane (xz-plane, y = 0).",
    psi: (x, y, z) => {
      const r = Math.hypot(x, y, z);
      return y * Math.exp(-r / 2);
    },
  },
  "2pz": {
    key: "2pz",
    label: "2pz",
    n: 2,
    l: 1,
    mlLabel: "0",
    maxR: 11,
    nodalNote: "1 angular nodal plane (xy-plane, z = 0).",
    psi: (x, y, z) => {
      const r = Math.hypot(x, y, z);
      return z * Math.exp(-r / 2);
    },
  },
  "3s": {
    key: "3s",
    label: "3s",
    n: 3,
    l: 0,
    mlLabel: "0",
    maxR: 18,
    nodalNote: "2 spherical radial nodes at r = (3 ± √3)a₀.",
    psi: (x, y, z) => {
      const r = Math.hypot(x, y, z);
      return (27 - 18 * r + 2 * r * r) * Math.exp(-r / 3);
    },
  },
  "3pz": {
    key: "3pz",
    label: "3pz",
    n: 3,
    l: 1,
    mlLabel: "0",
    maxR: 18,
    nodalNote: "1 angular nodal plane (z = 0) + 1 radial spherical node (r = 6a₀).",
    psi: (x, y, z) => {
      const r = Math.hypot(x, y, z);
      return (6 - r) * z * Math.exp(-r / 3);
    },
  },
  "3dz2": {
    key: "3dz2",
    label: "3dz²",
    n: 3,
    l: 2,
    mlLabel: "0",
    maxR: 17,
    nodalNote: "2 conical nodal surfaces at 3z² − r² = 0 (θ ≈ 54.7° and 125.3°).",
    psi: (x, y, z) => {
      const r = Math.hypot(x, y, z);
      return (3 * z * z - r * r) * Math.exp(-r / 3);
    },
  },
  "3dxz": {
    key: "3dxz",
    label: "3dxz",
    n: 3,
    l: 2,
    mlLabel: "±1 (xz)",
    maxR: 17,
    nodalNote: "2 perpendicular nodal planes: x = 0 and z = 0.",
    psi: (x, y, z) => {
      const r = Math.hypot(x, y, z);
      return x * z * Math.exp(-r / 3);
    },
  },
  "3dyz": {
    key: "3dyz",
    label: "3dyz",
    n: 3,
    l: 2,
    mlLabel: "±1 (yz)",
    maxR: 17,
    nodalNote: "2 perpendicular nodal planes: y = 0 and z = 0.",
    psi: (x, y, z) => {
      const r = Math.hypot(x, y, z);
      return y * z * Math.exp(-r / 3);
    },
  },
  "3dx2y2": {
    key: "3dx2y2",
    label: "3dx²−y²",
    n: 3,
    l: 2,
    mlLabel: "±2 (x²−y²)",
    maxR: 17,
    nodalNote: "2 vertical nodal planes along x = ±y (45° to axes).",
    psi: (x, y, z) => {
      const r = Math.hypot(x, y, z);
      return (x * x - y * y) * Math.exp(-r / 3);
    },
  },
  "3dxy": {
    key: "3dxy",
    label: "3dxy",
    n: 3,
    l: 2,
    mlLabel: "±2 (xy)",
    maxR: 17,
    nodalNote: "2 perpendicular nodal planes: x = 0 and y = 0 (lobes between axes).",
    psi: (x, y, z) => {
      const r = Math.hypot(x, y, z);
      return x * y * Math.exp(-r / 3);
    },
  },
  "4fz3": {
    key: "4fz3",
    label: "4fz³",
    n: 4,
    l: 3,
    mlLabel: "0",
    maxR: 22,
    nodalNote: "3 angular nodes: xy-plane (z = 0) and two cones (5z² − 3r² = 0).",
    psi: (x, y, z) => {
      const r = Math.hypot(x, y, z);
      return z * (5 * z * z - 3 * r * r) * Math.exp(-r / 4);
    },
  },
};

type SamplePoint = {
  x: number;
  y: number;
  z: number;
  sign: 1 | -1;
  mag: number;
};

// Deterministic PRNG so hydration and re-renders are reproducible and jitter-free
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

function sampleOrbitalPoints(spec: OrbitalSpec, count = 1600): SamplePoint[] {
  const rand = mulberry32(spec.n * 101 + spec.l * 37 + spec.label.length * 13);
  const L = spec.maxR;

  // Estimate peak |psi|^2 on a coarse grid
  let maxValSq = 1e-12;
  for (let i = 0; i < 400; i++) {
    const x = (rand() * 2 - 1) * L * 0.7;
    const y = (rand() * 2 - 1) * L * 0.7;
    const z = (rand() * 2 - 1) * L * 0.7;
    const v = spec.psi(x, y, z);
    if (v * v > maxValSq) maxValSq = v * v;
  }

  const pts: SamplePoint[] = [];
  let attempts = 0;
  while (pts.length < count && attempts < count * 80) {
    attempts++;
    const x = (rand() * 2 - 1) * L;
    const y = (rand() * 2 - 1) * L;
    const z = (rand() * 2 - 1) * L;
    const v = spec.psi(x, y, z);
    const prob = (v * v) / maxValSq;
    if (rand() < Math.min(1, prob * 1.15)) {
      pts.push({
        x: x / L,
        y: y / L,
        z: z / L,
        sign: v >= 0 ? 1 : -1,
        mag: Math.min(1, Math.sqrt(prob)),
      });
    }
  }
  return pts;
}

export function Orbital3DViewer() {
  const [orbital, setOrbital] = useState<OrbitalKey>("2pz");
  const [mode, setMode] = useState<"phase" | "density">("phase");
  const [showNodes, setShowNodes] = useState(true);
  const [yaw, setYaw] = useState(0.55);
  const [pitch, setPitch] = useState(0.42);
  const [zoom, setZoom] = useState(1.0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const dragRef = useRef<{ active: boolean; lastX: number; lastY: number }>({
    active: false,
    lastX: 0,
    lastY: 0,
  });

  const spec = ORBITAL_SPECS[orbital];
  const points = useMemo(() => sampleOrbitalPoints(spec), [spec]);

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
    const scale = Math.min(w, h) * 0.42 * zoom;

    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);
    const cosP = Math.cos(pitch);
    const sinP = Math.sin(pitch);

    const project = (x: number, y: number, z: number) => {
      // Rotate around vertical z-axis by yaw, then tilt by pitch
      const x1 = x * cosY - y * sinY;
      const y1 = x * sinY + y * cosY;
      const z2 = z * cosP - y1 * sinP;
      const y2 = z * sinP + y1 * cosP;
      const depth = 2.6 + y2;
      const persp = 2.4 / Math.max(0.6, depth);
      return {
        sx: cx + x1 * scale * persp,
        sy: cy - z2 * scale * persp,
        depth: y2,
        persp,
      };
    };

    // Draw subtle coordinate axes
    const axes: Array<{ vec: [number, number, number]; label: string }> = [
      { vec: [0.92, 0, 0], label: "x" },
      { vec: [0, 0.92, 0], label: "y" },
      { vec: [0, 0, 0.92], label: "z" },
    ];
    ctx.lineWidth = 1;
    ctx.font = "11px monospace";
    for (const ax of axes) {
      const p0 = project(-ax.vec[0], -ax.vec[1], -ax.vec[2]);
      const p1 = project(ax.vec[0], ax.vec[1], ax.vec[2]);
      ctx.strokeStyle = "rgba(100, 116, 139, 0.32)";
      ctx.beginPath();
      ctx.moveTo(p0.sx, p0.sy);
      ctx.lineTo(p1.sx, p1.sy);
      ctx.stroke();
      ctx.fillStyle = "rgba(71, 85, 105, 0.85)";
      ctx.fillText(ax.label, p1.sx + 4, p1.sy + 3);
    }

    // Draw optional nodal plane / circle indicator
    if (showNodes && spec.l >= 1) {
      ctx.strokeStyle = "rgba(15, 23, 42, 0.25)";
      ctx.setLineDash([4, 4]);
      if (orbital === "2pz" || orbital === "3pz" || orbital === "4fz3") {
        ctx.beginPath();
        for (let i = 0; i <= 48; i++) {
          const a = (i / 48) * Math.PI * 2;
          const p = project(0.8 * Math.cos(a), 0.8 * Math.sin(a), 0);
          if (i === 0) ctx.moveTo(p.sx, p.sy);
          else ctx.lineTo(p.sx, p.sy);
        }
        ctx.stroke();
      } else if (orbital === "2px" || orbital === "3dxz" || orbital === "3dxy") {
        ctx.beginPath();
        for (let i = 0; i <= 48; i++) {
          const a = (i / 48) * Math.PI * 2;
          const p = project(0, 0.8 * Math.cos(a), 0.8 * Math.sin(a));
          if (i === 0) ctx.moveTo(p.sx, p.sy);
          else ctx.lineTo(p.sx, p.sy);
        }
        ctx.stroke();
      }
      ctx.setLineDash([]);
    } else if (showNodes && (orbital === "2s" || orbital === "3s")) {
      const rNode = orbital === "2s" ? 2 / spec.maxR : 4.73 / spec.maxR;
      ctx.strokeStyle = "rgba(14, 165, 233, 0.35)";
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.arc(cx, cy, rNode * scale * (2.4 / 2.6), 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Sort back-to-front for clean depth rendering
    const projected = points
      .map((pt) => ({ ...pt, ...project(pt.x, pt.y, pt.z) }))
      .sort((a, b) => b.depth - a.depth);

    for (const pt of projected) {
      const radius = 1.4 + pt.mag * 1.4 * pt.persp;
      if (mode === "phase") {
        ctx.fillStyle =
          pt.sign > 0
            ? `rgba(40, 120, 199, ${0.32 + pt.mag * 0.55})`
            : `rgba(220, 96, 72, ${0.32 + pt.mag * 0.55})`;
      } else {
        ctx.fillStyle = `rgba(14, 165, 233, ${0.22 + pt.mag * 0.65})`;
      }
      ctx.beginPath();
      ctx.arc(pt.sx, pt.sy, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    // Nucleus marker
    ctx.fillStyle = "#14243A";
    ctx.beginPath();
    ctx.arc(cx, cy, 3.2, 0, Math.PI * 2);
    ctx.fill();
  }, [points, yaw, pitch, zoom, mode, showNodes, orbital, spec.l, spec.maxR]);

  const radialNodes = spec.n - spec.l - 1;
  const angularNodes = spec.l;
  const totalNodes = spec.n - 1;

  return (
    <div className="paper my-6 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-surface px-5 py-3">
        <div>
          <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-primary">
            Interactive 3D Orbital Explorer
          </p>
          <p className="text-xs text-muted-foreground">
            Drag to rotate · Adjust zoom · Toggle phase (ψ) vs. probability density (|ψ|²)
          </p>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => {
            setYaw(0.55);
            setPitch(0.42);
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
            width={440}
            height={320}
            className="h-auto w-full max-w-[440px] cursor-grab touch-none active:cursor-grabbing"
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
              Select Orbital
            </p>
            <div className="flex flex-wrap gap-1.5">
              {(Object.keys(ORBITAL_SPECS) as OrbitalKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setOrbital(key)}
                  className={`rounded border px-2 py-1 font-mono text-xs transition-colors ${
                    orbital === key
                      ? "border-primary bg-primary text-primary-foreground"
                      : "bg-card text-foreground hover:border-primary/50"
                  }`}
                >
                  {ORBITAL_SPECS[key].label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <p className="font-mono text-[0.64rem] uppercase tracking-[0.14em] text-muted-foreground">
              Display Mode
            </p>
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
              Show nodal surface / plane guide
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
              {spec.label} Quantum Numbers &amp; Nodes
            </p>
            <p className="mt-1 text-foreground">
              n = {spec.n}, l = {spec.l}, mₗ: {spec.mlLabel}
            </p>
            <p className="mt-1 text-muted-foreground">
              Radial nodes: {radialNodes} · Angular nodes: {angularNodes} · Total: {totalNodes}
            </p>
            <p className="mt-1.5 text-muted-foreground">{spec.nodalNote}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

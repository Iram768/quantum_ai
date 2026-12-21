import { useState } from "react";

import { Tex } from "@/components/site/Tex";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";

type Mat2 = [number, number, number, number]; // [a11, a12, a21, a22]
type MatrixMode = "add" | "multiply" | "transpose" | "identity";

/** Lesson 5: Interactive 2x2 Matrix Operations Lab (Addition, Multiplication, Transpose, Identity). */
export function MatrixOperationsLab() {
  const [mode, setMode] = useState<MatrixMode>("multiply");
  const [a, setA] = useState<Mat2>([2, 1, 0, 3]);
  const [b, setB] = useState<Mat2>([1, 2, 4, 1]);

  const updateCell = (
    setter: React.Dispatch<React.SetStateAction<Mat2>>,
    idx: 0 | 1 | 2 | 3,
    val: string,
  ) => {
    const parsed = Number(val);
    if (Number.isNaN(parsed)) return;
    setter((prev) => {
      const next = [...prev] as Mat2;
      next[idx] = Math.max(-20, Math.min(20, parsed));
      return next;
    });
  };

  const result: Mat2 =
    mode === "add"
      ? [a[0] + b[0], a[1] + b[1], a[2] + b[2], a[3] + b[3]]
      : mode === "multiply"
        ? [
            a[0] * b[0] + a[1] * b[2],
            a[0] * b[1] + a[1] * b[3],
            a[2] * b[0] + a[3] * b[2],
            a[2] * b[1] + a[3] * b[3],
          ]
        : mode === "transpose"
          ? [a[0], a[2], a[1], a[3]]
          : [...a];

  const identity: Mat2 = [1, 0, 0, 1];

  return (
    <div className="paper my-8 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b bg-surface px-5 py-3.5 sm:px-6">
        <div>
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-primary">
            Interactive · 2 × 2 Matrices
          </p>
          <h3 className="mt-0.5 text-xl">Matrix Operations Calculator</h3>
        </div>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Matrix operation">
          {(
            [
              ["add", "A + B"],
              ["multiply", "A · B"],
              ["transpose", "Aᵀ"],
              ["identity", "A · I"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              aria-pressed={mode === key}
              onClick={() => setMode(key)}
              className={cn(
                "rounded-md border px-2.5 py-1 font-mono text-xs transition-colors",
                mode === key
                  ? "border-primary bg-primary text-primary-foreground"
                  : "bg-card text-foreground/80 hover:border-primary/45",
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
          {/* Matrix A (editable) */}
          <div className="text-center">
            <p className="mb-1.5 font-mono text-xs text-primary">Matrix A</p>
            <div className="grid grid-cols-2 gap-1.5 rounded-lg border-x-2 border-foreground/70 bg-surface p-2.5">
              {([0, 1, 2, 3] as const).map((idx) => (
                <input
                  key={`a-${idx}`}
                  type="number"
                  aria-label={`Matrix A cell ${idx + 1}`}
                  value={a[idx]}
                  onChange={(e) => updateCell(setA, idx, e.target.value)}
                  className="h-9 w-14 rounded border bg-card text-center font-mono text-sm tabular-nums focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
                />
              ))}
            </div>
          </div>

          {mode !== "transpose" && (
            <>
              <span className="font-mono text-lg text-muted-foreground">
                {mode === "add" ? "+" : "×"}
              </span>

              {mode === "identity" ? (
                <div className="text-center">
                  <p className="mb-1.5 font-mono text-xs text-aqua">Identity I</p>
                  <div className="grid grid-cols-2 gap-1.5 rounded-lg border-x-2 border-foreground/70 bg-surface p-2.5">
                    {identity.map((val, idx) => (
                      <span
                        key={`id-${idx}`}
                        className="flex h-9 w-12 items-center justify-center rounded border bg-card font-mono text-sm text-muted-foreground"
                      >
                        {val}
                      </span>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center">
                  <p className="mb-1.5 font-mono text-xs text-aqua">Matrix B</p>
                  <div className="grid grid-cols-2 gap-1.5 rounded-lg border-x-2 border-foreground/70 bg-surface p-2.5">
                    {([0, 1, 2, 3] as const).map((idx) => (
                      <input
                        key={`b-${idx}`}
                        type="number"
                        aria-label={`Matrix B cell ${idx + 1}`}
                        value={b[idx]}
                        onChange={(e) => updateCell(setB, idx, e.target.value)}
                        className="h-9 w-14 rounded border bg-card text-center font-mono text-sm tabular-nums focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
                      />
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

          <span className="font-mono text-lg text-muted-foreground">=</span>

          {/* Result Matrix */}
          <output data-testid="matrix-result" aria-live="polite" className="text-center">
            <p className="mb-1.5 font-mono text-xs text-foreground">
              {mode === "add"
                ? "A + B"
                : mode === "multiply"
                  ? "A · B"
                  : mode === "transpose"
                    ? "Aᵀ"
                    : "A · I = A"}
            </p>
            <div className="grid grid-cols-2 gap-1.5 rounded-lg border-x-2 border-primary bg-primary/[0.06] p-2.5">
              {result.map((val, idx) => (
                <span
                  key={`res-${idx}`}
                  className="flex h-9 w-14 items-center justify-center rounded border border-primary/25 bg-card font-mono text-sm font-semibold tabular-nums text-primary"
                >
                  {val}
                </span>
              ))}
            </div>
          </output>
        </div>
      </div>
    </div>
  );
}

/** Lesson 6: 2D Matrix Transformation & Diagonal Eigenvector Explorer. */
export function EigenTransformationExplorer() {
  const [lambda1, setLambda1] = useState(2);
  const [lambda2, setLambda2] = useState(0.5);
  const [vx, setVx] = useState(1.5);
  const [vy, setVy] = useState(1.5);

  const tx = lambda1 * vx;
  const ty = lambda2 * vy;

  const isEigenvector = (vx !== 0 && vy === 0) || (vy !== 0 && vx === 0);

  const SIZE = 260;
  const PAD = 24;
  const RANGE = 4.5;
  const toPx = (v: number) => PAD + ((v + RANGE) / (2 * RANGE)) * (SIZE - 2 * PAD);
  const toPy = (v: number) => SIZE - PAD - ((v + RANGE) / (2 * RANGE)) * (SIZE - 2 * PAD);
  const ox = toPx(0);
  const oy = toPy(0);

  return (
    <div className="paper my-8 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-surface px-5 py-3.5 sm:px-6">
        <div>
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-primary">
            Interactive · Eigenvalues &amp; Eigenvectors
          </p>
          <h3 className="mt-0.5 text-xl">2D Matrix Transformation Explorer</h3>
        </div>
        <div className="rounded-md border bg-card px-3 py-1 text-sm">
          <Tex>{`A = \\begin{pmatrix} ${lambda1.toFixed(1)} & 0 \\\\ 0 & ${lambda2.toFixed(1)} \\end{pmatrix}`}</Tex>
        </div>
      </div>

      <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:items-center">
        <div className="flex justify-center rounded-lg border bg-surface p-3">
          <svg
            viewBox={`0 0 ${SIZE} ${SIZE}`}
            role="img"
            aria-label={`Matrix transformation of vector (${vx},${vy}) to (${tx.toFixed(1)},${ty.toFixed(1)})`}
            className="h-auto w-full max-w-[240px] text-muted-foreground"
            fill="none"
          >
            {/* Eigenvector directions (x-axis and y-axis) */}
            <line
              x1={toPx(-RANGE)}
              x2={toPx(RANGE)}
              y1={oy}
              y2={oy}
              style={{ stroke: "var(--aqua)" }}
              strokeOpacity={0.55}
              strokeDasharray="4 3"
            />
            <line
              x1={ox}
              x2={ox}
              y1={toPy(-RANGE)}
              y2={toPy(RANGE)}
              style={{ stroke: "var(--aqua)" }}
              strokeOpacity={0.55}
              strokeDasharray="4 3"
            />

            {/* Original vector v */}
            <line
              x1={ox}
              y1={oy}
              x2={toPx(vx)}
              y2={toPy(vy)}
              style={{ stroke: "var(--foreground)" }}
              strokeWidth={2.4}
              strokeLinecap="round"
            />
            <circle cx={toPx(vx)} cy={toPy(vy)} r={4} style={{ fill: "var(--foreground)" }} />

            {/* Transformed vector Av */}
            <line
              x1={ox}
              y1={oy}
              x2={toPx(Math.max(-RANGE, Math.min(RANGE, tx)))}
              y2={toPy(Math.max(-RANGE, Math.min(RANGE, ty)))}
              style={{ stroke: "var(--primary)" }}
              strokeWidth={2.8}
              strokeLinecap="round"
            />
            <circle
              cx={toPx(Math.max(-RANGE, Math.min(RANGE, tx)))}
              cy={toPy(Math.max(-RANGE, Math.min(RANGE, ty)))}
              r={4.5}
              style={{ fill: "var(--primary)" }}
            />
          </svg>
        </div>

        <div className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <div className="flex justify-between text-xs font-mono">
                <label htmlFor="eig-l1">Eigenvalue λ₁</label>
                <span>{lambda1.toFixed(1)}</span>
              </div>
              <Slider
                id="eig-l1"
                aria-label="Diagonal entry lambda 1"
                className="mt-2"
                min={-2}
                max={2.5}
                step={0.5}
                value={[lambda1]}
                onValueChange={(v) => setLambda1(v[0] ?? 1)}
              />
            </div>
            <div>
              <div className="flex justify-between text-xs font-mono">
                <label htmlFor="eig-l2">Eigenvalue λ₂</label>
                <span>{lambda2.toFixed(1)}</span>
              </div>
              <Slider
                id="eig-l2"
                aria-label="Diagonal entry lambda 2"
                className="mt-2"
                min={-2}
                max={2.5}
                step={0.5}
                value={[lambda2]}
                onValueChange={(v) => setLambda2(v[0] ?? 1)}
              />
            </div>
            <div>
              <div className="flex justify-between text-xs font-mono">
                <label htmlFor="eig-vx">Vector vₓ</label>
                <span>{vx.toFixed(1)}</span>
              </div>
              <Slider
                id="eig-vx"
                aria-label="Vector x component"
                className="mt-2"
                min={-2}
                max={2}
                step={0.5}
                value={[vx]}
                onValueChange={(v) => setVx(v[0] ?? 0)}
              />
            </div>
            <div>
              <div className="flex justify-between text-xs font-mono">
                <label htmlFor="eig-vy">Vector vᵧ</label>
                <span>{vy.toFixed(1)}</span>
              </div>
              <Slider
                id="eig-vy"
                aria-label="Vector y component"
                className="mt-2"
                min={-2}
                max={2}
                step={0.5}
                value={[vy]}
                onValueChange={(v) => setVy(v[0] ?? 0)}
              />
            </div>
          </div>

          <output
            data-testid="eigen-output"
            aria-live="polite"
            className="grid grid-cols-3 divide-x rounded-md border bg-surface text-center font-mono text-xs tabular-nums"
          >
            <div className="px-2 py-2.5">
              <span className="block text-[0.58rem] uppercase text-muted-foreground">v</span>
              <span className="mt-0.5 block font-medium">
                ({vx.toFixed(1)}, {vy.toFixed(1)})
              </span>
            </div>
            <div className="px-2 py-2.5">
              <span className="block text-[0.58rem] uppercase text-primary">Av</span>
              <span className="mt-0.5 block font-medium text-primary">
                ({tx.toFixed(1)}, {ty.toFixed(1)})
              </span>
            </div>
            <div className="px-2 py-2.5">
              <span className="block text-[0.58rem] uppercase text-aqua">Direction</span>
              <span className="mt-0.5 block font-medium text-aqua">
                {isEigenvector ? "Eigenvector!" : "Rotated"}
              </span>
            </div>
          </output>

          <p className="text-xs leading-relaxed text-muted-foreground">
            Dashed cyan axes mark the eigenvector directions <Tex>{"(1,0)"}</Tex> and{" "}
            <Tex>{"(0,1)"}</Tex>. Set <Tex>{"v_y = 0"}</Tex> or <Tex>{"v_x = 0"}</Tex> to see{" "}
            <Tex>{"A\\mathbf{v}"}</Tex> stay purely along the same line, scaled by{" "}
            <Tex>{"\\lambda_1"}</Tex> or <Tex>{"\\lambda_2"}</Tex>.
          </p>
        </div>
      </div>
    </div>
  );
}

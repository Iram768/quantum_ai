import { useState } from "react";

import { Tex } from "@/components/site/Tex";
import { Slider } from "@/components/ui/slider";
import { plotPath, sineWave } from "@/lib/function-graph";

const W = 400;
const H = 260;
const PAD = { left: 36, right: 16, top: 24, bottom: 28 };
const X_MAX = 8; // 0 to 8 spatial units
const Y_MAX = 2.25;
const WAVE_SPEED = 4; // v = f * λ

const toX = (x: number) => PAD.left + (x / X_MAX) * (W - PAD.left - PAD.right);
const toY = (y: number) => PAD.top + ((Y_MAX - y) / (2 * Y_MAX)) * (H - PAD.top - PAD.bottom);

export function WaveExplorer() {
  const [amplitude, setAmplitude] = useState(1.2);
  const [wavelength, setWavelength] = useState(4.0);
  const frequency = WAVE_SPEED / wavelength;

  const handleFrequencyChange = (nextFreq: number) => {
    const clamped = Math.min(2.5, Math.max(0.5, nextFreq));
    setWavelength(WAVE_SPEED / clamped);
  };

  const handleWavelengthChange = (nextLambda: number) => {
    const clamped = Math.min(8.0, Math.max(1.6, nextLambda));
    setWavelength(clamped);
  };

  const wavePath = plotPath((x) => sineWave(x, amplitude, wavelength), 0, X_MAX, toX, toY, 200);
  const midY = toY(0);
  const ampY = toY(amplitude);
  const peakX = toX(wavelength * 0.25);

  return (
    <article className="paper flex flex-col p-6 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-primary">
            Visual 04
          </p>
          <h3 className="mt-1.5 text-2xl leading-snug">Wave Explorer</h3>
        </div>
        <div className="rounded-md border bg-surface px-3 py-1.5 text-sm">
          <Tex>{"v = f\\lambda"}</Tex>
        </div>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        Adjust amplitude, frequency and wavelength. With wave speed held at <Tex>{"v = 4.0"}</Tex>,
        increasing frequency shortens the wavelength inversely.
      </p>

      <div className="mt-5 rounded-lg border bg-surface p-3 sm:p-4">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label={`Sine wave with amplitude ${amplitude.toFixed(1)}, frequency ${frequency.toFixed(2)}, and wavelength ${wavelength.toFixed(2)}`}
          className="w-full text-muted-foreground"
          fill="none"
        >
          {/* Reference grid lines */}
          {[2, 4, 6, 8].map((tick) => (
            <g key={`wx-${tick}`}>
              <line
                x1={toX(tick)}
                x2={toX(tick)}
                y1={PAD.top}
                y2={H - PAD.bottom}
                stroke="currentColor"
                strokeOpacity={0.14}
              />
              <text
                x={toX(tick)}
                y={H - PAD.bottom + 14}
                textAnchor="middle"
                fontSize={10}
                className="font-mono"
                fill="currentColor"
              >
                {tick}
              </text>
            </g>
          ))}
          {[-2, -1, 1, 2].map((tick) => (
            <g key={`wy-${tick}`}>
              <line
                x1={PAD.left}
                x2={W - PAD.right}
                y1={toY(tick)}
                y2={toY(tick)}
                stroke="currentColor"
                strokeOpacity={0.14}
              />
              <text
                x={PAD.left - 7}
                y={toY(tick) + 3.5}
                textAnchor="end"
                fontSize={10}
                className="font-mono"
                fill="currentColor"
              >
                {tick}
              </text>
            </g>
          ))}

          {/* Equilibrium line & y-axis */}
          <line
            x1={PAD.left}
            x2={W - PAD.right}
            y1={midY}
            y2={midY}
            stroke="currentColor"
            strokeWidth={1.1}
          />
          <line
            x1={PAD.left}
            x2={PAD.left}
            y1={PAD.top}
            y2={H - PAD.bottom}
            stroke="currentColor"
            strokeWidth={1.1}
          />

          {/* Wavelength bracket (0 to λ) */}
          <g style={{ stroke: "var(--aqua)" }} strokeWidth={1.2}>
            <line x1={toX(0)} y1={PAD.top - 4} x2={toX(wavelength)} y2={PAD.top - 4} />
            <line x1={toX(0)} y1={PAD.top - 8} x2={toX(0)} y2={PAD.top} />
            <line x1={toX(wavelength)} y1={PAD.top - 8} x2={toX(wavelength)} y2={PAD.top} />
          </g>
          <text
            x={toX(wavelength / 2)}
            y={PAD.top - 9}
            textAnchor="middle"
            fontSize={11}
            className="font-serif italic"
            style={{ fill: "var(--aqua)" }}
          >
            λ = {wavelength.toFixed(1)}
          </text>

          {/* Amplitude vertical indicator at first crest */}
          <line
            x1={peakX}
            y1={midY}
            x2={peakX}
            y2={ampY}
            style={{ stroke: "var(--aqua)" }}
            strokeWidth={1.5}
            strokeDasharray="3 3"
          />
          <circle cx={peakX} cy={ampY} r={3.5} style={{ fill: "var(--aqua)" }} />
          <text
            x={peakX + 6}
            y={(midY + ampY) / 2 + 3}
            fontSize={10}
            className="font-serif italic"
            style={{ fill: "var(--foreground)" }}
          >
            A
          </text>

          {/* Sine wave curve */}
          <path
            data-testid="wave-path"
            d={wavePath}
            style={{ stroke: "var(--primary)" }}
            strokeWidth={2.4}
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="mt-5 space-y-3.5">
        <div>
          <div className="flex items-center justify-between text-xs">
            <label
              htmlFor="wave-amp-slider"
              className="font-mono uppercase tracking-[0.14em] text-muted-foreground"
            >
              Amplitude (A)
            </label>
            <span className="font-mono tabular-nums text-foreground">{amplitude.toFixed(1)}</span>
          </div>
          <Slider
            id="wave-amp-slider"
            aria-label="Wave amplitude"
            className="mt-2"
            min={0.2}
            max={2.0}
            step={0.1}
            value={[amplitude]}
            onValueChange={(value) => setAmplitude(value[0] ?? 1)}
          />
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2">
          <div>
            <div className="flex items-center justify-between text-xs">
              <label
                htmlFor="wave-freq-slider"
                className="font-mono uppercase tracking-[0.14em] text-muted-foreground"
              >
                Frequency (f)
              </label>
              <span className="font-mono tabular-nums text-foreground">{frequency.toFixed(2)}</span>
            </div>
            <Slider
              id="wave-freq-slider"
              aria-label="Wave frequency"
              className="mt-2"
              min={0.5}
              max={2.5}
              step={0.1}
              value={[Number(frequency.toFixed(2))]}
              onValueChange={(value) => handleFrequencyChange(value[0] ?? 1)}
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label
                htmlFor="wave-lambda-slider"
                className="font-mono uppercase tracking-[0.14em] text-muted-foreground"
              >
                Wavelength (λ)
              </label>
              <span className="font-mono tabular-nums text-foreground">
                {wavelength.toFixed(2)}
              </span>
            </div>
            <Slider
              id="wave-lambda-slider"
              aria-label="Wave wavelength"
              className="mt-2"
              min={1.6}
              max={8.0}
              step={0.1}
              value={[Number(wavelength.toFixed(2))]}
              onValueChange={(value) => handleWavelengthChange(value[0] ?? 4)}
            />
          </div>
        </div>

        <output
          data-testid="wave-explorer-output"
          aria-live="polite"
          className="grid grid-cols-3 divide-x rounded-md border bg-surface text-center font-mono text-xs tabular-nums sm:text-sm"
        >
          <div className="px-2 py-2.5">
            <span className="block text-[0.58rem] uppercase tracking-[0.14em] text-muted-foreground">
              Amplitude
            </span>
            <span className="mt-0.5 block font-medium text-foreground">{amplitude.toFixed(1)}</span>
          </div>
          <div className="px-2 py-2.5">
            <span className="block text-[0.58rem] uppercase tracking-[0.14em] text-muted-foreground">
              Frequency
            </span>
            <span className="mt-0.5 block font-medium text-primary">{frequency.toFixed(2)}</span>
          </div>
          <div className="px-2 py-2.5">
            <span className="block text-[0.58rem] uppercase tracking-[0.14em] text-muted-foreground">
              Wavelength
            </span>
            <span className="mt-0.5 block font-medium text-aqua">{wavelength.toFixed(2)}</span>
          </div>
        </output>
      </div>
    </article>
  );
}

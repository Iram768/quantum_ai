/** The function plotted in the featured lesson and Module 1 explorers: f(x) = x². */
export function square(x: number): number {
  return x * x;
}

/** First derivative of f(x) = x²: f'(x) = 2x. */
export function squareDerivative(x: number): number {
  return 2 * x;
}

/** Definite integral of f(x) = x² from a to b: ∫_a^b x² dx = (b³ - a³) / 3. */
export function definiteIntegralSquare(a: number, b: number): number {
  return (b * b * b - a * a * a) / 3;
}

/** Cubic function f(x) = x³ and its derivative f'(x) = 3x². */
export function cubic(x: number): number {
  return x * x * x;
}

export function cubicDerivative(x: number): number {
  return 3 * x * x;
}

/** Magnitude of a 2D vector v = (x, y): |v| = √(x² + y²). */
export function vectorMagnitude(x: number, y: number): number {
  return Math.hypot(x, y);
}

/** Angle (in degrees) of a 2D vector v = (x, y) measured counter-clockwise from +x. */
export function vectorAngleDeg(x: number, y: number): number {
  if (x === 0 && y === 0) return 0;
  return (Math.atan2(y, x) * 180) / Math.PI;
}

/** Sine wave y(x) = A sin(2πx / λ). */
export function sineWave(x: number, amplitude: number, wavelength: number): number {
  return amplitude * Math.sin((2 * Math.PI * x) / wavelength);
}

/** Builds an SVG path for y = fn(x) sampled between x0 and x1. */
export function plotPath(
  fn: (x: number) => number,
  x0: number,
  x1: number,
  toX: (x: number) => number,
  toY: (y: number) => number,
  samples = 80,
): string {
  let d = "";
  for (let i = 0; i <= samples; i += 1) {
    const x = x0 + ((x1 - x0) * i) / samples;
    d += `${i === 0 ? "M" : "L"}${toX(x).toFixed(1)} ${toY(fn(x)).toFixed(1)}`;
  }
  return d;
}

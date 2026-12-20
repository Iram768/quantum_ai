import { describe, expect, it } from "vitest";

import { getModuleDetail } from "@/data/module-details";
import { getModule, MODULES, TOTAL_LESSONS } from "@/data/modules";
import {
  sineWave,
  square,
  squareDerivative,
  vectorAngleDeg,
  vectorMagnitude,
} from "@/lib/function-graph";

describe("learning roadmap", () => {
  it("has eight modules that add up to 109 lessons with exact titles", () => {
    expect(MODULES).toHaveLength(8);
    expect(TOTAL_LESSONS).toBe(109);

    const expectedCounts = [10, 14, 13, 18, 13, 17, 12, 12];
    expect(MODULES.map((m) => m.lessons)).toEqual(expectedCounts);
    expect(MODULES.map((m) => m.lessonTitles.length)).toEqual(expectedCounts);

    const allTitles = MODULES.flatMap((m) => m.lessonTitles);
    expect(allTitles).toHaveLength(109);
    expect(new Set(allTitles).size).toBe(109);
  });

  it("uses the canonical module slugs and supports lookup by slug or id", () => {
    const expectedSlugs = [
      "mathematical-foundations",
      "quantum-mechanics",
      "atomic-structure",
      "molecular-orbital-theory",
      "chemical-bonding",
      "computational-chemistry",
      "molecular-properties",
      "practical-computational-chemistry",
    ];
    expect(MODULES.map((m) => m.slug)).toEqual(expectedSlugs);
    for (const mod of MODULES) {
      expect(getModule(mod.slug)?.id).toBe(mod.id);
      expect(getModule(mod.id)?.slug).toBe(mod.slug);
    }
  });
});

describe("module 1 detail data", () => {
  it("contains all 10 ordered lessons and 8 learning objectives", () => {
    const detail = getModuleDetail("mathematical-foundations");
    const mod1 = getModule("mathematical-foundations");
    expect(detail).toBeDefined();
    expect(detail?.objectives).toHaveLength(8);
    expect(detail?.lessons).toHaveLength(10);
    expect(detail?.lessons.map((l) => l.title)).toEqual(mod1?.lessonTitles);
  });
});

describe("interactive math helpers", () => {
  it("computes f(x) = x² and f'(x) = 2x accurately", () => {
    expect(square(1.5)).toBe(2.25);
    expect(square(-3)).toBe(9);
    expect(square(0)).toBe(0);

    expect(squareDerivative(1.5)).toBe(3);
    expect(squareDerivative(-4)).toBe(-8);
    expect(squareDerivative(0)).toBe(0);
  });

  it("computes 2D vector magnitude and angle accurately", () => {
    expect(vectorMagnitude(3, 4)).toBe(5);
    expect(vectorMagnitude(0, 0)).toBe(0);
    expect(vectorMagnitude(-3, 4)).toBe(5);
    expect(vectorAngleDeg(1, 0)).toBe(0);
    expect(vectorAngleDeg(0, 2)).toBe(90);
    expect(vectorAngleDeg(0, 0)).toBe(0);
  });

  it("computes sine wave y(x) = A sin(2πx / λ) accurately", () => {
    expect(sineWave(0, 1.5, 4)).toBeCloseTo(0, 10);
    expect(sineWave(1, 1.5, 4)).toBeCloseTo(1.5, 10);
    expect(sineWave(2, 1.5, 4)).toBeCloseTo(0, 10);
    expect(sineWave(3, 1.5, 4)).toBeCloseTo(-1.5, 10);
  });
});

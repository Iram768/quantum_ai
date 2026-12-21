import { describe, expect, it } from "vitest";

import { DIFFERENTIATION_INTEGRATION_LESSON } from "@/data/lessons/differentiation-integration-lesson";
import { FUNCTIONS_LESSON } from "@/data/lessons/functions-lesson";
import { getModuleDetail } from "@/data/module-details";
import { getModule, MODULES, TOTAL_LESSONS } from "@/data/modules";
import {
  cubic,
  cubicDerivative,
  definiteIntegralSquare,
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

describe("module detail data (all 8 modules)", () => {
  it("contains all 8 modules with exact ordered lesson titles and unique planned routes", () => {
    const allPlannedRoutes: string[] = [];
    for (const mod of MODULES) {
      const detail = getModuleDetail(mod.slug);
      expect(detail).toBeDefined();
      expect(detail?.lessonCount).toBe(mod.lessons);
      expect(detail?.lessons).toHaveLength(mod.lessons);
      expect(detail?.lessons.map((l) => l.title)).toEqual(mod.lessonTitles);
      for (const lesson of detail?.lessons ?? []) {
        expect(lesson.plannedRoute).toBeTruthy();
        if (lesson.plannedRoute) allPlannedRoutes.push(lesson.plannedRoute);
      }
    }
    expect(allPlannedRoutes).toHaveLength(109);
    expect(new Set(allPlannedRoutes).size).toBe(109);
  });
});

describe("lesson 1 content data", () => {
  it("contains complete structured sections, worked examples, misconceptions, and 5 quiz questions", () => {
    expect(FUNCTIONS_LESSON.objectives).toHaveLength(7);
    expect(FUNCTIONS_LESSON.sections).toHaveLength(7);
    expect(FUNCTIONS_LESSON.workedExamples).toHaveLength(3);
    expect(FUNCTIONS_LESSON.misconceptions).toHaveLength(5);
    expect(FUNCTIONS_LESSON.quiz).toHaveLength(5);
    expect(FUNCTIONS_LESSON.takeaways).toHaveLength(8);
    expect(FUNCTIONS_LESSON.furtherLearning).toHaveLength(4);
    expect(FUNCTIONS_LESSON.references).toHaveLength(3);
    expect(FUNCTIONS_LESSON.quiz.map((q) => q.correctKey)).toEqual(["A", "C", "B", "C", "A"]);
  });
});

describe("lesson 2 content data", () => {
  it("contains complete structured sections, worked examples, misconceptions, and 6 quiz questions", () => {
    expect(DIFFERENTIATION_INTEGRATION_LESSON.objectives).toHaveLength(8);
    expect(DIFFERENTIATION_INTEGRATION_LESSON.sections).toHaveLength(9);
    expect(DIFFERENTIATION_INTEGRATION_LESSON.workedExamples).toHaveLength(4);
    expect(DIFFERENTIATION_INTEGRATION_LESSON.misconceptions).toHaveLength(6);
    expect(DIFFERENTIATION_INTEGRATION_LESSON.quiz).toHaveLength(6);
    expect(DIFFERENTIATION_INTEGRATION_LESSON.takeaways).toHaveLength(7);
    expect(DIFFERENTIATION_INTEGRATION_LESSON.furtherLearning).toHaveLength(4);
    expect(DIFFERENTIATION_INTEGRATION_LESSON.references).toHaveLength(4);
    expect(DIFFERENTIATION_INTEGRATION_LESSON.quiz.map((q) => q.correctKey)).toEqual([
      "B",
      "C",
      "A",
      "B",
      "B",
      "B",
    ]);
  });
});

describe("interactive math helpers", () => {
  it("computes f(x) = x², f'(x) = 2x, f(x) = x³, f'(x) = 3x², and ∫_a^b x² dx accurately", () => {
    expect(square(1.5)).toBe(2.25);
    expect(square(-3)).toBe(9);
    expect(square(0)).toBe(0);

    expect(squareDerivative(1.5)).toBe(3);
    expect(squareDerivative(-4)).toBe(-8);
    expect(squareDerivative(0)).toBe(0);

    expect(cubic(2)).toBe(8);
    expect(cubicDerivative(2)).toBe(12);
    expect(definiteIntegralSquare(0, 3)).toBeCloseTo(9, 10);
    expect(definiteIntegralSquare(0, 2)).toBeCloseTo(8 / 3, 10);
    expect(definiteIntegralSquare(2, 0)).toBeCloseTo(-8 / 3, 10);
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

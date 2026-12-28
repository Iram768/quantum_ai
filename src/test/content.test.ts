import { describe, expect, it } from "vitest";

import { ATOM_LESSON_01 } from "@/data/lessons/atom-lesson-01";
import { ATOM_LESSON_02 } from "@/data/lessons/atom-lesson-02";
import { ATOM_LESSON_03 } from "@/data/lessons/atom-lesson-03";
import { ATOM_LESSON_04 } from "@/data/lessons/atom-lesson-04";
import { ATOM_LESSON_05 } from "@/data/lessons/atom-lesson-05";
import { ATOM_LESSON_06 } from "@/data/lessons/atom-lesson-06";
import { ATOM_LESSON_07 } from "@/data/lessons/atom-lesson-07";
import { ATOM_LESSON_08 } from "@/data/lessons/atom-lesson-08";
import { ATOM_LESSON_09 } from "@/data/lessons/atom-lesson-09";
import { ATOM_LESSON_10 } from "@/data/lessons/atom-lesson-10";
import { ATOM_LESSON_11 } from "@/data/lessons/atom-lesson-11";
import { ATOM_LESSON_12 } from "@/data/lessons/atom-lesson-12";
import { ATOM_LESSON_13 } from "@/data/lessons/atom-lesson-13";
import { CLASSICAL_MECHANICS_LESSON } from "@/data/lessons/classical-mechanics-lesson";
import { DIFFERENTIAL_EQUATIONS_LESSON } from "@/data/lessons/differential-equations-lesson";
import { DIFFERENTIATION_INTEGRATION_LESSON } from "@/data/lessons/differentiation-integration-lesson";
import { EIGENVALUES_LESSON } from "@/data/lessons/eigenvalues-eigenvectors-lesson";
import { FUNCTIONS_LESSON } from "@/data/lessons/functions-lesson";
import { MATRICES_LESSON } from "@/data/lessons/matrices-lesson";
import { MO_LESSON_01 } from "@/data/lessons/mo-lesson-01";
import { MO_LESSON_02 } from "@/data/lessons/mo-lesson-02";
import { MO_LESSON_03 } from "@/data/lessons/mo-lesson-03";
import { MO_LESSON_04 } from "@/data/lessons/mo-lesson-04";
import { MO_LESSON_05 } from "@/data/lessons/mo-lesson-05";
import { MO_LESSON_06 } from "@/data/lessons/mo-lesson-06";
import { MO_LESSON_07 } from "@/data/lessons/mo-lesson-07";
import { MO_LESSON_08 } from "@/data/lessons/mo-lesson-08";
import { MO_LESSON_09 } from "@/data/lessons/mo-lesson-09";
import { PARTIAL_DERIVATIVES_LESSON } from "@/data/lessons/partial-derivatives-lesson";
import { PROBABILITY_LESSON } from "@/data/lessons/probability-lesson";
import { QM_LESSON_01 } from "@/data/lessons/qm-lesson-01";
import { QM_LESSON_02 } from "@/data/lessons/qm-lesson-02";
import { QM_LESSON_03 } from "@/data/lessons/qm-lesson-03";
import { QM_LESSON_04 } from "@/data/lessons/qm-lesson-04";
import { QM_LESSON_05 } from "@/data/lessons/qm-lesson-05";
import { QM_LESSON_06 } from "@/data/lessons/qm-lesson-06";
import { QM_LESSON_07 } from "@/data/lessons/qm-lesson-07";
import { QM_LESSON_08 } from "@/data/lessons/qm-lesson-08";
import { QM_LESSON_09 } from "@/data/lessons/qm-lesson-09";
import { QM_LESSON_10 } from "@/data/lessons/qm-lesson-10";
import { QM_LESSON_11 } from "@/data/lessons/qm-lesson-11";
import { QM_LESSON_12 } from "@/data/lessons/qm-lesson-12";
import { QM_LESSON_13 } from "@/data/lessons/qm-lesson-13";
import { QM_LESSON_14 } from "@/data/lessons/qm-lesson-14";
import { VECTORS_SCALARS_LESSON } from "@/data/lessons/vectors-scalars-lesson";
import { WAVES_LESSON } from "@/data/lessons/waves-lesson";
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

describe("module 1 complete lesson library (10 lessons)", () => {
  const all10 = [
    FUNCTIONS_LESSON,
    DIFFERENTIATION_INTEGRATION_LESSON,
    PARTIAL_DERIVATIVES_LESSON,
    VECTORS_SCALARS_LESSON,
    MATRICES_LESSON,
    EIGENVALUES_LESSON,
    PROBABILITY_LESSON,
    DIFFERENTIAL_EQUATIONS_LESSON,
    CLASSICAL_MECHANICS_LESSON,
    WAVES_LESSON,
  ];

  it("has all 10 Module 1 lessons in exact title order with connected navigation", () => {
    const mod1 = getModule("mathematical-foundations");
    const mod1Detail = getModuleDetail("mathematical-foundations");
    expect(all10.map((l) => l.title)).toEqual(mod1?.lessonTitles);
    expect(mod1Detail?.lessons.every((l) => Boolean(l.href))).toBe(true);
    expect(FUNCTIONS_LESSON.previous).toBeUndefined();
    expect(WAVES_LESSON.next).toBeUndefined();
    expect(WAVES_LESSON.continueModule?.params?.["moduleId"]).toBe("quantum-mechanics");
    for (const lesson of all10.slice(2)) {
      expect(lesson.quiz).toHaveLength(6);
    }
  });
});

describe("module 2 complete lesson library (14 lessons)", () => {
  const all14 = [
    QM_LESSON_01,
    QM_LESSON_02,
    QM_LESSON_03,
    QM_LESSON_04,
    QM_LESSON_05,
    QM_LESSON_06,
    QM_LESSON_07,
    QM_LESSON_08,
    QM_LESSON_09,
    QM_LESSON_10,
    QM_LESSON_11,
    QM_LESSON_12,
    QM_LESSON_13,
    QM_LESSON_14,
  ];

  it("has all 14 Module 2 lessons in exact title order, >= 2 interactive demos, 6 quiz questions, and connected navigation", () => {
    const mod2 = getModule("quantum-mechanics");
    const mod2Detail = getModuleDetail("quantum-mechanics");
    expect(all14.map((l) => l.title)).toEqual(mod2?.lessonTitles);
    expect(mod2Detail?.lessons.every((l) => Boolean(l.href))).toBe(true);
    expect(QM_LESSON_01.previous).toBeUndefined();
    expect(QM_LESSON_07.next?.to).toBe("/modules/quantum-mechanics/wavefunctions");
    expect(QM_LESSON_14.next).toBeUndefined();
    expect(QM_LESSON_14.continueModule?.params?.["moduleId"]).toBe("atomic-structure");
    for (const lesson of all14) {
      expect(lesson.quiz.length).toBeGreaterThanOrEqual(8);
      expect(lesson.workedExamples.length).toBeGreaterThanOrEqual(3);
      expect(lesson.practiceProblems?.length ?? 0).toBeGreaterThanOrEqual(3);
      const interactiveCount = lesson.sections
        .flatMap((s) => s.blocks)
        .filter((b) => b.kind === "interactive").length;
      expect(interactiveCount).toBeGreaterThanOrEqual(2);
    }
  });
});

describe("module 4 part 1 lesson library (lessons 1–9)", () => {
  const first9 = [
    MO_LESSON_01,
    MO_LESSON_02,
    MO_LESSON_03,
    MO_LESSON_04,
    MO_LESSON_05,
    MO_LESSON_06,
    MO_LESSON_07,
    MO_LESSON_08,
    MO_LESSON_09,
  ];

  it("has Module 4 Lessons 1–9 active with >= 2 demos, >= 8 quiz, >= 4 worked examples, >= 5 misconceptions, >= 3 practice problems", () => {
    const mod4 = getModule("molecular-orbital-theory");
    const mod4Detail = getModuleDetail("molecular-orbital-theory");
    expect(first9.map((l) => l.title)).toEqual(mod4?.lessonTitles.slice(0, 9));
    expect(mod4Detail?.lessons.slice(0, 9).every((l) => Boolean(l.href))).toBe(true);
    expect(mod4Detail?.lessons.slice(9).every((l) => !l.href)).toBe(true);
    expect(MO_LESSON_01.previous).toBeUndefined();
    expect(MO_LESSON_09.next).toBeUndefined();
    for (const lesson of first9) {
      expect(lesson.quiz.length).toBeGreaterThanOrEqual(8);
      expect(lesson.workedExamples.length).toBeGreaterThanOrEqual(4);
      expect(lesson.misconceptions.length).toBeGreaterThanOrEqual(5);
      expect(lesson.practiceProblems?.length ?? 0).toBeGreaterThanOrEqual(3);
      const interactiveCount = lesson.sections
        .flatMap((s) => s.blocks)
        .filter((b) => b.kind === "interactive").length;
      expect(interactiveCount).toBeGreaterThanOrEqual(2);
    }
  });
});

describe("module 3 complete lesson library (13 lessons)", () => {
  const all13 = [
    ATOM_LESSON_01,
    ATOM_LESSON_02,
    ATOM_LESSON_03,
    ATOM_LESSON_04,
    ATOM_LESSON_05,
    ATOM_LESSON_06,
    ATOM_LESSON_07,
    ATOM_LESSON_08,
    ATOM_LESSON_09,
    ATOM_LESSON_10,
    ATOM_LESSON_11,
    ATOM_LESSON_12,
    ATOM_LESSON_13,
  ];

  it("has all 13 Module 3 lessons in exact title order, >= 2 demos, >= 8 quiz questions, >= 3 practice problems, and connected navigation", () => {
    const mod3 = getModule("atomic-structure");
    const mod3Detail = getModuleDetail("atomic-structure");
    expect(all13.map((l) => l.title)).toEqual(mod3?.lessonTitles);
    expect(mod3Detail?.lessons.every((l) => Boolean(l.href))).toBe(true);
    expect(ATOM_LESSON_01.previous).toBeUndefined();
    expect(ATOM_LESSON_13.next).toBeUndefined();
    expect(ATOM_LESSON_13.continueModule?.params?.["moduleId"]).toBe("molecular-orbital-theory");
    for (const lesson of all13) {
      expect(lesson.quiz.length).toBeGreaterThanOrEqual(8);
      expect(lesson.workedExamples.length).toBeGreaterThanOrEqual(3);
      expect(lesson.misconceptions.length).toBeGreaterThanOrEqual(4);
      expect(lesson.practiceProblems?.length ?? 0).toBeGreaterThanOrEqual(3);
      const interactiveCount = lesson.sections
        .flatMap((s) => s.blocks)
        .filter((b) => b.kind === "interactive").length;
      expect(interactiveCount).toBeGreaterThanOrEqual(2);
    }
  });
});

describe("module 4 part 1 lesson library (lessons 1–9)", () => {
  const first9 = [
    MO_LESSON_01,
    MO_LESSON_02,
    MO_LESSON_03,
    MO_LESSON_04,
    MO_LESSON_05,
    MO_LESSON_06,
    MO_LESSON_07,
    MO_LESSON_08,
    MO_LESSON_09,
  ];

  it("has Module 4 Lessons 1–9 active with >= 2 demos, >= 8 quiz, >= 4 worked examples, >= 5 misconceptions, >= 3 practice problems", () => {
    const mod4 = getModule("molecular-orbital-theory");
    const mod4Detail = getModuleDetail("molecular-orbital-theory");
    expect(first9.map((l) => l.title)).toEqual(mod4?.lessonTitles.slice(0, 9));
    expect(mod4Detail?.lessons.slice(0, 9).every((l) => Boolean(l.href))).toBe(true);
    expect(mod4Detail?.lessons.slice(9).every((l) => !l.href)).toBe(true);
    expect(MO_LESSON_01.previous).toBeUndefined();
    expect(MO_LESSON_09.next).toBeUndefined();
    for (const lesson of first9) {
      expect(lesson.quiz.length).toBeGreaterThanOrEqual(8);
      expect(lesson.workedExamples.length).toBeGreaterThanOrEqual(4);
      expect(lesson.misconceptions.length).toBeGreaterThanOrEqual(5);
      expect(lesson.practiceProblems?.length ?? 0).toBeGreaterThanOrEqual(3);
      const interactiveCount = lesson.sections
        .flatMap((s) => s.blocks)
        .filter((b) => b.kind === "interactive").length;
      expect(interactiveCount).toBeGreaterThanOrEqual(2);
    }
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

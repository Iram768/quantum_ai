import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { MODULES } from "@/data/modules";
import { routeTree } from "@/routeTree.gen";

describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("matches /modules, all canonical module routes, and all 10 Module 1 lesson routes", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    expect(router.matchRoutes("/modules").at(-1)?.routeId).toBe("/modules/");
    const module1LessonRoutes = [
      "/modules/mathematical-foundations/functions",
      "/modules/mathematical-foundations/differentiation-integration",
      "/modules/mathematical-foundations/partial-derivatives",
      "/modules/mathematical-foundations/vectors-scalars",
      "/modules/mathematical-foundations/matrices",
      "/modules/mathematical-foundations/eigenvalues-eigenvectors",
      "/modules/mathematical-foundations/probability",
      "/modules/mathematical-foundations/differential-equations",
      "/modules/mathematical-foundations/classical-mechanics-energy",
      "/modules/mathematical-foundations/waves-frequency-wavelength-amplitude",
    ];
    for (const lessonRoute of module1LessonRoutes) {
      expect(router.matchRoutes(lessonRoute).at(-1)?.routeId).toBe(lessonRoute);
    }
    const module2LessonRoutes = [
      "/modules/quantum-mechanics/what-is-quantum-mechanics",
      "/modules/quantum-mechanics/classical-vs-quantum-physics",
      "/modules/quantum-mechanics/wave-particle-duality",
      "/modules/quantum-mechanics/photoelectric-effect",
      "/modules/quantum-mechanics/de-broglie-wavelength",
      "/modules/quantum-mechanics/uncertainty-principle",
      "/modules/quantum-mechanics/quantization-of-energy",
      "/modules/quantum-mechanics/wavefunctions",
      "/modules/quantum-mechanics/probability-density",
      "/modules/quantum-mechanics/schrodinger-equation",
      "/modules/quantum-mechanics/time-dependent-time-independent-schrodinger-equations",
      "/modules/quantum-mechanics/operators-observables",
      "/modules/quantum-mechanics/eigenvalues-eigenfunctions",
      "/modules/quantum-mechanics/normalization-expectation-values",
    ];
    for (const lessonRoute of module2LessonRoutes) {
      expect(router.matchRoutes(lessonRoute).at(-1)?.routeId).toBe(lessonRoute);
    }
    const module3LessonRoutes = [
      "/modules/atomic-structure/structure-of-atoms",
      "/modules/atomic-structure/hydrogen-atom-quantum-model",
      "/modules/atomic-structure/quantum-numbers",
      "/modules/atomic-structure/principal-quantum-number",
      "/modules/atomic-structure/azimuthal-quantum-number",
      "/modules/atomic-structure/magnetic-quantum-number",
      "/modules/atomic-structure/spin-quantum-number",
      "/modules/atomic-structure/s-p-d-f-orbitals",
      "/modules/atomic-structure/orbital-shapes-orientations",
      "/modules/atomic-structure/electron-configuration",
      "/modules/atomic-structure/pauli-exclusion-principle",
      "/modules/atomic-structure/hunds-rule-aufbau-principle",
      "/modules/atomic-structure/radial-angular-probability-distributions",
    ];
    for (const lessonRoute of module3LessonRoutes) {
      expect(router.matchRoutes(lessonRoute).at(-1)?.routeId).toBe(lessonRoute);
    }
    const module4Part1Routes = [
      "/modules/molecular-orbital-theory/why-chemical-bonds-form",
      "/modules/molecular-orbital-theory/vb-vs-mo-theory",
      "/modules/molecular-orbital-theory/atomic-orbital-overlap",
      "/modules/molecular-orbital-theory/constructive-and-destructive-interference",
      "/modules/molecular-orbital-theory/bonding-orbitals",
      "/modules/molecular-orbital-theory/antibonding-orbitals",
      "/modules/molecular-orbital-theory/sigma-and-pi-orbitals",
      "/modules/molecular-orbital-theory/mo-energy-diagrams",
      "/modules/molecular-orbital-theory/mo-theory-h2",
    ];
    for (const lessonRoute of module4Part1Routes) {
      expect(router.matchRoutes(lessonRoute).at(-1)?.routeId).toBe(lessonRoute);
    }
    for (const mod of MODULES) {
      const matches = router.matchRoutes(`/modules/${mod.slug}`);
      expect(matches.at(-1)?.routeId).toBe("/modules/$moduleId");
    }
  });
});

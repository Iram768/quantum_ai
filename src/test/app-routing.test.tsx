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
    for (const mod of MODULES) {
      const matches = router.matchRoutes(`/modules/${mod.slug}`);
      expect(matches.at(-1)?.routeId).toBe("/modules/$moduleId");
    }
  });
});

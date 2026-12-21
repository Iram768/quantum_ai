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

  it("matches /modules and all canonical module routes", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    expect(router.matchRoutes("/modules").at(-1)?.routeId).toBe("/modules/");
    expect(router.matchRoutes("/modules/mathematical-foundations/functions").at(-1)?.routeId).toBe(
      "/modules/mathematical-foundations/functions",
    );
    expect(
      router.matchRoutes("/modules/mathematical-foundations/differentiation-integration").at(-1)
        ?.routeId,
    ).toBe("/modules/mathematical-foundations/differentiation-integration");
    for (const mod of MODULES) {
      const matches = router.matchRoutes(`/modules/${mod.slug}`);
      expect(matches.at(-1)?.routeId).toBe("/modules/$moduleId");
    }
  });
});

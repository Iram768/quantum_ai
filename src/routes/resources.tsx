import { createFileRoute } from "@tanstack/react-router";

import { PlaceholderPage } from "@/components/site/PlaceholderPage";

export const Route = createFileRoute("/resources")({
  head: () => ({
    meta: [
      { title: "Scientific Resources — Quantum Chemistry Notes" },
      { name: "description", content: "A collection of useful scientific references and supporting study materials: formula sheets, key equations, molecular orbital diagrams and recommended textbooks." },
      { property: "og:title", content: "Scientific Resources — Quantum Chemistry Notes" },
      { property: "og:description", content: "A collection of useful scientific references and supporting study materials: formula sheets, key equations, molecular orbital diagrams and recommended textbooks." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ResourcesPage,
});

function ResourcesPage() {
  return <PlaceholderPage eyebrow="Resources" title="Scientific Resources" description="A collection of useful scientific references and supporting study materials: formula sheets, key equations, molecular orbital diagrams and recommended textbooks." />;
}

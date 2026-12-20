import { createFileRoute } from "@tanstack/react-router";

import { PlaceholderPage } from "@/components/site/PlaceholderPage";

export const Route = createFileRoute("/visual-notebook")({
  head: () => ({
    meta: [
      { title: "Visual Notebook — Quantum Chemistry Notes" },
      { name: "description", content: "Atomic orbitals, wavefunctions, molecular orbitals and energy diagrams explained through scientific illustrations and interactive figures." },
      { property: "og:title", content: "Visual Notebook — Quantum Chemistry Notes" },
      { property: "og:description", content: "Atomic orbitals, wavefunctions, molecular orbitals and energy diagrams explained through scientific illustrations and interactive figures." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: VisualNotebookPage,
});

function VisualNotebookPage() {
  return <PlaceholderPage eyebrow="Visual Notebook" title="Explore the Science Visually" description="Atomic orbitals, wavefunctions, molecular orbitals and energy diagrams explained through scientific illustrations and interactive figures." />;
}

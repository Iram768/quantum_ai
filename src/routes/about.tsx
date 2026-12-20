import { createFileRoute } from "@tanstack/react-router";

import { PlaceholderPage } from "@/components/site/PlaceholderPage";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Quantum Chemistry Notes" },
      { name: "description", content: "A personal learning project dedicated to understanding quantum chemistry through mathematical foundations, scientific explanations and visual learning." },
      { property: "og:title", content: "About — Quantum Chemistry Notes" },
      { property: "og:description", content: "A personal learning project dedicated to understanding quantum chemistry through mathematical foundations, scientific explanations and visual learning." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return <PlaceholderPage eyebrow="About" title="About Quantum Chemistry Notes" description="A personal learning project dedicated to understanding quantum chemistry through mathematical foundations, scientific explanations and visual learning." />;
}

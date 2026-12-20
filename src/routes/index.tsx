import { createFileRoute } from "@tanstack/react-router";

import { FeaturedLesson } from "@/components/home/FeaturedLesson";
import { Hero } from "@/components/home/Hero";
import { LearningSteps } from "@/components/home/LearningSteps";
import { Philosophy } from "@/components/home/Philosophy";
import { ResourcesPreview } from "@/components/home/ResourcesPreview";
import { Roadmap } from "@/components/home/Roadmap";
import { VisualConcepts } from "@/components/home/VisualConcepts";
import { WhyStudy } from "@/components/home/WhyStudy";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Quantum Chemistry Notes — Understanding the Quantum World" },
      { name: "description", content: "Learn quantum mechanics, atomic and molecular orbitals, chemical bonding and computational chemistry through explanations, derivations and scientific visualisations." },
      { property: "og:title", content: "Quantum Chemistry Notes — Understanding the Quantum World" },
      { property: "og:description", content: "Learn quantum mechanics, atomic and molecular orbitals, chemical bonding and computational chemistry through explanations, derivations and scientific visualisations." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main>
      <Hero />
      <WhyStudy />
      <Roadmap />
      <VisualConcepts />
      <LearningSteps />
      <FeaturedLesson />
      <Philosophy />
      <ResourcesPreview />
    </main>
  );
}

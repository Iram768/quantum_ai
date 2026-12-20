import { createFileRoute } from "@tanstack/react-router";

import { CapstoneProject } from "@/components/modules/CapstoneProject";
import { LearningSequence } from "@/components/modules/LearningSequence";
import { ModuleCollection } from "@/components/modules/ModuleCollection";
import { ModulesHero } from "@/components/modules/ModulesHero";
import { StudyAdvice } from "@/components/modules/StudyAdvice";

export const Route = createFileRoute("/modules/")({
  head: () => ({
    meta: [
      { title: "Explore Quantum Chemistry — Study Modules | Quantum Chemistry Notes" },
      {
        name: "description",
        content:
          "Build your understanding of quantum chemistry step by step across 8 learning modules, 109 lessons and 1 final research project.",
      },
      {
        property: "og:title",
        content: "Explore Quantum Chemistry — Study Modules | Quantum Chemistry Notes",
      },
      {
        property: "og:description",
        content:
          "Build your understanding of quantum chemistry step by step across 8 learning modules, 109 lessons and 1 final research project.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ModulesPage,
});

function ModulesPage() {
  return (
    <main>
      <ModulesHero />
      <ModuleCollection />
      <LearningSequence />
      <CapstoneProject />
      <StudyAdvice />
    </main>
  );
}

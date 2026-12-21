import { createFileRoute } from "@tanstack/react-router";

import { LessonTemplate } from "@/components/lesson/LessonTemplate";
import { EIGENVALUES_LESSON } from "@/data/lessons/eigenvalues-eigenvectors-lesson";

export const Route = createFileRoute("/modules/mathematical-foundations/eigenvalues-eigenvectors")({
  head: () => ({
    meta: [
      { title: `${EIGENVALUES_LESSON.title} — Module 01 | Quantum Chemistry Notes` },
      { name: "description", content: EIGENVALUES_LESSON.introParagraphs[0] ?? "" },
      { property: "og:title", content: `${EIGENVALUES_LESSON.title} — Module 01` },
      { property: "og:description", content: EIGENVALUES_LESSON.introParagraphs[0] ?? "" },
      { property: "og:type", content: "article" },
    ],
  }),
  component: EigenvaluesPage,
});

function EigenvaluesPage() {
  return <LessonTemplate lesson={EIGENVALUES_LESSON} />;
}

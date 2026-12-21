import { createFileRoute } from "@tanstack/react-router";

import { LessonTemplate } from "@/components/lesson/LessonTemplate";
import { PARTIAL_DERIVATIVES_LESSON } from "@/data/lessons/partial-derivatives-lesson";

export const Route = createFileRoute("/modules/mathematical-foundations/partial-derivatives")({
  head: () => ({
    meta: [
      { title: `${PARTIAL_DERIVATIVES_LESSON.title} — Module 01 | Quantum Chemistry Notes` },
      { name: "description", content: PARTIAL_DERIVATIVES_LESSON.introParagraphs[0] ?? "" },
      { property: "og:title", content: `${PARTIAL_DERIVATIVES_LESSON.title} — Module 01` },
      { property: "og:description", content: PARTIAL_DERIVATIVES_LESSON.introParagraphs[0] ?? "" },
      { property: "og:type", content: "article" },
    ],
  }),
  component: PartialDerivativesPage,
});

function PartialDerivativesPage() {
  return <LessonTemplate lesson={PARTIAL_DERIVATIVES_LESSON} />;
}

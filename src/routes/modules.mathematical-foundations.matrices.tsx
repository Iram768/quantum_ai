import { createFileRoute } from "@tanstack/react-router";

import { LessonTemplate } from "@/components/lesson/LessonTemplate";
import { MATRICES_LESSON } from "@/data/lessons/matrices-lesson";

export const Route = createFileRoute("/modules/mathematical-foundations/matrices")({
  head: () => ({
    meta: [
      { title: `${MATRICES_LESSON.title} — Module 01 | Quantum Chemistry Notes` },
      { name: "description", content: MATRICES_LESSON.introParagraphs[0] ?? "" },
      { property: "og:title", content: `${MATRICES_LESSON.title} — Module 01` },
      { property: "og:description", content: MATRICES_LESSON.introParagraphs[0] ?? "" },
      { property: "og:type", content: "article" },
    ],
  }),
  component: MatricesPage,
});

function MatricesPage() {
  return <LessonTemplate lesson={MATRICES_LESSON} />;
}

import { createFileRoute } from "@tanstack/react-router";

import { LessonTemplate } from "@/components/lesson/LessonTemplate";
import { VECTORS_SCALARS_LESSON } from "@/data/lessons/vectors-scalars-lesson";

export const Route = createFileRoute("/modules/mathematical-foundations/vectors-scalars")({
  head: () => ({
    meta: [
      { title: `${VECTORS_SCALARS_LESSON.title} — Module 01 | Quantum Chemistry Notes` },
      { name: "description", content: VECTORS_SCALARS_LESSON.introParagraphs[0] ?? "" },
      { property: "og:title", content: `${VECTORS_SCALARS_LESSON.title} — Module 01` },
      { property: "og:description", content: VECTORS_SCALARS_LESSON.introParagraphs[0] ?? "" },
      { property: "og:type", content: "article" },
    ],
  }),
  component: VectorsScalarsPage,
});

function VectorsScalarsPage() {
  return <LessonTemplate lesson={VECTORS_SCALARS_LESSON} />;
}

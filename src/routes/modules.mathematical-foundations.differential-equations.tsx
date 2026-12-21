import { createFileRoute } from "@tanstack/react-router";

import { LessonTemplate } from "@/components/lesson/LessonTemplate";
import { DIFFERENTIAL_EQUATIONS_LESSON } from "@/data/lessons/differential-equations-lesson";

export const Route = createFileRoute("/modules/mathematical-foundations/differential-equations")({
  head: () => ({
    meta: [
      { title: `${DIFFERENTIAL_EQUATIONS_LESSON.title} — Module 01 | Quantum Chemistry Notes` },
      { name: "description", content: DIFFERENTIAL_EQUATIONS_LESSON.introParagraphs[0] ?? "" },
      { property: "og:title", content: `${DIFFERENTIAL_EQUATIONS_LESSON.title} — Module 01` },
      {
        property: "og:description",
        content: DIFFERENTIAL_EQUATIONS_LESSON.introParagraphs[0] ?? "",
      },
      { property: "og:type", content: "article" },
    ],
  }),
  component: DifferentialEquationsPage,
});

function DifferentialEquationsPage() {
  return <LessonTemplate lesson={DIFFERENTIAL_EQUATIONS_LESSON} />;
}

import { createFileRoute } from "@tanstack/react-router";

import { LessonTemplate } from "@/components/lesson/LessonTemplate";
import { CLASSICAL_MECHANICS_LESSON } from "@/data/lessons/classical-mechanics-lesson";

export const Route = createFileRoute(
  "/modules/mathematical-foundations/classical-mechanics-energy",
)({
  head: () => ({
    meta: [
      { title: `${CLASSICAL_MECHANICS_LESSON.title} — Module 01 | Quantum Chemistry Notes` },
      { name: "description", content: CLASSICAL_MECHANICS_LESSON.introParagraphs[0] ?? "" },
      { property: "og:title", content: `${CLASSICAL_MECHANICS_LESSON.title} — Module 01` },
      { property: "og:description", content: CLASSICAL_MECHANICS_LESSON.introParagraphs[0] ?? "" },
      { property: "og:type", content: "article" },
    ],
  }),
  component: ClassicalMechanicsPage,
});

function ClassicalMechanicsPage() {
  return <LessonTemplate lesson={CLASSICAL_MECHANICS_LESSON} />;
}

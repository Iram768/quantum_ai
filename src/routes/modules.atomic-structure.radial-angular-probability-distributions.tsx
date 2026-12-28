import { createFileRoute } from "@tanstack/react-router";
import { LessonTemplate } from "@/components/lesson/LessonTemplate";
import { ATOM_LESSON_13 } from "@/data/lessons/atom-lesson-13";

export const Route = createFileRoute(
  "/modules/atomic-structure/radial-angular-probability-distributions",
)({
  head: () => ({
    meta: [
      { title: `${ATOM_LESSON_13.title} — Module 03 | Quantum Chemistry Notes` },
      { name: "description", content: ATOM_LESSON_13.introParagraphs[0] ?? "" },
    ],
  }),
  component: () => <LessonTemplate lesson={ATOM_LESSON_13} />,
});

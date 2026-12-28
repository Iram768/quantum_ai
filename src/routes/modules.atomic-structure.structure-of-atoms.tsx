import { createFileRoute } from "@tanstack/react-router";
import { LessonTemplate } from "@/components/lesson/LessonTemplate";
import { ATOM_LESSON_01 } from "@/data/lessons/atom-lesson-01";

export const Route = createFileRoute("/modules/atomic-structure/structure-of-atoms")({
  head: () => ({
    meta: [
      { title: `${ATOM_LESSON_01.title} — Module 03 | Quantum Chemistry Notes` },
      { name: "description", content: ATOM_LESSON_01.introParagraphs[0] ?? "" },
    ],
  }),
  component: () => <LessonTemplate lesson={ATOM_LESSON_01} />,
});

import { createFileRoute } from "@tanstack/react-router";
import { LessonTemplate } from "@/components/lesson/LessonTemplate";
import { ATOM_LESSON_03 } from "@/data/lessons/atom-lesson-03";

export const Route = createFileRoute("/modules/atomic-structure/quantum-numbers")({
  head: () => ({
    meta: [
      { title: `${ATOM_LESSON_03.title} — Module 03 | Quantum Chemistry Notes` },
      { name: "description", content: ATOM_LESSON_03.introParagraphs[0] ?? "" },
    ],
  }),
  component: () => <LessonTemplate lesson={ATOM_LESSON_03} />,
});

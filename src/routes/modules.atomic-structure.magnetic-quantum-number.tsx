import { createFileRoute } from "@tanstack/react-router";
import { LessonTemplate } from "@/components/lesson/LessonTemplate";
import { ATOM_LESSON_06 } from "@/data/lessons/atom-lesson-06";

export const Route = createFileRoute("/modules/atomic-structure/magnetic-quantum-number")({
  head: () => ({
    meta: [
      { title: `${ATOM_LESSON_06.title} — Module 03 | Quantum Chemistry Notes` },
      { name: "description", content: ATOM_LESSON_06.introParagraphs[0] ?? "" },
    ],
  }),
  component: () => <LessonTemplate lesson={ATOM_LESSON_06} />,
});

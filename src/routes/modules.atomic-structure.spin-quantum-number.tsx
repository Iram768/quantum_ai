import { createFileRoute } from "@tanstack/react-router";
import { LessonTemplate } from "@/components/lesson/LessonTemplate";
import { ATOM_LESSON_07 } from "@/data/lessons/atom-lesson-07";

export const Route = createFileRoute("/modules/atomic-structure/spin-quantum-number")({
  head: () => ({
    meta: [
      { title: `${ATOM_LESSON_07.title} — Module 03 | Quantum Chemistry Notes` },
      { name: "description", content: ATOM_LESSON_07.introParagraphs[0] ?? "" },
    ],
  }),
  component: () => <LessonTemplate lesson={ATOM_LESSON_07} />,
});

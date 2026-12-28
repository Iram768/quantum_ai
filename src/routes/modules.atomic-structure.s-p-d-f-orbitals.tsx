import { createFileRoute } from "@tanstack/react-router";
import { LessonTemplate } from "@/components/lesson/LessonTemplate";
import { ATOM_LESSON_08 } from "@/data/lessons/atom-lesson-08";

export const Route = createFileRoute("/modules/atomic-structure/s-p-d-f-orbitals")({
  head: () => ({
    meta: [
      { title: `${ATOM_LESSON_08.title} — Module 03 | Quantum Chemistry Notes` },
      { name: "description", content: ATOM_LESSON_08.introParagraphs[0] ?? "" },
    ],
  }),
  component: () => <LessonTemplate lesson={ATOM_LESSON_08} />,
});

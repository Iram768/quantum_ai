import { createFileRoute } from "@tanstack/react-router";
import { LessonTemplate } from "@/components/lesson/LessonTemplate";
import { ATOM_LESSON_05 } from "@/data/lessons/atom-lesson-05";

export const Route = createFileRoute("/modules/atomic-structure/azimuthal-quantum-number")({
  head: () => ({
    meta: [
      { title: `${ATOM_LESSON_05.title} — Module 03 | Quantum Chemistry Notes` },
      { name: "description", content: ATOM_LESSON_05.introParagraphs[0] ?? "" },
    ],
  }),
  component: () => <LessonTemplate lesson={ATOM_LESSON_05} />,
});

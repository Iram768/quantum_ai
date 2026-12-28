import { createFileRoute } from "@tanstack/react-router";
import { LessonTemplate } from "@/components/lesson/LessonTemplate";
import { ATOM_LESSON_02 } from "@/data/lessons/atom-lesson-02";

export const Route = createFileRoute("/modules/atomic-structure/hydrogen-atom-quantum-model")({
  head: () => ({
    meta: [
      { title: `${ATOM_LESSON_02.title} — Module 03 | Quantum Chemistry Notes` },
      { name: "description", content: ATOM_LESSON_02.introParagraphs[0] ?? "" },
    ],
  }),
  component: () => <LessonTemplate lesson={ATOM_LESSON_02} />,
});

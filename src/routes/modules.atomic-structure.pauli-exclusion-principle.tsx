import { createFileRoute } from "@tanstack/react-router";
import { LessonTemplate } from "@/components/lesson/LessonTemplate";
import { ATOM_LESSON_11 } from "@/data/lessons/atom-lesson-11";

export const Route = createFileRoute("/modules/atomic-structure/pauli-exclusion-principle")({
  head: () => ({
    meta: [
      { title: `${ATOM_LESSON_11.title} — Module 03 | Quantum Chemistry Notes` },
      { name: "description", content: ATOM_LESSON_11.introParagraphs[0] ?? "" },
    ],
  }),
  component: () => <LessonTemplate lesson={ATOM_LESSON_11} />,
});

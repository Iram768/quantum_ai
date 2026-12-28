import { createFileRoute } from "@tanstack/react-router";
import { LessonTemplate } from "@/components/lesson/LessonTemplate";
import { ATOM_LESSON_10 } from "@/data/lessons/atom-lesson-10";

export const Route = createFileRoute("/modules/atomic-structure/electron-configuration")({
  head: () => ({
    meta: [
      { title: `${ATOM_LESSON_10.title} — Module 03 | Quantum Chemistry Notes` },
      { name: "description", content: ATOM_LESSON_10.introParagraphs[0] ?? "" },
    ],
  }),
  component: () => <LessonTemplate lesson={ATOM_LESSON_10} />,
});

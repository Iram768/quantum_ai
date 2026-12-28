import { createFileRoute } from "@tanstack/react-router";
import { LessonTemplate } from "@/components/lesson/LessonTemplate";
import { ATOM_LESSON_12 } from "@/data/lessons/atom-lesson-12";

export const Route = createFileRoute("/modules/atomic-structure/hunds-rule-aufbau-principle")({
  head: () => ({
    meta: [
      { title: `${ATOM_LESSON_12.title} — Module 03 | Quantum Chemistry Notes` },
      { name: "description", content: ATOM_LESSON_12.introParagraphs[0] ?? "" },
    ],
  }),
  component: () => <LessonTemplate lesson={ATOM_LESSON_12} />,
});

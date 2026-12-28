import { createFileRoute } from "@tanstack/react-router";
import { LessonTemplate } from "@/components/lesson/LessonTemplate";
import { MO_LESSON_09 } from "@/data/lessons/mo-lesson-09";

export const Route = createFileRoute("/modules/molecular-orbital-theory/mo-theory-h2")({
  head: () => ({
    meta: [
      { title: `${MO_LESSON_09.title} — Module 04 | Quantum Chemistry Notes` },
      { name: "description", content: MO_LESSON_09.introParagraphs[0] ?? "" },
    ],
  }),
  component: () => <LessonTemplate lesson={MO_LESSON_09} />,
});

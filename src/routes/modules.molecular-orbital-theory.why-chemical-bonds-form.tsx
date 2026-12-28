import { createFileRoute } from "@tanstack/react-router";
import { LessonTemplate } from "@/components/lesson/LessonTemplate";
import { MO_LESSON_01 } from "@/data/lessons/mo-lesson-01";

export const Route = createFileRoute("/modules/molecular-orbital-theory/why-chemical-bonds-form")({
  head: () => ({
    meta: [
      { title: `${MO_LESSON_01.title} — Module 04 | Quantum Chemistry Notes` },
      { name: "description", content: MO_LESSON_01.introParagraphs[0] ?? "" },
    ],
  }),
  component: () => <LessonTemplate lesson={MO_LESSON_01} />,
});

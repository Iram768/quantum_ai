import { createFileRoute } from "@tanstack/react-router";
import { LessonTemplate } from "@/components/lesson/LessonTemplate";
import { MO_LESSON_03 } from "@/data/lessons/mo-lesson-03";

export const Route = createFileRoute("/modules/molecular-orbital-theory/atomic-orbital-overlap")({
  head: () => ({
    meta: [
      { title: `${MO_LESSON_03.title} — Module 04 | Quantum Chemistry Notes` },
      { name: "description", content: MO_LESSON_03.introParagraphs[0] ?? "" },
    ],
  }),
  component: () => <LessonTemplate lesson={MO_LESSON_03} />,
});

import { createFileRoute } from "@tanstack/react-router";
import { LessonTemplate } from "@/components/lesson/LessonTemplate";
import { MO_LESSON_02 } from "@/data/lessons/mo-lesson-02";

export const Route = createFileRoute("/modules/molecular-orbital-theory/vb-vs-mo-theory")({
  head: () => ({
    meta: [
      { title: `${MO_LESSON_02.title} — Module 04 | Quantum Chemistry Notes` },
      { name: "description", content: MO_LESSON_02.introParagraphs[0] ?? "" },
    ],
  }),
  component: () => <LessonTemplate lesson={MO_LESSON_02} />,
});

import { createFileRoute } from "@tanstack/react-router";
import { LessonTemplate } from "@/components/lesson/LessonTemplate";
import { QM_LESSON_09 } from "@/data/lessons/qm-lesson-09";

export const Route = createFileRoute("/modules/quantum-mechanics/probability-density")({
  head: () => ({
    meta: [
      { title: `${QM_LESSON_09.title} — Module 02 | Quantum Chemistry Notes` },
      { name: "description", content: QM_LESSON_09.introParagraphs[0] ?? "" },
    ],
  }),
  component: () => <LessonTemplate lesson={QM_LESSON_09} />,
});

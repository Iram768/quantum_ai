import { createFileRoute } from "@tanstack/react-router";
import { LessonTemplate } from "@/components/lesson/LessonTemplate";
import { QM_LESSON_10 } from "@/data/lessons/qm-lesson-10";

export const Route = createFileRoute("/modules/quantum-mechanics/schrodinger-equation")({
  head: () => ({
    meta: [
      { title: `${QM_LESSON_10.title} — Module 02 | Quantum Chemistry Notes` },
      { name: "description", content: QM_LESSON_10.introParagraphs[0] ?? "" },
    ],
  }),
  component: () => <LessonTemplate lesson={QM_LESSON_10} />,
});

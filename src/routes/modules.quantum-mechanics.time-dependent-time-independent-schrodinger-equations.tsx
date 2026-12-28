import { createFileRoute } from "@tanstack/react-router";
import { LessonTemplate } from "@/components/lesson/LessonTemplate";
import { QM_LESSON_11 } from "@/data/lessons/qm-lesson-11";

export const Route = createFileRoute(
  "/modules/quantum-mechanics/time-dependent-time-independent-schrodinger-equations",
)({
  head: () => ({
    meta: [
      { title: `${QM_LESSON_11.title} — Module 02 | Quantum Chemistry Notes` },
      { name: "description", content: QM_LESSON_11.introParagraphs[0] ?? "" },
    ],
  }),
  component: () => <LessonTemplate lesson={QM_LESSON_11} />,
});

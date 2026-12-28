import { createFileRoute } from "@tanstack/react-router";
import { LessonTemplate } from "@/components/lesson/LessonTemplate";
import { QM_LESSON_13 } from "@/data/lessons/qm-lesson-13";

export const Route = createFileRoute("/modules/quantum-mechanics/eigenvalues-eigenfunctions")({
  head: () => ({
    meta: [
      { title: `${QM_LESSON_13.title} — Module 02 | Quantum Chemistry Notes` },
      { name: "description", content: QM_LESSON_13.introParagraphs[0] ?? "" },
    ],
  }),
  component: () => <LessonTemplate lesson={QM_LESSON_13} />,
});

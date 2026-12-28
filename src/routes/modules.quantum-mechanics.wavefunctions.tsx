import { createFileRoute } from "@tanstack/react-router";
import { LessonTemplate } from "@/components/lesson/LessonTemplate";
import { QM_LESSON_08 } from "@/data/lessons/qm-lesson-08";

export const Route = createFileRoute("/modules/quantum-mechanics/wavefunctions")({
  head: () => ({
    meta: [
      { title: `${QM_LESSON_08.title} — Module 02 | Quantum Chemistry Notes` },
      { name: "description", content: QM_LESSON_08.introParagraphs[0] ?? "" },
    ],
  }),
  component: () => <LessonTemplate lesson={QM_LESSON_08} />,
});

import { createFileRoute } from "@tanstack/react-router";
import { LessonTemplate } from "@/components/lesson/LessonTemplate";
import { QM_LESSON_06 } from "@/data/lessons/qm-lesson-06";

export const Route = createFileRoute("/modules/quantum-mechanics/uncertainty-principle")({
  head: () => ({
    meta: [
      { title: `${QM_LESSON_06.title} — Module 02 | Quantum Chemistry Notes` },
      { name: "description", content: QM_LESSON_06.introParagraphs[0] ?? "" },
    ],
  }),
  component: () => <LessonTemplate lesson={QM_LESSON_06} />,
});

import { createFileRoute } from "@tanstack/react-router";
import { LessonTemplate } from "@/components/lesson/LessonTemplate";
import { QM_LESSON_12 } from "@/data/lessons/qm-lesson-12";

export const Route = createFileRoute("/modules/quantum-mechanics/operators-observables")({
  head: () => ({
    meta: [
      { title: `${QM_LESSON_12.title} — Module 02 | Quantum Chemistry Notes` },
      { name: "description", content: QM_LESSON_12.introParagraphs[0] ?? "" },
    ],
  }),
  component: () => <LessonTemplate lesson={QM_LESSON_12} />,
});

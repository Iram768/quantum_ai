import { createFileRoute } from "@tanstack/react-router";
import { LessonTemplate } from "@/components/lesson/LessonTemplate";
import { QM_LESSON_07 } from "@/data/lessons/qm-lesson-07";

export const Route = createFileRoute("/modules/quantum-mechanics/quantization-of-energy")({
  head: () => ({
    meta: [
      { title: `${QM_LESSON_07.title} — Module 02 | Quantum Chemistry Notes` },
      { name: "description", content: QM_LESSON_07.introParagraphs[0] ?? "" },
    ],
  }),
  component: () => <LessonTemplate lesson={QM_LESSON_07} />,
});

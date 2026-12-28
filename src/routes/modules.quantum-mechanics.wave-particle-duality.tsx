import { createFileRoute } from "@tanstack/react-router";

import { LessonTemplate } from "@/components/lesson/LessonTemplate";
import { QM_LESSON_03 } from "@/data/lessons/qm-lesson-03";

export const Route = createFileRoute("/modules/quantum-mechanics/wave-particle-duality")({
  head: () => ({
    meta: [
      { title: `${QM_LESSON_03.title} — Module 02 | Quantum Chemistry Notes` },
      { name: "description", content: QM_LESSON_03.introParagraphs[0] ?? "" },
    ],
  }),
  component: () => <LessonTemplate lesson={QM_LESSON_03} />,
});

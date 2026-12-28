import { createFileRoute } from "@tanstack/react-router";

import { LessonTemplate } from "@/components/lesson/LessonTemplate";
import { QM_LESSON_04 } from "@/data/lessons/qm-lesson-04";

export const Route = createFileRoute("/modules/quantum-mechanics/photoelectric-effect")({
  head: () => ({
    meta: [
      { title: `${QM_LESSON_04.title} — Module 02 | Quantum Chemistry Notes` },
      { name: "description", content: QM_LESSON_04.introParagraphs[0] ?? "" },
    ],
  }),
  component: () => <LessonTemplate lesson={QM_LESSON_04} />,
});

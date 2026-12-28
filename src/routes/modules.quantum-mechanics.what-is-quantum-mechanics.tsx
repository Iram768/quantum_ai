import { createFileRoute } from "@tanstack/react-router";

import { LessonTemplate } from "@/components/lesson/LessonTemplate";
import { QM_LESSON_01 } from "@/data/lessons/qm-lesson-01";

export const Route = createFileRoute("/modules/quantum-mechanics/what-is-quantum-mechanics")({
  head: () => ({
    meta: [
      { title: `${QM_LESSON_01.title} — Module 02 | Quantum Chemistry Notes` },
      { name: "description", content: QM_LESSON_01.introParagraphs[0] ?? "" },
    ],
  }),
  component: () => <LessonTemplate lesson={QM_LESSON_01} />,
});

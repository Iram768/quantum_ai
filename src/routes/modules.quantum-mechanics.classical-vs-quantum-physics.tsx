import { createFileRoute } from "@tanstack/react-router";

import { LessonTemplate } from "@/components/lesson/LessonTemplate";
import { QM_LESSON_02 } from "@/data/lessons/qm-lesson-02";

export const Route = createFileRoute("/modules/quantum-mechanics/classical-vs-quantum-physics")({
  head: () => ({
    meta: [
      { title: `${QM_LESSON_02.title} — Module 02 | Quantum Chemistry Notes` },
      { name: "description", content: QM_LESSON_02.introParagraphs[0] ?? "" },
    ],
  }),
  component: () => <LessonTemplate lesson={QM_LESSON_02} />,
});

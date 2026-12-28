import { createFileRoute } from "@tanstack/react-router";
import { LessonTemplate } from "@/components/lesson/LessonTemplate";
import { QM_LESSON_14 } from "@/data/lessons/qm-lesson-14";

export const Route = createFileRoute("/modules/quantum-mechanics/normalization-expectation-values")(
  {
    head: () => ({
      meta: [
        { title: `${QM_LESSON_14.title} — Module 02 | Quantum Chemistry Notes` },
        { name: "description", content: QM_LESSON_14.introParagraphs[0] ?? "" },
      ],
    }),
    component: () => <LessonTemplate lesson={QM_LESSON_14} />,
  },
);

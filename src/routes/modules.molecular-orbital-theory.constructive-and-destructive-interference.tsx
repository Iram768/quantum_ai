import { createFileRoute } from "@tanstack/react-router";
import { LessonTemplate } from "@/components/lesson/LessonTemplate";
import { MO_LESSON_04 } from "@/data/lessons/mo-lesson-04";

export const Route = createFileRoute(
  "/modules/molecular-orbital-theory/constructive-and-destructive-interference",
)({
  head: () => ({
    meta: [
      { title: `${MO_LESSON_04.title} — Module 04 | Quantum Chemistry Notes` },
      { name: "description", content: MO_LESSON_04.introParagraphs[0] ?? "" },
    ],
  }),
  component: () => <LessonTemplate lesson={MO_LESSON_04} />,
});

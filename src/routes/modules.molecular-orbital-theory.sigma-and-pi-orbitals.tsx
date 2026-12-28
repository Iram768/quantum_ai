import { createFileRoute } from "@tanstack/react-router";
import { LessonTemplate } from "@/components/lesson/LessonTemplate";
import { MO_LESSON_07 } from "@/data/lessons/mo-lesson-07";

export const Route = createFileRoute("/modules/molecular-orbital-theory/sigma-and-pi-orbitals")({
  head: () => ({
    meta: [
      { title: `${MO_LESSON_07.title} — Module 04 | Quantum Chemistry Notes` },
      { name: "description", content: MO_LESSON_07.introParagraphs[0] ?? "" },
    ],
  }),
  component: () => <LessonTemplate lesson={MO_LESSON_07} />,
});

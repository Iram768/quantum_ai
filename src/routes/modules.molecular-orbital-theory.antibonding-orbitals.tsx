import { createFileRoute } from "@tanstack/react-router";
import { LessonTemplate } from "@/components/lesson/LessonTemplate";
import { MO_LESSON_06 } from "@/data/lessons/mo-lesson-06";

export const Route = createFileRoute("/modules/molecular-orbital-theory/antibonding-orbitals")({
  head: () => ({
    meta: [
      { title: `${MO_LESSON_06.title} — Module 04 | Quantum Chemistry Notes` },
      { name: "description", content: MO_LESSON_06.introParagraphs[0] ?? "" },
    ],
  }),
  component: () => <LessonTemplate lesson={MO_LESSON_06} />,
});

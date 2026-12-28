import { createFileRoute } from "@tanstack/react-router";
import { LessonTemplate } from "@/components/lesson/LessonTemplate";
import { MO_LESSON_05 } from "@/data/lessons/mo-lesson-05";

export const Route = createFileRoute("/modules/molecular-orbital-theory/bonding-orbitals")({
  head: () => ({
    meta: [
      { title: `${MO_LESSON_05.title} — Module 04 | Quantum Chemistry Notes` },
      { name: "description", content: MO_LESSON_05.introParagraphs[0] ?? "" },
    ],
  }),
  component: () => <LessonTemplate lesson={MO_LESSON_05} />,
});

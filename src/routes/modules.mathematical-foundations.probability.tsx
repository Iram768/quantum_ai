import { createFileRoute } from "@tanstack/react-router";

import { LessonTemplate } from "@/components/lesson/LessonTemplate";
import { PROBABILITY_LESSON } from "@/data/lessons/probability-lesson";

export const Route = createFileRoute("/modules/mathematical-foundations/probability")({
  head: () => ({
    meta: [
      { title: `${PROBABILITY_LESSON.title} — Module 01 | Quantum Chemistry Notes` },
      { name: "description", content: PROBABILITY_LESSON.introParagraphs[0] ?? "" },
      { property: "og:title", content: `${PROBABILITY_LESSON.title} — Module 01` },
      { property: "og:description", content: PROBABILITY_LESSON.introParagraphs[0] ?? "" },
      { property: "og:type", content: "article" },
    ],
  }),
  component: ProbabilityPage,
});

function ProbabilityPage() {
  return <LessonTemplate lesson={PROBABILITY_LESSON} />;
}

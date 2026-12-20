import { createFileRoute } from "@tanstack/react-router";

import { LessonTemplate } from "@/components/lesson/LessonTemplate";
import { FUNCTIONS_LESSON } from "@/data/lessons/functions-lesson";

export const Route = createFileRoute("/modules/mathematical-foundations/functions")({
  head: () => ({
    meta: [
      { title: `${FUNCTIONS_LESSON.title} — Module 01 | Quantum Chemistry Notes` },
      { name: "description", content: FUNCTIONS_LESSON.introParagraphs[0] ?? "" },
      {
        property: "og:title",
        content: `${FUNCTIONS_LESSON.title} — Module 01 | Quantum Chemistry Notes`,
      },
      { property: "og:description", content: FUNCTIONS_LESSON.introParagraphs[0] ?? "" },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: FunctionsLessonPage,
});

function FunctionsLessonPage() {
  return <LessonTemplate lesson={FUNCTIONS_LESSON} />;
}

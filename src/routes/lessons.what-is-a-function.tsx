import { createFileRoute } from "@tanstack/react-router";

import { LessonTemplate } from "@/components/lesson/LessonTemplate";
import { FUNCTIONS_LESSON } from "@/data/lessons/functions-lesson";

export const Route = createFileRoute("/lessons/what-is-a-function")({
  head: () => ({
    meta: [
      { title: `${FUNCTIONS_LESSON.title} — Quantum Chemistry Notes` },
      { name: "description", content: FUNCTIONS_LESSON.introParagraphs[0] ?? "" },
      { property: "og:title", content: `${FUNCTIONS_LESSON.title} — Quantum Chemistry Notes` },
      { property: "og:description", content: FUNCTIONS_LESSON.introParagraphs[0] ?? "" },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LessonPage,
});

function LessonPage() {
  return <LessonTemplate lesson={FUNCTIONS_LESSON} />;
}

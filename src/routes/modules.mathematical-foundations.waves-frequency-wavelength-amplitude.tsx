import { createFileRoute } from "@tanstack/react-router";

import { LessonTemplate } from "@/components/lesson/LessonTemplate";
import { WAVES_LESSON } from "@/data/lessons/waves-lesson";

export const Route = createFileRoute(
  "/modules/mathematical-foundations/waves-frequency-wavelength-amplitude",
)({
  head: () => ({
    meta: [
      { title: `${WAVES_LESSON.title} — Module 01 | Quantum Chemistry Notes` },
      { name: "description", content: WAVES_LESSON.introParagraphs[0] ?? "" },
      { property: "og:title", content: `${WAVES_LESSON.title} — Module 01` },
      { property: "og:description", content: WAVES_LESSON.introParagraphs[0] ?? "" },
      { property: "og:type", content: "article" },
    ],
  }),
  component: WavesPage,
});

function WavesPage() {
  return <LessonTemplate lesson={WAVES_LESSON} />;
}

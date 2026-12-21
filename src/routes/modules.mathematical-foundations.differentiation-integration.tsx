import { createFileRoute } from "@tanstack/react-router";

import { LessonTemplate } from "@/components/lesson/LessonTemplate";
import { DIFFERENTIATION_INTEGRATION_LESSON } from "@/data/lessons/differentiation-integration-lesson";

export const Route = createFileRoute(
  "/modules/mathematical-foundations/differentiation-integration",
)({
  head: () => ({
    meta: [
      {
        title: `${DIFFERENTIATION_INTEGRATION_LESSON.title} — Module 01 | Quantum Chemistry Notes`,
      },
      { name: "description", content: DIFFERENTIATION_INTEGRATION_LESSON.introParagraphs[0] ?? "" },
      {
        property: "og:title",
        content: `${DIFFERENTIATION_INTEGRATION_LESSON.title} — Module 01 | Quantum Chemistry Notes`,
      },
      {
        property: "og:description",
        content: DIFFERENTIATION_INTEGRATION_LESSON.introParagraphs[0] ?? "",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DifferentiationIntegrationPage,
});

function DifferentiationIntegrationPage() {
  return <LessonTemplate lesson={DIFFERENTIATION_INTEGRATION_LESSON} />;
}

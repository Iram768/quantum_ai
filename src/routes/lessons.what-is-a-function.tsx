import { createFileRoute } from "@tanstack/react-router";

import { PlaceholderPage } from "@/components/site/PlaceholderPage";

export const Route = createFileRoute("/lessons/what-is-a-function")({
  head: () => ({
    meta: [
      { title: "What Is a Function? — Quantum Chemistry Notes" },
      { name: "description", content: "Functions describe relationships between quantities. They are among the most important mathematical tools used to represent physical systems." },
      { property: "og:title", content: "What Is a Function? — Quantum Chemistry Notes" },
      { property: "og:description", content: "Functions describe relationships between quantities. They are among the most important mathematical tools used to represent physical systems." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LessonPage,
});

function LessonPage() {
  return <PlaceholderPage eyebrow="Module 01 · Lesson 01" title="What Is a Function?" description="Functions describe relationships between quantities. They are among the most important mathematical tools used to represent physical systems." />;
}

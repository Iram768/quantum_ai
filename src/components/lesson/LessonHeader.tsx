import { Link } from "@tanstack/react-router";
import { BookOpen, Clock, Compass, GraduationCap } from "lucide-react";

import { Eyebrow } from "@/components/site/Section";
import type { LessonData } from "@/data/lessons/types";

export function LessonHeader({ lesson }: { lesson: LessonData }) {
  const [modNum = "01", lessonNum = "01"] = lesson.id.split("-");
  const meta = [
    { icon: Clock, label: "Reading time", value: lesson.readingTime },
    { icon: GraduationCap, label: "Level", value: lesson.level },
    ...(lesson.prerequisite
      ? [{ icon: Compass, label: "Prerequisite", value: lesson.prerequisite }]
      : []),
    { icon: BookOpen, label: "Module", value: lesson.moduleTitle },
  ];

  return (
    <section className="relative overflow-hidden border-b">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-45 [background-image:linear-gradient(var(--border)_1px,transparent_1px),linear-gradient(90deg,var(--border)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_80%_30%,black,transparent_72%)]"
      />
      <div className="relative mx-auto max-w-7xl px-5 py-12 sm:px-8 md:py-16">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.16em] text-muted-foreground"
        >
          <Link to="/" className="transition-colors hover:text-primary">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link to="/modules" className="transition-colors hover:text-primary">
            Study Modules
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            to="/modules/$moduleId"
            params={{ moduleId: lesson.moduleSlug }}
            className="transition-colors hover:text-primary"
          >
            Module {modNum}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-foreground">Lesson {lessonNum}</span>
        </nav>

        <div className="mt-7 max-w-3xl">
          <Eyebrow>{lesson.eyebrow}</Eyebrow>
          <h1 className="mt-4 text-3xl leading-[1.1] text-balance sm:text-5xl lg:text-[3.35rem]">
            {lesson.title}
          </h1>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground sm:text-[1.08rem]">
            {lesson.introParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <dl
          className={
            meta.length === 4
              ? "mt-10 grid gap-3 border-t pt-6 sm:grid-cols-2 lg:grid-cols-4 sm:gap-4"
              : "mt-10 grid gap-3 border-t pt-6 sm:grid-cols-3 sm:gap-4"
          }
        >
          {meta.map(({ icon: Icon, label, value }) => (
            <div key={label} className="paper flex items-center gap-3 px-4 py-3.5">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-surface text-primary">
                <Icon className="size-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <dt className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-muted-foreground">
                  {label}
                </dt>
                <dd className="mt-0.5 truncate text-sm font-medium text-foreground">{value}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, BookOpen, Clock, Compass, GraduationCap, Info } from "lucide-react";

import { ModuleOverviewArt } from "@/components/illustrations/ModuleOverviewArt";
import { Eyebrow, Section, SectionHeading } from "@/components/site/Section";
import { Button } from "@/components/ui/button";
import type { ModuleDetail } from "@/data/module-details";
import type { StudyModule } from "@/data/modules";

import { ModuleVisualLab } from "./ModuleVisualLab";
import { ModuleVisualTopics } from "./ModuleVisualTopics";

type Props = {
  detail: ModuleDetail;
  module: StudyModule;
  previous?: StudyModule | undefined;
  next?: StudyModule | undefined;
};

/**
 * Reusable individual module page template.
 * Used initially by Module 1 (/modules/mathematical-foundations) and ready for Modules 2–8.
 */
export function ModuleDetailTemplate({ detail, module, previous, next }: Props) {
  const details = [
    { icon: BookOpen, label: "Lessons", value: `${detail.lessonCount} lessons` },
    { icon: Clock, label: "Estimated duration", value: detail.duration },
    { icon: GraduationCap, label: "Level", value: detail.level },
    { icon: Compass, label: "Prerequisite", value: detail.prerequisite },
  ];

  return (
    <main>
      {/* 1. Module Introduction */}
      <section className="relative overflow-hidden border-b">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-50 [background-image:linear-gradient(var(--border)_1px,transparent_1px),linear-gradient(90deg,var(--border)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_75%_40%,black,transparent_72%)]"
        />
        <div className="relative mx-auto max-w-7xl px-5 py-14 sm:px-8 md:py-20">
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
            <span className="text-foreground">Module {detail.id}</span>
          </nav>

          <div className="mt-8 grid gap-12 lg:grid-cols-[minmax(0,1.18fr)_minmax(0,0.92fr)] lg:items-center">
            <div>
              <Eyebrow>{detail.eyebrow}</Eyebrow>
              <h1 className="mt-4 text-4xl leading-[1.08] text-balance sm:text-5xl lg:text-[3.4rem]">
                {detail.title}
              </h1>

              <div className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-muted-foreground sm:text-[1.05rem]">
                {detail.introParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg" className="h-11 px-6 text-sm">
                  <a href="#explore-lessons">
                    Explore the Lessons
                    <ArrowRight className="size-4" />
                  </a>
                </Button>
                {detail.visualLab ? (
                  <Button asChild size="lg" variant="outline" className="h-11 bg-card px-6 text-sm">
                    <a href="#visual-lab">Interactive Explorers</a>
                  </Button>
                ) : (
                  detail.visualTopics && (
                    <Button
                      asChild
                      size="lg"
                      variant="outline"
                      className="h-11 bg-card px-6 text-sm"
                    >
                      <a href="#visual-learning">Visual Learning</a>
                    </Button>
                  )
                )}
              </div>
            </div>

            <div className="paper aspect-[320/190] bg-surface p-5 sm:p-6">
              <ModuleOverviewArt id={module.id} label={module.visual} />
            </div>
          </div>

          <dl className="mt-12 grid gap-4 border-t pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {details.map(({ icon: Icon, label, value }) => (
              <div key={label} className="paper flex items-start gap-3.5 px-5 py-4">
                <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-md bg-surface text-primary">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <dt className="font-mono text-[0.64rem] uppercase tracking-[0.16em] text-muted-foreground">
                    {label}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-foreground">{value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 2. Learning Objectives */}
      <Section id="objectives" tone="soft">
        <SectionHeading eyebrow="Learning Objectives" title="What You Will Learn">
          By working through Module {detail.id}, you will build familiarity with the following core
          concepts used across quantum chemistry.
        </SectionHeading>

        <ol
          className={
            detail.objectives.length === 6 || detail.objectives.length === 9
              ? "mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
              : "mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          }
        >
          {detail.objectives.map((objective, idx) => (
            <li key={objective} className="paper flex flex-col p-6">
              <span className="font-mono text-[0.68rem] tracking-[0.16em] text-primary">
                0{idx + 1}
              </span>
              <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-[0.95rem]">
                {objective}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      {/* 3. Lesson List */}
      <Section id="explore-lessons">
        <SectionHeading
          eyebrow={`Syllabus · ${detail.lessonCount} Lessons`}
          title="Explore the Lessons"
        >
          Work through the lessons in order. Each lesson connects mathematical notation with
          physical meaning and scientific examples.
        </SectionHeading>

        <ol className="mt-12 grid gap-5 md:grid-cols-2">
          {detail.lessons.map((lesson) => (
            <li
              key={lesson.number}
              className="paper paper-hover group flex min-w-0 flex-col p-6 sm:p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.18em] text-primary">
                  Lesson {lesson.number}
                </span>
                <span className="rounded-md border bg-surface px-2.5 py-0.5 font-mono text-[0.64rem] uppercase tracking-[0.12em] text-muted-foreground">
                  {lesson.topic}
                </span>
              </div>

              <h3 className="mt-3 text-xl leading-snug sm:text-[1.35rem]">{lesson.title}</h3>

              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                {lesson.description}
              </p>

              <div className="mt-auto pt-6">
                {lesson.href ? (
                  <Button
                    asChild
                    variant="outline"
                    className="h-10 bg-card px-4 text-sm group-hover:border-primary/45 group-hover:text-primary"
                  >
                    <Link to={lesson.href}>
                      Open Lesson {lesson.number}
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Button>
                ) : (
                  <div className="flex min-w-0 flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex h-9 shrink-0 items-center gap-2 rounded-md border border-dashed bg-surface/80 px-3.5 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-muted-foreground">
                      Coming Soon
                    </span>
                    {lesson.plannedRoute && (
                      <span
                        title={lesson.plannedRoute}
                        className="min-w-0 max-w-full truncate font-mono text-[0.64rem] text-muted-foreground/75"
                      >
                        {lesson.plannedRoute}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* 4. Interactive Visual Learning Section */}
      {detail.visualLab === "foundations" ? (
        <ModuleVisualLab />
      ) : (
        detail.visualTopics && <ModuleVisualTopics module={module} topics={detail.visualTopics} />
      )}

      {/* 5. Important Mathematical Learning Note / Module Connection + Module Navigation */}
      <Section>
        <div className="paper border-l-4 border-l-aqua bg-surface/60 p-7 sm:p-9">
          <div className="flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-primary">
            <Info className="size-4 text-aqua" aria-hidden="true" />
            {detail.learningNoteEyebrow ?? "Helpful Reminder"}
          </div>
          <h2 className="mt-3 text-2xl sm:text-3xl">{detail.learningNoteTitle}</h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-[1.05rem]">
            {detail.learningNoteBody}
          </p>
        </div>

        {detail.nextModuleCallout && next && (
          <div className="paper mt-8 flex flex-col justify-between gap-6 border-primary/25 bg-card p-7 sm:p-9 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-primary">
                Next Step
              </p>
              <h2 className="mt-2.5 text-2xl sm:text-3xl">{detail.nextModuleCallout.title}</h2>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                {detail.nextModuleCallout.body}
              </p>
            </div>
            <Button asChild size="lg" className="h-11 shrink-0 px-6 text-sm">
              <Link to="/modules/$moduleId" params={{ moduleId: next.slug }}>
                {detail.nextModuleCallout.buttonLabel ?? `Continue to Module ${next.number}`}
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        )}

        <nav
          aria-label="Module navigation"
          className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t pt-8 text-sm"
        >
          {previous ? (
            <Link
              to="/modules/$moduleId"
              params={{ moduleId: previous.slug }}
              className="group inline-flex items-center gap-2.5 text-foreground/85 transition-colors hover:text-primary"
            >
              <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
              <span>
                <span className="block font-mono text-[0.64rem] uppercase tracking-[0.16em] text-muted-foreground">
                  Previous
                </span>
                <span className="font-medium">
                  Module {previous.number} — {previous.title}
                </span>
              </span>
            </Link>
          ) : (
            <Link
              to="/modules"
              className="group inline-flex items-center gap-2.5 text-foreground/85 transition-colors hover:text-primary"
            >
              <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
              <span>
                <span className="block font-mono text-[0.64rem] uppercase tracking-[0.16em] text-muted-foreground">
                  Previous
                </span>
                <span className="font-medium">Study Modules</span>
              </span>
            </Link>
          )}

          {next && (
            <Link
              to="/modules/$moduleId"
              params={{ moduleId: next.slug }}
              className="group ml-auto inline-flex items-center gap-2.5 text-right text-foreground/85 transition-colors hover:text-primary"
            >
              <span>
                <span className="block font-mono text-[0.64rem] uppercase tracking-[0.16em] text-muted-foreground">
                  Next
                </span>
                <span className="font-medium">
                  Module {next.number} — {next.title}
                </span>
              </span>
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          )}
        </nav>
      </Section>
    </main>
  );
}

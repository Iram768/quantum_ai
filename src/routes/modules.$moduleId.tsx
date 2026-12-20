import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Clock, Compass, Eye } from "lucide-react";

import { ModuleOverviewArt } from "@/components/illustrations/ModuleOverviewArt";
import { ModuleDetailTemplate } from "@/components/module-detail/ModuleDetailTemplate";
import { Eyebrow, Section } from "@/components/site/Section";
import { Button } from "@/components/ui/button";
import { getModuleDetail } from "@/data/module-details";
import { FEATURED_LESSON, getModule, MODULES } from "@/data/modules";

const SITE = "Quantum Chemistry Notes";

export const Route = createFileRoute("/modules/$moduleId")({
  loader: ({ params }) => {
    const module = getModule(params.moduleId);
    if (!module) throw notFound();
    return module;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `Module ${loaderData.number}: ${loaderData.title} — ${SITE}` },
          { name: "description", content: loaderData.overviewDescription },
          { property: "og:title", content: `Module ${loaderData.number}: ${loaderData.title}` },
          { property: "og:description", content: loaderData.overviewDescription },
          { property: "og:type", content: "article" },
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : [{ title: `Module not found — ${SITE}` }, { name: "robots", content: "noindex" }],
  }),
  component: ModulePage,
  notFoundComponent: ModuleMissing,
  errorComponent: ModuleError,
});

function ModuleMissing() {
  return (
    <main>
      <Section className="min-h-[60vh]">
        <Eyebrow>Study Modules</Eyebrow>
        <h1 className="mt-4 text-4xl">This module does not exist</h1>
        <p className="mt-4 text-muted-foreground">The learning path contains modules 1 to 8.</p>
        <Link
          to="/modules"
          className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
        >
          <ArrowLeft className="size-4" />
          Back to Study Modules
        </Link>
      </Section>
    </main>
  );
}

function ModuleError({ error }: ErrorComponentProps) {
  console.error(error);
  return (
    <main>
      <Section className="min-h-[60vh]">
        <h1 className="text-4xl">This module didn&apos;t load</h1>
        <p className="mt-4 text-muted-foreground">Please refresh the page to try again.</p>
      </Section>
    </main>
  );
}

function ModulePage() {
  const module = Route.useLoaderData();
  const detail = getModuleDetail(module.slug);
  const index = MODULES.findIndex((item) => item.id === module.id);
  const previous = MODULES[index - 1];
  const next = MODULES[index + 1];

  if (detail) {
    return <ModuleDetailTemplate detail={detail} module={module} previous={previous} next={next} />;
  }

  return (
    <main>
      {/* Module Introduction */}
      <Section>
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
          <span className="text-foreground">Module {module.number}</span>
        </nav>

        <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-center">
          <div>
            <Eyebrow>Module {module.id} · The Learning Path</Eyebrow>
            <h1 className="mt-4 text-4xl leading-tight text-balance sm:text-5xl">{module.title}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              {module.overviewDescription}
            </p>

            <dl className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 border-y py-4 text-sm">
              <div className="flex items-center gap-2.5">
                <BookOpen className="size-4 text-primary" aria-hidden="true" />
                <dt className="sr-only">Lessons</dt>
                <dd className="font-medium text-foreground">{module.lessons} Lessons</dd>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="size-4 text-aqua" aria-hidden="true" />
                <dt className="sr-only">Estimated duration</dt>
                <dd className="font-medium text-foreground">{module.duration}</dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="outline" className="bg-card">
                <Link to="/modules">
                  <ArrowLeft className="size-4" />
                  All Study Modules
                </Link>
              </Button>
              <Button asChild>
                <a href="#lesson-list">View {module.lessons} Lessons</a>
              </Button>
            </div>
          </div>

          <div className="paper aspect-[320/190] bg-surface p-5">
            <ModuleOverviewArt id={module.id} label={module.visual} />
          </div>
        </div>
      </Section>

      {/* Learning Objectives & Prerequisites */}
      <Section tone="soft" className="py-16 md:py-20">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.85fr)]">
          <div className="paper p-7 sm:p-8">
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-primary">
              Learning Objectives
            </p>
            <h2 className="mt-2.5 text-2xl sm:text-3xl">What You Will Learn</h2>
            <ul className="mt-6 space-y-3">
              {module.objectives.map((objective) => (
                <li
                  key={objective}
                  className="flex items-start gap-3 text-sm leading-relaxed text-foreground/90 sm:text-[0.95rem]"
                >
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-aqua" aria-hidden="true" />
                  <span>{objective}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="paper flex flex-col border-l-4 border-l-primary p-7 sm:p-8">
            <div className="flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-primary">
              <Compass className="size-4" aria-hidden="true" />
              Prerequisites
            </div>
            <h2 className="mt-2.5 text-2xl">Before You Begin</h2>
            <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-muted-foreground sm:text-[0.95rem]">
              {module.prerequisites.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-primary/70"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            {previous && (
              <Link
                to="/modules/$moduleId"
                params={{ moduleId: previous.slug }}
                className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-medium text-primary hover:underline"
              >
                Review Module {previous.number}
                <ArrowRight className="size-4" />
              </Link>
            )}
          </div>
        </div>
      </Section>

      {/* Complete Lesson List */}
      <Section id="lesson-list">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <Eyebrow>Complete Syllabus</Eyebrow>
            <h2 className="mt-3 text-3xl sm:text-4xl">
              {module.lessons} Lessons in Module {module.number}
            </h2>
            <p className="mt-3 text-muted-foreground">
              Full written explanations, mathematical derivations and worked examples for each
              lesson will appear in this sequence.
            </p>
          </div>
          {module.id === FEATURED_LESSON.moduleId && (
            <Button asChild variant="outline" className="bg-card">
              <Link to="/lessons/what-is-a-function">
                Open Lesson 01 Preview
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          )}
        </div>

        <ol className="mt-10 grid gap-3 sm:grid-cols-2">
          {module.lessonTitles.map((title, idx) => (
            <li
              key={title}
              className="paper flex items-start gap-4 px-5 py-4 text-sm sm:text-[0.95rem]"
            >
              <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-surface font-mono text-[0.7rem] text-primary">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span className="leading-snug text-foreground/90">{title}</span>
            </li>
          ))}
        </ol>
      </Section>

      {/* Visual Learning Section */}
      <Section tone="soft" className="py-16 md:py-20">
        <div className="paper overflow-hidden">
          <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:items-center">
            <div className="p-7 sm:p-10">
              <div className="flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-primary">
                <Eye className="size-4" aria-hidden="true" />
                Visual Learning
              </div>
              <h2 className="mt-3 text-2xl sm:text-3xl">Key Scientific Figure</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-[0.95rem]">
                {module.visualCaption}
              </p>
              <p className="mt-5 border-l-2 border-aqua pl-4 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                Interactive diagrams and step-by-step figure walkthroughs for this module will be
                linked directly here as lessons are published.
              </p>
            </div>
            <div className="aspect-[320/190] border-t bg-surface p-5 sm:p-7 lg:border-l lg:border-t-0">
              <ModuleOverviewArt id={module.id} label={module.visual} />
            </div>
          </div>
        </div>

        {/* Previous / Next Module Navigation */}
        <nav
          aria-label="Other modules"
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
                  Previous Module
                </span>
                <span className="font-medium">
                  Module {previous.number}: {previous.title}
                </span>
              </span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link
              to="/modules/$moduleId"
              params={{ moduleId: next.slug }}
              className="group ml-auto inline-flex items-center gap-2.5 text-right text-foreground/85 transition-colors hover:text-primary"
            >
              <span>
                <span className="block font-mono text-[0.64rem] uppercase tracking-[0.16em] text-muted-foreground">
                  Next Module
                </span>
                <span className="font-medium">
                  Module {next.number}: {next.title}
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

import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, ChevronDown, Clock } from "lucide-react";
import { useState } from "react";

import { ModuleOverviewArt } from "@/components/illustrations/ModuleOverviewArt";
import { Section, SectionHeading } from "@/components/site/Section";
import { Button } from "@/components/ui/button";
import { MODULES, type StudyModule } from "@/data/modules";
import { cn } from "@/lib/utils";

const ACCENT_BAR: Record<StudyModule["accentTone"], string> = {
  primary: "border-t-primary",
  aqua: "border-t-aqua",
  navy: "border-t-foreground/80",
};

const ACCENT_DOT: Record<StudyModule["accentTone"], string> = {
  primary: "bg-primary",
  aqua: "bg-aqua",
  navy: "bg-foreground/65",
};

function OverviewModuleCard({ module }: { module: StudyModule }) {
  const [lessonsOpen, setLessonsOpen] = useState(false);
  const isFeatured = Boolean(module.featured);
  const listId = `module-${module.id}-lessons`;

  return (
    <article
      className={cn(
        "paper paper-hover group relative flex flex-col overflow-hidden border-t-[3px]",
        ACCENT_BAR[module.accentTone],
        isFeatured &&
          "border-x-primary/45 border-b-primary/45 ring-1 ring-primary/15 shadow-[0_2px_6px_oklch(0.258_0.047_256.6/6%),0_16px_38px_-18px_oklch(0.565_0.144_251.8/30%)]",
      )}
    >
      {/* Scientific illustration */}
      <div
        className={cn(
          "relative aspect-[320/190] border-b bg-surface p-4 sm:p-5",
          isFeatured && "bg-gradient-to-br from-surface via-surface to-primary/[0.05]",
        )}
      >
        <ModuleOverviewArt id={module.id} label={module.visual} />
        {isFeatured && (
          <span className="absolute right-4 top-3 rounded-full border border-primary/30 bg-card/90 px-2.5 py-0.5 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-primary backdrop-blur-xs">
            Core Focus
          </span>
        )}
      </div>

      {/* Editorial content */}
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 font-mono text-[0.7rem] uppercase tracking-[0.16em]">
          <span className="font-medium text-primary">Module {module.number}</span>
          <span className="inline-flex items-center gap-3 text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <BookOpen className="size-3.5 text-aqua" aria-hidden="true" />
              {module.lessons} Lessons
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-3.5 text-primary/70" aria-hidden="true" />
              {module.duration}
            </span>
          </span>
        </div>

        <h3 className="mt-3 text-2xl leading-snug sm:text-[1.65rem]">{module.title}</h3>

        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-[0.95rem]">
          {module.overviewDescription}
        </p>

        {/* Main topics */}
        <div className="mt-5 border-t pt-5">
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-muted-foreground">
            Main Topics
          </p>
          <ul className="mt-2.5 flex flex-wrap gap-2">
            {module.topics.map((topic) => (
              <li
                key={topic}
                className="inline-flex items-center gap-1.5 rounded-md border bg-surface px-2.5 py-1 text-xs text-foreground/85"
              >
                <span
                  aria-hidden="true"
                  className={cn("size-1.5 shrink-0 rounded-full", ACCENT_DOT[module.accentTone])}
                />
                {topic}
              </li>
            ))}
          </ul>
        </div>

        {/* Expandable complete lesson list (all 109 exact titles accessible directly in DOM) */}
        <div className="mt-5 border-t pt-4">
          <button
            type="button"
            aria-expanded={lessonsOpen}
            aria-controls={listId}
            onClick={() => setLessonsOpen((value) => !value)}
            className="relative z-10 flex w-full items-center justify-between gap-2 rounded-sm py-1 text-left text-sm font-medium text-foreground/85 transition-colors hover:text-primary focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span>
              {lessonsOpen ? "Hide" : "View"} all {module.lessons} lessons
            </span>
            <ChevronDown
              className={cn("size-4 shrink-0 transition-transform", lessonsOpen && "rotate-180")}
              aria-hidden="true"
            />
          </button>

          <ol
            id={listId}
            hidden={!lessonsOpen}
            className="relative z-10 mt-3 space-y-2 border-l-2 border-aqua/50 pl-4 text-sm text-muted-foreground"
          >
            {module.lessonTitles.map((title, idx) => (
              <li key={title} className="flex items-baseline gap-2.5 leading-snug">
                <span className="shrink-0 font-mono text-[0.68rem] text-primary/80">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="text-foreground/85">{title}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-auto pt-7">
          <Button
            asChild
            variant={isFeatured ? "default" : "outline"}
            className={cn(
              "relative z-10 h-11 w-full justify-between px-5 text-sm sm:w-auto sm:min-w-48",
              !isFeatured && "bg-card group-hover:border-primary/45 group-hover:text-primary",
            )}
          >
            <Link to="/modules/$moduleId" params={{ moduleId: module.slug }}>
              <span>Explore Module</span>
              <span className="sr-only">
                {" "}
                {module.number}: {module.title}
              </span>
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}

export function ModuleCollection() {
  return (
    <Section id="module-collection" tone="soft">
      <SectionHeading eyebrow="All Eight Modules" title="The Complete Quantum Chemistry Syllabus">
        Select any module to open its overview, prerequisites and learning objectives, or expand a
        card to scan every lesson title in sequence.
      </SectionHeading>
      <div className="mt-14 grid gap-7 md:grid-cols-2 lg:gap-8">
        {MODULES.map((module) => (
          <OverviewModuleCard key={module.id} module={module} />
        ))}
      </div>
    </Section>
  );
}

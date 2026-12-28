import { Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  ExternalLink,
  List,
} from "lucide-react";

import { Section } from "@/components/site/Section";
import { Tex } from "@/components/site/Tex";
import { Button } from "@/components/ui/button";
import type { LessonData, LessonTocItem } from "@/data/lessons/types";

import { KnowledgeCheck } from "./KnowledgeCheck";
import { LessonBlockRenderer, RichText } from "./LessonBlocks";
import { LessonHeader } from "./LessonHeader";
import { LessonToc } from "./LessonToc";

export function LessonTemplate({ lesson }: { lesson: LessonData }) {
  const tocItems: LessonTocItem[] = [
    { id: "objectives", label: "What You Will Learn" },
    ...lesson.sections.map((section) => ({
      id: section.id,
      label: `${section.number}. ${section.title}`,
    })),
    { id: "worked-examples", label: "Let's Practice Together" },
    { id: "misconceptions", label: "Common Mistakes" },
    { id: "knowledge-check", label: "Knowledge Check" },
    ...(lesson.practiceProblems?.length
      ? [{ id: "practice-problems", label: "Practice Problems" }]
      : []),
    { id: "takeaways", label: "Key Takeaways" },
    { id: "further-learning", label: "Further Learning" },
    { id: "references", label: "References" },
  ];

  return (
    <main>
      <LessonHeader lesson={lesson} />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_16.5rem] lg:gap-16">
          {/* Main Readable Article Column */}
          <article className="min-w-0 max-w-3xl space-y-16">
            {/* Learning Objectives */}
            <section id="objectives" className="scroll-mt-24">
              <div className="paper border-l-4 border-l-primary bg-surface/65 p-6 sm:p-8">
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-primary">
                  Learning Objectives
                </p>
                <h2 className="mt-2.5 text-2xl sm:text-3xl">What You Will Learn</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  By the end of this lesson, you should be able to:
                </p>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {lesson.objectives.map((objective, idx) => (
                    <li
                      key={objective}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground/90"
                    >
                      <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-card font-mono text-[0.64rem] text-primary">
                        {idx + 1}
                      </span>
                      <span>{objective}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Mobile Jump Menu */}
            <details className="paper bg-surface/50 p-4 lg:hidden">
              <summary className="flex cursor-pointer items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-primary">
                <List className="size-3.5" aria-hidden="true" />
                Lesson Contents
              </summary>
              <ul className="mt-3 space-y-1.5 border-t pt-3 text-sm text-muted-foreground">
                {tocItems.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`} className="block py-0.5 hover:text-primary">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </details>

            {/* Main Content Sections */}
            {lesson.sections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-24 space-y-5">
                <div className="border-b pb-3">
                  <p className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-primary">
                    Section {section.number}
                  </p>
                  <h2 className="mt-1.5 text-2xl leading-tight sm:text-3xl">{section.title}</h2>
                </div>
                {section.blocks.map((block, idx) => (
                  <LessonBlockRenderer key={idx} block={block} />
                ))}
              </section>
            ))}

            {/* Worked Examples */}
            <section id="worked-examples" className="scroll-mt-24">
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-primary">
                Worked Examples
              </p>
              <h2 className="mt-2.5 text-3xl leading-tight sm:text-4xl">
                Let&apos;s Practice Together
              </h2>
              <div className="mt-8 space-y-6">
                {lesson.workedExamples.map((ex) => (
                  <div key={ex.number} className="paper overflow-hidden">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b bg-surface px-5 py-3.5 sm:px-6">
                      <span className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-primary">
                        Example {ex.number} · {ex.title}
                      </span>
                      <div className="text-sm">
                        <Tex>{ex.equation}</Tex>
                      </div>
                    </div>
                    <div className="p-5 sm:p-6">
                      <p className="text-base font-medium text-foreground">
                        <RichText text={ex.prompt} />
                      </p>
                      <ol className="mt-4 space-y-3 border-l-2 border-aqua/55 pl-5 text-sm leading-relaxed text-foreground/85 sm:text-[0.95rem]">
                        {ex.steps.map((step, sIdx) => (
                          <li key={sIdx}>
                            <span>
                              <RichText text={step.text} />
                            </span>
                            {step.tex && (
                              <div className="mt-1.5 overflow-x-auto rounded bg-surface px-3.5 py-2 text-base">
                                <Tex>{step.tex}</Tex>
                              </div>
                            )}
                          </li>
                        ))}
                      </ol>
                      <p className="mt-5 rounded-md border border-aqua/50 bg-aqua/10 px-4 py-2.5 text-sm font-medium text-foreground">
                        Answer: <RichText text={ex.answer} />
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Common Misconceptions */}
            <section id="misconceptions" className="scroll-mt-24">
              <div className="paper border-l-4 border-l-negative bg-surface/55 p-6 sm:p-8">
                <div className="flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-negative">
                  <AlertTriangle className="size-4" aria-hidden="true" />
                  Watch Out
                </div>
                <h2 className="mt-2.5 text-2xl sm:text-3xl">Common Mistakes to Avoid</h2>
                <ol className="mt-6 space-y-4">
                  {lesson.misconceptions.map((item, idx) => (
                    <li key={item.title} className="flex items-start gap-3.5">
                      <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border border-negative/40 bg-card font-mono text-[0.66rem] text-negative">
                        {idx + 1}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-foreground sm:text-[0.96rem]">
                          <RichText text={item.title} />
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                          <RichText text={item.explanation} />
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </section>

            {/* Interactive Quiz */}
            <KnowledgeCheck questions={lesson.quiz} />

            {/* Additional Practice Problems (Revealable Solutions) */}
            {lesson.practiceProblems && lesson.practiceProblems.length > 0 && (
              <section id="practice-problems" className="scroll-mt-24">
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-primary">
                  Independent Practice
                </p>
                <h2 className="mt-2.5 text-2xl sm:text-3xl">Practice Problems</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Attempt each problem on paper first, then reveal the worked solution to check your
                  reasoning.
                </p>
                <div className="mt-6 space-y-5">
                  {lesson.practiceProblems.map((prob) => (
                    <div key={prob.number} className="paper p-5 sm:p-6">
                      <p className="font-mono text-[0.64rem] uppercase tracking-[0.16em] text-primary">
                        Problem {prob.number} · {prob.title}
                      </p>
                      <p className="mt-2 text-base font-medium leading-relaxed text-foreground">
                        <RichText text={prob.prompt} />
                      </p>
                      <details className="group mt-4 rounded-md border bg-surface/65 px-4 py-3">
                        <summary className="cursor-pointer select-none font-mono text-xs font-medium uppercase tracking-[0.12em] text-primary hover:underline">
                          Reveal Solution
                        </summary>
                        <div className="mt-3 space-y-2 border-t pt-3 text-sm leading-relaxed text-foreground/85">
                          <p>
                            <RichText text={prob.solution} />
                          </p>
                          <p className="rounded border border-aqua/45 bg-aqua/10 px-3 py-1.5 font-medium text-foreground">
                            Result: <RichText text={prob.answer} />
                          </p>
                        </div>
                      </details>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Key Takeaways */}
            <section id="takeaways" className="scroll-mt-24">
              <div className="paper border-t-4 border-t-primary p-6 sm:p-8">
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-primary">
                  Lesson Summary
                </p>
                <h2 className="mt-2.5 text-2xl sm:text-3xl">Key Takeaways</h2>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {lesson.takeaways.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground/90"
                    >
                      <CheckCircle2
                        className="mt-0.5 size-4 shrink-0 text-aqua"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Further Learning */}
            <section id="further-learning" className="scroll-mt-24">
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-primary">
                Connections Ahead
              </p>
              <h2 className="mt-2.5 text-2xl sm:text-3xl">Where You Will Use This Again</h2>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {lesson.furtherLearning.map((item) => (
                  <li key={item.title} className="paper flex flex-col p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[0.64rem] uppercase tracking-[0.14em] text-primary">
                        {item.moduleLabel}
                      </span>
                      {!item.href && (
                        <span className="rounded border bg-surface px-2 py-0.5 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-muted-foreground">
                          Upcoming
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2 text-lg leading-snug">{item.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      {item.description}
                    </p>
                    {item.href && (
                      <Link
                        to={item.href}
                        className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-medium text-primary hover:underline"
                      >
                        Open lesson
                        <ArrowRight className="size-3.5" />
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </section>

            {/* References */}
            <section id="references" className="scroll-mt-24">
              <div className="flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-primary">
                <Bookmark className="size-3.5" aria-hidden="true" />
                Additional Reading
              </div>
              <h2 className="mt-2.5 text-2xl sm:text-3xl">References</h2>
              <ul className="mt-5 space-y-3">
                {lesson.references.map((ref) => (
                  <li key={ref.url} className="paper p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-muted-foreground">
                          {ref.source}
                        </p>
                        <a
                          href={ref.url}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-1 inline-flex items-center gap-1.5 font-serif text-lg text-foreground transition-colors hover:text-primary"
                        >
                          <span>{ref.title}</span>
                          <ExternalLink className="size-3.5 shrink-0 text-primary" />
                        </a>
                        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                          {ref.description}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          </article>

          {/* Sticky Table of Contents (Desktop) */}
          <LessonToc items={tocItems} />
        </div>

        {/* Previous / Next Lesson Navigation + Return to Module List */}
        <nav aria-label="Lesson navigation" className="mt-16 border-t pt-8">
          <div className="flex justify-center pb-6">
            <Button asChild variant="outline" className="bg-card">
              <Link to={lesson.lessonListHref}>{lesson.lessonListLabel}</Link>
            </Button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 text-sm">
            {lesson.previous?.to ? (
              <Link
                to={lesson.previous.to}
                {...(lesson.previous.params ? { params: lesson.previous.params } : {})}
                className="group inline-flex items-center gap-2.5 text-foreground/85 transition-colors hover:text-primary"
              >
                <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
                <span>
                  <span className="block font-mono text-[0.64rem] uppercase tracking-[0.16em] text-muted-foreground">
                    {lesson.previous.label}
                  </span>
                  <span className="font-medium">{lesson.previous.title}</span>
                </span>
              </Link>
            ) : (
              <span />
            )}

            {lesson.next &&
              (lesson.next.to && !lesson.next.upcoming ? (
                <Link
                  to={lesson.next.to}
                  {...(lesson.next.params ? { params: lesson.next.params } : {})}
                  className="group ml-auto inline-flex items-center gap-2.5 text-right text-foreground/85 transition-colors hover:text-primary"
                >
                  <span>
                    <span className="block font-mono text-[0.64rem] uppercase tracking-[0.16em] text-muted-foreground">
                      {lesson.next.label}
                    </span>
                    <span className="font-medium">{lesson.next.title}</span>
                  </span>
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              ) : (
                <span className="ml-auto text-right">
                  <span className="block font-mono text-[0.64rem] uppercase tracking-[0.16em] text-muted-foreground">
                    {lesson.next.label} (Upcoming)
                  </span>
                  <span className="font-medium text-muted-foreground">{lesson.next.title}</span>
                </span>
              ))}
          </div>

          {lesson.continueModule && (
            <div className="mt-8 flex justify-center border-t pt-8">
              <Button asChild size="lg" className="h-12 px-6 text-sm">
                <Link
                  to={lesson.continueModule.to}
                  {...(lesson.continueModule.params
                    ? { params: lesson.continueModule.params }
                    : {})}
                >
                  {lesson.continueModule.title}
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
          )}
        </nav>
      </Section>
    </main>
  );
}

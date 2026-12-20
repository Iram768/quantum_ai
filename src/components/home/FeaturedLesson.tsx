import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Section, SectionHeading } from "@/components/site/Section";
import { Tex } from "@/components/site/Tex";
import { Button } from "@/components/ui/button";
import { FEATURED_LESSON, getModule } from "@/data/modules";

import { FunctionGraph } from "./FunctionGraph";

export function FeaturedLesson() {
  const module = getModule(FEATURED_LESSON.moduleId);

  return (
    <Section id="featured-lesson">
      <SectionHeading eyebrow="Featured Lesson" title="Start Exploring">
        Begin with the mathematical and physical foundations needed to understand quantum mechanics.
      </SectionHeading>
      <article className="paper mt-14 grid overflow-hidden lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        <div className="flex flex-col p-7 sm:p-10">
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-primary">
            Module {FEATURED_LESSON.moduleId} – {module?.title}
          </p>
          <h3 className="mt-4 text-3xl leading-tight sm:text-4xl">
            <span className="mr-3 font-mono text-base text-muted-foreground">
              Lesson {FEATURED_LESSON.number} –
            </span>
            {FEATURED_LESSON.title}
          </h3>
          <p className="mt-5 leading-relaxed text-muted-foreground">{FEATURED_LESSON.intro}</p>
          <div className="my-8 rounded-lg border bg-surface px-6 py-5 text-xl">
            <Tex block>{"f(x) = x^{2}"}</Tex>
          </div>
          <div className="mt-auto">
            <Button asChild size="lg" className="h-12 px-6">
              <Link to="/modules/mathematical-foundations/functions">
                Read the Lesson
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
        <div className="border-t p-5 sm:p-8 lg:border-l lg:border-t-0">
          <FunctionGraph />
        </div>
      </article>
    </Section>
  );
}

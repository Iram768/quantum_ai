import { Link } from "@tanstack/react-router";
import { ArrowRight, Atom, BookOpen, Network, Sigma } from "lucide-react";

import { Section, SectionHeading } from "@/components/site/Section";
import { Button } from "@/components/ui/button";
import { RESOURCES } from "@/data/resources";

const ICONS = { formula: Sigma, equations: Atom, diagrams: Network, books: BookOpen };

export function ResourcesPreview() {
  return (
    <Section id="resources">
      <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
        <SectionHeading eyebrow="Resources" title="Scientific Resources">
          A collection of useful scientific references and supporting study materials.
        </SectionHeading>
        <Button asChild size="lg" variant="outline" className="h-12 justify-self-start bg-card px-6">
          <Link to="/resources">
            Explore Resources
            <ArrowRight className="size-4" />
          </Link>
        </Button>
      </div>
      <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {RESOURCES.map((resource) => {
          const Icon = ICONS[resource.kind];
          return (
            <li key={resource.title}>
              <Link
                to="/resources"
                className="paper paper-hover group flex h-full flex-col p-6 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="flex size-11 items-center justify-center rounded-md bg-surface text-primary">
                  <Icon className="size-5" />
                </span>
                <span className="mt-6 font-serif text-xl leading-snug">{resource.title}</span>
                <ArrowRight className="mt-6 size-4 text-muted-foreground transition-all group-hover:translate-x-1 group-hover:text-primary" />
              </Link>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

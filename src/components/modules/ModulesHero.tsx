import { Link } from "@tanstack/react-router";
import { ArrowDown } from "lucide-react";

import { ModulesHeroArt } from "@/components/illustrations/ModulesHeroArt";
import { Eyebrow } from "@/components/site/Section";
import { Button } from "@/components/ui/button";
import { MODULES, TOTAL_LESSONS } from "@/data/modules";

export function ModulesHero() {
  const stats = [
    { value: String(MODULES.length), label: "Learning Modules" },
    { value: String(TOTAL_LESSONS), label: "Lessons" },
    { value: "1", label: "Final Research Project" },
    { value: "4–6 mo", label: "Estimated Duration" },
  ];

  return (
    <section className="relative overflow-hidden border-b">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-55 [background-image:linear-gradient(var(--border)_1px,transparent_1px),linear-gradient(90deg,var(--border)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_72%_42%,black,transparent_72%)]"
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-14 sm:px-8 md:py-20 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] lg:gap-12">
        <div>
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.16em] text-muted-foreground"
          >
            <Link to="/" className="transition-colors hover:text-primary">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-foreground">Study Modules</span>
          </nav>

          <div className="mt-7">
            <Eyebrow>The Learning Path</Eyebrow>
          </div>

          <h1 className="mt-5 text-[2.5rem] leading-[1.08] text-balance sm:text-5xl lg:text-[3.75rem]">
            Explore Quantum Chemistry
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Build your understanding of quantum chemistry step by step. Start with the mathematical
            foundations, explore the quantum world, understand molecular orbitals, and finally learn
            how computational chemistry helps us study real molecules.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="h-11 px-6 text-sm">
              <a href="#module-collection">
                Browse All 8 Modules
                <ArrowDown className="size-4" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-11 bg-card px-6 text-sm">
              <a href="#learning-journey">View Learning Sequence</a>
            </Button>
          </div>

          <dl className="mt-10 grid max-w-2xl grid-cols-2 divide-y border-y sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {stats.map((stat) => (
              <div key={stat.label} className="px-3 py-4 first:pl-0 sm:px-4">
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block font-serif text-xl sm:text-2xl">{stat.value}</span>
                  <span className="mt-1 block text-xs text-muted-foreground">{stat.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <ModulesHeroArt />
      </div>
    </section>
  );
}

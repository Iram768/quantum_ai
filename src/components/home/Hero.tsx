import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { HeroAtom } from "@/components/illustrations/HeroAtom";
import { Eyebrow } from "@/components/site/Section";
import { Button } from "@/components/ui/button";
import { MODULES, TOTAL_LESSONS } from "@/data/modules";

export function Hero() {
  const facts = [
    { value: String(MODULES.length), label: "Learning Modules" },
    { value: String(TOTAL_LESSONS), label: "Detailed Lessons" },
    { value: "Beginner", label: "to Advanced" },
  ];

  return (
    <section className="relative overflow-hidden border-b">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-60 [background-image:linear-gradient(var(--border)_1px,transparent_1px),linear-gradient(90deg,var(--border)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_70%_40%,black,transparent_70%)]"
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-16 sm:px-8 md:py-24 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-10">
        <div>
          <Eyebrow>Quantum Chemistry Notes</Eyebrow>
          <h1 className="mt-6 text-[2.6rem] leading-[1.05] text-balance sm:text-6xl lg:text-[4.25rem]">
            Understanding the Quantum World
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/85">
            Explore the fundamental principles of quantum mechanics, atomic and molecular orbitals,
            chemical bonding and computational chemistry through detailed explanations, mathematical
            derivations and interactive scientific visualisations.
          </p>
          <p className="mt-5 max-w-xl border-l-2 border-aqua pl-4 text-sm leading-relaxed text-muted-foreground">
            From the mathematical foundations of quantum mechanics to the computational prediction
            of molecular properties, this learning journey explores how electrons behave and how
            chemical systems can be understood at the molecular level.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="h-12 px-6 text-[0.95rem]">
              <Link to="/" hash="roadmap">
                Explore the Learning Roadmap
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 bg-card px-6 text-[0.95rem]"
            >
              <Link to="/modules/$moduleId" params={{ moduleId: "mathematical-foundations" }}>
                Start with Module 01
              </Link>
            </Button>
          </div>

          <dl className="mt-12 grid max-w-xl grid-cols-3 divide-x border-y">
            {facts.map((fact) => (
              <div key={fact.label} className="px-3 py-4 first:pl-0 sm:px-5">
                <dt className="sr-only">{fact.label}</dt>
                <dd>
                  <span className="block font-serif text-2xl sm:text-3xl">{fact.value}</span>
                  <span className="mt-1 block text-xs text-muted-foreground sm:text-sm">
                    {fact.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <HeroAtom />
      </div>
    </section>
  );
}

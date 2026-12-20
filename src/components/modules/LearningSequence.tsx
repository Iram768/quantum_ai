import { Link } from "@tanstack/react-router";
import {
  Activity,
  ArrowDown,
  ArrowRight,
  Atom,
  Cpu,
  Hexagon,
  Layers,
  Sigma,
  Terminal,
  Waves,
  type LucideIcon,
} from "lucide-react";

import { Section, SectionHeading } from "@/components/site/Section";
import { MODULES } from "@/data/modules";
import { cn } from "@/lib/utils";

const MODULE_ICONS: Record<string, LucideIcon> = {
  "01": Sigma,
  "02": Waves,
  "03": Atom,
  "04": Layers,
  "05": Hexagon,
  "06": Cpu,
  "07": Activity,
  "08": Terminal,
};

export function LearningSequence() {
  return (
    <Section id="learning-journey">
      <SectionHeading
        eyebrow="The Learning Sequence"
        title="From Mathematical Foundations to Computational Chemistry"
      >
        Each module builds directly on the concepts introduced before it — turning mathematical
        tools into physical insight, chemical bonding explanations and practical molecular
        calculations.
      </SectionHeading>

      {/* Desktop horizontal progression */}
      <ol
        aria-label="Learning journey sequence"
        className="mt-14 hidden items-stretch gap-2 lg:flex"
      >
        {MODULES.map((module, index) => {
          const Icon = MODULE_ICONS[module.id] ?? Atom;
          const isFeatured = Boolean(module.featured);
          return (
            <li key={module.id} className="flex min-w-0 flex-1 items-center gap-2">
              <Link
                to="/modules/$moduleId"
                params={{ moduleId: module.slug }}
                className={cn(
                  "paper paper-hover group flex h-full w-full flex-col p-4 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring",
                  isFeatured &&
                    "border-primary/60 bg-gradient-to-b from-primary/[0.06] to-card ring-1 ring-primary/20",
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={cn(
                      "flex size-8 shrink-0 items-center justify-center rounded-md border",
                      isFeatured
                        ? "border-primary/40 bg-primary text-primary-foreground"
                        : "bg-surface text-primary",
                    )}
                  >
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[0.68rem] text-muted-foreground">
                    {module.id}
                  </span>
                </div>
                <h3 className="mt-3 text-[0.95rem] leading-snug group-hover:text-primary">
                  {module.journeyLabel}
                </h3>
                <p className="mt-auto pt-2 font-mono text-[0.64rem] text-muted-foreground">
                  {module.lessons} lessons
                </p>
              </Link>
              {index < MODULES.length - 1 && (
                <ArrowRight className="size-3.5 shrink-0 text-primary/55" aria-hidden="true" />
              )}
            </li>
          );
        })}
      </ol>

      {/* Mobile & Tablet vertical progression */}
      <ol aria-label="Learning journey sequence" className="mt-12 flex flex-col lg:hidden">
        {MODULES.map((module, index) => {
          const Icon = MODULE_ICONS[module.id] ?? Atom;
          const isFeatured = Boolean(module.featured);
          return (
            <li key={module.id} className="flex flex-col">
              <Link
                to="/modules/$moduleId"
                params={{ moduleId: module.slug }}
                className={cn(
                  "paper paper-hover group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 p-4 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring sm:p-5",
                  isFeatured &&
                    "border-primary/60 bg-gradient-to-r from-primary/[0.06] to-card ring-1 ring-primary/20",
                )}
              >
                <span
                  className={cn(
                    "flex size-10 shrink-0 items-center justify-center rounded-md border",
                    isFeatured
                      ? "border-primary/40 bg-primary text-primary-foreground"
                      : "bg-surface text-primary",
                  )}
                >
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <span className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-primary">
                    Module {module.number} · {module.lessons} lessons
                  </span>
                  <h3 className="mt-0.5 text-lg leading-snug group-hover:text-primary">
                    {module.journeyLabel}
                  </h3>
                </div>
                <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
              </Link>
              {index < MODULES.length - 1 && (
                <div className="flex h-6 items-center pl-9 text-primary/55" aria-hidden="true">
                  <ArrowDown className="size-4" />
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </Section>
  );
}

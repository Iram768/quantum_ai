import { Atom, Cpu, Hexagon, Layers, Sigma, Waves } from "lucide-react";

import { Section, SectionHeading } from "@/components/site/Section";

const OBJECTIVES = [
  {
    icon: Sigma,
    text: "Understand the mathematical principles used in quantum mechanics.",
  },
  {
    icon: Waves,
    text: "Explain wavefunctions, probability density and the Schrödinger equation.",
  },
  {
    icon: Atom,
    text: "Understand atomic orbitals and quantum numbers.",
  },
  {
    icon: Layers,
    text: "Construct and interpret molecular orbital diagrams.",
  },
  {
    icon: Hexagon,
    text: "Explain molecular bonding and electronic structure.",
  },
  {
    icon: Cpu,
    text: "Understand how computational chemistry predicts molecular properties.",
  },
];

export function StageIntroduction() {
  return (
    <Section id="stage-introduction">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16">
        <div>
          <SectionHeading eyebrow="Stage Overview" title="About This Learning Stage" />
          <div className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-muted-foreground sm:text-[1.05rem]">
            <p>
              This stage introduces the theoretical and mathematical foundations of quantum
              chemistry and molecular orbital theory.
            </p>
            <p>
              The central goal is to understand how electrons behave in atoms and molecules, how
              chemical bonds form, why molecules have different electronic energies, and how quantum
              mechanical calculations help us predict molecular properties.
            </p>
            <p>
              The learning sequence starts with mathematics and basic physics before moving into
              quantum mechanics, atomic structure, molecular orbital theory and computational
              chemistry.
            </p>
            <p className="border-l-2 border-aqua pl-4 text-foreground/85">
              Each module builds on knowledge developed in the previous modules.
            </p>
          </div>
        </div>

        <div className="paper self-start border-l-4 border-l-primary bg-card p-7 sm:p-9">
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-primary">
            Learning Objectives
          </p>
          <h3 className="mt-3 text-2xl leading-snug sm:text-3xl">
            What You Will Understand by the End
          </h3>
          <ul className="mt-7 grid gap-5 sm:grid-cols-2">
            {OBJECTIVES.map(({ icon: Icon, text }, index) => (
              <li key={text} className="flex items-start gap-3.5">
                <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-md border bg-surface text-primary">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <span className="block font-mono text-[0.64rem] tracking-[0.14em] text-muted-foreground">
                    0{index + 1}
                  </span>
                  <p className="mt-0.5 text-sm leading-relaxed text-foreground/90">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

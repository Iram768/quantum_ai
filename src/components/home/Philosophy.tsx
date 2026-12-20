import { ArrowDown, Cpu, Hexagon, Orbit, Sigma } from "lucide-react";
import { Fragment } from "react";

import { Section, SectionHeading } from "@/components/site/Section";
import { Tex } from "@/components/site/Tex";

const CHAIN = [
  { icon: Sigma, title: "Mathematics", tex: "\\dfrac{d^{2}\\psi}{dx^{2}}" },
  { icon: Orbit, title: "Quantum Mechanics", tex: "\\hat{H}\\psi = E\\psi" },
  { icon: Hexagon, title: "Molecular Structure", tex: "\\psi_{\\mathrm{MO}} = \\sum_i c_i\\,\\phi_i" },
  { icon: Cpu, title: "Computational Chemistry", tex: "E = E[\\rho(\\mathbf{r})]" },
];

export function Philosophy() {
  return (
    <Section id="philosophy" tone="soft">
      <div className="grid gap-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-20">
        <div>
          <SectionHeading eyebrow="Learning Philosophy" title="Understand, Don't Memorise" />
          <div className="mt-6 max-w-2xl space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            <p>
              Quantum chemistry involves mathematical equations, physical models and abstract
              scientific concepts. Memorising equations alone is not enough.
            </p>
            <p>
              The goal of this learning journey is to understand why these equations are used, what
              their mathematical terms represent and how their solutions explain the behaviour of
              real chemical systems.
            </p>
            <p>
              Each topic should connect mathematical reasoning with physical interpretation and
              chemical applications.
            </p>
          </div>
        </div>

        <ol aria-label="How the subjects connect" className="flex flex-col items-stretch">
          {CHAIN.map((step, index) => (
            <Fragment key={step.title}>
              {index > 0 && (
                <li aria-hidden="true" className="flex h-10 items-center justify-center text-primary">
                  <ArrowDown className="size-5" />
                </li>
              )}
              <li className="paper grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 px-5 py-4 sm:grid-cols-[auto_minmax(0,1fr)_auto]">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-md bg-surface text-primary">
                  <step.icon className="size-5" />
                </span>
                <span className="min-w-0 font-serif text-xl">{step.title}</span>
                <span className="col-span-2 text-sm text-muted-foreground sm:col-span-1">
                  <Tex>{step.tex}</Tex>
                </span>
              </li>
            </Fragment>
          ))}
        </ol>
      </div>
    </Section>
  );
}

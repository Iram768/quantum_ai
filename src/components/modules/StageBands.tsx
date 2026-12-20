import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import {
  ComputationalBandArt,
  ElectronicStructureBandArt,
  FoundationsBandArt,
} from "@/components/illustrations/StageBandArt";
import { Section, SectionHeading } from "@/components/site/Section";
import { getModule } from "@/data/modules";

type Band = {
  id: string;
  label: string;
  description: string;
  moduleIds: string[];
  art: ReactNode;
  accent: string;
};

const BANDS: Band[] = [
  {
    id: "foundations",
    label: "Theoretical Foundations",
    description:
      "Build the mathematical and physical knowledge required to understand quantum chemistry.",
    moduleIds: ["01", "02", "03"],
    art: <FoundationsBandArt />,
    accent: "border-t-primary",
  },
  {
    id: "electronic-structure",
    label: "Molecular Electronic Structure",
    description:
      "Understand how electrons and atomic orbitals determine molecular bonding and electronic behaviour.",
    moduleIds: ["04", "05"],
    art: <ElectronicStructureBandArt />,
    accent: "border-t-aqua",
  },
  {
    id: "computational",
    label: "Computational Applications",
    description:
      "Learn how quantum chemistry calculations are performed and how their results are interpreted.",
    moduleIds: ["06", "07", "08"],
    art: <ComputationalBandArt />,
    accent: "border-t-foreground",
  },
];

export function StageBands() {
  return (
    <Section id="learning-stages" tone="soft">
      <SectionHeading
        eyebrow="Three Phases of Study"
        title="From Theory to Practical Understanding"
      >
        The eight modules naturally group into three complementary phases, moving from core
        mathematics and wave mechanics through chemical bonding to applied computation.
      </SectionHeading>

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {BANDS.map((band, index) => (
          <article
            key={band.id}
            className={`paper paper-hover flex flex-col overflow-hidden border-t-4 ${band.accent}`}
          >
            <div className="aspect-[280/130] border-b bg-surface p-4">{band.art}</div>
            <div className="flex flex-1 flex-col p-6 sm:p-7">
              <p className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-muted-foreground">
                Phase 0{index + 1}
              </p>
              <h3 className="mt-2 font-serif text-2xl leading-snug">{band.label}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {band.description}
              </p>

              <div className="mt-auto pt-6">
                <p className="font-mono text-[0.64rem] uppercase tracking-[0.16em] text-muted-foreground">
                  Includes
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {band.moduleIds.map((id) => {
                    const mod = getModule(id);
                    if (!mod) return null;
                    return (
                      <Link
                        key={id}
                        to="/modules/$moduleId"
                        params={{ moduleId: mod.slug }}
                        className="rounded-md border bg-surface px-2.5 py-1 font-mono text-xs text-foreground/90 transition-colors hover:border-primary/50 hover:text-primary"
                      >
                        Module {id}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

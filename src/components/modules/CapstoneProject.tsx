import { Flag } from "lucide-react";

import { FiveMoleculesArt } from "@/components/illustrations/FiveMoleculesArt";
import { Section, SectionHeading } from "@/components/site/Section";

export function CapstoneProject() {
  return (
    <Section id="capstone-project" tone="soft">
      <div className="paper overflow-hidden border-primary/25 bg-card">
        <div className="p-7 sm:p-10 lg:p-12">
          <div className="flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-aqua">
            <Flag className="size-4" aria-hidden="true" />
            Final Destination · 1 Final Research Project
          </div>
          <div className="mt-4">
            <SectionHeading
              eyebrow="Capstone Project"
              title="Your First Computational Chemistry Project"
            >
              After completing the eight modules, apply your knowledge to study five molecules using
              computational chemistry. Compare their molecular structures, optimized geometries,
              HOMO and LUMO energies, and electronic properties. Use molecular orbital theory and
              chemical bonding concepts to explain the differences.
            </SectionHeading>
          </div>
        </div>

        <div className="border-t bg-surface px-4 py-6 sm:px-8 sm:py-8">
          <p className="mb-4 text-center font-mono text-[0.66rem] uppercase tracking-[0.2em] text-muted-foreground">
            Five Representative Molecules · H₂ · H₂O · CO₂ · CH₄ · C₆H₆
          </p>
          <FiveMoleculesArt />
        </div>
      </div>
    </Section>
  );
}

import type { ReactNode } from "react";

import { BondingArt, ElectronOrbitalArt, PotentialArt } from "@/components/illustrations/IntroArt";
import { Section, SectionHeading } from "@/components/site/Section";

const CARDS: { title: string; text: string; art: ReactNode }[] = [
  {
    title: "Understanding Electrons",
    text: "Explore how electrons behave in atoms and molecules, how atomic orbitals arise and how probability distributions describe their spatial behaviour.",
    art: <ElectronOrbitalArt />,
  },
  {
    title: "Understanding Chemical Bonds",
    text: "Discover how atomic orbitals combine to form molecular orbitals, how bonding and antibonding interactions arise and why molecules have different electronic structures.",
    art: <BondingArt />,
  },
  {
    title: "Predicting Molecular Properties",
    text: "Learn how computational chemistry uses quantum mechanical methods to estimate molecular energies, geometries, electronic structures and other chemical properties.",
    art: <PotentialArt />,
  },
];

export function WhyStudy() {
  return (
    <Section id="introduction">
      <SectionHeading eyebrow="Introduction" title="Why Study Quantum Chemistry?">
        Classical chemistry explains many properties of matter, but understanding the behaviour of
        electrons requires a deeper description. Quantum chemistry provides the theoretical and
        mathematical framework for understanding atoms, molecules, chemical bonds and electronic
        structure.
      </SectionHeading>
      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {CARDS.map((card, index) => (
          <article key={card.title} className="paper paper-hover overflow-hidden">
            <div className="aspect-[16/9] border-b bg-surface p-3">{card.art}</div>
            <div className="p-6 sm:p-7">
              <p className="font-mono text-[0.68rem] tracking-[0.16em] text-muted-foreground">
                0{index + 1}
              </p>
              <h3 className="mt-2 text-2xl leading-snug">{card.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{card.text}</p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

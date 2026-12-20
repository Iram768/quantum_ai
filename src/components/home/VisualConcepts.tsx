import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useState, type ReactNode } from "react";

import {
  AtomicOrbitalsFigure,
  EnergyLevelFigure,
  MolecularOrbitalsFigure,
  WavefunctionFigure,
} from "@/components/illustrations/ConceptArt";
import { Section, SectionHeading } from "@/components/site/Section";
import { cn } from "@/lib/utils";

type Concept = { id: string; title: string; text: string; caption: string; figure: ReactNode };

const CONCEPTS: Concept[] = [
  {
    id: "atomic-orbitals",
    title: "Atomic Orbitals",
    text: "Explore the spatial shapes and probability distributions of atomic orbitals.",
    caption:
      "A 1s orbital is spherical and has no angular nodes. A 2p orbital has two lobes of opposite phase separated by a nodal plane. A 3d orbital has two nodal planes, giving four lobes. The two colours mark the sign of the wavefunction, not electric charge.",
    figure: <AtomicOrbitalsFigure />,
  },
  {
    id: "wavefunctions",
    title: "Wavefunctions",
    text: "Understand how wavefunctions describe quantum states and how their squared magnitude relates to probability density.",
    caption:
      "The upper curve is the wavefunction of a particle in a one-dimensional box in its second state (n = 2). It takes positive and negative values. The lower curve is its squared magnitude, which is never negative: it gives the probability density of finding the particle at each position, and is zero at the node.",
    figure: <WavefunctionFigure />,
  },
  {
    id: "molecular-orbitals",
    title: "Molecular Orbitals",
    text: "Visualise the combination of atomic orbitals and the formation of bonding and antibonding molecular orbitals.",
    caption:
      "Adding two atomic orbitals in phase builds up amplitude between the nuclei A and B, which gives a bonding orbital. Subtracting them cancels the amplitude midway between the nuclei and creates a node, which gives an antibonding orbital.",
    figure: <MolecularOrbitalsFigure />,
  },
  {
    id: "molecular-energy",
    title: "Molecular Energy",
    text: "Explore molecular energy levels and understand how electronic structure influences molecular stability.",
    caption:
      "In the hydrogen molecule, the two 1s atomic orbitals combine into a bonding orbital of lower energy and an antibonding orbital of higher energy. Both electrons occupy the bonding orbital with opposite spins, so the molecule is more stable than two separate atoms.",
    figure: <EnergyLevelFigure />,
  },
];

function ConceptCard({ concept, index }: { concept: Concept; index: number }) {
  const [open, setOpen] = useState(false);
  const panelId = `figure-${concept.id}`;
  return (
    <article className="paper paper-hover flex flex-col overflow-hidden">
      <div className="aspect-[48/26] border-b bg-surface p-4">{concept.figure}</div>
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-muted-foreground">
          Figure {index + 1}
        </p>
        <h3 className="mt-2 text-2xl leading-snug sm:text-[1.7rem]">{concept.title}</h3>
        <p className="mt-3 leading-relaxed text-muted-foreground">{concept.text}</p>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t pt-5">
          <button
            type="button"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((value) => !value)}
            className="flex items-center gap-1.5 rounded-sm text-sm text-foreground/80 transition-colors hover:text-primary focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
          >
            How to read this figure
            <ChevronDown className={cn("size-4 transition-transform", open && "rotate-180")} />
          </button>
          <Link
            to="/visual-notebook"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
          >
            Open in Visual Notebook
            <ArrowRight className="size-4" />
          </Link>
        </div>
        {open && (
          <p id={panelId} className="mt-4 border-l-2 border-aqua/60 pl-4 text-sm leading-relaxed text-muted-foreground">
            {concept.caption}
          </p>
        )}
      </div>
    </article>
  );
}

export function VisualConcepts() {
  return (
    <Section id="visual-concepts">
      <SectionHeading eyebrow="Visual Notebook" title="Explore the Science Visually">
        Some concepts in quantum chemistry are easier to understand when we can see how they
        behave. Explore a few important scientific ideas through visual representations.
      </SectionHeading>
      <div className="mt-14 grid gap-6 lg:grid-cols-2">
        {CONCEPTS.map((concept, index) => (
          <ConceptCard key={concept.id} concept={concept} index={index} />
        ))}
      </div>
    </Section>
  );
}

import { Section, SectionHeading } from "@/components/site/Section";

const STAGES = [
  { title: "Conceptual Understanding", text: "Start with a simple explanation of the scientific concept." },
  { title: "Mathematical Foundation", text: "Explore the equations and mathematical principles behind the concept." },
  { title: "Scientific Visualisation", text: "Understand the idea through diagrams, graphs and visual representations." },
  { title: "Worked Examples", text: "Follow step-by-step examples connecting theory with actual chemical systems." },
  { title: "Knowledge Check", text: "Test your understanding with short questions and practice problems." },
];

export function LearningSteps() {
  return (
    <Section id="method" tone="soft">
      <SectionHeading eyebrow="Method" title="Learn Every Concept Step by Step">
        Every topic is developed through a combination of conceptual explanations, mathematical
        foundations and practical chemical examples.
      </SectionHeading>
      <ol className="relative mt-14 grid gap-9 lg:grid-cols-5 lg:gap-6">
        <li
          aria-hidden="true"
          className="absolute bottom-6 left-6 top-6 w-px bg-primary/30 lg:bottom-auto lg:left-[10%] lg:right-[10%] lg:h-px lg:w-auto"
        />
        {STAGES.map((stage, index) => (
          <li
            key={stage.title}
            className="relative grid grid-cols-[auto_minmax(0,1fr)] gap-5 lg:flex lg:flex-col lg:items-center lg:gap-6 lg:text-center"
          >
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-card font-mono text-sm text-primary shadow-card">
              0{index + 1}
            </span>
            <div className="min-w-0">
              <h3 className="text-xl leading-snug">{stage.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{stage.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

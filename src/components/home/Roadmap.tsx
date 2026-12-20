import { ModuleCard } from "@/components/site/ModuleCard";
import { Section, SectionHeading } from "@/components/site/Section";
import { MODULES } from "@/data/modules";

export function Roadmap() {
  return (
    <Section id="roadmap" tone="soft">
      <SectionHeading eyebrow="Learning Roadmap" title="Your Journey into Quantum Chemistry">
        The learning journey is organised into eight connected modules. Each module builds on
        concepts introduced earlier, gradually moving from mathematical foundations to molecular
        orbital theory and computational chemistry.
      </SectionHeading>
      <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {MODULES.map((module) => (
          <ModuleCard key={module.id} module={module} />
        ))}
      </div>
    </Section>
  );
}

import { Section, SectionHeading } from "@/components/site/Section";

const RECOMMENDATIONS = [
  "Follow the modules in order.",
  "Understand the concepts before memorizing equations.",
  "Spend time with interactive diagrams.",
  "Work through mathematical examples yourself.",
  "Keep notes of important equations and ideas.",
  "Revisit difficult lessons when needed.",
  "Connect theoretical concepts with computational results.",
];

export function StudyAdvice() {
  return (
    <Section id="study-advice">
      <SectionHeading eyebrow="Study Advice" title="How to Use This Learning Path">
        Quantum chemistry rewards careful, connected study. Keep these habits close as you move
        through the eight modules.
      </SectionHeading>

      <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {RECOMMENDATIONS.map((advice, index) => (
          <li
            key={advice}
            className="paper flex items-start gap-4 p-5 sm:p-6 last:sm:col-span-2 last:lg:col-span-3"
          >
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-primary/35 bg-surface font-mono text-xs font-medium text-primary">
              0{index + 1}
            </span>
            <p className="pt-0.5 text-sm leading-relaxed text-foreground/90 sm:text-[0.95rem]">
              {advice}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

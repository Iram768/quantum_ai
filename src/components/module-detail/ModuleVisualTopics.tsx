import { Eye } from "lucide-react";

import { ModuleOverviewArt } from "@/components/illustrations/ModuleOverviewArt";
import { Section, SectionHeading } from "@/components/site/Section";
import type { ModuleVisualTopic } from "@/data/module-details";
import type { StudyModule } from "@/data/modules";

/**
 * Reusable Visual Learning section for Modules 2–8.
 * Pairs the module's accurate scientific SVG figure with a curated overview
 * of the visual concepts and interactive explorers planned for the module.
 */
export function ModuleVisualTopics({
  module,
  topics,
}: {
  module: StudyModule;
  topics: ModuleVisualTopic[];
}) {
  return (
    <Section id="visual-learning" tone="soft">
      <SectionHeading eyebrow="Visual Learning" title="Key Scientific Visuals">
        Complex quantum concepts become much clearer when seen geometrically and graphically. Below
        is the primary scientific figure for Module {module.number} alongside the visual topics that
        accompany its lessons.
      </SectionHeading>

      <div className="paper mt-12 overflow-hidden">
        <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:items-center">
          <div className="p-7 sm:p-10">
            <div className="flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-primary">
              <Eye className="size-4 text-aqua" aria-hidden="true" />
              Featured Figure · Module {module.id}
            </div>
            <h3 className="mt-3 text-2xl sm:text-3xl">{module.title}</h3>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-[0.95rem]">
              {module.visualCaption}
            </p>
            <p className="mt-5 border-l-2 border-aqua pl-4 text-xs leading-relaxed text-muted-foreground sm:text-sm">
              Dedicated interactive visualizations and step-by-step figure walkthroughs will be
              linked directly inside each lesson as it is published.
            </p>
          </div>
          <div className="aspect-[320/190] border-t bg-surface p-5 sm:p-7 lg:border-l lg:border-t-0">
            <ModuleOverviewArt id={module.id} label={module.visual} />
          </div>
        </div>
      </div>

      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {topics.map((item, idx) => (
          <li key={item.title} className="paper flex flex-col p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[0.65rem] tracking-[0.16em] text-primary">
                0{idx + 1}
              </span>
              <span className="rounded border bg-surface px-2 py-0.5 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-muted-foreground">
                Planned Visual
              </span>
            </div>
            <h4 className="mt-2.5 font-serif text-lg leading-snug text-foreground">{item.title}</h4>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              {item.description}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

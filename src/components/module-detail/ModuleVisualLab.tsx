import { Section, SectionHeading } from "@/components/site/Section";

import { DerivativeExplorer } from "./DerivativeExplorer";
import { FunctionExplorer } from "./FunctionExplorer";
import { VectorExplorer } from "./VectorExplorer";
import { WaveExplorer } from "./WaveExplorer";

export function ModuleVisualLab() {
  return (
    <Section id="visual-lab" tone="soft">
      <SectionHeading eyebrow="Interactive Visual Learning" title="See the Mathematics in Action">
        Explore four core mathematical ideas directly. Drag the sliders to observe how functions,
        slopes, vectors and waves respond in real time.
      </SectionHeading>

      <div className="mt-12 grid gap-7 lg:grid-cols-2">
        <FunctionExplorer />
        <DerivativeExplorer />
        <VectorExplorer />
        <WaveExplorer />
      </div>
    </Section>
  );
}

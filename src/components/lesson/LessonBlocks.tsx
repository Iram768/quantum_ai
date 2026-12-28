import { ArrowRight } from "lucide-react";
import { Fragment } from "react";

import { Tex } from "@/components/site/Tex";
import type { LessonContentBlock } from "@/data/lessons/types";

import {
  AtomBuilderDemo,
  AtomicTimelineDemo,
  ElectronConfigBuilderDemo,
  HydrogenLevelsDemo,
  Orbital3DViewer,
  QuantumNumberValidatorDemo,
  RadialDistributionPlotDemo,
  ShellCapacityExplorerDemo,
  SternGerlachSpinDemo,
  ZeemanOrientationDemo,
} from "./AtomicStructureDemos";
import {
  AreaUnderCurveDemo,
  CalcDerivativeExplorer,
  CompareDerivativesDemo,
  KinematicsDemo,
  SecantTangentVisual,
} from "./CalculusDemos";
import {
  DependentVariableDemo,
  DomainRangeExplorerDemo,
  FunctionMachineDemo,
  LiveFunctionGraphDemo,
} from "./FunctionDemos";
import { EigenTransformationExplorer, MatrixOperationsLab } from "./LinearAlgebraDemos";
import {
  AntibondingOrbitalViewerDemo,
  BondingOrbitalViewerDemo,
  H2MoExplorerDemo,
  MoDiagramGeneratorDemo,
  MolecularOrbital3DViewer,
  OrbitalOverlapLab,
  PotentialEnergyCurveDemo,
  VbVsMoExplorerDemo,
  WaveInterferenceMoDemo,
} from "./MolecularOrbitalDemos";
import {
  DotProductExplorer,
  PartialSurfaceExplorer,
  VectorAdditionDemo,
} from "./MultivariableVectorDemos";
import {
  EnergyForceLab,
  SpringConservationDemo,
  StandingWaveDemo,
  WaveInterferenceDemo,
  WavePropertiesLab,
} from "./PhysicsWaveDemos";
import {
  CoinFlipSimulator,
  ExponentialOdeDemo,
  FirstOrderOdeExplorer,
  HarmonicOdeDemo,
  NormalDistributionExplorer,
  WavefunctionProbabilityDemo,
} from "./ProbabilityOdeDemos";
import {
  ClassicalVsQuantumDemo,
  DeBroglieCalculatorDemo,
  DoubleSlitDemo,
  EnergyLevelsDemo,
  PhotoelectricSimDemo,
  QuantumTimelineDemo,
  ScaleExplorerDemo,
  WavePacketUncertaintyDemo,
} from "./QuantumFoundationsDemos";
import {
  EigenstateBoxDemo,
  ExpectationValueDemo,
  OperatorActionLab,
  SchrodingerWellDemo,
  TimeEvolutionDemo,
  WavefunctionSuperpositionDemo,
} from "./QuantumMechanicsDemos";

/**
 * Renders plain prose with `**bold**`, `*italic*`, and inline LaTeX wrapped in `$...$` delimiters using KaTeX.
 * Keeps data files clean and readable while supporting mathematical notation seamlessly.
 */
export function RichText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|\$[^$]+\$)/g);
  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
          return (
            <strong key={idx} className="font-semibold text-foreground">
              <RichText text={part.slice(2, -2)} />
            </strong>
          );
        }
        if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
          return (
            <em key={idx} className="italic">
              <RichText text={part.slice(1, -1)} />
            </em>
          );
        }
        if (part.startsWith("$") && part.endsWith("$") && part.length > 2) {
          return <Tex key={idx}>{part.slice(1, -1)}</Tex>;
        }
        return <Fragment key={idx}>{part}</Fragment>;
      })}
    </>
  );
}

export function LessonBlockRenderer({ block }: { block: LessonContentBlock }) {
  switch (block.kind) {
    case "paragraph":
      return (
        <p className="text-[1.02rem] leading-[1.78] text-foreground/88">
          <RichText text={block.text} />
        </p>
      );

    case "subheading":
      return (
        <h3 className="pt-3 font-serif text-xl leading-snug text-foreground sm:text-2xl">
          {block.text}
        </h3>
      );

    case "equation":
      return (
        <figure className="paper my-6 overflow-x-auto bg-surface/70 px-6 py-5 text-center">
          <div className="text-lg sm:text-xl">
            <Tex block>{block.tex}</Tex>
          </div>
          {block.caption && (
            <figcaption className="mt-2.5 text-xs text-muted-foreground sm:text-sm">
              <RichText text={block.caption} />
            </figcaption>
          )}
        </figure>
      );

    case "quote":
      return (
        <blockquote className="my-6 border-l-4 border-l-aqua bg-surface/70 px-5 py-4 font-serif text-lg italic leading-relaxed text-foreground/90 sm:text-xl">
          <RichText text={block.text} />
        </blockquote>
      );

    case "list": {
      const Tag = block.ordered ? "ol" : "ul";
      return (
        <Tag
          className={
            block.ordered
              ? "my-4 list-decimal space-y-2.5 pl-6 text-[1.02rem] leading-relaxed text-foreground/88"
              : "my-4 space-y-2.5 border-l-2 border-aqua/60 pl-5 text-[1.02rem] leading-relaxed text-foreground/88"
          }
        >
          {block.items.map((item) => (
            <li key={item}>
              <RichText text={item} />
            </li>
          ))}
        </Tag>
      );
    }

    case "notation":
      return (
        <dl className="paper my-6 divide-y">
          {block.items.map((item) => (
            <div
              key={item.symbol}
              className="grid grid-cols-[6rem_minmax(0,1fr)] items-center gap-4 px-5 py-3.5 text-sm sm:grid-cols-[7.5rem_minmax(0,1fr)] sm:text-[0.95rem]"
            >
              <dt className="font-medium text-primary">
                <Tex>{item.symbol}</Tex>
              </dt>
              <dd className="text-foreground/85">
                <RichText text={item.meaning} />
              </dd>
            </div>
          ))}
        </dl>
      );

    case "flow-diagram":
      return (
        <figure className="paper my-7 overflow-hidden bg-surface/65 p-5 sm:p-6">
          {block.label && (
            <p className="mb-4 text-center font-mono text-[0.65rem] uppercase tracking-[0.18em] text-muted-foreground">
              {block.label}
            </p>
          )}
          <div className="grid items-center gap-3 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1.2fr)_auto_minmax(0,1fr)]">
            <div className="rounded-lg border bg-card px-4 py-3 text-center">
              <span className="block font-mono text-[0.62rem] uppercase tracking-[0.16em] text-muted-foreground">
                Input
              </span>
              <span className="mt-1 block font-serif text-lg">
                <Tex>{"x"}</Tex>
              </span>
            </div>
            <ArrowRight
              className="mx-auto size-4 rotate-90 text-aqua sm:rotate-0"
              aria-hidden="true"
            />
            <div className="rounded-lg border-2 border-primary/35 bg-primary/[0.06] px-4 py-3 text-center">
              <span className="block font-mono text-[0.62rem] uppercase tracking-[0.16em] text-primary">
                Function Rule
              </span>
              <span className="mt-1 block text-base font-medium">
                <Tex>{block.rule}</Tex>
              </span>
            </div>
            <ArrowRight
              className="mx-auto size-4 rotate-90 text-aqua sm:rotate-0"
              aria-hidden="true"
            />
            <div className="rounded-lg border border-aqua/60 bg-aqua/10 px-4 py-3 text-center">
              <span className="block font-mono text-[0.62rem] uppercase tracking-[0.16em] text-primary">
                Output
              </span>
              <span className="mt-1 block font-serif text-lg">
                <Tex>{"f(x)"}</Tex>
              </span>
            </div>
          </div>

          <div className="mt-5 grid gap-2 border-t pt-4 sm:grid-cols-3">
            {block.inputs.map((pair) => (
              <div
                key={pair.input}
                className="flex items-center justify-center gap-2 rounded-md border bg-card px-3 py-2 font-mono text-xs text-foreground/85 sm:text-sm"
              >
                <span>Input {pair.input}</span>
                <ArrowRight className="size-3.5 text-aqua" aria-hidden="true" />
                <span className="font-medium text-primary">Output {pair.output}</span>
              </div>
            ))}
          </div>
        </figure>
      );

    case "interactive":
      if (block.widget === "dependent-variable") return <DependentVariableDemo />;
      if (block.widget === "function-machine") return <FunctionMachineDemo />;
      if (block.widget === "live-graph") return <LiveFunctionGraphDemo />;
      if (block.widget === "domain-range") return <DomainRangeExplorerDemo />;
      if (block.widget === "secant-tangent") return <SecantTangentVisual />;
      if (block.widget === "calc-derivative") return <CalcDerivativeExplorer />;
      if (block.widget === "compare-derivatives") return <CompareDerivativesDemo />;
      if (block.widget === "area-under-curve") return <AreaUnderCurveDemo />;
      if (block.widget === "kinematics") return <KinematicsDemo />;
      if (block.widget === "partial-surface") return <PartialSurfaceExplorer />;
      if (block.widget === "vector-addition") return <VectorAdditionDemo />;
      if (block.widget === "dot-product") return <DotProductExplorer />;
      if (block.widget === "matrix-lab") return <MatrixOperationsLab />;
      if (block.widget === "eigen-transform") return <EigenTransformationExplorer />;
      if (block.widget === "coin-flip") return <CoinFlipSimulator />;
      if (block.widget === "normal-dist") return <NormalDistributionExplorer />;
      if (block.widget === "wavefunction-prob") return <WavefunctionProbabilityDemo />;
      if (block.widget === "first-order-ode") return <FirstOrderOdeExplorer />;
      if (block.widget === "exp-growth-decay") return <ExponentialOdeDemo />;
      if (block.widget === "harmonic-ode") return <HarmonicOdeDemo />;
      if (block.widget === "energy-force-lab") return <EnergyForceLab />;
      if (block.widget === "spring-conservation") return <SpringConservationDemo />;
      if (block.widget === "wave-properties") return <WavePropertiesLab />;
      if (block.widget === "standing-wave") return <StandingWaveDemo />;
      if (block.widget === "wave-interference") return <WaveInterferenceDemo />;
      if (block.widget === "scale-explorer") return <ScaleExplorerDemo />;
      if (block.widget === "quantum-timeline") return <QuantumTimelineDemo />;
      if (block.widget === "classical-vs-quantum") return <ClassicalVsQuantumDemo />;
      if (block.widget === "double-slit") return <DoubleSlitDemo />;
      if (block.widget === "photoelectric-sim") return <PhotoelectricSimDemo />;
      if (block.widget === "de-broglie-calc") return <DeBroglieCalculatorDemo />;
      if (block.widget === "wave-packet") return <WavePacketUncertaintyDemo />;
      if (block.widget === "energy-levels") return <EnergyLevelsDemo />;
      if (block.widget === "wf-superposition") return <WavefunctionSuperpositionDemo />;
      if (block.widget === "schrodinger-well") return <SchrodingerWellDemo />;
      if (block.widget === "time-evolution") return <TimeEvolutionDemo />;
      if (block.widget === "operator-lab") return <OperatorActionLab />;
      if (block.widget === "eigenstate-lab") return <EigenstateBoxDemo />;
      if (block.widget === "expectation-lab") return <ExpectationValueDemo />;
      if (block.widget === "atom-builder") return <AtomBuilderDemo />;
      if (block.widget === "atomic-timeline") return <AtomicTimelineDemo />;
      if (block.widget === "hydrogen-levels") return <HydrogenLevelsDemo />;
      if (block.widget === "quantum-number-validator") return <QuantumNumberValidatorDemo />;
      if (block.widget === "shell-capacity-explorer") return <ShellCapacityExplorerDemo />;
      if (block.widget === "zeeman-orientation") return <ZeemanOrientationDemo />;
      if (block.widget === "stern-gerlach-spin") return <SternGerlachSpinDemo />;
      if (block.widget === "orbital-3d-viewer") return <Orbital3DViewer />;
      if (block.widget === "electron-config-builder") return <ElectronConfigBuilderDemo />;
      if (block.widget === "radial-distribution-plot") return <RadialDistributionPlotDemo />;
      if (block.widget === "potential-energy-curve") return <PotentialEnergyCurveDemo />;
      if (block.widget === "vb-vs-mo-explorer") return <VbVsMoExplorerDemo />;
      if (block.widget === "orbital-overlap-lab") return <OrbitalOverlapLab />;
      if (block.widget === "wave-interference-mo") return <WaveInterferenceMoDemo />;
      if (block.widget === "bonding-orbital-viewer") return <BondingOrbitalViewerDemo />;
      if (block.widget === "antibonding-orbital-viewer") return <AntibondingOrbitalViewerDemo />;
      if (block.widget === "mo-3d-viewer") return <MolecularOrbital3DViewer />;
      if (block.widget === "mo-diagram-generator") return <MoDiagramGeneratorDemo />;
      if (block.widget === "h2-mo-explorer") return <H2MoExplorerDemo />;
      return null;
  }
}

export type LessonTocItem = {
  id: string;
  label: string;
};

export type LessonNotationItem = {
  symbol: string;
  meaning: string;
};

export type LessonWorkedStep = {
  tex?: string;
  text: string;
};

export type LessonWorkedExample = {
  number: string;
  title: string;
  prompt: string;
  equation: string;
  steps: LessonWorkedStep[];
  answer: string;
};

export type LessonMisconception = {
  title: string;
  explanation: string;
};

export type LessonQuizQuestion = {
  id: string;
  question: string;
  options: { key: "A" | "B" | "C" | "D"; text: string }[];
  correctKey: "A" | "B" | "C" | "D";
  explanation: string;
};

export type LessonFurtherItem = {
  moduleLabel: string;
  title: string;
  description: string;
  href?: string;
};

export type LessonReference = {
  title: string;
  source: string;
  description: string;
  url: string;
};

export type LessonContentBlock =
  | { kind: "paragraph"; text: string }
  | { kind: "equation"; tex: string; caption?: string }
  | { kind: "quote"; text: string }
  | { kind: "list"; ordered?: boolean; items: string[] }
  | { kind: "notation"; items: LessonNotationItem[] }
  | {
      kind: "flow-diagram";
      label?: string;
      inputs: { input: string; output: string }[];
      rule: string;
    }
  | {
      kind: "interactive";
      widget:
        | "dependent-variable"
        | "function-machine"
        | "live-graph"
        | "domain-range"
        | "secant-tangent"
        | "calc-derivative"
        | "compare-derivatives"
        | "area-under-curve"
        | "kinematics"
        | "partial-surface"
        | "vector-addition"
        | "dot-product"
        | "matrix-lab"
        | "eigen-transform"
        | "coin-flip"
        | "normal-dist"
        | "wavefunction-prob"
        | "first-order-ode"
        | "exp-growth-decay"
        | "harmonic-ode"
        | "energy-force-lab"
        | "spring-conservation"
        | "wave-properties"
        | "standing-wave"
        | "wave-interference"
        | "scale-explorer"
        | "quantum-timeline"
        | "classical-vs-quantum"
        | "double-slit"
        | "photoelectric-sim"
        | "de-broglie-calc"
        | "wave-packet"
        | "energy-levels"
        | "wf-superposition"
        | "schrodinger-well"
        | "time-evolution"
        | "operator-lab"
        | "eigenstate-lab"
        | "expectation-lab"
        | "atom-builder"
        | "atomic-timeline"
        | "hydrogen-levels"
        | "quantum-number-validator"
        | "shell-capacity-explorer"
        | "zeeman-orientation"
        | "stern-gerlach-spin"
        | "orbital-3d-viewer"
        | "electron-config-builder"
        | "radial-distribution-plot"
        | "potential-energy-curve"
        | "vb-vs-mo-explorer"
        | "orbital-overlap-lab"
        | "wave-interference-mo"
        | "bonding-orbital-viewer"
        | "antibonding-orbital-viewer"
        | "mo-3d-viewer"
        | "mo-diagram-generator"
        | "h2-mo-explorer";
    }
  | { kind: "subheading"; text: string };

export type LessonSection = {
  id: string;
  number: string;
  title: string;
  blocks: LessonContentBlock[];
};

export type LessonNavTarget = {
  label: string;
  title: string;
  to?: string;
  params?: Record<string, string>;
  upcoming?: boolean;
};

export type LessonPracticeProblem = {
  number: string;
  title: string;
  prompt: string;
  solution: string;
  answer: string;
};

export type LessonData = {
  id: string;
  eyebrow: string;
  title: string;
  introParagraphs: string[];
  readingTime: string;
  level: string;
  prerequisite?: string;
  moduleTitle: string;
  moduleSlug: string;
  lessonListHref: string;
  lessonListLabel: string;
  objectives: string[];
  sections: LessonSection[];
  workedExamples: LessonWorkedExample[];
  misconceptions: LessonMisconception[];
  quiz: LessonQuizQuestion[];
  practiceProblems?: LessonPracticeProblem[];
  takeaways: string[];
  furtherLearning: LessonFurtherItem[];
  references: LessonReference[];
  previous?: LessonNavTarget;
  next?: LessonNavTarget;
  continueModule?: {
    title: string;
    to: string;
    params?: Record<string, string>;
  };
};

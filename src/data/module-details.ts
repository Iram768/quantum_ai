export type ModuleLessonDetail = {
  /** Two-digit lesson number, e.g. "01". */
  number: string;
  /** Exact lesson title. */
  title: string;
  /** Clear one-sentence lesson description. */
  description: string;
  /** Short topic badge label. */
  topic: string;
  /** Optional route when the lesson page already exists. */
  href?: string;
};

export type ModuleDetail = {
  slug: string;
  id: string;
  number: number;
  eyebrow: string;
  title: string;
  /** Paragraphs for the module introduction. */
  introParagraphs: string[];
  lessonCount: number;
  duration: string;
  level: string;
  prerequisite: string;
  /** Numbered list of learning objectives shown as cards. */
  objectives: string[];
  /** Complete ordered list of lessons with descriptions and topic labels. */
  lessons: ModuleLessonDetail[];
  /** Short callout note before beginning the module. */
  learningNoteTitle: string;
  learningNoteBody: string;
  /** Flag to show the Module 1 interactive mathematics lab (extensible for future modules). */
  visualLab?: "foundations";
};

/**
 * Structured content for full individual module pages.
 * Additional modules can be added here later to reuse the exact same ModuleDetailTemplate.
 */
export const MODULE_DETAILS: Record<string, ModuleDetail> = {
  "mathematical-foundations": {
    slug: "mathematical-foundations",
    id: "01",
    number: 1,
    eyebrow: "MODULE 01",
    title: "Mathematical and Physical Foundations",
    introParagraphs: [
      "Before entering the quantum world, we need to understand the mathematical and physical language used to describe it.",
      "In this module, you will build the foundations needed to understand wavefunctions, quantum operators, probability distributions, and molecular energy. You will explore mathematical functions, calculus, vectors, matrices, eigenvalues, and the basic ideas of classical mechanics and waves.",
      "These concepts will appear repeatedly throughout your study of quantum chemistry.",
    ],
    lessonCount: 10,
    duration: "2–3 weeks",
    level: "Beginner",
    prerequisite: "Basic high-school mathematics",
    objectives: [
      "Understand mathematical functions and how they describe relationships.",
      "Apply differentiation and integration to physical problems.",
      "Understand partial derivatives and their role in multivariable systems.",
      "Work with vectors, scalars, and matrices.",
      "Understand eigenvalues and eigenvectors.",
      "Interpret basic probability distributions.",
      "Recognize and work with simple differential equations.",
      "Understand energy, motion, and wave properties.",
    ],
    lessons: [
      {
        number: "01",
        title: "What Is a Function? Understanding Mathematical Relationships",
        description:
          "Learn how functions connect input and output values and how mathematical relationships can be represented using equations and graphs.",
        topic: "Mathematical Foundations",
        href: "/modules/mathematical-foundations/functions",
      },
      {
        number: "02",
        title: "Differentiation and Integration",
        description:
          "Understand how differentiation describes change and how integration describes accumulation.",
        topic: "Calculus",
      },
      {
        number: "03",
        title: "Partial Derivatives",
        description:
          "Learn how to study changes in functions that depend on more than one variable.",
        topic: "Multivariable Calculus",
      },
      {
        number: "04",
        title: "Vectors and Scalars",
        description:
          "Explore quantities with magnitude and direction and understand their importance in describing physical systems.",
        topic: "Linear Algebra",
      },
      {
        number: "05",
        title: "Matrices and Matrix Operations",
        description:
          "Learn how matrices organize mathematical information and how basic matrix operations work.",
        topic: "Linear Algebra",
      },
      {
        number: "06",
        title: "Eigenvalues and Eigenvectors",
        description:
          "Understand the mathematical relationship between matrices, eigenvalues, and eigenvectors.",
        topic: "Linear Algebra",
      },
      {
        number: "07",
        title: "Probability and Probability Distributions",
        description:
          "Explore probability, probability density, and how distributions describe uncertain outcomes.",
        topic: "Probability",
      },
      {
        number: "08",
        title: "Basic Differential Equations",
        description:
          "Understand equations involving derivatives and how they describe changing physical systems.",
        topic: "Differential Equations",
      },
      {
        number: "09",
        title: "Classical Mechanics and Energy",
        description:
          "Learn the basic ideas of motion, forces, kinetic energy, and potential energy.",
        topic: "Classical Physics",
      },
      {
        number: "10",
        title: "Waves, Frequency, Wavelength and Amplitude",
        description:
          "Understand wave behaviour and the properties that describe oscillations and wave motion.",
        topic: "Wave Physics",
      },
    ],
    learningNoteTitle: "A Note Before You Begin",
    learningNoteBody:
      "You do not need to master every mathematical topic before moving forward. The goal is to understand the basic ideas and become comfortable using them. Some concepts will become clearer when you encounter them again in quantum mechanics.",
    visualLab: "foundations",
  },
};

export function getModuleDetail(slug: string): ModuleDetail | undefined {
  return MODULE_DETAILS[slug];
}

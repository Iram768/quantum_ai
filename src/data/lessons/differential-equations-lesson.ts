import type { LessonData } from "./types";

export const DIFFERENTIAL_EQUATIONS_LESSON: LessonData = {
  id: "01-08",
  eyebrow: "MODULE 01 · LESSON 08",
  title: "Basic Differential Equations",
  introParagraphs: [
    "Many physical systems change continuously. Differential equations describe these systems by connecting a quantity with its derivatives. They are essential in classical physics and form the mathematical foundation of the Schrödinger equation.",
  ],
  readingTime: "30–35 minutes",
  level: "Beginner",
  prerequisite: "Lesson 7 — Probability and Probability Distributions",
  moduleTitle: "Mathematical and Physical Foundations",
  moduleSlug: "mathematical-foundations",
  lessonListHref: "/modules/mathematical-foundations#explore-lessons",
  lessonListLabel: "Return to Module 1 Lesson List",
  objectives: [
    "Understand differential equations.",
    "Distinguish ordinary and partial differential equations.",
    "Identify the order of a differential equation.",
    "Understand initial conditions.",
    "Solve simple first-order differential equations.",
    "Understand simple second-order differential equations.",
    "Recognize their role in quantum mechanics.",
  ],
  sections: [
    {
      id: "what-is-ode",
      number: "01",
      title: "What Is a Differential Equation?",
      blocks: [
        {
          kind: "paragraph",
          text: "An ordinary algebraic equation (like $2x + 1 = 9$) has a **number** as its solution. A **differential equation** relates an unknown function to one or more of its derivatives—so its solution is an entire **function**.",
        },
      ],
    },
    {
      id: "order-of-ode",
      number: "02",
      title: "Order of Differential Equations",
      blocks: [
        {
          kind: "paragraph",
          text: "The **order** of a differential equation is the highest derivative that appears in it:",
        },
        {
          kind: "list",
          items: [
            "**First-order:** involves only first derivatives, such as $\\frac{dy}{dx} = 2x$.",
            "**Second-order:** involves a second derivative, such as $\\frac{d^{2}x}{dt^{2}} + \\omega^{2} x = 0$.",
          ],
        },
      ],
    },
    {
      id: "ordinary-differential-equations",
      number: "03",
      title: "Ordinary Differential Equations",
      blocks: [
        {
          kind: "paragraph",
          text: "An **ordinary differential equation (ODE)** involves a function of a **single** independent variable (like $y(x)$ or $x(t)$), whereas a **partial differential equation (PDE)** involves partial derivatives with respect to two or more variables (like $\\psi(x, y, z, t)$).",
        },
      ],
    },
    {
      id: "initial-conditions",
      number: "04",
      title: "Initial Conditions",
      blocks: [
        {
          kind: "paragraph",
          text: "Integrating a differential equation introduces arbitrary constants (like $+C$). An **initial condition** (such as $y(0) = 1$) pins down the exact value of $C$ and picks out one unique solution curve.",
        },
      ],
    },
    {
      id: "first-order-odes",
      number: "05",
      title: "First-Order Differential Equations",
      blocks: [
        {
          kind: "paragraph",
          text: "Consider the first-order equation $\\frac{dy}{dx} = 2x$. Integrating both sides with respect to $x$ gives a whole family of parabolas:",
        },
        {
          kind: "equation",
          tex: "\\dfrac{dy}{dx} = 2x \\quad \\Longrightarrow \\quad y(x) = \\int 2x\\,dx = x^{2} + C",
        },
        {
          kind: "interactive",
          widget: "first-order-ode",
        },
      ],
    },
    {
      id: "exponential-growth-decay",
      number: "06",
      title: "Exponential Growth and Decay",
      blocks: [
        {
          kind: "paragraph",
          text: "When a quantity's rate of change is proportional to its current amount—like radioactive decay or first-order chemical kinetics—we write:",
        },
        {
          kind: "equation",
          tex: "\\dfrac{dy}{dt} = ky \\quad \\Longrightarrow \\quad y(t) = C e^{kt}",
          caption:
            "Here $k > 0$ gives **exponential growth**, $k < 0$ gives **exponential decay**, and $C = y(0)$ is the initial value.",
        },
        {
          kind: "interactive",
          widget: "exp-growth-decay",
        },
      ],
    },
    {
      id: "second-order-odes",
      number: "07",
      title: "Second-Order Differential Equations",
      blocks: [
        {
          kind: "paragraph",
          text: "Oscillating systems—like a vibrating chemical bond or a mass on a spring—obey a second-order differential equation:",
        },
        {
          kind: "equation",
          tex: "\\dfrac{d^{2}x}{dt^{2}} + \\omega^{2} x = 0",
          caption:
            "Its solutions are sines and cosines, such as $x(t) = A\\cos(\\omega t)$, where $\\omega$ is the angular frequency.",
        },
        {
          kind: "interactive",
          widget: "harmonic-ode",
        },
      ],
    },
    {
      id: "odes-in-quantum-mechanics",
      number: "08",
      title: "Differential Equations in Quantum Mechanics",
      blocks: [
        {
          kind: "paragraph",
          text: "The **Schrödinger equation** is a differential equation whose solutions are wavefunctions $\\psi$:",
        },
        {
          kind: "list",
          items: [
            "**Time-independent Schrödinger equation:** a second-order differential equation in space ($d^{2}\\psi/dx^{2}$) giving stationary orbitals and allowed energy levels.",
            "**Time-dependent Schrödinger equation:** a first-order partial differential equation in time ($\\partial\\psi/\\partial t$) paired with second-order derivatives in space, describing how quantum states evolve.",
          ],
        },
      ],
    },
  ],
  workedExamples: [
    {
      number: "01",
      title: "Solving dy/dx = 3x²",
      prompt: "Find the general solution to $\\frac{dy}{dx} = 3x^{2}$.",
      equation: "\\dfrac{dy}{dx} = 3x^{2}",
      steps: [
        {
          text: "Integrate both sides with respect to $x$:",
          tex: "y(x) = \\int 3x^{2}\\,dx = x^{3} + C",
        },
      ],
      answer: "$y(x) = x^{3} + C$",
    },
    {
      number: "02",
      title: "Solving dy/dt = 2y with an Initial Condition",
      prompt: "Solve $\\frac{dy}{dt} = 2y$ given $y(0) = 5$.",
      equation: "y(t) = C e^{2t}",
      steps: [
        { text: "The general solution to $dy/dt = ky$ with $k = 2$ is $y(t) = Ce^{2t}$." },
        { text: "Apply $y(0) = 5$:", tex: "5 = C e^{0} = C \\quad \\Longrightarrow \\quad C = 5" },
      ],
      answer: "$y(t) = 5e^{2t}$",
    },
    {
      number: "03",
      title: "Identifying Differential Equation Order",
      prompt: "State the order of $\\frac{d^{2}y}{dx^{2}} + 4\\frac{dy}{dx} + y = 0$.",
      equation: "\\dfrac{d^{2}y}{dx^{2}} + 4\\dfrac{dy}{dx} + y = 0",
      steps: [
        {
          text: "Look for the highest derivative present: $\\frac{d^{2}y}{dx^{2}}$ is a second derivative.",
        },
      ],
      answer: "Second-order ODE",
    },
    {
      number: "04",
      title: "Interpreting a Harmonic Oscillator Equation",
      prompt: "Verify that $x(t) = \\cos(3t)$ solves $\\frac{d^{2}x}{dt^{2}} + 9x = 0$.",
      equation: "\\dfrac{d^{2}x}{dt^{2}} + 9x = 0",
      steps: [
        {
          text: "Differentiate twice: $x'(t) = -3\\sin(3t)$, then $x''(t) = -9\\cos(3t) = -9x(t)$.",
        },
        { text: "Substitute back:", tex: "-9x + 9x = 0" },
      ],
      answer: "Verified ($\u03c9 = 3$)",
    },
  ],
  misconceptions: [
    {
      title: "The solution to a differential equation is a function, not a single number.",
      explanation: "Solving dy/dx = 2x gives y(x) = x² + C, a rule defined for every x.",
    },
    {
      title: "Initial conditions are needed for a unique curve.",
      explanation:
        "Without an initial value, there are infinitely many solutions differing by integration constants.",
    },
  ],
  quiz: [
    {
      id: "q1",
      question: "What kind of object solves a differential equation?",
      options: [
        { key: "A", text: "A single integer" },
        { key: "B", text: "A function (or family of functions)" },
        { key: "C", text: "Only a 2 × 2 matrix" },
        { key: "D", text: "A scalar unit" },
      ],
      correctKey: "B",
      explanation:
        "Differential equations relate a function to its derivatives, so their solutions are functions.",
    },
    {
      id: "q2",
      question: "What is the order of d²y/dx² + 5y = 0?",
      options: [
        { key: "A", text: "First order" },
        { key: "B", text: "Second order" },
        { key: "C", text: "Fifth order" },
        { key: "D", text: "Zero order" },
      ],
      correctKey: "B",
      explanation: "The highest derivative present is d²y/dx², which is second order.",
    },
    {
      id: "q3",
      question: "What is the general solution to dy/dx = 2x?",
      options: [
        { key: "A", text: "y = 2 + C" },
        { key: "B", text: "y = x² + C" },
        { key: "C", text: "y = 2x² + C" },
        { key: "D", text: "y = e²ˣ" },
      ],
      correctKey: "B",
      explanation: "Integrating 2x with respect to x gives x² + C.",
    },
    {
      id: "q4",
      question: "In dy/dt = ky with solution y(t) = Ce^(kt), what does k < 0 describe?",
      options: [
        { key: "A", text: "Exponential decay" },
        { key: "B", text: "Exponential growth" },
        { key: "C", text: "Linear motion" },
        { key: "D", text: "Zero change" },
      ],
      correctKey: "A",
      explanation: "Negative k makes e^(kt) decrease steadily toward zero over time.",
    },
    {
      id: "q5",
      question: "What type of motion is described by d²x/dt² + ω²x = 0?",
      options: [
        { key: "A", text: "Simple harmonic oscillation (sine/cosine)" },
        { key: "B", text: "Constant velocity" },
        { key: "C", text: "Exponential explosion" },
        { key: "D", text: "Uniform circular area" },
      ],
      correctKey: "A",
      explanation:
        "Functions whose second derivative equals −ω² times themselves are sine and cosine oscillations.",
    },
    {
      id: "q6",
      question: "Why is an initial condition such as y(0) = 4 useful?",
      options: [
        { key: "A", text: "It determines the constant C and selects one specific solution" },
        { key: "B", text: "It turns a second-order ODE into algebra" },
        { key: "C", text: "It eliminates all variables" },
        { key: "D", text: "It makes every derivative zero" },
      ],
      correctKey: "A",
      explanation:
        "Initial conditions fix unknown integration constants to pinpoint a single physical trajectory or curve.",
    },
  ],
  takeaways: [
    "Differential equations link functions with their derivatives.",
    "Order equals the highest derivative present.",
    "Initial conditions fix integration constants to give a unique solution.",
    "dy/dt = ky describes exponential growth (k > 0) and decay (k < 0).",
    "d²x/dt² + ω²x = 0 describes oscillatory harmonic motion.",
    "The Schrödinger equation is a differential equation governing quantum wavefunctions.",
  ],
  furtherLearning: [
    {
      moduleLabel: "Module 1 · Lesson 7",
      title: "Probability and Probability Distributions",
      description: "Revisit normalization of wavefunction solutions.",
      href: "/modules/mathematical-foundations/probability",
    },
    {
      moduleLabel: "Module 1 · Lesson 9",
      title: "Classical Mechanics and Energy",
      description: "See how Newton's second law F = m(d²x/dt²) forms a differential equation.",
      href: "/modules/mathematical-foundations/classical-mechanics-energy",
    },
    {
      moduleLabel: "Module 2 · Lesson 11",
      title: "Time-Dependent and Time-Independent Schrödinger Equations",
      description: "Study the central differential equations of quantum chemistry.",
    },
  ],
  references: [
    {
      source: "OpenStax · Calculus Volume 2",
      title: "Chapter 4 — Introduction to Differential Equations",
      description:
        "Free textbook introduction to first-order ODEs, initial conditions, and exponential models.",
      url: "https://openstax.org/details/books/calculus-volume-2",
    },
    {
      source: "Khan Academy · Differential Equations",
      title: "First- & Second-Order Differential Equations",
      description: "Video walkthroughs and practice on solving basic ODEs.",
      url: "https://www.khanacademy.org/math/differential-equations",
    },
  ],
  previous: {
    label: "Previous",
    title: "Lesson 7 — Probability and Probability Distributions",
    to: "/modules/mathematical-foundations/probability",
  },
  next: {
    label: "Next",
    title: "Lesson 9 — Classical Mechanics and Energy",
    to: "/modules/mathematical-foundations/classical-mechanics-energy",
  },
};

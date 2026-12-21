import type { LessonData } from "./types";

export const PARTIAL_DERIVATIVES_LESSON: LessonData = {
  id: "01-03",
  eyebrow: "MODULE 01 · LESSON 03",
  title: "Partial Derivatives",
  introParagraphs: [
    "In many scientific problems, a quantity depends on more than one variable. For example, the energy of a molecule can depend on the positions of several atoms. Partial derivatives allow us to study how a function changes when one variable changes while the others are held constant.",
  ],
  readingTime: "25–30 minutes",
  level: "Beginner",
  prerequisite: "Lesson 2 — Differentiation and Integration",
  moduleTitle: "Mathematical and Physical Foundations",
  moduleSlug: "mathematical-foundations",
  lessonListHref: "/modules/mathematical-foundations#explore-lessons",
  lessonListLabel: "Return to Module 1 Lesson List",
  objectives: [
    "Understand functions of multiple variables.",
    "Distinguish ordinary and partial derivatives.",
    "Understand partial derivative notation.",
    "Calculate first-order partial derivatives.",
    "Understand second-order partial derivatives.",
    "Interpret partial derivatives geometrically.",
    "Recognize their importance in physical systems.",
  ],
  sections: [
    {
      id: "multivariable-functions",
      number: "01",
      title: "Functions of Multiple Variables",
      blocks: [
        {
          kind: "paragraph",
          text: "In Lessons 1 and 2, we worked with single-variable functions like $f(x) = x^{2}$, where one input $x$ produces one output. In chemistry and physics, however, measurable quantities usually depend on **two or more** independent variables at the same time.",
        },
        {
          kind: "paragraph",
          text: "For example, consider a two-variable function where the output depends on both $x$ and $y$:",
        },
        {
          kind: "equation",
          tex: "f(x, y) = x^{2} + y^{2}",
          caption: "At $(x, y) = (1, 2)$, the output is $f(1, 2) = 1^{2} + 2^{2} = 5$.",
        },
        {
          kind: "paragraph",
          text: "Instead of a 2D curve, a function of two variables defines a **3D surface** floating above the $(x, y)$ plane.",
        },
      ],
    },
    {
      id: "ordinary-vs-partial",
      number: "02",
      title: "Ordinary Derivatives Versus Partial Derivatives",
      blocks: [
        {
          kind: "paragraph",
          text: "When a function $f(x)$ depends on only one variable, changing $x$ can only move along one line—so we take an **ordinary derivative** $\\frac{df}{dx}$.",
        },
        {
          kind: "paragraph",
          text: "When $f(x, y)$ depends on two variables, we can move in infinitely many directions! To keep things clean, we ask: *How fast does $f$ change if we vary $x$ alone while holding $y$ completely fixed?* That is a **partial derivative**.",
        },
        {
          kind: "list",
          items: [
            "**Ordinary derivative:** differentiates a single-variable function with respect to its only input.",
            "**Partial derivative:** differentiates a multivariable function with respect to **one chosen variable**, treating all other variables as ordinary constants.",
          ],
        },
      ],
    },
    {
      id: "partial-notation",
      number: "03",
      title: "Partial Derivative Notation",
      blocks: [
        {
          kind: "paragraph",
          text: 'To show that other variables are being held constant, mathematicians replace the straight letter $d$ with the rounded symbol $\\partial$ (often read "del" or "partial"):',
        },
        {
          kind: "equation",
          tex: "\\dfrac{\\partial f}{\\partial x} \\qquad \\text{and} \\qquad \\dfrac{\\partial f}{\\partial y}",
        },
        {
          kind: "notation",
          items: [
            {
              symbol: "\\partial",
              meaning:
                "Signals a **partial** derivative rather than an ordinary one-variable derivative.",
            },
            {
              symbol: "\\partial f / \\partial x",
              meaning: "Rate of change of $f(x, y)$ as $x$ varies while $y$ is held constant.",
            },
            {
              symbol: "\\partial f / \\partial y",
              meaning: "Rate of change of $f(x, y)$ as $y$ varies while $x$ is held constant.",
            },
          ],
        },
      ],
    },
    {
      id: "calculating-partials",
      number: "04",
      title: "Calculating Partial Derivatives",
      blocks: [
        {
          kind: "paragraph",
          text: "Every differentiation rule from Lesson 2 still works! Let's differentiate $f(x, y) = x^{2} + 3xy + y^{2}$ step by step.",
        },
        {
          kind: "subheading",
          text: "Finding ∂f / ∂x (hold y constant)",
        },
        {
          kind: "paragraph",
          text: "Treat $y$ as if it were an ordinary fixed number (like $5$). Then $3y$ is a constant multiplying $x$, and $y^{2}$ is a constant whose derivative is $0$:",
        },
        {
          kind: "equation",
          tex: "\\dfrac{\\partial f}{\\partial x} = 2x + 3y + 0 = 2x + 3y",
        },
        {
          kind: "subheading",
          text: "Finding ∂f / ∂y (hold x constant)",
        },
        {
          kind: "paragraph",
          text: "Now treat $x$ as a fixed constant. The $x^{2}$ term differentiates to $0$, while $3x$ acts as a constant factor in front of $y$:",
        },
        {
          kind: "equation",
          tex: "\\dfrac{\\partial f}{\\partial y} = 0 + 3x + 2y = 3x + 2y",
        },
      ],
    },
    {
      id: "second-order-partials",
      number: "05",
      title: "Second-Order Partial Derivatives",
      blocks: [
        {
          kind: "paragraph",
          text: "Just as we can take a second derivative $f''(x)$ in single-variable calculus, we can differentiate a partial derivative a second time:",
        },
        {
          kind: "equation",
          tex: "\\dfrac{\\partial^{2} f}{\\partial x^{2}}, \\qquad \\dfrac{\\partial^{2} f}{\\partial y^{2}}, \\qquad \\dfrac{\\partial^{2} f}{\\partial x\\,\\partial y}",
        },
        {
          kind: "paragraph",
          text: "For $f(x, y) = x^{2} + 3xy + y^{2}$: differentiating $\\frac{\\partial f}{\\partial x} = 2x + 3y$ with respect to $x$ gives $\\frac{\\partial^{2} f}{\\partial x^{2}} = 2$. Differentiating $\\frac{\\partial f}{\\partial y} = 3x + 2y$ with respect to $x$ gives the **mixed partial derivative** $\\frac{\\partial^{2} f}{\\partial x\\,\\partial y} = 3$ (which equals $\\frac{\\partial^{2} f}{\\partial y\\,\\partial x}$ for smooth functions).",
        },
      ],
    },
    {
      id: "geometrical-meaning",
      number: "06",
      title: "Geometrical Meaning",
      blocks: [
        {
          kind: "paragraph",
          text: "Geometrically, $\\frac{\\partial f}{\\partial x}$ is the slope of the surface $z = f(x, y)$ if you slice it along a line of constant $y$ and walk strictly in the $x$-direction. Similarly, $\\frac{\\partial f}{\\partial y}$ is the slope if you walk strictly in the $y$-direction.",
        },
        {
          kind: "paragraph",
          text: "Explore the paraboloid surface $f(x, y) = x^{2} + y^{2}$ below. Move the $x$ and $y$ sliders to see how the height and the two directional tangent slopes update.",
        },
        {
          kind: "interactive",
          widget: "partial-surface",
        },
      ],
    },
    {
      id: "partials-in-quantum-chemistry",
      number: "07",
      title: "Partial Derivatives in Physics and Quantum Chemistry",
      blocks: [
        {
          kind: "paragraph",
          text: "Because real molecules live in 3D space and contain multiple nuclei and electrons, multivariable functions—and partial derivatives—appear everywhere in quantum chemistry:",
        },
        {
          kind: "list",
          items: [
            "**Potential energy surfaces:** Molecular energy $E(x_1, y_1, z_1, \\dots)$ depends on all nuclear coordinates.",
            "**Molecular geometry optimization:** Computers locate stable equilibrium structures by finding points where all partial derivatives of energy equal zero ($\\partial E / \\partial x_i = 0$).",
            "**Forces on nuclei:** The force pushing atom $i$ along $x$ is $-\\partial E / \\partial x_i$.",
            "**Multivariable wavefunctions:** A 3D orbital $\\psi(x, y, z)$ depends on $x$, $y$, and $z$, so the 3D Schrödinger equation uses $\\frac{\\partial^{2}\\psi}{\\partial x^{2}} + \\frac{\\partial^{2}\\psi}{\\partial y^{2}} + \\frac{\\partial^{2}\\psi}{\\partial z^{2}}$.",
          ],
        },
      ],
    },
  ],
  workedExamples: [
    {
      number: "01",
      title: "Partial Derivative with Respect to x",
      prompt: "Find $\\frac{\\partial f}{\\partial x}$ for the function below.",
      equation: "f(x, y) = 4x^{2}y + 5y^{3}",
      steps: [
        { text: "Hold $y$ constant, so $4y$ acts as a constant factor multiplying $x^{2}$." },
        {
          text: "Differentiate $x^{2}$ to $2x$, and differentiate the constant term $5y^{3}$ to $0$:",
          tex: "\\dfrac{\\partial f}{\\partial x} = 4y(2x) + 0 = 8xy",
        },
      ],
      answer: "$\\dfrac{\\partial f}{\\partial x} = 8xy$",
    },
    {
      number: "02",
      title: "Partial Derivative with Respect to y",
      prompt: "Find $\\frac{\\partial f}{\\partial y}$ for the same function.",
      equation: "f(x, y) = 4x^{2}y + 5y^{3}",
      steps: [
        { text: "Hold $x$ constant, so $4x^{2}$ acts as a constant factor multiplying $y$." },
        {
          text: "Differentiate $y$ to $1$ and $5y^{3}$ to $15y^{2}$:",
          tex: "\\dfrac{\\partial f}{\\partial y} = 4x^{2}(1) + 15y^{2} = 4x^{2} + 15y^{2}",
        },
      ],
      answer: "$\\dfrac{\\partial f}{\\partial y} = 4x^{2} + 15y^{2}$",
    },
    {
      number: "03",
      title: "Second-Order Partial Derivatives",
      prompt:
        "Find $\\frac{\\partial^{2} f}{\\partial x^{2}}$ and $\\frac{\\partial^{2} f}{\\partial y^{2}}$ for $f(x, y) = x^{3} + 2xy^{2}$.",
      equation: "f(x, y) = x^{3} + 2xy^{2}",
      steps: [
        {
          text: "First compute the first-order partial derivatives:",
          tex: "\\dfrac{\\partial f}{\\partial x} = 3x^{2} + 2y^{2}, \\qquad \\dfrac{\\partial f}{\\partial y} = 4xy",
        },
        {
          text: "Differentiate $\\partial f / \\partial x$ with respect to $x$ again (holding $y$ constant):",
          tex: "\\dfrac{\\partial^{2} f}{\\partial x^{2}} = 6x",
        },
        {
          text: "Differentiate $\\partial f / \\partial y$ with respect to $y$ again (holding $x$ constant):",
          tex: "\\dfrac{\\partial^{2} f}{\\partial y^{2}} = 4x",
        },
      ],
      answer:
        "$\\dfrac{\\partial^{2} f}{\\partial x^{2}} = 6x$ and $\\dfrac{\\partial^{2} f}{\\partial y^{2}} = 4x$",
    },
    {
      number: "04",
      title: "Mixed Partial Derivative",
      prompt:
        "Find $\\frac{\\partial^{2} f}{\\partial y\\,\\partial x}$ for $f(x, y) = x^{3} + 2xy^{2}$.",
      equation: "f(x, y) = x^{3} + 2xy^{2}",
      steps: [
        { text: "Start from $\\dfrac{\\partial f}{\\partial x} = 3x^{2} + 2y^{2}$." },
        {
          text: "Now differentiate with respect to $y$ while holding $x$ constant:",
          tex: "\\dfrac{\\partial}{\\partial y}(3x^{2} + 2y^{2}) = 0 + 4y = 4y",
        },
      ],
      answer: "$\\dfrac{\\partial^{2} f}{\\partial y\\,\\partial x} = 4y$",
    },
  ],
  misconceptions: [
    {
      title: "Holding other variables constant does not mean setting them to zero.",
      explanation:
        "If $y$ is held constant in $3xy$, it remains $3y$ as a constant multiplier, so $\\partial(3xy)/\\partial x = 3y$, not $0$.",
    },
    {
      title: "Partial derivatives are not the full change if multiple variables move at once.",
      explanation:
        "$\\partial f / \\partial x$ measures the slope only along the $x$-axis; moving diagonally combines both $\\partial f / \\partial x$ and $\\partial f / \\partial y$.",
    },
    {
      title: "∂ is not a separate number you can cancel algebraically.",
      explanation:
        "Just like $df/dx$, $\\partial f / \\partial x$ is a single derivative operator acting on $f$.",
    },
  ],
  quiz: [
    {
      id: "q1",
      question: "When computing ∂f/∂x for a function f(x, y), how is the variable y treated?",
      options: [
        { key: "A", text: "As a constant" },
        { key: "B", text: "It is always set equal to 0" },
        { key: "C", text: "As a function of x squared" },
        { key: "D", text: "It is integrated" },
      ],
      correctKey: "A",
      explanation:
        "A partial derivative with respect to x holds all other independent variables (such as y) constant.",
    },
    {
      id: "q2",
      question: "If f(x, y) = x² + 3xy + y², what is ∂f/∂x?",
      options: [
        { key: "A", text: "2x + 3x + 2y" },
        { key: "B", text: "2x + 3y" },
        { key: "C", text: "3x + 2y" },
        { key: "D", text: "2x + 3xy" },
      ],
      correctKey: "B",
      explanation: "Holding y constant, d/dx(x²) = 2x, d/dx(3xy) = 3y, and d/dx(y²) = 0.",
    },
    {
      id: "q3",
      question: "If f(x, y) = x² + 3xy + y², what is ∂f/∂y?",
      options: [
        { key: "A", text: "2x + 3y" },
        { key: "B", text: "3x + 2y" },
        { key: "C", text: "2y" },
        { key: "D", text: "3xy + 2y" },
      ],
      correctKey: "B",
      explanation:
        "Holding x constant, x² differentiates to 0, 3xy differentiates to 3x, and y² differentiates to 2y.",
    },
    {
      id: "q4",
      question: "What does ∂f/∂x represent geometrically on the surface z = f(x, y)?",
      options: [
        { key: "A", text: "The volume beneath the surface" },
        { key: "B", text: "The slope of the surface in the x-direction at fixed y" },
        { key: "C", text: "The maximum height of the surface" },
        { key: "D", text: "The distance from the origin" },
      ],
      correctKey: "B",
      explanation:
        "Holding y fixed slices the surface along a plane parallel to the x-axis; ∂f/∂x is the tangent slope along that slice.",
    },
    {
      id: "q5",
      question: "For f(x, y) = x² + 3xy + y², what is the mixed partial derivative ∂²f / ∂x∂y?",
      options: [
        { key: "A", text: "2" },
        { key: "B", text: "3" },
        { key: "C", text: "0" },
        { key: "D", text: "5" },
      ],
      correctKey: "B",
      explanation: "Since ∂f/∂y = 3x + 2y, differentiating again with respect to x yields 3.",
    },
    {
      id: "q6",
      question: "Why are partial derivatives important when optimizing a molecular geometry?",
      options: [
        {
          key: "A",
          text: "They find where all energy slopes with respect to atomic coordinates equal zero",
        },
        { key: "B", text: "They convert mass into temperature" },
        { key: "C", text: "They eliminate the need for electrons" },
        { key: "D", text: "They measure only straight-line velocity" },
      ],
      correctKey: "A",
      explanation:
        "At a minimum on a potential energy surface, every partial derivative ∂E/∂x_i of energy with respect to nuclear coordinates is zero.",
    },
  ],
  takeaways: [
    "Multivariable functions depend on two or more inputs, such as f(x, y).",
    "Partial derivatives measure change along one variable while holding others constant.",
    "The symbol ∂ marks a partial derivative.",
    "All standard differentiation rules apply once the other variables are treated as constants.",
    "Second-order and mixed partial derivatives measure curvature and cross-dependence.",
    "In quantum chemistry, partial derivatives appear in 3D wavefunctions and geometry optimization.",
  ],
  furtherLearning: [
    {
      moduleLabel: "Module 1 · Lesson 2",
      title: "Differentiation and Integration",
      description: "Revisit single-variable derivatives and differentiation rules.",
      href: "/modules/mathematical-foundations/differentiation-integration",
    },
    {
      moduleLabel: "Module 1 · Lesson 4",
      title: "Vectors and Scalars",
      description: "See how directional slopes combine into gradient vectors in 3D space.",
      href: "/modules/mathematical-foundations/vectors-scalars",
    },
    {
      moduleLabel: "Module 6 · Lesson 4",
      title: "Potential Energy Surfaces",
      description: "Explore how molecular energy varies with nuclear coordinates.",
    },
  ],
  references: [
    {
      source: "OpenStax · Calculus Volume 3",
      title: "Section 4.3 — Partial Derivatives",
      description:
        "Textbook chapter covering first- and higher-order partial derivatives and their geometric meaning.",
      url: "https://openstax.org/books/calculus-volume-3/pages/4-3-partial-derivatives",
    },
    {
      source: "MIT OpenCourseWare · 18.01SC",
      title: "Single Variable Calculus",
      description: "Foundational differentiation skills extended here to multiple variables.",
      url: "https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/",
    },
  ],
  previous: {
    label: "Previous",
    title: "Lesson 2 — Differentiation and Integration",
    to: "/modules/mathematical-foundations/differentiation-integration",
  },
  next: {
    label: "Next",
    title: "Lesson 4 — Vectors and Scalars",
    to: "/modules/mathematical-foundations/vectors-scalars",
  },
};

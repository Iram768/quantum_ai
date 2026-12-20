import type { LessonData } from "./types";

export const FUNCTIONS_LESSON: LessonData = {
  id: "01-01",
  eyebrow: "MODULE 01 · LESSON 01",
  title: "What Is a Function? Understanding Mathematical Relationships",
  introParagraphs: [
    "Functions are one of the most important ideas in mathematics and science. They describe how one quantity changes when another quantity changes.",
    "In quantum chemistry, functions are used to describe wavefunctions, probability distributions, molecular properties, and many other physical quantities.",
    "Before studying quantum mechanics, let's understand what a function really means.",
  ],
  readingTime: "15–20 minutes",
  level: "Beginner",
  moduleTitle: "Mathematical and Physical Foundations",
  moduleSlug: "mathematical-foundations",
  lessonListHref: "/modules/mathematical-foundations#explore-lessons",
  lessonListLabel: "Return to Module 1 Lesson List",
  objectives: [
    "Define a mathematical function.",
    "Understand input and output values.",
    "Distinguish independent and dependent variables.",
    "Read and interpret function notation.",
    "Understand domain and range.",
    "Interpret functions using graphs.",
    "Recognize functions used in physics and quantum chemistry.",
  ],
  sections: [
    {
      id: "understanding-functions",
      number: "01",
      title: "Understanding the Idea of a Function",
      blocks: [
        {
          kind: "paragraph",
          text: "A mathematical function is a rule that connects each allowed input value to **exactly one** output value. If you give the rule the same input twice, it always returns the same output.",
        },
        {
          kind: "paragraph",
          text: "Think of a simple everyday machine that doubles every number you drop into it. Feed in $2$ and it hands back $4$. Feed in $3$ and it hands back $6$. Feed in $5$ and it hands back $10$. That machine is doing the exact job of the function rule $f(x) = 2x$.",
        },
        {
          kind: "flow-diagram",
          label: "The doubling machine · f(x) = 2x",
          rule: "f(x) = 2x",
          inputs: [
            { input: "2", output: "4" },
            { input: "3", output: "6" },
            { input: "5", output: "10" },
          ],
        },
        {
          kind: "paragraph",
          text: "Because each input produces one predictable output, functions let scientists turn physical cause-and-effect relationships into precise statements we can calculate, graph, and compare.",
        },
        {
          kind: "interactive",
          widget: "function-machine",
        },
      ],
    },
    {
      id: "function-notation",
      number: "02",
      title: "Mathematical Function Notation",
      blocks: [
        {
          kind: "paragraph",
          text: "Instead of writing out a rule in sentences every time, mathematics uses compact function notation. Consider the function:",
        },
        {
          kind: "equation",
          tex: "f(x) = 2x + 3",
          caption: 'Read aloud as "f of x equals two x plus three".',
        },
        {
          kind: "notation",
          items: [
            { symbol: "f", meaning: "The name of the function (the rule itself)." },
            { symbol: "x", meaning: "The input variable placed into the rule." },
            {
              symbol: "2x + 3",
              meaning: "The mathematical rule: multiply the input by $2$, then add $3$.",
            },
            {
              symbol: "f(x)",
              meaning: "The output produced when $x$ is fed into $f$.",
            },
          ],
        },
        {
          kind: "paragraph",
          text: "To evaluate the function at a specific number, replace every $x$ in the rule with that number. For example:",
        },
        {
          kind: "equation",
          tex: "f(2) = 2(2) + 3 = 4 + 3 = 7",
          caption: "When the input is $x = 2$, the output is $7$.",
        },
        {
          kind: "equation",
          tex: "f(5) = 2(5) + 3 = 10 + 3 = 13",
          caption: "When the input is $x = 5$, the output is $13$.",
        },
        {
          kind: "quote",
          text: "Important reminder: $f(x)$ does not mean $f$ multiplied by $x$. The parentheses tell you which input is being fed into the rule $f$.",
        },
      ],
    },
    {
      id: "variables",
      number: "03",
      title: "Independent and Dependent Variables",
      blocks: [
        {
          kind: "paragraph",
          text: "When a relationship is written as $y = f(x)$, the two variables play distinct roles:",
        },
        {
          kind: "list",
          items: [
            "**Independent variable ($x$):** the input that you freely choose or control.",
            "**Dependent variable ($y$):** the output whose value depends directly on the input you chose.",
          ],
        },
        {
          kind: "paragraph",
          text: "Consider the equation $y = 3x + 1$. Once you pick a value for $x$, the value of $y$ is fixed by the rule. Move the slider below to watch how changing the independent variable $x$ updates the dependent variable $y$ instantly.",
        },
        {
          kind: "interactive",
          widget: "dependent-variable",
        },
        {
          kind: "paragraph",
          text: "In chemistry and physics, the same logic applies: temperature might be the independent variable while reaction rate or pressure depends on it; or in quantum mechanics, position $x$ is the independent variable and the wavefunction $\\psi(x)$ depends on it.",
        },
      ],
    },
    {
      id: "domain-and-range",
      number: "04",
      title: "Domain and Range",
      blocks: [
        {
          kind: "paragraph",
          text: "Not every function accepts every number, and not every function can produce every number as an output. Mathematicians describe these limits using two essential terms:",
        },
        {
          kind: "list",
          items: [
            "**Domain:** the set of all allowed input values ($x$).",
            "**Range:** the set of all possible output values ($f(x)$) produced by those inputs.",
          ],
        },
        {
          kind: "paragraph",
          text: "Take the quadratic function $f(x) = x^{2}$. You can square any real number—positive, negative, or zero—so its domain is all real numbers. However, squaring a negative number gives a positive number (for instance, $(-3)^{2} = 9$), and squaring $0$ gives $0$. Therefore, the output can never be negative: the range is all non-negative real numbers, written $[0,\\,\\infty)$.",
        },
        {
          kind: "interactive",
          widget: "domain-range",
        },
      ],
    },
    {
      id: "functions-and-graphs",
      number: "05",
      title: "Functions and Graphs",
      blocks: [
        {
          kind: "paragraph",
          text: "An equation is precise, but a graph lets you see the behaviour of a function at a glance. On a standard Cartesian coordinate plane:",
        },
        {
          kind: "list",
          items: [
            "The horizontal **x-axis** shows the input values (independent variable).",
            "The vertical **y-axis** shows the output values (dependent variable).",
            "Each pair $(x, y)$ forms a point with **coordinates** plotting one input–output match.",
            "Connecting all allowed points reveals a **curve** whose shape captures how fast—and in which direction—the output changes.",
          ],
        },
        {
          kind: "paragraph",
          text: "Different algebraic rules produce very different graph shapes. Switch between the linear function $f(x) = 2x$, the quadratic function $f(x) = x^{2}$, and the cubic function $f(x) = x^{3}$ below and slide $x$ to see how their outputs behave.",
        },
        {
          kind: "interactive",
          widget: "live-graph",
        },
      ],
    },
    {
      id: "functions-in-physics",
      number: "06",
      title: "Functions in Physics",
      blocks: [
        {
          kind: "paragraph",
          text: "Physics uses functions to express how measurable quantities depend on time, position, or other system variables. Here are three foundational examples you will meet repeatedly:",
        },
        {
          kind: "subheading",
          text: "Position as a function of time",
        },
        {
          kind: "equation",
          tex: "x(t) = vt",
          caption:
            "For an object moving at constant velocity $v$, position $x$ increases linearly with time $t$.",
        },
        {
          kind: "subheading",
          text: "Potential energy in a simple harmonic oscillator",
        },
        {
          kind: "equation",
          tex: "V(x) = \\tfrac{1}{2} k x^{2}",
          caption:
            "Potential energy $V$ grows quadratically with displacement $x$ from equilibrium (with spring constant $k$)—a model chemists use for stretching chemical bonds.",
        },
        {
          kind: "subheading",
          text: "The quantum wavefunction",
        },
        {
          kind: "equation",
          tex: "\\psi(x)",
          caption:
            "A wavefunction is a mathematical function of position $x$. In quantum mechanics, it contains the information used to calculate probabilities of finding a particle at each location.",
        },
        {
          kind: "paragraph",
          text: "We will explore the full physical meaning of $\\psi(x)$ and how it enters the Schrödinger equation in Module 2. For now, it is enough to recognize that $\\psi(x)$ is simply a function whose input is position.",
        },
      ],
    },
    {
      id: "why-functions-matter",
      number: "07",
      title: "Why Functions Matter in Quantum Chemistry",
      blocks: [
        {
          kind: "paragraph",
          text: "As you move from this first lesson into quantum mechanics, atomic structure, molecular orbital theory, and computational chemistry, every major object you study is a function in disguise:",
        },
        {
          kind: "list",
          items: [
            "Wavefunctions describe quantum states of electrons and particles.",
            "Probability density is related to the squared magnitude of the wavefunction, $|\\psi(x)|^{2}$.",
            "Atomic and molecular orbitals are mathematical functions of 3D position around nuclei.",
            "Molecular properties such as dipole moment or charge density depend on position and geometry.",
            "Potential energy surfaces describe molecular energy as a function of nuclear geometry.",
          ],
        },
        {
          kind: "quote",
          text: "Functions are not just mathematical expressions. They are tools for describing how the physical world behaves.",
        },
      ],
    },
  ],
  workedExamples: [
    {
      number: "01",
      title: "Evaluating a Linear Function",
      prompt: "Find $f(2)$ for the function below.",
      equation: "f(x) = 3x + 4",
      steps: [
        { text: "Start with the function rule:", tex: "f(x) = 3x + 4" },
        { text: "Substitute $x = 2$ everywhere $x$ appears:", tex: "f(2) = 3(2) + 4" },
        { text: "Multiply first, then add:", tex: "f(2) = 6 + 4 = 10" },
      ],
      answer: "$f(2) = 10$",
    },
    {
      number: "02",
      title: "Evaluating a Quadratic Function",
      prompt: "Find $f(3)$ for the function below.",
      equation: "f(x) = x^{2} - 2",
      steps: [
        { text: "Start with the function rule:", tex: "f(x) = x^{2} - 2" },
        { text: "Substitute $x = 3$ into the rule:", tex: "f(3) = 3^{2} - 2" },
        { text: "Square $3$ and subtract $2$:", tex: "f(3) = 9 - 2 = 7" },
      ],
      answer: "$f(3) = 7$",
    },
    {
      number: "03",
      title: "Solving for the Input Value",
      prompt: "Find the value of $x$ when $f(x) = 9$.",
      equation: "f(x) = 2x + 1",
      steps: [
        { text: "Replace $f(x)$ with $9$:", tex: "2x + 1 = 9" },
        { text: "Subtract $1$ from both sides:", tex: "2x = 9 - 1 = 8" },
        { text: "Divide both sides by $2$ to isolate $x$:", tex: "x = \\dfrac{8}{2} = 4" },
        { text: "Quick check: $f(4) = 2(4) + 1 = 9$." },
      ],
      answer: "$x = 4$",
    },
  ],
  misconceptions: [
    {
      title: "$f(x)$ does not mean $f$ multiplied by $x$.",
      explanation:
        "The parentheses indicate the input passed into the rule $f$, not multiplication.",
    },
    {
      title: "A function must give exactly one output for each allowed input.",
      explanation:
        "Two different inputs can share the same output (for example, $f(-2) = 4$ and $f(2) = 4$ for $x^{2}$), but a single input can never return two different outputs.",
    },
    {
      title: "The graph of a function is not always a straight line.",
      explanation:
        "Only linear functions draw straight lines. Quadratic, cubic, exponential, and wave functions all create curves.",
    },
    {
      title: "Domain and range are different concepts.",
      explanation:
        "The domain describes allowed input values ($x$), while the range describes possible output values ($f(x)$).",
    },
    {
      title: "A function is more than just an equation.",
      explanation:
        "The same relationship can be represented as an equation, a table of values, a graph, or a verbal rule.",
    },
  ],
  quiz: [
    {
      id: "q1",
      question: "What does a mathematical function describe?",
      options: [
        { key: "A", text: "A connection between input and output values" },
        { key: "B", text: "Only multiplication" },
        { key: "C", text: "Only straight lines" },
        { key: "D", text: "A random collection of numbers" },
      ],
      correctKey: "A",
      explanation:
        "A function is a rule linking each allowed input value to exactly one output value. It can involve any operations and produce curves as well as straight lines.",
    },
    {
      id: "q2",
      question: "If f(x) = 2x + 3, what is f(4)?",
      options: [
        { key: "A", text: "7" },
        { key: "B", text: "8" },
        { key: "C", text: "11" },
        { key: "D", text: "12" },
      ],
      correctKey: "C",
      explanation: "Substitute x = 4 into the rule: f(4) = 2(4) + 3 = 8 + 3 = 11.",
    },
    {
      id: "q3",
      question: "In y = 5x, which variable is dependent?",
      options: [
        { key: "A", text: "x" },
        { key: "B", text: "y" },
        { key: "C", text: "Both" },
        { key: "D", text: "Neither" },
      ],
      correctKey: "B",
      explanation:
        "Because the value of y is calculated from the value you choose for x, y is the dependent variable and x is the independent variable.",
    },
    {
      id: "q4",
      question: "What is the range of f(x) = x² when the domain is all real numbers?",
      options: [
        { key: "A", text: "All real numbers" },
        { key: "B", text: "Only negative numbers" },
        { key: "C", text: "All non-negative real numbers" },
        { key: "D", text: "Only positive integers" },
      ],
      correctKey: "C",
      explanation:
        "Squaring any real number gives either 0 or a positive number, so the output is never negative: the range is [0, ∞).",
    },
    {
      id: "q5",
      question: "Which expression represents a wavefunction depending on position?",
      options: [
        { key: "A", text: "ψ(x)" },
        { key: "B", text: "2 + 2" },
        { key: "C", text: "x = 0" },
        { key: "D", text: "5 × 4" },
      ],
      correctKey: "A",
      explanation:
        "ψ(x) uses function notation to show that the wavefunction ψ depends on the position variable x.",
    },
  ],
  takeaways: [
    "A function connects input values to output values.",
    "Function notation describes a mathematical rule.",
    "Independent variables are inputs.",
    "Dependent variables are outputs.",
    "Domain describes allowed inputs.",
    "Range describes possible outputs.",
    "Functions can be represented through equations, tables, and graphs.",
    "Functions are essential tools in physics and quantum chemistry.",
  ],
  furtherLearning: [
    {
      moduleLabel: "Module 1 · Lesson 2",
      title: "Differentiation and Integration",
      description:
        "See how calculus measures the rate of change and accumulated area of mathematical functions.",
    },
    {
      moduleLabel: "Module 2 · Lesson 8",
      title: "Wavefunctions and Their Physical Meaning",
      description: "Meet ψ(x) as the central mathematical function describing quantum states.",
    },
    {
      moduleLabel: "Module 2 · Lesson 9",
      title: "Probability Density",
      description:
        "Learn why squaring a wavefunction connects functions to measurable electron probabilities.",
    },
    {
      moduleLabel: "Module 4 · Lesson 5",
      title: "Formation of Bonding Orbitals",
      description:
        "Discover how adding atomic orbital functions produces molecular bonding orbitals.",
    },
  ],
  references: [
    {
      source: "OpenStax · Precalculus 2e",
      title: "Section 1.1 — Functions and Function Notation",
      description:
        "Free, peer-reviewed textbook chapter covering function definitions, notation, evaluation, and domain and range.",
      url: "https://openstax.org/books/precalculus-2e/pages/1-1-functions-and-function-notation",
    },
    {
      source: "Khan Academy · Algebra 1",
      title: "Functions Unit — Evaluating, Domain & Range, and Graphs",
      description:
        "Interactive video explanations and practice problems on reading function notation, graphs, and inputs/outputs.",
      url: "https://www.khanacademy.org/math/algebra/x2f8bb11595b61c86:functions",
    },
    {
      source: "MIT OpenCourseWare · 18.01SC",
      title: "Single Variable Calculus",
      description:
        "Open-access MIT independent study course building directly from functions and graphs into differentiation and integration.",
      url: "https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/",
    },
  ],
  previous: {
    label: "Previous",
    title: "Module 1 Overview",
    to: "/modules/$moduleId",
    params: { moduleId: "mathematical-foundations" },
  },
  next: {
    label: "Next",
    title: "Lesson 2 — Differentiation and Integration",
    upcoming: true,
  },
};

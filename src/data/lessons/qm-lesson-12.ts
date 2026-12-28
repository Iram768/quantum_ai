import type { LessonData } from "./types";

export const QM_LESSON_12: LessonData = {
  id: "02-12",
  eyebrow: "MODULE 02 · LESSON 12",
  title: "Operators and Observables",
  introParagraphs: [
    "Suppose you know a particle's wavefunction ψ(x). How do you extract physical quantities like position, momentum, or energy from it? In quantum mechanics, every measurable quantity—called an observable—is represented by a mathematical operator.",
    "An operator is simply an instruction that transforms one function into another. Understanding how position, momentum, and Hamiltonian operators work reveals the deep mathematical structure behind quantum mechanics and the uncertainty principle.",
  ],
  readingTime: "25–30 minutes",
  level: "Intermediate",
  prerequisite: "Lesson 11 — Time-Dependent and Time-Independent Schrödinger Equations",
  moduleTitle: "Introduction to Quantum Mechanics",
  moduleSlug: "quantum-mechanics",
  lessonListHref: "/modules/quantum-mechanics#explore-lessons",
  lessonListLabel: "Return to Module 2 Lesson List",
  objectives: [
    "Define a quantum mechanical operator and give everyday mathematical examples (like d/dx).",
    "Write the standard 1D operators for position x̂, momentum p̂ₓ, kinetic energy T̂, and total energy Ĥ.",
    "Explain why operators in quantum mechanics must be linear and Hermitian.",
    "Understand the commutator [Â, B̂] = ÂB̂ − B̂Â and why order of operations matters.",
    "Connect non-commuting operators ([x̂, p̂ₓ] = iℏ) to the uncertainty principle.",
  ],
  sections: [
    {
      id: "what-is-operator",
      number: "01",
      title: "What Is an Operator?",
      blocks: [
        {
          kind: "paragraph",
          text: "An **operator** (written with a hat, such as $\\hat{A}$) is a rule that takes a function $f(x)$ and produces a new function $g(x) = \\hat{A}f(x)$. For example, the differentiation operator $\\hat{D} = \\frac{d}{dx}$ acts on $x^3$ to produce $3x^2$.",
        },
        {
          kind: "paragraph",
          text: "In quantum mechanics, **every physical observable corresponds to a linear, Hermitian operator**. *Linear* means $\\hat{A}(c_1\\psi_1 + c_2\\psi_2) = c_1\\hat{A}\\psi_1 + c_2\\hat{A}\\psi_2$ (preserving superposition). *Hermitian* guarantees that measured outcomes (eigenvalues) are always **real numbers**.",
        },
      ],
    },
    {
      id: "key-quantum-operators",
      number: "02",
      title: "The Core Observables and Their Operators (1D)",
      blocks: [
        {
          kind: "notation",
          items: [
            {
              symbol: "\\hat{x} = x\\cdot",
              meaning: "**Position operator:** multiply the wavefunction by $x$.",
            },
            {
              symbol: "\\hat{p}_x = -i\\hbar\\frac{d}{dx}",
              meaning:
                "**Momentum operator:** differentiate with respect to $x$ and multiply by $-i\\hbar$.",
            },
            {
              symbol:
                "\\hat{T} = \\frac{\\hat{p}_x^2}{2m} = -\\frac{\\hbar^2}{2m}\\frac{d^2}{dx^2}",
              meaning: "**Kinetic energy operator:** apply $\\hat{p}_x$ twice and divide by $2m$.",
            },
            {
              symbol:
                "\\hat{H} = \\hat{T} + \\hat{V} = -\\frac{\\hbar^2}{2m}\\frac{d^2}{dx^2} + V(x)",
              meaning: "**Hamiltonian (total energy) operator.**",
            },
          ],
        },
        {
          kind: "interactive",
          widget: "operator-lab",
        },
      ],
    },
    {
      id: "order-matters-commutators",
      number: "03",
      title: "Order Matters: Commutators and Compatibility",
      blocks: [
        {
          kind: "paragraph",
          text: "With ordinary numbers, $3 \\times 5 = 5 \\times 3$. With operators, **the order of application can change the result**! We measure whether two operators commute using the **commutator**:",
        },
        {
          kind: "equation",
          tex: "[\\hat{A}, \\hat{B}] = \\hat{A}\\hat{B} - \\hat{B}\\hat{A}",
        },
        {
          kind: "paragraph",
          text: "Applying $\\hat{x}$ and $\\hat{p}_x$ to any smooth test function $f(x)$ via the product rule shows $[\\hat{x}, \\hat{p}_x]f(x) = i\\hbar f(x)$, so $[\\hat{x}, \\hat{p}_x] = i\\hbar \\ne 0$. Whenever two operators **do not commute**, their observables **cannot** be simultaneously sharp—this is the algebraic origin of Heisenberg's uncertainty principle!",
        },
        {
          kind: "interactive",
          widget: "eigenstate-lab",
        },
      ],
    },
  ],
  workedExamples: [
    {
      number: "01",
      title: "Applying p̂ₓ to a Plane Wave",
      prompt: "Apply $\\hat{p}_x = -i\\hbar\\frac{d}{dx}$ to $\\psi(x) = e^{ikx}$.",
      equation: "\\hat{p}_x e^{ikx} = -i\\hbar \\dfrac{d}{dx} e^{ikx}",
      steps: [
        { text: "Differentiate: $\\frac{d}{dx}e^{ikx} = ik\\,e^{ikx}$." },
        {
          text: "Multiply by $-i\\hbar$: $(-i\\hbar)(ik\\,e^{ikx}) = -i^2 \\hbar k\\,e^{ikx} = \\hbar k\\,e^{ikx}$ (since $-i^2 = +1$).",
        },
      ],
      answer: "$\\hat{p}_x e^{ikx} = (\\hbar k) e^{ikx}$",
    },
    {
      number: "02",
      title: "Deriving the Kinetic Energy Operator from p̂ₓ",
      prompt:
        "Show that $\\hat{T} = \\hat{p}_x^2 / (2m)$ equals $-\\frac{\\hbar^2}{2m}\\frac{d^2}{dx^2}$.",
      equation: "\\hat{T} = \\dfrac{\\hat{p}_x^2}{2m}",
      steps: [
        {
          text: "Apply $\\hat{p}_x$ twice: $\\hat{p}_x^2 f = (-i\\hbar\\frac{d}{dx})(-i\\hbar\\frac{d}{dx}f) = (-i)^2 \\hbar^2 \\frac{d^2 f}{dx^2} = -\\hbar^2 \\frac{d^2 f}{dx^2}$.",
        },
        { text: "Divide by $2m$: $\\hat{T} = -\\frac{\\hbar^2}{2m}\\frac{d^2}{dx^2}$." },
      ],
      answer: "$\\hat{T} = -\\dfrac{\\hbar^2}{2m}\\dfrac{d^2}{dx^2}$",
    },
    {
      number: "03",
      title: "Computing [x̂, p̂ₓ] f(x)",
      prompt: "Evaluate $(\\hat{x}\\hat{p}_x - \\hat{p}_x\\hat{x})f(x)$.",
      equation: "[\\hat{x}, \\hat{p}_x]f(x) = (\\hat{x}\\hat{p}_x - \\hat{p}_x\\hat{x})f(x)",
      steps: [
        { text: "$\\hat{x}\\hat{p}_x f(x) = x(-i\\hbar f'(x)) = -i\\hbar x f'(x)$." },
        {
          text: "$\\hat{p}_x\\hat{x} f(x) = -i\\hbar \\frac{d}{dx}[x f(x)] = -i\\hbar [f(x) + x f'(x)]$ (product rule).",
        },
        { text: "Subtract: $(-i\\hbar x f') - (-i\\hbar f - i\\hbar x f') = i\\hbar f(x)$." },
      ],
      answer: "$[\\hat{x}, \\hat{p}_x] = i\\hbar$",
    },
  ],
  misconceptions: [
    {
      title: "An operator is just a variable or constant multiplying ψ.",
      explanation:
        "Operators like p̂ₓ = −iℏ d/dx are instructions (differentiate, multiply, etc.) that act on whatever function sits to their right.",
    },
    {
      title: "You can freely swap x̂p̂ₓ and p̂ₓx̂ just like xp = px.",
      explanation:
        "Because p̂ₓ differentiates x via the product rule, x̂p̂ₓ ≠ p̂ₓx̂. Their difference is iℏ.",
    },
    {
      title: "The i in p̂ₓ = −iℏ d/dx means momentum measurements are imaginary numbers.",
      explanation:
        "The factor −i is precisely what makes p̂ₓ Hermitian, guaranteeing that all measured momentum eigenvalues are purely real.",
    },
  ],
  quiz: [
    {
      id: "q1",
      question: "What is an 'observable' in quantum mechanics?",
      options: [
        { key: "A", text: "Any imaginary number" },
        {
          key: "B",
          text: "A physical quantity that can be measured, represented by a Hermitian operator",
        },
        { key: "C", text: "Only the position of the nucleus" },
        { key: "D", text: "A classical trajectory" },
      ],
      correctKey: "B",
      explanation:
        "Measurable physical quantities (energy, position, momentum, angular momentum) are observables represented by Hermitian operators.",
    },
    {
      id: "q2",
      question: "Which expression is the 1D quantum momentum operator p̂ₓ?",
      options: [
        { key: "A", text: "x·" },
        { key: "B", text: "−iℏ d/dx" },
        { key: "C", text: "d²/dx²" },
        { key: "D", text: "m d/dt" },
      ],
      correctKey: "B",
      explanation: "In position space, p̂ₓ = −iℏ d/dx.",
    },
    {
      id: "q3",
      question: "Why must quantum operators for observables be Hermitian?",
      options: [
        {
          key: "A",
          text: "So their eigenvalues (possible measurement results) are guaranteed to be real numbers",
        },
        { key: "B", text: "So wavefunctions vanish everywhere" },
        { key: "C", text: "So h = 0" },
        { key: "D", text: "To make commutators zero" },
      ],
      correctKey: "A",
      explanation:
        "Hermitian operators always have real eigenvalues and orthogonal eigenfunctions.",
    },
    {
      id: "q4",
      question: "What is the commutator [Â, B̂] defined as?",
      options: [
        { key: "A", text: "Â + B̂" },
        { key: "B", text: "ÂB̂ − B̂Â" },
        { key: "C", text: "Â / B̂" },
        { key: "D", text: "Â² − B̂²" },
      ],
      correctKey: "B",
      explanation: "The commutator tests whether order matters: [Â, B̂] = ÂB̂ − B̂Â.",
    },
    {
      id: "q5",
      question: "What does [x̂, p̂ₓ] = iℏ ≠ 0 tell us physically?",
      options: [
        { key: "A", text: "Position and momentum can always be known exactly together" },
        {
          key: "B",
          text: "Position and momentum are incompatible observables subject to the uncertainty principle",
        },
        { key: "C", text: "Momentum is always zero" },
        { key: "D", text: "Position is imaginary" },
      ],
      correctKey: "B",
      explanation:
        "Non-commuting operators cannot share a complete set of simultaneous eigenstates, yielding an uncertainty relation.",
    },
    {
      id: "q6",
      question: "What is T̂ when expressed using p̂ₓ?",
      options: [
        { key: "A", text: "p̂ₓ / 2m" },
        { key: "B", text: "p̂ₓ² / (2m)" },
        { key: "C", text: "2m p̂ₓ" },
        { key: "D", text: "x̂ p̂ₓ" },
      ],
      correctKey: "B",
      explanation: "Just like K = p²/(2m) classically, T̂ = p̂ₓ²/(2m) = −(ℏ²/2m) d²/dx².",
    },
    {
      id: "q7",
      question: "What is the result of applying p̂ₓ = −iℏ d/dx to ψ(x) = e^(i 5x)?",
      options: [
        { key: "A", text: "5ℏ e^(i 5x)" },
        { key: "B", text: "−5iℏ e^(i 5x)" },
        { key: "C", text: "−5ℏ e^(i 5x)" },
        { key: "D", text: "0" },
      ],
      correctKey: "A",
      explanation: "(−iℏ)(i·5 e^(i5x)) = −i²·5ℏ e^(i5x) = +5ℏ e^(i5x).",
    },
    {
      id: "q8",
      question: "Why must quantum operators representing physical observables be linear?",
      options: [
        { key: "A", text: "So every graph is a straight line" },
        {
          key: "B",
          text: "So they preserve the superposition principle: Â(c₁ψ₁ + c₂ψ₂) = c₁Âψ₁ + c₂Âψ₂",
        },
        { key: "C", text: "So they always commute with x̂" },
        { key: "D", text: "So eigenvalues are zero" },
      ],
      correctKey: "B",
      explanation:
        "Linearity ensures operators act consistently across superpositions of quantum states.",
    },
  ],
  practiceProblems: [
    {
      number: "01",
      title: "Applying Position and Momentum Operators",
      prompt:
        "Apply $\\hat{x}$ and $\\hat{p}_x = -i\\hbar\\frac{d}{dx}$ separately to $\\psi(x) = x^3$.",
      solution:
        "$\\hat{x}(x^3) = x \\cdot x^3 = x^4$. $\\hat{p}_x(x^3) = -i\\hbar(3x^2) = -3i\\hbar x^2$.",
      answer: "$\\hat{x}\\psi = x^4$; $\\hat{p}_x\\psi = -3i\\hbar x^2$.",
    },
    {
      number: "02",
      title: "Testing Linearity of an Operator",
      prompt:
        "Show why $\\hat{A}\\psi = \\frac{d\\psi}{dx}$ is linear, whereas $\\hat{B}\\psi = \\psi^2$ is nonlinear.",
      solution:
        "$\\frac{d}{dx}(c_1\\psi_1 + c_2\\psi_2) = c_1\\psi_1' + c_2\\psi_2'$ (linear). $(c_1\\psi_1 + c_2\\psi_2)^2 = c_1^2\\psi_1^2 + 2c_1c_2\\psi_1\\psi_2 + c_2^2\\psi_2^2 \\ne c_1\\psi_1^2 + c_2\\psi_2^2$ (nonlinear).",
      answer: "$d/dx$ obeys superposition; squaring does not.",
    },
    {
      number: "03",
      title: "Commutator of Position and Kinetic Energy",
      prompt:
        "Since $[\\hat{x}, \\hat{p}_x] = i\\hbar \\ne 0$, can a particle ever simultaneously have an exact position and an exact kinetic energy?",
      solution:
        "Because $\\hat{T} = \\hat{p}_x^2/(2m)$ fails to commute with $\\hat{x}$ ($[\\hat{x}, \\hat{p}_x^2] = 2i\\hbar\\hat{p}_x \\ne 0$), position and kinetic energy are incompatible observables.",
      answer: "No—$[\\hat{x}, \\hat{T}] \\ne 0$.",
    },
  ],
  takeaways: [
    "Every measurable observable corresponds to a linear, Hermitian operator.",
    "Key 1D operators: x̂ = x, p̂ₓ = −iℏ d/dx, and Ĥ = −(ℏ²/2m) d²/dx² + V(x).",
    "Order of operators matters: [x̂, p̂ₓ] = iℏ ≠ 0.",
    "Non-commuting operators cannot simultaneously have sharp values, explaining Heisenberg uncertainty algebraically.",
  ],
  furtherLearning: [
    {
      moduleLabel: "Module 2 · Lesson 13",
      title: "Eigenvalues and Eigenfunctions",
      description: "See what happens when an operator acts on its special eigenstates.",
      href: "/modules/quantum-mechanics/eigenvalues-eigenfunctions",
    },
    {
      moduleLabel: "Module 2 · Lesson 14",
      title: "Normalization and Expectation Values",
      description: "Use operators to compute average measurement outcomes ⟨A⟩.",
      href: "/modules/quantum-mechanics/normalization-expectation-values",
    },
  ],
  references: [
    {
      source: "MIT OpenCourseWare · 8.04",
      title: "Quantum Physics I",
      description: "Linear Hermitian operators, observables, and commutators.",
      url: "https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/",
    },
    {
      source: "MIT OpenCourseWare · 5.61",
      title: "Physical Chemistry",
      description: "Quantum operators and postulates of quantum mechanics.",
      url: "https://ocw.mit.edu/courses/5-61-physical-chemistry-fall-2017/",
    },
  ],
  previous: {
    label: "Previous",
    title: "Lesson 11 — Time-Dependent and Time-Independent Schrödinger Equations",
    to: "/modules/quantum-mechanics/time-dependent-time-independent-schrodinger-equations",
  },
  next: {
    label: "Next",
    title: "Lesson 13 — Eigenvalues and Eigenfunctions",
    to: "/modules/quantum-mechanics/eigenvalues-eigenfunctions",
  },
};

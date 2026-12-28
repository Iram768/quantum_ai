import type { LessonData } from "./types";

export const QM_LESSON_13: LessonData = {
  id: "02-13",
  eyebrow: "MODULE 02 · LESSON 13",
  title: "Eigenvalues and Eigenfunctions",
  introParagraphs: [
    "In Module 1, you met matrix eigenvectors—special vectors that only get stretched by a number λ when multiplied by a matrix A. In quantum mechanics, the exact same idea applies to functions and differential operators!",
    "When an operator Â acts on a special function ψ and returns a constant multiple aψ, we have found an eigenfunction and its eigenvalue. Understanding eigenvalue equations explains what happens when we measure an observable in the laboratory.",
  ],
  readingTime: "25–30 minutes",
  level: "Intermediate",
  prerequisite: "Lesson 12 — Operators and Observables (and Module 1 Lesson 6)",
  moduleTitle: "Introduction to Quantum Mechanics",
  moduleSlug: "quantum-mechanics",
  lessonListHref: "/modules/quantum-mechanics#explore-lessons",
  lessonListLabel: "Return to Module 2 Lesson List",
  objectives: [
    "Write and interpret the operator eigenvalue equation Âψ = aψ.",
    "Verify whether a candidate function is an eigenfunction of a given operator and find its eigenvalue.",
    "Recognize Ĥψ = Eψ as an energy eigenvalue equation.",
    "Understand the measurement postulate: a measurement yields an eigenvalue of the operator.",
    "Understand orthogonality of eigenfunctions belonging to distinct eigenvalues.",
  ],
  sections: [
    {
      id: "eigenvalue-equation",
      number: "01",
      title: "The Operator Eigenvalue Equation",
      blocks: [
        {
          kind: "paragraph",
          text: "Most functions change shape completely when differentiated. For example, $\\frac{d}{dx}(x^2) = 2x$ turns a parabola into a straight line. Yet $e^{3x}$ stays the same shape: $\\frac{d}{dx}(e^{3x}) = 3e^{3x}$! Whenever an operator $\\hat{A}$ simply multiplies a nonzero function $\\psi$ by a scalar constant $a$, we write:",
        },
        {
          kind: "equation",
          tex: "\\hat{A}\\psi = a\\psi",
          caption:
            "Here $\\psi$ is an **eigenfunction** of $\\hat{A}$, and the constant $a$ is its **eigenvalue**.",
        },
        {
          kind: "paragraph",
          text: "Immediately, you can recognize the time-independent Schrödinger equation $\\hat{H}\\psi_n = E_n\\psi_n$ as an **eigenvalue equation** for the Hamiltonian operator $\\hat{H}$: atomic and molecular orbitals $\\psi_n$ are eigenfunctions, and their orbital energies $E_n$ are eigenvalues!",
        },
      ],
    },
    {
      id: "measurement-postulate",
      number: "02",
      title: "What Eigenvalues Mean in Experiments",
      blocks: [
        {
          kind: "paragraph",
          text: "One of the core postulates of quantum mechanics states: **the only possible result of measuring an observable $A$ is one of the eigenvalues $a_n$ of its operator $\\hat{A}$**.",
        },
        {
          kind: "list",
          ordered: false,
          items: [
            "If the system is already in an eigenstate $\\psi_n$, every measurement of $A$ yields $a_n$ with **100% certainty** (zero spread).",
            "If the system is in a **superposition** $\\psi = c_1\\psi_1 + c_2\\psi_2$, measuring $A$ yields $a_1$ with probability $|c_1|^2$ or $a_2$ with probability $|c_2|^2$—never an average $(a_1 + a_2)/2$ in a single shot!",
          ],
        },
        {
          kind: "interactive",
          widget: "eigenstate-lab",
        },
      ],
    },
    {
      id: "orthogonality",
      number: "03",
      title: "Orthogonality of Distinct Eigenfunctions",
      blocks: [
        {
          kind: "paragraph",
          text: "Just as eigenvectors of a symmetric matrix with different eigenvalues are perpendicular ($\\mathbf{v}_1 \\cdot \\mathbf{v}_2 = 0$), eigenfunctions $\\psi_m$ and $\\psi_n$ of a Hermitian operator with distinct eigenvalues ($a_m \\ne a_n$) are **orthogonal**:",
        },
        {
          kind: "equation",
          tex: "\\int_{-\\infty}^{\\infty} \\psi_m^*(x)\\psi_n(x)\\,dx = 0 \\qquad (m \\ne n)",
        },
        {
          kind: "paragraph",
          text: "Combined with normalization ($\\int |\\psi_n|^2\\,dx = 1$), this **orthonormality** property is the mathematical backbone of molecular orbital theory and quantum chemistry.",
        },
        {
          kind: "interactive",
          widget: "operator-lab",
        },
      ],
    },
  ],
  workedExamples: [
    {
      number: "01",
      title: "Testing an Eigenfunction of d²/dx²",
      prompt:
        "Is $\\psi(x) = \\sin(4x)$ an eigenfunction of $\\hat{A} = d^2/dx^2$? If so, find its eigenvalue.",
      equation: "\\dfrac{d^2}{dx^2}\\sin(4x) = a\\sin(4x)",
      steps: [
        { text: "First derivative: $\\frac{d}{dx}\\sin(4x) = 4\\cos(4x)$." },
        { text: "Second derivative: $\\frac{d^2}{dx^2}\\sin(4x) = -16\\sin(4x) = (-16)\\psi(x)$." },
      ],
      answer: "Yes, eigenvalue $a = -16$.",
    },
    {
      number: "02",
      title: "A Non-Eigenfunction Example",
      prompt:
        "Show that $\\psi(x) = x^2$ is not an eigenfunction of $\\hat{p}_x = -i\\hbar\\frac{d}{dx}$.",
      equation: "\\hat{p}_x (x^2) = -i\\hbar \\dfrac{d}{dx}(x^2)",
      steps: [
        { text: "Apply $\\hat{p}_x$: $-i\\hbar \\frac{d}{dx}(x^2) = -2i\\hbar x$." },
        {
          text: "Rewriting as $(-2i\\hbar / x) \\cdot x^2$ leaves a factor depending on $x$, not a constant.",
        },
      ],
      answer: "Not an eigenfunction of $\\hat{p}_x$.",
    },
    {
      number: "03",
      title: "Eigenvalue of p̂ₓ vs. T̂ for sin(kx)",
      prompt:
        "Is $\\sin(kx)$ an eigenfunction of $\\hat{p}_x$? Is it an eigenfunction of $\\hat{T} = -\\frac{\\hbar^2}{2m}\\frac{d^2}{dx^2}$?",
      equation: "\\hat{T}\\sin(kx) = -\\dfrac{\\hbar^2}{2m}\\dfrac{d^2}{dx^2}\\sin(kx)",
      steps: [
        {
          text: "For $\\hat{p}_x$: $-i\\hbar \\frac{d}{dx}\\sin(kx) = -i\\hbar k\\cos(kx)$, which changes $\\sin$ to $\\cos$ → not an eigenfunction.",
        },
        {
          text: "For $\\hat{T}$: $-\\frac{\\hbar^2}{2m}\\frac{d^2}{dx^2}\\sin(kx) = \\frac{\\hbar^2 k^2}{2m}\\sin(kx)$ → yes, eigenvalue $\\frac{\\hbar^2 k^2}{2m}$.",
        },
      ],
      answer:
        "No for $\\hat{p}_x$; Yes for $\\hat{T}$ (a standing wave mixes $+k$ and $-k$ momenta).",
    },
  ],
  misconceptions: [
    {
      title: "Any function that can be differentiated is an eigenfunction.",
      explanation:
        "An eigenfunction must return a constant multiple of itself—not a different function of x.",
    },
    {
      title:
        "A measurement on a superposition c₁ψ₁ + c₂ψ₂ returns the weighted average in one single experiment.",
      explanation:
        "Every individual measurement returns one exact eigenvalue (E₁ or E₂). Only the average over many repeated identical measurements equals the expectation value.",
    },
    {
      title: "If ψ is an eigenfunction of Ĥ, it must also be an eigenfunction of x̂ and p̂ₓ.",
      explanation:
        "Because x̂ and p̂ₓ do not commute with each other (or generally with Ĥ), energy eigenstates are usually not position or momentum eigenstates.",
    },
  ],
  quiz: [
    {
      id: "q1",
      question: "What defines an eigenfunction ψ and eigenvalue a of an operator Â?",
      options: [
        { key: "A", text: "Âψ = 0 always" },
        { key: "B", text: "Âψ = aψ where a is a scalar constant" },
        { key: "C", text: "Â + ψ = a" },
        { key: "D", text: "ψ = a / Â" },
      ],
      correctKey: "B",
      explanation:
        "Acting with Â on an eigenfunction reproduces the exact same function multiplied by a constant a.",
    },
    {
      id: "q2",
      question: "In the TISE Ĥψₙ = Eₙψₙ, what are Eₙ?",
      options: [
        { key: "A", text: "Probability densities" },
        { key: "B", text: "Energy eigenvalues of the Hamiltonian" },
        { key: "C", text: "Wavefunction nodes" },
        { key: "D", text: "Momentum operators" },
      ],
      correctKey: "B",
      explanation: "Eₙ are the eigenvalues of Ĥ—the allowed energies of the stationary states.",
    },
    {
      id: "q3",
      question: "Which function is an eigenfunction of Â = d/dx?",
      options: [
        { key: "A", text: "x²" },
        { key: "B", text: "sin(x)" },
        { key: "C", text: "e^(5x)" },
        { key: "D", text: "ln(x)" },
      ],
      correctKey: "C",
      explanation: "d/dx (e^(5x)) = 5e^(5x), returning a constant (5) times e^(5x).",
    },
    {
      id: "q4",
      question:
        "If a system is in an eigenstate ψ₂ of Ĥ with energy E₂, what happens if you measure its energy?",
      options: [
        { key: "A", text: "You get E₂ every single time (100% probability)" },
        { key: "B", text: "You get a random energy between E₁ and E₃" },
        { key: "C", text: "You get 0" },
        { key: "D", text: "You get an imaginary number" },
      ],
      correctKey: "A",
      explanation:
        "In an eigenstate of an observable, measuring that observable yields its eigenvalue with certainty.",
    },
    {
      id: "q5",
      question: "What does it mean that two eigenfunctions ψ₁ and ψ₂ (E₁ ≠ E₂) are orthogonal?",
      options: [
        { key: "A", text: "They are identical" },
        { key: "B", text: "∫ ψ₁*(x)ψ₂(x) dx = 0" },
        { key: "C", text: "They have the same energy" },
        { key: "D", text: "Their sum is zero" },
      ],
      correctKey: "B",
      explanation: "Orthogonality means the overlap integral ∫ ψ₁*ψ₂ dx vanishes.",
    },
    {
      id: "q6",
      question: "Is cos(3x) an eigenfunction of T̂ = −(ℏ²/2m) d²/dx²?",
      options: [
        { key: "A", text: "No, because cos becomes sin" },
        { key: "B", text: "Yes, with eigenvalue 9ℏ²/(2m)" },
        { key: "C", text: "Yes, with eigenvalue 3" },
        { key: "D", text: "Only if x = 0" },
      ],
      correctKey: "B",
      explanation:
        "Differentiating cos(3x) twice gives −9 cos(3x), so T̂ cos(3x) = (9ℏ²/2m) cos(3x).",
    },
    {
      id: "q7",
      question:
        "What is the momentum eigenvalue of the plane wave ψ(x) = e^(ikx) under p̂ₓ = −iℏ d/dx?",
      options: [
        { key: "A", text: "k" },
        { key: "B", text: "ℏk" },
        { key: "C", text: "−iℏk" },
        { key: "D", text: "ℏk² / (2m)" },
      ],
      correctKey: "B",
      explanation: "p̂ₓ e^(ikx) = (−iℏ)(ik) e^(ikx) = +ℏk e^(ikx).",
    },
    {
      id: "q8",
      question:
        "If a system is in a superposition ψ = (1/√2)ψ₁ + (1/√2)ψ₂ of energy eigenstates E₁ and E₂, what can a single energy measurement return?",
      options: [
        { key: "A", text: "(E₁ + E₂)/2" },
        { key: "B", text: "Either E₁ (50% probability) or E₂ (50% probability)" },
        { key: "C", text: "E₁ − E₂" },
        { key: "D", text: "0" },
      ],
      correctKey: "B",
      explanation:
        "A single measurement always yields one of the eigenvalues (E₁ or E₂), never their arithmetic mean.",
    },
  ],
  practiceProblems: [
    {
      number: "01",
      title: "Testing a Gaussian Under the Harmonic Oscillator Hamiltonian",
      prompt:
        "Given $\\hat{H} = -\\frac{\\hbar^2}{2m}\\frac{d^2}{dx^2} + \\frac{1}{2}m\\omega^2 x^2$, verify that $\\psi_0(x) = e^{-m\\omega x^2 / (2\\hbar)}$ is an eigenfunction and find $E_0$.",
      solution:
        "Let $\\alpha = m\\omega/(2\\hbar)$. Then $\\psi_0' = -2\\alpha x\\psi_0$ and $\\psi_0'' = (-2\\alpha + 4\\alpha^2 x^2)\\psi_0$. Multiplying by $-\\frac{\\hbar^2}{2m}$ gives $(\\frac{1}{2}\\hbar\\omega - \\frac{1}{2}m\\omega^2 x^2)\\psi_0$. Adding $V\\psi_0 = +\\frac{1}{2}m\\omega^2 x^2\\psi_0$ cancels $x^2$ and leaves $\\frac{1}{2}\\hbar\\omega\\,\\psi_0$.",
      answer: "Yes, eigenvalue $E_0 = \\frac{1}{2}\\hbar\\omega$.",
    },
    {
      number: "02",
      title: "Checking Orthogonality on [0, L]",
      prompt:
        "Explain why $\\psi_1(x) = \\sqrt{2/L}\\sin(\\pi x/L)$ and $\\psi_2(x) = \\sqrt{2/L}\\sin(2\\pi x/L)$ satisfy $\\int_0^L \\psi_1(x)\\psi_2(x)\\,dx = 0$ by symmetry.",
      solution:
        "Relative to the box center $x = L/2$, $\\psi_1$ is **even** (symmetric) while $\\psi_2$ is **odd** (antisymmetric). Their product is odd around $L/2$, so the positive and negative halves cancel to zero.",
      answer: "Integral $= 0$ (even $\\times$ odd symmetry around $L/2$).",
    },
    {
      number: "03",
      title: "When Is a Function NOT an Eigenfunction?",
      prompt:
        "Determine whether $\\psi(x) = e^{2x} + e^{-2x}$ is an eigenfunction of $\\hat{A} = d/dx$ and whether it is an eigenfunction of $\\hat{B} = d^2/dx^2$.",
      solution:
        "Under $d/dx$: $2e^{2x} - 2e^{-2x}$ (not a constant multiple of $\\psi$ → No). Under $d^2/dx^2$: $4e^{2x} + 4e^{-2x} = 4\\psi$ (Yes, eigenvalue $4$).",
      answer: "No for $d/dx$; Yes for $d^2/dx^2$ (eigenvalue $4$).",
    },
  ],
  takeaways: [
    "An eigenvalue equation has the form Âψ = aψ with constant eigenvalue a.",
    "The TISE Ĥψ = Eψ is an eigenvalue equation whose eigenvalues are allowed energies.",
    "Single measurements always return an eigenvalue of the corresponding operator.",
    "Eigenfunctions of Hermitian operators with different eigenvalues are orthogonal.",
  ],
  furtherLearning: [
    {
      moduleLabel: "Module 2 · Lesson 14",
      title: "Normalization and Expectation Values",
      description: "Combine normalized eigenstates and operators to compute ensemble averages.",
      href: "/modules/quantum-mechanics/normalization-expectation-values",
    },
    {
      moduleLabel: "Module 1 · Lesson 6",
      title: "Eigenvalues and Eigenvectors",
      description: "Review the linear algebra foundation of eigenvalues.",
      href: "/modules/mathematical-foundations/eigenvalues-eigenvectors",
    },
  ],
  references: [
    {
      source: "MIT OpenCourseWare · 8.04",
      title: "Quantum Physics I",
      description: "Eigenfunctions, eigenvalues, and the measurement postulate.",
      url: "https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/",
    },
    {
      source: "MIT OpenCourseWare · 5.61",
      title: "Physical Chemistry",
      description: "Orthogonality and Hermitian eigenvalue problems.",
      url: "https://ocw.mit.edu/courses/5-61-physical-chemistry-fall-2017/",
    },
  ],
  previous: {
    label: "Previous",
    title: "Lesson 12 — Operators and Observables",
    to: "/modules/quantum-mechanics/operators-observables",
  },
  next: {
    label: "Next",
    title: "Lesson 14 — Normalization and Expectation Values",
    to: "/modules/quantum-mechanics/normalization-expectation-values",
  },
};

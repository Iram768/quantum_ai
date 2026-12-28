import type { LessonData } from "./types";

export const QM_LESSON_14: LessonData = {
  id: "02-14",
  eyebrow: "MODULE 02 · LESSON 14",
  title: "Normalization and Expectation Values",
  introParagraphs: [
    "In this final lesson of Module 2, we bring together wavefunctions, Born probabilities, and operators to answer two practical questions: how do we scale a wavefunction so total probability equals 100%, and how do we predict the average value of a measurement across many identically prepared quantum systems?",
    "Normalization and expectation values are the everyday computational tools used to extract bond lengths, dipole moments, and orbital energies from wavefunctions in quantum chemistry.",
  ],
  readingTime: "25–30 minutes",
  level: "Intermediate",
  prerequisite: "Lesson 13 — Eigenvalues and Eigenfunctions",
  moduleTitle: "Introduction to Quantum Mechanics",
  moduleSlug: "quantum-mechanics",
  lessonListHref: "/modules/quantum-mechanics#explore-lessons",
  lessonListLabel: "Return to Module 2 Lesson List",
  objectives: [
    "Explain why a wavefunction must be normalized so total probability equals 1.",
    "Calculate the normalization constant N for simple 1D wavefunctions.",
    "Write the expectation value integral ⟨A⟩ = ∫ ψ*(x) Â ψ(x) dx.",
    "Interpret expectation values as ensemble averages rather than single-measurement outcomes.",
    "Compute ⟨x⟩ and ⟨x²⟩ for symmetric wavefunctions.",
  ],
  sections: [
    {
      id: "normalization-condition",
      number: "01",
      title: "Normalization: Making Total Probability Equal 1",
      blocks: [
        {
          kind: "paragraph",
          text: "If a particle exists somewhere in space, the probability of finding it across *all* possible positions must be **1 (100%)**. Because the Schrödinger equation is linear, multiplying any solution $\\phi(x)$ by a constant $N$ still gives a valid solution. We choose $N$ so that $\\psi(x) = N\\phi(x)$ satisfies the **normalization condition**:",
        },
        {
          kind: "equation",
          tex: "\\int_{-\\infty}^{\\infty} |\\psi(x)|^2\\,dx = |N|^2 \\int_{-\\infty}^{\\infty} |\\phi(x)|^2\\,dx = 1 \\implies N = \\frac{1}{\\sqrt{\\int_{-\\infty}^{\\infty} |\\phi(x)|^2\\,dx}}",
          caption:
            "Normalization fixes the overall scale of $\\psi(x)$ so that $|\\psi(x)|^2$ integrates to $1$.",
        },
      ],
    },
    {
      id: "expectation-values",
      number: "02",
      title: "Expectation Values: Quantum Ensemble Averages",
      blocks: [
        {
          kind: "paragraph",
          text: "Even when a quantum system is *not* in an eigenstate of observable $\\hat{A}$ (so individual measurements fluctuate), we can still predict the exact **average** outcome over a large ensemble of identically prepared systems. This average is called the **expectation value** $\\langle A \\rangle$:",
        },
        {
          kind: "equation",
          tex: "\\langle A \\rangle = \\int_{-\\infty}^{\\infty} \\psi^*(x)\\,\\hat{A}\\,\\psi(x)\\,dx \\qquad (\\text{for normalized } \\psi)",
          caption:
            "Notice the 'sandwich' order: $\\psi^*(x)$ on the left, operator $\\hat{A}$ acting on $\\psi(x)$ on the right.",
        },
        {
          kind: "paragraph",
          text: "For position, $\\langle x \\rangle = \\int x |\\psi(x)|^2\\,dx$—just the familiar weighted average of $x$ weighted by probability density $|\\psi(x)|^2$! For momentum or energy, $\\hat{p}_x$ or $\\hat{H}$ must stay sandwiched *between* $\\psi^*$ and $\\psi$ because derivatives act to the right.",
        },
        {
          kind: "interactive",
          widget: "expectation-lab",
        },
      ],
    },
    {
      id: "spread-and-next-module",
      number: "03",
      title: "Standard Deviation and Ready for Atomic Orbitals",
      blocks: [
        {
          kind: "paragraph",
          text: "Using expectation values, we can even compute the quantum uncertainty (standard deviation) of any observable directly from $\\psi$: $\\Delta A = \\sqrt{\\langle A^2 \\rangle - \\langle A \\rangle^2}$.",
        },
        {
          kind: "interactive",
          widget: "wavefunction-prob",
        },
        {
          kind: "quote",
          text: "**Module 2 Complete — Onward to Atoms:** You now have the full toolkit of 1D quantum mechanics: wave-particle duality, uncertainty, quantization, wavefunctions, the Schrödinger equation, operators, eigenstates, and expectation values. In Module 3, we apply this machinery in 3D to solve the hydrogen atom and discover $s, p, d,$ and $f$ atomic orbitals!",
        },
      ],
    },
  ],
  workedExamples: [
    {
      number: "01",
      title: "Normalizing ϕ(x) = sin(πx / L) on [0, L]",
      prompt:
        "Find the normalization constant $N$ for $\\psi(x) = N\\sin(\\pi x / L)$ on $[0, L]$ (and $0$ outside).",
      equation: "N^2 \\int_0^L \\sin^2\\left(\\dfrac{\\pi x}{L}\\right)\\,dx = 1",
      steps: [
        { text: "Using $\\int_0^L \\sin^2(n\\pi x / L)\\,dx = L/2$, we obtain $N^2 (L/2) = 1$." },
        { text: "Solve for $N > 0$: $N = \\sqrt{2/L}$." },
      ],
      answer: "$\\psi(x) = \\sqrt{\\dfrac{2}{L}}\\sin\\left(\\dfrac{\\pi x}{L}\\right)$",
    },
    {
      number: "02",
      title: "Expectation Value ⟨x⟩ in a 1D Box",
      prompt:
        "Compute $\\langle x \\rangle$ for $\\psi_n(x) = \\sqrt{2/L}\\sin(n\\pi x/L)$ on $[0, L]$.",
      equation:
        "\\langle x \\rangle = \\dfrac{2}{L}\\int_0^L x \\sin^2\\left(\\dfrac{n\\pi x}{L}\\right)\\,dx",
      steps: [
        {
          text: "Because $|\\psi_n(x)|^2$ is perfectly symmetric around the box midpoint $x = L/2$, the average position is the center of the box.",
        },
      ],
      answer: "$\\langle x \\rangle = L / 2$",
    },
    {
      number: "03",
      title: "Expectation Value of Ĥ in an Eigenstate",
      prompt:
        "If $\\hat{H}\\psi_n = E_n\\psi_n$ and $\\psi_n$ is normalized, what is $\\langle H \\rangle$?",
      equation: "\\langle H \\rangle = \\int \\psi_n^*(x)\\hat{H}\\psi_n(x)\\,dx",
      steps: [
        {
          text: "Substitute $\\hat{H}\\psi_n = E_n\\psi_n$ and factor out constant $E_n$: $E_n \\int |\\psi_n(x)|^2\\,dx = E_n \\cdot 1 = E_n$.",
        },
      ],
      answer: "$\\langle H \\rangle = E_n$",
    },
  ],
  misconceptions: [
    {
      title: "If ⟨x⟩ = L/2, the particle is most likely to be found at x = L/2.",
      explanation:
        "For n = 2 in a box, ⟨x⟩ = L/2 by symmetry, yet |ψ₂(L/2)|² = 0! The average ⟨x⟩ does not have to be a probable point.",
    },
    {
      title:
        "You can compute ⟨pₓ⟩ as ∫ |ψ|² (−iℏ d/dx) dx without sandwiching p̂ₓ between ψ* and ψ.",
      explanation:
        "Differential operators must act specifically on ψ(x) before multiplying by ψ*(x): ∫ ψ*(x) p̂ₓ ψ(x) dx.",
    },
    {
      title: "Forgetting to normalize ψ before computing ⟨A⟩ still gives the right answer.",
      explanation:
        "If ψ is unnormalized, ∫ ψ*Âψ dx is scaled by ∫ |ψ|² dx. You must either normalize first or divide by ∫ |ψ|² dx.",
    },
  ],
  quiz: [
    {
      id: "q1",
      question: "What does normalizing a wavefunction ψ(x) ensure?",
      options: [
        { key: "A", text: "The total probability of finding the particle anywhere in space is 1" },
        { key: "B", text: "The particle's energy is zero" },
        { key: "C", text: "ψ(x) = 1 everywhere" },
        { key: "D", text: "The wavefunction has no nodes" },
      ],
      correctKey: "A",
      explanation: "Normalization enforces ∫ |ψ(x)|² dx = 1.",
    },
    {
      id: "q2",
      question:
        "For a normalized 1D wavefunction ψ(x), what is the formula for the expectation value ⟨A⟩?",
      options: [
        { key: "A", text: "∫ Â dx" },
        { key: "B", text: "∫ ψ*(x) Â ψ(x) dx" },
        { key: "C", text: "∫ |Âψ(x)|² dx" },
        { key: "D", text: "ψ(0) Â ψ(0)" },
      ],
      correctKey: "B",
      explanation: "The expectation value is the sandwich integral ⟨A⟩ = ∫ ψ*(x) Â ψ(x) dx.",
    },
    {
      id: "q3",
      question: "What is the expectation value ⟨x⟩ for the n = 2 state of a 1D box on [0, L]?",
      options: [
        { key: "A", text: "0" },
        { key: "B", text: "L/4" },
        { key: "C", text: "L/2" },
        { key: "D", text: "L" },
      ],
      correctKey: "C",
      explanation:
        "Even though |ψ₂(L/2)|² = 0, the symmetric peaks at L/4 and 3L/4 balance to give ⟨x⟩ = L/2.",
    },
    {
      id: "q4",
      question: "What does ⟨A⟩ represent physically?",
      options: [
        { key: "A", text: "The exact value obtained in every single measurement" },
        {
          key: "B",
          text: "The average outcome over many repeated measurements on identically prepared systems",
        },
        { key: "C", text: "The maximum possible eigenvalue" },
        { key: "D", text: "The uncertainty in A" },
      ],
      correctKey: "B",
      explanation:
        "Expectation values predict the statistical mean across a large ensemble of identical experiments.",
    },
    {
      id: "q5",
      question: "If ∫₀ᴸ |ϕ(x)|² dx = 4, what positive constant N normalizes ψ = Nϕ?",
      options: [
        { key: "A", text: "4" },
        { key: "B", text: "2" },
        { key: "C", text: "1/2" },
        { key: "D", text: "1/4" },
      ],
      correctKey: "C",
      explanation: "N² × 4 = 1 ⟹ N² = 1/4 ⟹ N = 1/2.",
    },
    {
      id: "q6",
      question:
        "How is the quantum uncertainty (standard deviation) ΔA computed from expectation values?",
      options: [
        { key: "A", text: "⟨A⟩²" },
        { key: "B", text: "√(⟨A²⟩ − ⟨A⟩²)" },
        { key: "C", text: "⟨A²⟩ + ⟨A⟩²" },
        { key: "D", text: "⟨A⟩ / 2" },
      ],
      correctKey: "B",
      explanation:
        "Just as in probability theory, variance is ⟨A²⟩ − ⟨A⟩², and ΔA is its square root.",
    },
    {
      id: "q7",
      question:
        "What is the normalization constant N for ψ(x) = N e^(−x/a) on [0, ∞) (and 0 for x < 0)? (Hint: ∫₀^∞ e^(−2x/a) dx = a/2)",
      options: [
        { key: "A", text: "√(a/2)" },
        { key: "B", text: "√(2/a)" },
        { key: "C", text: "2/a" },
        { key: "D", text: "1/a" },
      ],
      correctKey: "B",
      explanation: "N² (a/2) = 1 ⟹ N = √(2/a).",
    },
    {
      id: "q8",
      question:
        "Why does normalization NOT change the physical shape or relative probabilities of a wavefunction?",
      options: [
        {
          key: "A",
          text: "It multiplies ψ by a constant N so total probability equals 1 while preserving all ratios |ψ(x₁)|² / |ψ(x₂)|²",
        },
        { key: "B", text: "It removes all nodes" },
        { key: "C", text: "It changes the energy eigenvalue" },
        { key: "D", text: "It sets ⟨x⟩ = 0" },
      ],
      correctKey: "A",
      explanation: "Normalization only sets the overall amplitude scale factor so ∫|ψ|² dx = 1.",
    },
  ],
  practiceProblems: [
    {
      number: "01",
      title: "Normalizing a Polynomial on [0, 1]",
      prompt: "Normalize $\\phi(x) = x(1 - x)$ on $[0, 1]$ (and $0$ outside).",
      solution:
        "$\\int_0^1 x^2(1-x)^2\\,dx = \\int_0^1 (x^2 - 2x^3 + x^4)\\,dx = \\frac{1}{3} - \\frac{2}{4} + \\frac{1}{5} = \\frac{1}{30}$. Thus $N^2 / 30 = 1 \\implies N = \\sqrt{30}$.",
      answer: "$\\psi(x) = \\sqrt{30}\\,x(1-x)$ on $[0, 1]$.",
    },
    {
      number: "02",
      title: "Momentum Expectation Value of a Real Standing Wave",
      prompt:
        "For any real bound-state wavefunction $\\psi_n(x) = \\sqrt{2/L}\\sin(n\\pi x/L)$, show that $\\langle p_x \\rangle = 0$.",
      solution:
        "$\\langle p_x \\rangle = -i\\hbar\\int_0^L \\psi_n(x)\\psi_n'(x)\\,dx = -i\\hbar\\left[\\frac{1}{2}\\psi_n(x)^2\\right]_0^L = 0$ (because $\\psi_n(0) = \\psi_n(L) = 0$; a standing wave moves equally left and right).",
      answer: "$\\langle p_x \\rangle = 0$.",
    },
    {
      number: "03",
      title: "Average Value vs. Most Probable Value",
      prompt:
        "For $n=2$ in a 1D box on $[0, L]$, contrast $\\langle x \\rangle$ with the most probable positions $x_{\\text{mp}}$.",
      solution:
        "$\\langle x \\rangle = L/2$ by symmetry, even though $|\\psi_2(L/2)|^2 = 0$; the most probable positions are the two peaks at $x_{\\text{mp}} = L/4$ and $3L/4$.",
      answer: "$\\langle x \\rangle = L/2$, whereas $x_{\\text{mp}} = L/4, 3L/4$.",
    },
  ],
  takeaways: [
    "Normalization scales ψ so that ∫ |ψ(x)|² dx = 1.",
    "Expectation values ⟨A⟩ = ∫ ψ*Âψ dx give ensemble averages of observables.",
    "The average ⟨x⟩ does not have to coincide with a high-probability point (e.g., n = 2 box state).",
    "Variance ΔA² = ⟨A²⟩ − ⟨A⟩² quantifies quantum spread directly from ψ.",
  ],
  furtherLearning: [
    {
      moduleLabel: "Module 3 · Overview",
      title: "Atomic Structure and Atomic Orbitals",
      description: "Apply 3D quantum mechanics to the hydrogen atom and s, p, d, f orbitals.",
      href: "/modules/atomic-structure",
    },
    {
      moduleLabel: "Module 2 · Lesson 9",
      title: "Probability Density",
      description: "Revisit the Born rule behind normalization.",
      href: "/modules/quantum-mechanics/probability-density",
    },
  ],
  references: [
    {
      source: "OpenStax · University Physics Volume 3",
      title: "Chapter 7 — Quantum Mechanics",
      description: "Normalization and expectation values in 1D quantum systems.",
      url: "https://openstax.org/books/university-physics-volume-3/pages/7-introduction",
    },
    {
      source: "MIT OpenCourseWare · 8.04",
      title: "Quantum Physics I",
      description: "Expectation values, variance, and Dirac notation.",
      url: "https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/",
    },
    {
      source: "MIT OpenCourseWare · 5.61",
      title: "Physical Chemistry",
      description: "Calculating observable averages from molecular wavefunctions.",
      url: "https://ocw.mit.edu/courses/5-61-physical-chemistry-fall-2017/",
    },
  ],
  previous: {
    label: "Previous",
    title: "Lesson 13 — Eigenvalues and Eigenfunctions",
    to: "/modules/quantum-mechanics/eigenvalues-eigenfunctions",
  },
  continueModule: {
    title: "Continue to Module 3: Atomic Structure and Atomic Orbitals",
    to: "/modules/$moduleId",
    params: { moduleId: "atomic-structure" },
  },
};

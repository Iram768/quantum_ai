import type { LessonData } from "./types";

export const QM_LESSON_10: LessonData = {
  id: "02-10",
  eyebrow: "MODULE 02 · LESSON 10",
  title: "Schrödinger Equation",
  introParagraphs: [
    "In classical mechanics, Newton's second law F = ma tells us how a particle moves under forces. In 1926, Erwin Schrödinger discovered the fundamental wave equation of non-relativistic quantum mechanics—an equation that plays the exact same central role for electrons, atoms, and molecules.",
    "In this lesson, you will unpack every term in the 1D Schrödinger equation, understand why kinetic energy involves a second derivative of ψ, and see how solving it produces both allowed wavefunctions and quantized energies.",
  ],
  readingTime: "30–35 minutes",
  level: "Intermediate",
  prerequisite: "Lesson 9 — Probability Density",
  moduleTitle: "Introduction to Quantum Mechanics",
  moduleSlug: "quantum-mechanics",
  lessonListHref: "/modules/quantum-mechanics#explore-lessons",
  lessonListLabel: "Return to Module 2 Lesson List",
  objectives: [
    "Write the 1D time-independent Schrödinger equation and identify each term.",
    "Understand the physical meaning of the kinetic energy term −(ℏ²/2m) d²ψ/dx².",
    "Understand how the potential energy V(x) encodes the molecular or atomic environment.",
    "See how curvature of ψ(x) relates to kinetic energy.",
    "Connect solving the Schrödinger equation to finding molecular orbitals and energies in quantum chemistry.",
  ],
  sections: [
    {
      id: "central-equation",
      number: "01",
      title: "The Fundamental Equation of Wave Mechanics",
      blocks: [
        {
          kind: "paragraph",
          text: "For a particle of mass $m$ moving in one dimension under a time-independent potential energy $V(x)$, the **time-independent Schrödinger equation** expresses conservation of total energy $E = K + V$ in wave form:",
        },
        {
          kind: "equation",
          tex: "-\\frac{\\hbar^2}{2m}\\frac{d^2\\psi(x)}{dx^2} + V(x)\\psi(x) = E\\psi(x)",
          caption:
            "The 1D time-independent Schrödinger equation: Kinetic energy term + Potential energy term = Total energy $E$ times $\\psi(x)$.",
        },
        {
          kind: "notation",
          items: [
            {
              symbol: "-\\frac{\\hbar^2}{2m}\\frac{d^2\\psi}{dx^2}",
              meaning:
                "Kinetic energy contribution—depends on the **curvature** (second derivative) of $\\psi(x)$.",
            },
            {
              symbol: "V(x)\\psi(x)",
              meaning:
                "Potential energy contribution from external forces (e.g., nuclear Coulomb attraction).",
            },
            { symbol: "E", meaning: "Allowed total energy of the stationary state $\\psi(x)$." },
          ],
        },
      ],
    },
    {
      id: "curvature-and-kinetic-energy",
      number: "02",
      title: "Why Kinetic Energy Depends on Curvature",
      blocks: [
        {
          kind: "paragraph",
          text: "Remember from Module 1 that the second derivative $d^2\\psi/dx^2$ measures how sharply a curve bends. A wavefunction that oscillates rapidly over short distances has **high curvature** (large $|d^2\\psi/dx^2|$), which means short wavelength $\\lambda$, high de Broglie momentum $p = h/\\lambda$, and therefore **high kinetic energy**!",
        },
        {
          kind: "paragraph",
          text: "Conversely, a gently curving wavefunction has low kinetic energy. This is why excited states with more nodes (faster wiggles) always have higher energies than the smooth ground state.",
        },
        {
          kind: "interactive",
          widget: "schrodinger-well",
        },
      ],
    },
    {
      id: "hamiltonian-shorthand",
      number: "03",
      title: "Compact Operator Form: Ĥψ = Eψ",
      blocks: [
        {
          kind: "paragraph",
          text: "Chemists and physicists usually write the Schrödinger equation compactly by grouping the kinetic and potential operations into a single **Hamiltonian operator** $\\hat{H}$:",
        },
        {
          kind: "equation",
          tex: "\\hat{H}\\psi = E\\psi, \\qquad \\hat{H} = -\\frac{\\hbar^2}{2m}\\frac{d^2}{dx^2} + V(x)",
        },
        {
          kind: "quote",
          text: "**Connection to Quantum Chemistry:** When computational chemists compute the structure of caffeine or a drug molecule, software solves a multi-electron 3D version of $\\hat{H}\\psi = E\\psi$ approximately—determining the molecule's electronic energy $E$, bond lengths, and molecular orbitals $\\psi$!",
        },
        {
          kind: "interactive",
          widget: "energy-levels",
        },
      ],
    },
  ],
  workedExamples: [
    {
      number: "01",
      title: "Verifying a Free-Particle Solution",
      prompt:
        "Show that $\\psi(x) = \\sin(kx)$ solves the Schrödinger equation with $V(x) = 0$ and find its energy $E$.",
      equation: "-\\dfrac{\\hbar^2}{2m}\\psi''(x) = E\\psi(x)",
      steps: [
        { text: "Compute first derivative: $\\psi'(x) = k\\cos(kx)$." },
        { text: "Compute second derivative: $\\psi''(x) = -k^2\\sin(kx) = -k^2\\psi(x)$." },
        {
          text: "Substitute into the Schrödinger equation:",
          tex: "-\\dfrac{\\hbar^2}{2m}(-k^2\\psi) = \\dfrac{\\hbar^2 k^2}{2m}\\psi = E\\psi",
        },
      ],
      answer: "$E = \\dfrac{\\hbar^2 k^2}{2m}$",
    },
    {
      number: "02",
      title: "Checking a 1D Box Eigenfunction",
      prompt:
        "For a 1D box of width $L$ ($V=0$ inside), verify $\\psi_n(x) = \\sqrt{2/L}\\sin(n\\pi x/L)$ satisfies the boundary conditions and find $E_n$.",
      equation: "E_n = \\dfrac{\\hbar^2 k_n^2}{2m}, \\quad k_n = \\dfrac{n\\pi}{L}",
      steps: [
        { text: "At $x=0$ and $x=L$: $\\sin(0) = 0$ and $\\sin(n\\pi) = 0$." },
        {
          text: "Substitute $k_n = n\\pi/L$ and $\\hbar = h/(2\\pi)$ into Example 1's formula: $E_n = \\dfrac{n^2 h^2}{8mL^2}$.",
        },
      ],
      answer: "$E_n = \\dfrac{n^2 h^2}{8mL^2}$",
    },
    {
      number: "03",
      title: "Comparing Curvature of n = 1 and n = 3",
      prompt:
        "How does the second derivative magnitude $|\\psi''|$ compare between $n=3$ and $n=1$ in the same box?",
      equation: "\\psi_n''(x) = -\\left(\\dfrac{n\\pi}{L}\\right)^2 \\psi_n(x)",
      steps: [
        {
          text: "Since $\\psi_n''(x) = -(n\\pi/L)^2 \\psi_n(x)$, the curvature factor scales as $n^2$.",
        },
        {
          text: "Thus $n=3$ bends $3^2 = 9$ times more sharply per unit amplitude, giving $9$ times the kinetic energy.",
        },
      ],
      answer: "9 times larger curvature factor and energy ($E_3 = 9E_1$).",
    },
  ],
  misconceptions: [
    {
      title: "The Schrödinger equation can be 'derived' strictly from Newton's laws.",
      explanation:
        "Like F = ma in classical mechanics, the Schrödinger equation is a fundamental postulate of quantum theory—motivated by de Broglie waves and confirmed by countless experiments.",
    },
    {
      title: "Ĥ is just an ordinary number multiplying ψ.",
      explanation:
        "Ĥ is a differential operator containing d²/dx² that acts on the function ψ(x) to produce a new function.",
    },
    {
      title: "Every mathematical function ψ(x) is a solution for a given V(x).",
      explanation:
        "Only specific discrete functions (eigenfunctions) satisfy both the differential equation and the physical boundary conditions.",
    },
  ],
  quiz: [
    {
      id: "q1",
      question: "Which term in the 1D Schrödinger equation represents kinetic energy?",
      options: [
        { key: "A", text: "V(x)ψ(x)" },
        { key: "B", text: "−(ℏ²/2m) d²ψ/dx²" },
        { key: "C", text: "Eψ(x)" },
        { key: "D", text: "|ψ(x)|²" },
      ],
      correctKey: "B",
      explanation:
        "The second-derivative term −(ℏ²/2m) d²ψ/dx² represents the kinetic energy operator acting on ψ.",
    },
    {
      id: "q2",
      question:
        "What does a faster-oscillating wavefunction (more nodes in the same space) indicate about kinetic energy?",
      options: [
        { key: "A", text: "Lower kinetic energy" },
        { key: "B", text: "Higher kinetic energy" },
        { key: "C", text: "Zero potential energy" },
        { key: "D", text: "Negative mass" },
      ],
      correctKey: "B",
      explanation:
        "Faster oscillation means larger curvature |d²ψ/dx²|, shorter wavelength, and higher kinetic energy.",
    },
    {
      id: "q3",
      question: "What is the Hamiltonian Ĥ?",
      options: [
        { key: "A", text: "Only the potential energy V(x)" },
        { key: "B", text: "The total energy operator (kinetic + potential)" },
        { key: "C", text: "The probability density" },
        { key: "D", text: "Planck's constant divided by 2π" },
      ],
      correctKey: "B",
      explanation: "Ĥ = T̂ + V̂ represents the total energy (kinetic plus potential) of the system.",
    },
    {
      id: "q4",
      question: "If ψ(x) = cos(kx) in a region where V(x) = 0, what is Ĥψ?",
      options: [
        { key: "A", text: "0" },
        { key: "B", text: "(ℏ²k²/2m) cos(kx)" },
        { key: "C", text: "−(ℏ²k²/2m) sin(kx)" },
        { key: "D", text: "ℏk cos(kx)" },
      ],
      correctKey: "B",
      explanation:
        "Since d²/dx² cos(kx) = −k² cos(kx), multiplying by −ℏ²/(2m) gives +(ℏ²k²/2m) cos(kx).",
    },
    {
      id: "q5",
      question:
        "In the Schrödinger equation, where does the chemical identity of an atom or molecule enter?",
      options: [
        { key: "A", text: "In Planck's constant h" },
        {
          key: "B",
          text: "In the potential energy V(x) (nuclear attraction and electron repulsion)",
        },
        { key: "C", text: "In the factor 2 of ℏ²/(2m)" },
        { key: "D", text: "Nowhere—V(x) is always zero" },
      ],
      correctKey: "B",
      explanation:
        "The potential energy V encodes the Coulomb attractions to nuclei and repulsions between charges that define each atom or molecule.",
    },
    {
      id: "q6",
      question:
        "Why do only discrete energies Eₙ appear when solving the Schrödinger equation for a bound atom?",
      options: [
        {
          key: "A",
          text: "Only discrete energies allow ψ to remain normalizable and satisfy boundary conditions",
        },
        { key: "B", text: "Calculus forbids continuous numbers" },
        { key: "C", text: "Electrons lose mass at continuous energies" },
        { key: "D", text: "ℏ changes with x" },
      ],
      correctKey: "A",
      explanation:
        "Imposing boundary conditions and normalizability restricts solutions to discrete eigenvalues Eₙ.",
    },
    {
      id: "q7",
      question:
        "What does the potential energy V(x) in the Schrödinger equation represent for a molecule?",
      options: [
        { key: "A", text: "Only the kinetic energy of electrons" },
        { key: "B", text: "Electrostatic attractions to nuclei and repulsions between charges" },
        { key: "C", text: "The speed of light" },
        { key: "D", text: "The probability density" },
      ],
      correctKey: "B",
      explanation:
        "V(x) encodes the physical force environment (such as nuclear Coulomb attractions) experienced by the electron.",
    },
    {
      id: "q8",
      question: "For a harmonic oscillator potential V(x) = ½kx², what does solving Ĥψ = Eψ yield?",
      options: [
        { key: "A", text: "Continuous energies down to zero" },
        {
          key: "B",
          text: "Equally spaced discrete energy levels Eₙ = (n + ½)ℏω with nonzero zero-point energy",
        },
        { key: "C", text: "Negative kinetic energy" },
        { key: "D", text: "Zero wavefunction everywhere" },
      ],
      correctKey: "B",
      explanation:
        "The quantum harmonic oscillator has evenly spaced levels starting at E₀ = ½ℏω > 0.",
    },
  ],
  practiceProblems: [
    {
      number: "01",
      title: "Checking a Free-Particle Exponential",
      prompt:
        "Verify that $\\psi(x) = A e^{ikx}$ satisfies $-\\frac{\\hbar^2}{2m}\\psi''(x) = E\\psi(x)$ (with $V=0$) and find $E$.",
      solution:
        "$\\psi'(x) = ik\\psi(x)$ and $\\psi''(x) = (ik)^2\\psi(x) = -k^2\\psi(x)$. Substituting gives $-\\frac{\\hbar^2}{2m}(-k^2\\psi) = \\frac{\\hbar^2 k^2}{2m}\\psi$, so $E = \\frac{\\hbar^2 k^2}{2m}$.",
      answer: "$E = \\dfrac{\\hbar^2 k^2}{2m}$.",
    },
    {
      number: "02",
      title: "Why Curvature Cannot Be Infinite",
      prompt:
        "Explain why a wavefunction $\\psi(x)$ cannot have a sharp kink (discontinuous first derivative) where $V(x)$ is finite.",
      solution:
        "A kink in $\\psi'(x)$ produces an infinite spike in $\\psi''(x)$, which would require infinite kinetic energy in $-\\frac{\\hbar^2}{2m}\\psi''(x)$ unless $V(x)$ has an infinite delta-function spike.",
      answer: "Infinite curvature would imply infinite kinetic energy.",
    },
    {
      number: "03",
      title: "Comparing Box Widths",
      prompt:
        "If an electron is placed in a $0.5\\ \\text{nm}$ box vs. a $1.0\\ \\text{nm}$ box, which has sharper curvature in its $n=1$ ground state and higher kinetic energy?",
      solution:
        "In the $0.5\\ \\text{nm}$ box, $\\sin(\\pi x/L)$ bends twice as sharply ($k = \\pi/L$ doubles), giving $4\\times$ higher kinetic energy.",
      answer:
        "The narrower $0.5\\ \\text{nm}$ box has sharper curvature and $4\\times$ higher energy.",
    },
  ],
  takeaways: [
    "The 1D time-independent Schrödinger equation is −(ℏ²/2m) d²ψ/dx² + V(x)ψ = Eψ.",
    "Kinetic energy is governed by the curvature (d²ψ/dx²) of the wavefunction.",
    "Potential energy V(x) encodes the physical forces and molecular environment.",
    "In compact form, Ĥψ = Eψ is the central equation solved across quantum chemistry.",
  ],
  furtherLearning: [
    {
      moduleLabel: "Module 2 · Lesson 11",
      title: "Time-Dependent and Time-Independent Schrödinger Equations",
      description: "See how time evolution separates out from Ĥψ = Eψ.",
      href: "/modules/quantum-mechanics/time-dependent-time-independent-schrodinger-equations",
    },
    {
      moduleLabel: "Module 2 · Lesson 12",
      title: "Operators and Observables",
      description: "Explore Ĥ and other quantum operators in detail.",
      href: "/modules/quantum-mechanics/operators-observables",
    },
  ],
  references: [
    {
      source: "OpenStax · University Physics Volume 3",
      title: "Chapter 7 — Quantum Mechanics",
      description: "Derivation and solutions of the time-independent Schrödinger equation.",
      url: "https://openstax.org/books/university-physics-volume-3/pages/7-introduction",
    },
    {
      source: "MIT OpenCourseWare · 8.04",
      title: "Quantum Physics I",
      description: "The Schrödinger wave equation and bound-state curvature.",
      url: "https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/",
    },
  ],
  previous: {
    label: "Previous",
    title: "Lesson 9 — Probability Density",
    to: "/modules/quantum-mechanics/probability-density",
  },
  next: {
    label: "Next",
    title: "Lesson 11 — Time-Dependent and Time-Independent Schrödinger Equations",
    to: "/modules/quantum-mechanics/time-dependent-time-independent-schrodinger-equations",
  },
};

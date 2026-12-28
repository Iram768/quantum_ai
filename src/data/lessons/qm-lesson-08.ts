import type { LessonData } from "./types";

export const QM_LESSON_08: LessonData = {
  id: "02-08",
  eyebrow: "MODULE 02 · LESSON 08",
  title: "Wavefunctions and Their Physical Meaning",
  introParagraphs: [
    "In classical mechanics, you specify the state of a particle by listing its position x(t) and velocity v(t). In quantum mechanics, the complete state of a system is encoded in a mathematical function called the wavefunction, denoted ψ(x) (or Ψ(x, t) when time-dependent).",
    "What is ψ itself, why can it be positive, negative, or even complex, and why does its sign matter enormously for chemical bonding? Let's unpack the physical meaning of the wavefunction.",
  ],
  readingTime: "25–30 minutes",
  level: "Intermediate",
  prerequisite: "Lesson 7 — Quantization of Energy",
  moduleTitle: "Introduction to Quantum Mechanics",
  moduleSlug: "quantum-mechanics",
  lessonListHref: "/modules/quantum-mechanics#explore-lessons",
  lessonListLabel: "Return to Module 2 Lesson List",
  objectives: [
    "Define the wavefunction ψ(x) as the complete mathematical description of a quantum state.",
    "Distinguish probability amplitude ψ(x) from probability density |ψ(x)|².",
    "Explain why wavefunctions can be negative or complex while probabilities are always non-negative.",
    "Understand the mathematical conditions a physically valid wavefunction must satisfy.",
    "Explain how superposition of wavefunctions leads to constructive and destructive interference.",
  ],
  sections: [
    {
      id: "what-is-psi",
      number: "01",
      title: "What Is a Wavefunction?",
      blocks: [
        {
          kind: "paragraph",
          text: "The symbol $\\psi$ (Greek letter *psi*) represents a **probability amplitude**—a function of spatial coordinates (and time) that contains *all* physically accessible information about a quantum system. Unlike a water wave's height or a sound wave's pressure, $\\psi(x)$ is **not directly observable** in a single measurement.",
        },
        {
          kind: "equation",
          tex: "\\Psi(x, t) \\quad \\text{(time-dependent)}, \\qquad \\psi(x) \\quad \\text{(stationary spatial state)}",
        },
        {
          kind: "paragraph",
          text: "Crucially, $\\psi(x)$ can take **positive values, negative values, or complex values** ($a + ib$). Regions where $\\psi$ crosses zero are called **nodes**, and the sign (or **phase**) of $\\psi$ governs how two wavefunctions interfere when they overlap.",
        },
      ],
    },
    {
      id: "superposition-and-phase",
      number: "02",
      title: "Superposition and Phase in Wavefunctions",
      blocks: [
        {
          kind: "paragraph",
          text: "Because the Schrödinger equation is linear, if $\\psi_1(x)$ and $\\psi_2(x)$ are valid wavefunctions, any linear combination $\\psi(x) = c_1\\psi_1(x) + c_2\\psi_2(x)$ is also a valid state! This is the **superposition principle**.",
        },
        {
          kind: "paragraph",
          text: "Where $\\psi_1$ and $\\psi_2$ have the **same sign** (in-phase), they reinforce (**constructive interference**). Where they have **opposite signs** (out-of-phase), they cancel (**destructive interference**). In Module 4, you will see that this exact sign rule creates **bonding** vs. **antibonding** molecular orbitals!",
        },
        {
          kind: "interactive",
          widget: "wf-superposition",
        },
      ],
    },
    {
      id: "well-behaved-conditions",
      number: "03",
      title: "Conditions for a Physically Valid Wavefunction",
      blocks: [
        {
          kind: "paragraph",
          text: "Not every mathematical function can represent a physical particle. To yield sensible probabilities and finite kinetic energy, a wavefunction $\\psi(x)$ must be **well-behaved**:",
        },
        {
          kind: "list",
          ordered: true,
          items: [
            "**Single-valued:** At any given point $x$, $\\psi(x)$ must have only one value (so probability density is unambiguous).",
            "**Continuous:** $\\psi(x)$ cannot jump instantaneously from one value to another.",
            "**Smooth (continuous first derivative):** $\\psi'(x)$ is continuous wherever potential energy $V(x)$ is finite, ensuring kinetic energy is well-defined.",
            "**Square-integrable (normalizable):** $\\int_{-\\infty}^{\\infty} |\\psi(x)|^2\\,dx$ must be finite so total probability can equal $1$ (meaning $\\psi(x) \\to 0$ as $|x| \\to \\infty$ for bound states).",
          ],
        },
        {
          kind: "interactive",
          widget: "wavefunction-prob",
        },
      ],
    },
  ],
  workedExamples: [
    {
      number: "01",
      title: "Checking Continuity and Nodes",
      prompt:
        "For the 1D box ground state $\\psi_1(x) = \\sqrt{\\frac{2}{L}}\\sin\\left(\\frac{\\pi x}{L}\\right)$ on $[0, L]$, verify its boundary values and sign.",
      equation: "\\psi_1(x) = \\sqrt{\\dfrac{2}{L}}\\sin\\left(\\dfrac{\\pi x}{L}\\right)",
      steps: [
        { text: "At $x = 0$: $\\psi_1(0) = \\sqrt{2/L}\\sin(0) = 0$." },
        { text: "At $x = L$: $\\psi_1(L) = \\sqrt{2/L}\\sin(\\pi) = 0$." },
        {
          text: "For $0 < x < L$, $\\sin(\\pi x / L) > 0$, so $\\psi_1(x)$ has zero interior nodes.",
        },
      ],
      answer: "$\\psi_1$ vanishes smoothly at both walls and has 0 interior nodes.",
    },
    {
      number: "02",
      title: "Nodes of the First Excited State",
      prompt:
        "Find the interior node of $\\psi_2(x) = \\sqrt{\\frac{2}{L}}\\sin\\left(\\frac{2\\pi x}{L}\\right)$ on $(0, L)$.",
      equation: "\\sin\\left(\\dfrac{2\\pi x}{L}\\right) = 0",
      steps: [
        { text: "Set $2\\pi x / L = \\pi$ for $0 < x < L$, giving $x = L/2$." },
        {
          text: "For $x < L/2$, $\\psi_2 > 0$; for $x > L/2$, $\\psi_2 < 0$ (phase flip across the node).",
        },
      ],
      answer: "One interior node at $x = L/2$.",
    },
    {
      number: "03",
      title: "Why e^(x²) Cannot Describe a Bound Particle",
      prompt:
        "Explain why $\\psi(x) = e^{x^2}$ is rejected as a bound-state wavefunction on $(-\\infty, \\infty)$.",
      equation: "\\int_{-\\infty}^{\\infty} |\\psi(x)|^2\\,dx < \\infty",
      steps: [
        {
          text: "As $|x| \\to \\infty$, $e^{x^2} \\to \\infty$ rapidly, so $\\int_{-\\infty}^{\\infty} |\\psi(x)|^2\\,dx$ diverges to infinity and cannot be normalized to $1$.",
        },
      ],
      answer: "Fails square-integrability (not normalizable).",
    },
  ],
  misconceptions: [
    {
      title: "A negative value of ψ(x) means a 'negative probability' of finding the particle.",
      explanation:
        "Probability comes from |ψ(x)|² ≥ 0, never from ψ(x) directly. Negative ψ simply indicates opposite wave phase.",
    },
    {
      title: "The wavefunction is a physical 3D path along which the electron travels.",
      explanation:
        "ψ is a field of probability amplitudes across space; the electron does not wiggle along the curve ψ(x).",
    },
    {
      title: "Adding two wavefunctions always increases the probability everywhere.",
      explanation:
        "Because ψ carries sign/phase, adding two wavefunctions can produce destructive interference where |ψ₁ + ψ₂|² < |ψ₁|² + |ψ₂|².",
    },
  ],
  quiz: [
    {
      id: "q1",
      question: "What does the wavefunction ψ(x) represent directly?",
      options: [
        { key: "A", text: "The exact classical trajectory of a particle" },
        { key: "B", text: "A probability amplitude encoding the quantum state" },
        { key: "C", text: "The mass density of the nucleus" },
        { key: "D", text: "A temperature distribution" },
      ],
      correctKey: "B",
      explanation:
        "ψ(x) is a probability amplitude whose squared modulus |ψ(x)|² gives probability density.",
    },
    {
      id: "q2",
      question: "What is a point where ψ(x) = 0 and changes sign called?",
      options: [
        { key: "A", text: "An antinode" },
        { key: "B", text: "A node" },
        { key: "C", text: "A photon" },
        { key: "D", text: "A continuum" },
      ],
      correctKey: "B",
      explanation: "Zeros where a wavefunction changes sign are called nodes.",
    },
    {
      id: "q3",
      question: "Which condition MUST a bound-state wavefunction satisfy over all space?",
      options: [
        { key: "A", text: "ψ(x) > 0 everywhere" },
        { key: "B", text: "∫ |ψ(x)|² dx must be finite (square-integrable)" },
        { key: "C", text: "ψ(x) must be a straight line" },
        { key: "D", text: "ψ(x) must equal 1 everywhere" },
      ],
      correctKey: "B",
      explanation:
        "Square-integrability ensures the total probability over all space can be normalized to 1.",
    },
    {
      id: "q4",
      question: "Why does the sign (phase) of ψ matter in chemistry?",
      options: [
        { key: "A", text: "It determines the mass of the atom" },
        {
          key: "B",
          text: "It determines whether overlapping orbitals interfere constructively (bonding) or destructively (antibonding)",
        },
        { key: "C", text: "Negative ψ repels protons" },
        { key: "D", text: "It has no physical effect" },
      ],
      correctKey: "B",
      explanation:
        "Relative phase determines constructive vs. destructive interference when atomic orbitals combine.",
    },
    {
      id: "q5",
      question:
        "Can a valid wavefunction be discontinuous (have a sudden jump) in a region of finite potential?",
      options: [
        { key: "A", text: "Yes, if the particle is moving fast" },
        { key: "B", text: "No, a valid wavefunction must be continuous" },
        { key: "C", text: "Only for neutrons" },
        { key: "D", text: "Yes, at every integer x" },
      ],
      correctKey: "B",
      explanation:
        "Physical wavefunctions must be continuous so probabilities and derivatives remain well-defined.",
    },
    {
      id: "q6",
      question:
        "What does the superposition principle say about two valid solutions ψ₁ and ψ₂ of the Schrödinger equation?",
      options: [
        { key: "A", text: "Only one of them can exist in nature" },
        { key: "B", text: "Any linear combination c₁ψ₁ + c₂ψ₂ is also a valid quantum state" },
        { key: "C", text: "Their product ψ₁ψ₂ is always zero" },
        { key: "D", text: "They cannot share the same coordinate axis" },
      ],
      correctKey: "B",
      explanation:
        "Because the Schrödinger equation is linear, linear combinations of solutions are also solutions.",
    },
    {
      id: "q7",
      question: "If ψ(x) = 3 + 4i at a certain point, what is |ψ(x)|² = ψ*ψ?",
      options: [
        { key: "A", text: "7" },
        { key: "B", text: "25" },
        { key: "C", text: "−7 + 24i" },
        { key: "D", text: "5" },
      ],
      correctKey: "B",
      explanation: "ψ* = 3 − 4i, so ψ*ψ = (3 − 4i)(3 + 4i) = 9 + 16 = 25.",
    },
    {
      id: "q8",
      question:
        "How many interior nodes does the 1D box wavefunction ψ₃(x) = √(2/L) sin(3πx/L) have on (0, L)?",
      options: [
        { key: "A", text: "1" },
        { key: "B", text: "2" },
        { key: "C", text: "3" },
        { key: "D", text: "4" },
      ],
      correctKey: "B",
      explanation:
        "sin(3πx/L) = 0 inside (0, L) at x = L/3 and x = 2L/3 (n − 1 = 2 interior nodes).",
    },
  ],
  practiceProblems: [
    {
      number: "01",
      title: "Complex Conjugate Modulus",
      prompt: "Given $\\psi(x) = (2 - i)e^{ikx}$, compute $\\psi^*(x)$ and $|\\psi(x)|^2$.",
      solution:
        "$\\psi^*(x) = (2 + i)e^{-ikx}$. Multiplying: $|\\psi(x)|^2 = (2+i)(2-i)e^{-ikx}e^{ikx} = (4 + 1)(1) = 5$.",
      answer: "$\\psi^*(x) = (2+i)e^{-ikx}$, $|\\psi(x)|^2 = 5$.",
    },
    {
      number: "02",
      title: "Testing Boundary Conditions",
      prompt:
        "Why is $\\psi(x) = \\cos(\\pi x / L)$ NOT an acceptable eigenfunction for an infinite potential well on $[0, L]$?",
      solution:
        "An infinite wall at $x=0$ and $x=L$ requires $\\psi(0) = \\psi(L) = 0$, whereas $\\cos(0) = 1 \\ne 0$ and $\\cos(\\pi) = -1 \\ne 0$.",
      answer: "It fails the boundary conditions $\\psi(0) = \\psi(L) = 0$.",
    },
    {
      number: "03",
      title: "Constructive vs. Destructive Superposition",
      prompt:
        "At a point $x_0$, $\\psi_A(x_0) = +0.4$ and $\\psi_B(x_0) = +0.4$. Compare $|\\psi_A + \\psi_B|^2$ with $|\\psi_A - \\psi_B|^2$.",
      solution:
        "$|\\psi_A + \\psi_B|^2 = (0.8)^2 = 0.64$ (constructive reinforcement), whereas $|\\psi_A - \\psi_B|^2 = 0^2 = 0$ (destructive cancellation).",
      answer: "$0.64$ (constructive) vs. $0$ (destructive).",
    },
  ],
  takeaways: [
    "The wavefunction ψ is a probability amplitude containing all information about a quantum state.",
    "Wavefunctions can be positive, negative, or complex; sign/phase governs quantum interference.",
    "Physically valid wavefunctions must be single-valued, continuous, smooth, and normalizable.",
    "Superposition allows states to combine constructively or destructively.",
  ],
  furtherLearning: [
    {
      moduleLabel: "Module 2 · Lesson 9",
      title: "Probability Density",
      description: "Learn how |ψ(x)|² turns probability amplitudes into observable distributions.",
      href: "/modules/quantum-mechanics/probability-density",
    },
    {
      moduleLabel: "Module 4 · Lesson 4",
      title: "Constructive and Destructive Wave Interference",
      description: "See wavefunction phase create bonding and antibonding orbitals.",
    },
  ],
  references: [
    {
      source: "OpenStax · University Physics Volume 3",
      title: "Chapter 7 — Quantum Mechanics",
      description: "Wavefunctions, boundary conditions, and superposition.",
      url: "https://openstax.org/books/university-physics-volume-3/pages/7-introduction",
    },
    {
      source: "MIT OpenCourseWare · 8.04",
      title: "Quantum Physics I",
      description: "Superposition, interference, and physical requirements on ψ.",
      url: "https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/",
    },
  ],
  previous: {
    label: "Previous",
    title: "Lesson 7 — Quantization of Energy",
    to: "/modules/quantum-mechanics/quantization-of-energy",
  },
  next: {
    label: "Next",
    title: "Lesson 9 — Probability Density",
    to: "/modules/quantum-mechanics/probability-density",
  },
};

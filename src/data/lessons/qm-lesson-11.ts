import type { LessonData } from "./types";

export const QM_LESSON_11: LessonData = {
  id: "02-11",
  eyebrow: "MODULE 02 · LESSON 11",
  title: "Time-Dependent and Time-Independent Schrödinger Equations",
  introParagraphs: [
    "Quantum systems are not always frozen in place: chemical reactions happen in real time, molecules vibrate, and light excites electrons from one orbital to another. To describe dynamics, we need the time-dependent Schrödinger equation (TDSE).",
    "Yet most introductory quantum chemistry focuses on stationary states governed by the time-independent Schrödinger equation (TISE). How are these two equations related, and when can we use the simpler time-independent version?",
  ],
  readingTime: "25–30 minutes",
  level: "Intermediate",
  prerequisite: "Lesson 10 — Schrödinger Equation",
  moduleTitle: "Introduction to Quantum Mechanics",
  moduleSlug: "quantum-mechanics",
  lessonListHref: "/modules/quantum-mechanics#explore-lessons",
  lessonListLabel: "Return to Module 2 Lesson List",
  objectives: [
    "Write both the time-dependent (TDSE) and time-independent (TISE) Schrödinger equations.",
    "Explain separation of variables Ψ(x, t) = ψ(x)e^(−iEt/ℏ) when V is independent of time.",
    "Understand why energy eigenstates are called stationary states (constant |Ψ(x,t)|²).",
    "Explain how superposing two stationary states creates time-varying probability density.",
    "Identify when chemistry problems require TISE (molecular structure) vs. TDSE (spectroscopy/dynamics).",
  ],
  sections: [
    {
      id: "tdse-equation",
      number: "01",
      title: "The Time-Dependent Schrödinger Equation (TDSE)",
      blocks: [
        {
          kind: "paragraph",
          text: "The most general equation governing how any non-relativistic wavefunction $\\Psi(x, t)$ evolves in time is the **time-dependent Schrödinger equation**:",
        },
        {
          kind: "equation",
          tex: "i\\hbar\\frac{\\partial \\Psi(x, t)}{\\partial t} = \\left[-\\frac{\\hbar^2}{2m}\\frac{\\partial^2}{\\partial x^2} + V(x, t)\\right]\\Psi(x, t) = \\hat{H}\\Psi(x, t)",
          caption:
            "Notice the imaginary unit $i = \\sqrt{-1}$ and the first-order time derivative $\\partial/\\partial t$.",
        },
        {
          kind: "paragraph",
          text: "Because $i$ appears in the TDSE, time evolution naturally produces oscillating complex phases $e^{-i\\omega t}$ rather than exponential decay—preserving total probability $\\int |\\Psi(x,t)|^2\\,dx = 1$ for all time!",
        },
      ],
    },
    {
      id: "separation-of-variables",
      number: "02",
      title: "From TDSE to TISE via Separation of Variables",
      blocks: [
        {
          kind: "paragraph",
          text: "When the potential energy $V(x)$ does **not** depend on time, we can look for separable product solutions $\\Psi(x, t) = \\psi(x)\\,T(t)$. Substituting this into the TDSE splits space and time cleanly:",
        },
        {
          kind: "equation",
          tex: "\\Psi_n(x, t) = \\psi_n(x)\\,e^{-i E_n t / \\hbar}, \\qquad \\text{where } \\hat{H}\\psi_n(x) = E_n\\psi_n(x)",
          caption:
            "The spatial part $\\psi_n(x)$ satisfies the **time-independent Schrödinger equation (TISE)**, while the time factor simply rotates in complex phase at angular frequency $\\omega_n = E_n/\\hbar$.",
        },
      ],
    },
    {
      id: "stationary-vs-superposition",
      number: "03",
      title: "Why Stationary States Have Static Probability",
      blocks: [
        {
          kind: "paragraph",
          text: "For a single eigenstate $\\Psi_n(x, t) = \\psi_n(x)e^{-iE_n t/\\hbar}$, look at its probability density:",
        },
        {
          kind: "equation",
          tex: "|\\Psi_n(x, t)|^2 = \\left|\\psi_n(x)\\,e^{-i E_n t / \\hbar}\\right|^2 = |\\psi_n(x)|^2 \\cdot \\underbrace{e^{+iE_n t/\\hbar}e^{-iE_n t/\\hbar}}_{= 1} = |\\psi_n(x)|^2",
        },
        {
          kind: "paragraph",
          text: "The time dependence cancels out completely in $|\\Psi_n|^2$! That is why eigenstates of $\\hat{H}$ are called **stationary states**. However, if a system is in a **superposition** $\\Psi = c_1\\Psi_1 + c_2\\Psi_2$ of two different energies $E_1 \\ne E_2$, the cross-term oscillates at the **Bohr beat frequency** $\\omega_{21} = (E_2 - E_1)/\\hbar$—creating a sloshing electron cloud!",
        },
        {
          kind: "interactive",
          widget: "time-evolution",
        },
      ],
    },
    {
      id: "interactive-well-tie",
      number: "04",
      title: "Exploring Stationary Spatial Solutions",
      blocks: [
        {
          kind: "paragraph",
          text: "In electronic structure calculations (such as finding ground-state molecular orbitals and equilibrium geometries), $V$ is fixed by nuclear positions, so chemists solve the TISE $\\hat{H}\\psi = E\\psi$.",
        },
        {
          kind: "interactive",
          widget: "schrodinger-well",
        },
      ],
    },
  ],
  workedExamples: [
    {
      number: "01",
      title: "Checking Time Phase Magnitude",
      prompt: "Verify that $|e^{-iEt/\\hbar}|^2 = 1$ for any real energy $E$ and time $t$.",
      equation: "e^{-i\\theta} = \\cos\\theta - i\\sin\\theta",
      steps: [
        { text: "Set $\\theta = Et/\\hbar$." },
        {
          text: "Take modulus squared: $|e^{-i\\theta}|^2 = \\cos^2\\theta + \\sin^2\\theta = 1$.",
        },
      ],
      answer: "$|e^{-iEt/\\hbar}|^2 = 1$ at every instant $t$.",
    },
    {
      number: "02",
      title: "Oscillation Frequency of a Superposition",
      prompt:
        "An electron is in a superposition of $E_1 = 1.0\\ \\text{eV}$ and $E_2 = 3.0\\ \\text{eV}$. At what frequency $f = (E_2 - E_1)/h$ does its probability density oscillate?",
      equation: "f = \\dfrac{E_2 - E_1}{h}",
      steps: [
        {
          text: "$\\Delta E = 3.0 - 1.0 = 2.0\\ \\text{eV} = 3.204 \\times 10^{-19}\\ \\text{J}$.",
        },
        {
          text: "Compute frequency:",
          tex: "f = \\dfrac{3.204 \\times 10^{-19}}{6.626 \\times 10^{-34}} \\approx 4.84 \\times 10^{14}\\ \\text{Hz}",
        },
      ],
      answer: "$4.84 \\times 10^{14}\\ \\text{Hz}$ (visible red-orange light frequency)",
    },
    {
      number: "03",
      title: "When Must We Use the TDSE?",
      prompt:
        "State whether TISE or TDSE is needed for (a) finding the equilibrium bond length of $\\text{H}_2\\text{O}$, and (b) simulating an atom hit by a short laser pulse.",
      equation:
        "i\\hbar\\dfrac{\\partial\\Psi}{\\partial t} = \\hat{H}\\Psi \\quad \\text{vs.} \\quad \\hat{H}\\psi = E\\psi",
      steps: [
        { text: "(a) Equilibrium structure has a static nuclear potential $V(x,y,z)$ → TISE." },
        { text: "(b) A laser pulse has a time-varying electric field $V(x,t)$ → TDSE." },
      ],
      answer: "(a) TISE; (b) TDSE.",
    },
  ],
  misconceptions: [
    {
      title: "A 'stationary state' means the wavefunction Ψ(x,t) has no t in it at all.",
      explanation:
        "Ψₙ(x,t) = ψₙ(x)e^(−iEₙt/ℏ) does vary in complex phase with t; what is stationary (constant in time) is the probability density |Ψₙ(x,t)|² and all expectation values.",
    },
    {
      title: "A quantum superposition of two energy eigenstates has static probability density.",
      explanation:
        "Only a single energy eigenstate is stationary. A superposition of states with E₁ ≠ E₂ produces time-dependent interference beats at frequency (E₂ − E₁)/ℏ.",
    },
    {
      title: "The imaginary unit i in the TDSE makes probabilities imaginary.",
      explanation: "Probabilities use |Ψ|² = Ψ*Ψ, which is always real and non-negative.",
    },
  ],
  quiz: [
    {
      id: "q1",
      question:
        "When can the time-dependent Schrödinger equation be separated into the time-independent equation Ĥψ = Eψ?",
      options: [
        { key: "A", text: "Only when V = 0" },
        { key: "B", text: "Whenever the potential energy V(x) does not depend explicitly on time" },
        { key: "C", text: "Only for classical particles" },
        { key: "D", text: "Never" },
      ],
      correctKey: "B",
      explanation:
        "Time-independent potentials allow separation of variables Ψ(x,t) = ψ(x)e^(−iEt/ℏ).",
    },
    {
      id: "q2",
      question: "What is the time-dependent factor of a stationary state with energy Eₙ?",
      options: [
        { key: "A", text: "e^(−Eₙt / ℏ)" },
        { key: "B", text: "e^(−iEₙt / ℏ)" },
        { key: "C", text: "sin(Eₙt)" },
        { key: "D", text: "Eₙt" },
      ],
      correctKey: "B",
      explanation: "Solving iℏ dT/dt = EₙT gives the complex phase factor T(t) = e^(−iEₙt/ℏ).",
    },
    {
      id: "q3",
      question: "Why is Ψₙ(x, t) = ψₙ(x)e^(−iEₙt/ℏ) called a 'stationary state'?",
      options: [
        { key: "A", text: "The particle's kinetic energy is zero" },
        {
          key: "B",
          text: "Its probability density |Ψₙ(x,t)|² = |ψₙ(x)|² does not change with time",
        },
        { key: "C", text: "It cannot exist in 3D" },
        { key: "D", text: "Its phase never changes" },
      ],
      correctKey: "B",
      explanation:
        "Because |e^(−iEₙt/ℏ)|² = 1, the probability density and observable averages remain constant in time.",
    },
    {
      id: "q4",
      question: "What happens to |Ψ(x,t)|² when a system is in a superposition of n = 1 and n = 2?",
      options: [
        { key: "A", text: "It stays completely frozen" },
        { key: "B", text: "It oscillates in time at frequency (E₂ − E₁)/h" },
        { key: "C", text: "It decays to zero" },
        { key: "D", text: "It becomes negative" },
      ],
      correctKey: "B",
      explanation:
        "Interference between Ψ₁ and Ψ₂ produces time-dependent oscillations at the Bohr frequency (E₂ − E₁)/h.",
    },
    {
      id: "q5",
      question: "Which derivative with respect to time appears in the TDSE?",
      options: [
        { key: "A", text: "Second derivative ∂²Ψ/∂t²" },
        { key: "B", text: "First derivative iℏ ∂Ψ/∂t" },
        { key: "C", text: "No time derivative" },
        { key: "D", text: "Third derivative" },
      ],
      correctKey: "B",
      explanation: "The TDSE is first-order in time: iℏ ∂Ψ/∂t = ĤΨ.",
    },
    {
      id: "q6",
      question:
        "Which equation is typically used to find molecular orbitals of a molecule in equilibrium?",
      options: [
        { key: "A", text: "The time-independent Schrödinger equation (TISE)" },
        { key: "B", text: "Newton's universal gravitation" },
        { key: "C", text: "Ideal gas law" },
        { key: "D", text: "The classical wave equation for sound" },
      ],
      correctKey: "A",
      explanation:
        "Static molecular orbitals are stationary solutions of the time-independent Schrödinger equation Ĥψ = Eψ.",
    },
    {
      id: "q7",
      question: "What is the Bohr beat frequency at which a superposition of E₁ and E₂ oscillates?",
      options: [
        { key: "A", text: "(E₂ + E₁) / h" },
        { key: "B", text: "(E₂ − E₁) / h" },
        { key: "C", text: "E₁ / ℏ" },
        { key: "D", text: "0 Hz" },
      ],
      correctKey: "B",
      explanation:
        "The interference cross-term in |c₁Ψ₁ + c₂Ψ₂|² oscillates at angular frequency (E₂ − E₁)/ℏ, i.e., f = (E₂ − E₁)/h.",
    },
    {
      id: "q8",
      question: "Why does the factor i = √(−1) appear in the TDSE iℏ ∂Ψ/∂t = ĤΨ?",
      options: [
        { key: "A", text: "So probabilities decay to zero" },
        {
          key: "B",
          text: "It produces unitary complex phase rotation e^(−iEt/ℏ) that conserves total probability ∫|Ψ|² dx = 1",
        },
        { key: "C", text: "Because energy is imaginary" },
        { key: "D", text: "To make Ψ discontinuous" },
      ],
      correctKey: "B",
      explanation:
        "Without i, solutions would grow or decay exponentially rather than conserving total probability.",
    },
  ],
  practiceProblems: [
    {
      number: "01",
      title: "Time-Dependent Phase Evaluation",
      prompt:
        "Write the full time-dependent stationary state $\\Psi_1(x, t)$ for a 1D box ground state with energy $E_1$, and show explicitly that $\\int_0^L |\\Psi_1(x, t)|^2\\,dx = 1$ at all times $t$.",
      solution:
        "$\\Psi_1(x,t) = \\sqrt{2/L}\\sin(\\pi x/L)e^{-iE_1 t/\\hbar}$. Taking $|\\Psi_1|^2 = \\Psi_1^*\\Psi_1$ cancels $e^{+iE_1 t/\\hbar}e^{-iE_1 t/\\hbar} = 1$, leaving $\\int_0^L (2/L)\\sin^2(\\pi x/L)\\,dx = 1$ independent of $t$.",
      answer:
        "$\\Psi_1(x,t) = \\sqrt{2/L}\\sin(\\pi x/L)e^{-iE_1 t/\\hbar}$; norm $= 1$ for all $t$.",
    },
    {
      number: "02",
      title: "Period of a Superposition Beat",
      prompt:
        "Two molecular states differ by $\\Delta E = 1.0\\ \\text{eV}$ ($1.602 \\times 10^{-19}\\ \\text{J}$). Calculate the oscillation period $T = h / \\Delta E$ of their superposition probability density.",
      solution:
        "$T = (6.626 \\times 10^{-34}) / (1.602 \\times 10^{-19}) \\approx 4.14 \\times 10^{-15}\\ \\text{s}$ ($4.14\\ \\text{femtoseconds}$—the timescale of electronic motion!).",
      answer: "$4.14\\ \\text{fs}$.",
    },
    {
      number: "03",
      title: "Why Static Orbitals Do Not Radiate",
      prompt:
        "Explain why an electron in an atomic stationary state does not emit light continuously, whereas a superposition of $1s$ and $2p$ oscillates like an electric dipole.",
      solution:
        "A single stationary eigenstate has static $|\\Psi|^2$, so its charge distribution does not accelerate or oscillate. A superposition creates an oscillating charge cloud at $(E_2 - E_1)/h$ that couples to electromagnetic radiation.",
      answer:
        "Single eigenstates have static $|\\Psi|^2$; superpositions have oscillating charge density.",
    },
  ],
  takeaways: [
    "The TDSE iℏ ∂Ψ/∂t = ĤΨ governs general quantum time evolution.",
    "For static potentials V(x), separation of variables yields the TISE Ĥψ = Eψ and phase e^(−iEt/ℏ).",
    "Stationary states have constant |Ψ(x,t)|² over time.",
    "Superpositions of different energy eigenstates oscillate at frequency (E₂ − E₁)/h.",
  ],
  furtherLearning: [
    {
      moduleLabel: "Module 2 · Lesson 12",
      title: "Operators and Observables",
      description: "Examine the operator Ĥ and how measurable quantities are represented.",
      href: "/modules/quantum-mechanics/operators-observables",
    },
    {
      moduleLabel: "Module 4 · Lesson 18",
      title: "Electronic Transitions",
      description:
        "See how time-dependent light fields drive transitions between molecular orbitals.",
    },
  ],
  references: [
    {
      source: "OpenStax · University Physics Volume 3",
      title: "Chapter 7 — Quantum Mechanics",
      description: "Time-dependent vs. time-independent Schrödinger equations.",
      url: "https://openstax.org/books/university-physics-volume-3/pages/7-introduction",
    },
    {
      source: "MIT OpenCourseWare · 8.04",
      title: "Quantum Physics I",
      description: "Stationary states and time evolution of superpositions.",
      url: "https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/",
    },
  ],
  previous: {
    label: "Previous",
    title: "Lesson 10 — Schrödinger Equation",
    to: "/modules/quantum-mechanics/schrodinger-equation",
  },
  next: {
    label: "Next",
    title: "Lesson 12 — Operators and Observables",
    to: "/modules/quantum-mechanics/operators-observables",
  },
};

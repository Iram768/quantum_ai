import type { LessonData } from "./types";

export const QM_LESSON_06: LessonData = {
  id: "02-06",
  eyebrow: "MODULE 02 · LESSON 06",
  title: "Heisenberg Uncertainty Principle",
  introParagraphs: [
    "In everyday life, you can measure both where a car is and how fast it is moving at the exact same instant—the more careful your instruments, the smaller the error. At the atomic scale, nature imposes a fundamental limit that no instrument can bypass.",
    "Formulated by Werner Heisenberg in 1927, the uncertainty principle reveals that position and momentum cannot both be arbitrarily sharp at the same time—not because of clumsy equipment, but because quantum particles are described by wave packets.",
  ],
  readingTime: "25–30 minutes",
  level: "Beginner to Intermediate",
  prerequisite: "Lesson 5 — de Broglie Wavelength",
  moduleTitle: "Introduction to Quantum Mechanics",
  moduleSlug: "quantum-mechanics",
  lessonListHref: "/modules/quantum-mechanics#explore-lessons",
  lessonListLabel: "Return to Module 2 Lesson List",
  objectives: [
    "State the Heisenberg uncertainty principle mathematically and conceptually.",
    "Explain why wave packets inevitably link position spread Δx and momentum spread Δp.",
    "Distinguish intrinsic quantum uncertainty from ordinary experimental measurement error.",
    "Calculate minimum momentum uncertainty given a spatial confinement Δx.",
    "Understand why electrons cannot spiral into the nucleus and remain localized there.",
  ],
  sections: [
    {
      id: "wave-packets-origin",
      number: "01",
      title: "Why Waves Cannot Be Both Sharp in Position and Wavelength",
      blocks: [
        {
          kind: "paragraph",
          text: "Think about a pure sine wave extending forever in space. Its wavelength $\\lambda$—and therefore its de Broglie momentum $p = h/\\lambda$—is completely exact. Yet where *is* the wave? It is spread across all of space, so its position uncertainty $\\Delta x$ is infinite!",
        },
        {
          kind: "paragraph",
          text: "To localize a quantum particle into a small region $\\Delta x$, you must add together (superpose) many different wavelengths so they interfere constructively in one spot and cancel everywhere else. That localized pulse is called a **wave packet**. The tighter you squeeze $\\Delta x$, the wider the range of wavelengths—and hence momentum spread $\\Delta p$—you need to build it.",
        },
        {
          kind: "interactive",
          widget: "wave-packet",
        },
      ],
    },
    {
      id: "mathematical-statement",
      number: "02",
      title: "The Uncertainty Inequality",
      blocks: [
        {
          kind: "paragraph",
          text: "In quantum mechanics, the standard deviations (spreads) of position $\\Delta x$ and momentum $\\Delta p_x$ for any quantum state satisfy the **Heisenberg–Kennard uncertainty relation**:",
        },
        {
          kind: "equation",
          tex: "\\Delta x\\,\\Delta p_x \\ge \\frac{\\hbar}{2} = \\frac{h}{4\\pi}",
          caption:
            "Where $\\hbar = h / (2\\pi) \\approx 1.055 \\times 10^{-34}\\ \\text{J}\\cdot\\text{s}$ is the reduced Planck constant.",
        },
        {
          kind: "notation",
          items: [
            {
              symbol: "\\Delta x",
              meaning:
                "Standard deviation (spread) of position measurements across identically prepared systems.",
            },
            {
              symbol: "\\Delta p_x",
              meaning: "Standard deviation (spread) of $x$-momentum measurements.",
            },
            {
              symbol: "\\hbar / 2",
              meaning:
                "Fundamental minimum product ($\\approx 5.27 \\times 10^{-35}\\ \\text{J}\\cdot\\text{s}$).",
            },
          ],
        },
        {
          kind: "paragraph",
          text: "A related **energy–time uncertainty relation**, $\\Delta E\\,\\Delta t \\gtrsim \\hbar / 2$, connects the energy width $\\Delta E$ of an unstable state to its lifetime $\\Delta t$. Note carefully that in standard quantum mechanics, time $t$ is a parameter rather than a measurement operator like $\\hat{x}$ or $\\hat{p}_x$, so this relation describes how fast a state's observables evolve rather than an operator commutator.",
        },
      ],
    },
    {
      id: "not-instrument-flaw",
      number: "03",
      title: "Intrinsic Property of Nature, Not Clumsy Instruments",
      blocks: [
        {
          kind: "quote",
          text: "**Common Pitfall — The Observer Effect Myth:** The uncertainty principle is often introduced by imagining light photons bumping into an electron while we try to look at it. While measurement disturbance is real, Heisenberg's inequality is deeper: **even before any measurement occurs**, a quantum state itself cannot simultaneously possess an exact position and an exact momentum.",
        },
        {
          kind: "paragraph",
          text: "You can also observe this trade-off directly in single-slit diffraction: narrowing a slit (reducing $\\Delta y$) causes the beam passing through to fan out wider horizontally (increasing $\\Delta p_y$).",
        },
        {
          kind: "interactive",
          widget: "double-slit",
        },
      ],
    },
    {
      id: "atomic-stability-chemistry",
      number: "04",
      title: "Why Atoms Do Not Collapse",
      blocks: [
        {
          kind: "paragraph",
          text: "In classical electromagnetism, a negatively charged electron orbiting a positive nucleus should radiate energy and spiral inward in a fraction of a nanosecond. Quantum uncertainty prevents this collapse: squeezing the electron into a nuclear radius ($\\Delta x \\sim 10^{-15}\\ \\text{m}$) forces $\\Delta p$—and therefore kinetic energy—to become enormous, far exceeding the electrostatic attraction.",
        },
        {
          kind: "paragraph",
          text: "The ground state of an atom is a balance between electrostatic attraction (pulling the electron inward) and **quantum confinement kinetic energy** (resisting excessive localization), fixing the characteristic size of atoms near $0.1\\ \\text{nm}$ ($1\\ \\text{\\AA}$).",
        },
      ],
    },
  ],
  workedExamples: [
    {
      number: "01",
      title: "Electron Confined in an Atom",
      prompt:
        "Suppose an electron's position is localized within $\\Delta x = 0.10\\ \\text{nm}$ ($1.0 \\times 10^{-10}\\ \\text{m}$). Find the minimum uncertainty in its momentum $\\Delta p_x$ and speed $\\Delta v_x$.",
      equation: "\\Delta p_{\\min} = \\dfrac{\\hbar}{2\\Delta x}",
      steps: [
        {
          text: "Compute minimum momentum spread:",
          tex: "\\Delta p_{\\min} = \\dfrac{1.055 \\times 10^{-34}\\ \\text{J}\\cdot\\text{s}}{2 \\times 1.0 \\times 10^{-10}\\ \\text{m}} = 5.27 \\times 10^{-25}\\ \\text{kg}\\cdot\\text{m/s}",
        },
        {
          text: "Divide by electron mass $m_e = 9.109 \\times 10^{-31}\\ \\text{kg}$:",
          tex: "\\Delta v_{\\min} = \\dfrac{5.27 \\times 10^{-25}}{9.109 \\times 10^{-31}} \\approx 5.8 \\times 10^5\\ \\text{m/s}",
        },
      ],
      answer:
        "$\\Delta p_{\\min} \\approx 5.27 \\times 10^{-25}\\ \\text{kg}\\cdot\\text{m/s}$, $\\Delta v_{\\min} \\approx 5.8 \\times 10^5\\ \\text{m/s}$",
    },
    {
      number: "02",
      title: "Why Uncertainty Is Invisible for a Dust Grain",
      prompt:
        "A $1.0\\ \\mu\\text{g}$ ($1.0 \\times 10^{-9}\\ \\text{kg}$) dust particle has its position measured to $\\Delta x = 1.0 \\times 10^{-6}\\ \\text{m}$. What is $\\Delta v_{\\min}$?",
      equation: "\\Delta v_{\\min} = \\dfrac{\\hbar}{2m\\Delta x}",
      steps: [
        {
          text: "Compute $\\Delta p_{\\min}$:",
          tex: "\\Delta p_{\\min} = \\dfrac{1.055 \\times 10^{-34}}{2 \\times 10^{-6}} = 5.27 \\times 10^{-29}\\ \\text{kg}\\cdot\\text{m/s}",
        },
        {
          text: "Divide by mass:",
          tex: "\\Delta v_{\\min} = \\dfrac{5.27 \\times 10^{-29}}{1.0 \\times 10^{-9}} = 5.27 \\times 10^{-20}\\ \\text{m/s}",
        },
      ],
      answer: "$5.27 \\times 10^{-20}\\ \\text{m/s}$ (completely negligible)",
    },
    {
      number: "03",
      title: "Doubling Spatial Confinement",
      prompt:
        "If a quantum particle is squeezed into a region one-third as wide ($\\Delta x' = \\Delta x / 3$), how does the minimum momentum spread change?",
      equation: "\\Delta p_{\\min} = \\dfrac{\\hbar}{2\\Delta x}",
      steps: [
        {
          text: "Since $\\Delta p_{\\min} = \\hbar / (2\\Delta x)$, dividing $\\Delta x$ by $3$ multiplies $\\Delta p_{\\min}$ by $3$.",
        },
      ],
      answer: "Minimum momentum spread increases by a factor of $3$.",
    },
  ],
  misconceptions: [
    {
      title: "The uncertainty principle is caused by imperfect sensors or clumsy measurements.",
      explanation:
        "Even with idealized, zero-defect apparatus, a quantum wave packet cannot simultaneously have Δx = 0 and Δp = 0. It is a mathematical property of wavefunctions.",
    },
    {
      title: "We cannot measure position accurately at all.",
      explanation:
        "You can measure position arbitrarily accurately (making Δx very small); the trade-off is that momentum becomes correspondingly broad (Δp very large).",
    },
    {
      title: "Electrons sit motionless at a fixed radius inside an atom.",
      explanation:
        "Confinement to an atomic orbital guarantees nonzero momentum spread and nonzero kinetic energy (zero-point energy).",
    },
  ],
  quiz: [
    {
      id: "q1",
      question:
        "Which inequality expresses the Heisenberg uncertainty principle for position and momentum?",
      options: [
        { key: "A", text: "Δx Δpₓ ≤ ℏ / 2" },
        { key: "B", text: "Δx Δpₓ ≥ ℏ / 2" },
        { key: "C", text: "Δx / Δpₓ = h" },
        { key: "D", text: "Δx + Δpₓ ≥ h" },
      ],
      correctKey: "B",
      explanation:
        "The product of the position and momentum standard deviations must be at least ℏ / 2.",
    },
    {
      id: "q2",
      question:
        "If a wavefunction has a very narrow peak in space (small Δx), what must be true about its momentum distribution?",
      options: [
        { key: "A", text: "It is also very narrow" },
        { key: "B", text: "It is broad (large Δpₓ)" },
        { key: "C", text: "Its momentum is zero" },
        { key: "D", text: "It violates energy conservation" },
      ],
      correctKey: "B",
      explanation:
        "Localizing a wave packet in space requires superposing a wide range of wavelengths/momenta, increasing Δpₓ.",
    },
    {
      id: "q3",
      question: "What does ℏ (h-bar) equal?",
      options: [
        { key: "A", text: "2πh" },
        { key: "B", text: "h / (2π)" },
        { key: "C", text: "h²" },
        { key: "D", text: "h / 4" },
      ],
      correctKey: "B",
      explanation: "The reduced Planck constant is defined as ℏ = h / (2π).",
    },
    {
      id: "q4",
      question:
        "Why does the uncertainty principle prevent electrons from collapsing into the nucleus?",
      options: [
        { key: "A", text: "Electrons repel protons at short range" },
        {
          key: "B",
          text: "Confining an electron to nuclear size forces an enormous kinetic energy via Δp",
        },
        { key: "C", text: "The nucleus has no electric charge" },
        { key: "D", text: "Planck's constant becomes infinite near the nucleus" },
      ],
      correctKey: "B",
      explanation:
        "Extreme spatial confinement forces huge momentum spread and kinetic energy, making collapse energetically unfavourable.",
    },
    {
      id: "q5",
      question:
        "Does the uncertainty principle forbid measuring either position alone or momentum alone accurately?",
      options: [
        { key: "A", text: "Yes, neither can ever be measured accurately" },
        {
          key: "B",
          text: "No—either one can be arbitrarily sharp individually, at the expense of the other",
        },
        { key: "C", text: "It only applies to neutrons" },
        { key: "D", text: "It only applies at absolute zero" },
      ],
      correctKey: "B",
      explanation:
        "The constraint is on the product Δx Δpₓ; making one very small simply forces the other to be large.",
    },
    {
      id: "q6",
      question: "Why does quantum uncertainty not affect everyday macroscopic objects noticeably?",
      options: [
        {
          key: "A",
          text: "Because ℏ/2 ≈ 5.27 × 10⁻³⁵ J·s is tiny compared to macroscopic masses and momenta",
        },
        { key: "B", text: "Because macroscopic objects contain no electrons" },
        { key: "C", text: "Because classical objects do not obey conservation of momentum" },
        { key: "D", text: "Because gravity cancels ℏ" },
      ],
      correctKey: "A",
      explanation:
        "The minimum uncertainty product is 10⁻³⁵ J·s, orders of magnitude smaller than macroscopic measurement tolerances.",
    },
    {
      id: "q7",
      question:
        "An electron is confined within Δx = 0.20 nm (2.0 × 10⁻¹⁰ m). What is its minimum momentum uncertainty Δp_min = ℏ / (2Δx)?",
      options: [
        { key: "A", text: "2.64 × 10⁻²⁵ kg·m/s" },
        { key: "B", text: "5.27 × 10⁻²⁵ kg·m/s" },
        { key: "C", text: "1.05 × 10⁻³⁴ kg·m/s" },
        { key: "D", text: "0" },
      ],
      correctKey: "A",
      explanation: "Δp_min = (1.055 × 10⁻³⁴) / (2 × 2.0 × 10⁻¹⁰) ≈ 2.64 × 10⁻²⁵ kg·m/s.",
    },
    {
      id: "q8",
      question:
        "How should the energy–time relation ΔE Δt ≳ ℏ/2 be interpreted in standard quantum mechanics?",
      options: [
        { key: "A", text: "Time t is an ordinary position-like operator" },
        {
          key: "B",
          text: "It links the energy width ΔE of an unstable state to its lifetime/evolution timescale Δt",
        },
        { key: "C", text: "Energy conservation is violated permanently" },
        { key: "D", text: "Clocks cannot measure seconds" },
      ],
      correctKey: "B",
      explanation:
        "Time is a parameter rather than an operator; ΔE Δt ≳ ℏ/2 relates spectral line widths to state lifetimes.",
    },
  ],
  practiceProblems: [
    {
      number: "01",
      title: "Nuclear Confinement Energy Estimate",
      prompt:
        "If an electron were confined inside an atomic nucleus of diameter $\\Delta x = 2.0 \\times 10^{-15}\\ \\text{m}$, calculate $\\Delta p_{\\min}$ and estimate the resulting kinetic energy $\\Delta p_{\\min}^2 / (2m_e)$ in MeV.",
      solution:
        "$\\Delta p_{\\min} = \\hbar / (2\\Delta x) = (1.055 \\times 10^{-34}) / (4.0 \\times 10^{-15}) \\approx 2.64 \\times 10^{-20}\\ \\text{kg}\\cdot\\text{m/s}$. Non-relativistically, $K \\approx (2.64 \\times 10^{-20})^2 / (2 \\times 9.109 \\times 10^{-31}) \\approx 3.8 \\times 10^{-10}\\ \\text{J} \\approx 2400\\ \\text{MeV}$ (vastly exceeding electrostatic binding!).",
      answer:
        "$\\Delta p_{\\min} \\approx 2.64 \\times 10^{-20}\\ \\text{kg}\\cdot\\text{m/s}$ (impossible MeV-scale kinetic energy).",
    },
    {
      number: "02",
      title: "Spectral Line Broadening via ΔE Δt",
      prompt:
        "An excited atomic state has a short lifetime $\\Delta t = 1.0 \\times 10^{-8}\\ \\text{s}$. Estimate its minimum natural energy width $\\Delta E \\approx \\hbar / (2\\Delta t)$ in eV.",
      solution:
        "$\\Delta E \\approx (1.055 \\times 10^{-34}) / (2 \\times 10^{-8}) = 5.27 \\times 10^{-27}\\ \\text{J} \\approx 3.3 \\times 10^{-8}\\ \\text{eV}$.",
      answer: "$3.3 \\times 10^{-8}\\ \\text{eV}$ (natural linewidth).",
    },
    {
      number: "03",
      title: "Wave Packet Trade-Off",
      prompt:
        "Why does a pure monochromatic sine wave $\\sin(kx)$ have $\\Delta p = 0$ yet $\\Delta x = \\infty$?",
      solution:
        "A single wave vector $k$ fixes $p = \\hbar k$ with zero uncertainty, but $\\sin(kx)$ oscillates with constant amplitude from $-\\infty$ to $+\\infty$, giving infinite spatial spread.",
      answer: "Exact wavelength implies infinite spatial extent.",
    },
  ],
  takeaways: [
    "Position and momentum spreads obey Δx Δpₓ ≥ ℏ / 2.",
    "This trade-off arises naturally from wave packets: localizing a wave requires superposing many wavelengths.",
    "Quantum uncertainty is an intrinsic property of quantum states, not a defect in measuring instruments.",
    "Confinement kinetic energy explains why atoms have finite radii (~0.1 nm) instead of collapsing.",
  ],
  furtherLearning: [
    {
      moduleLabel: "Module 2 · Lesson 7",
      title: "Quantization of Energy",
      description: "See how confinement also forces energy levels to become discrete.",
      href: "/modules/quantum-mechanics/quantization-of-energy",
    },
    {
      moduleLabel: "Module 2 · Lesson 12",
      title: "Operators and Observables",
      description: "Learn the commutator [x̂, p̂ₓ] = iℏ behind the uncertainty principle.",
      href: "/modules/quantum-mechanics/operators-observables",
    },
  ],
  references: [
    {
      source: "OpenStax · University Physics Volume 3",
      title: "Chapter 7 — Quantum Mechanics",
      description: "Wavefunctions, wave packets, and the Heisenberg uncertainty relation.",
      url: "https://openstax.org/books/university-physics-volume-3/pages/7-introduction",
    },
    {
      source: "MIT OpenCourseWare · 8.04",
      title: "Quantum Physics I",
      description: "Lectures on wave packets, Fourier transforms, and uncertainty.",
      url: "https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/",
    },
  ],
  previous: {
    label: "Previous",
    title: "Lesson 5 — de Broglie Wavelength",
    to: "/modules/quantum-mechanics/de-broglie-wavelength",
  },
  next: {
    label: "Next",
    title: "Lesson 7 — Quantization of Energy",
    to: "/modules/quantum-mechanics/quantization-of-energy",
  },
};

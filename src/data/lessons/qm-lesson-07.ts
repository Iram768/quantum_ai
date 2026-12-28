import type { LessonData } from "./types";

export const QM_LESSON_07: LessonData = {
  id: "02-07",
  eyebrow: "MODULE 02 · LESSON 07",
  title: "Quantization of Energy",
  introParagraphs: [
    "In classical physics, a swinging pendulum or an orbiting planet can be given any amount of energy simply by pushing it slightly harder. Yet when electrons are confined inside atoms or molecules, their allowed energies come only in discrete steps.",
    "Understanding why confinement produces quantized energy levels—and how transitions between those levels produce atomic and molecular spectra—is the bridge from wave mechanics to chemistry.",
  ],
  readingTime: "25–30 minutes",
  level: "Beginner to Intermediate",
  prerequisite: "Lesson 6 — Heisenberg Uncertainty Principle",
  moduleTitle: "Introduction to Quantum Mechanics",
  moduleSlug: "quantum-mechanics",
  lessonListHref: "/modules/quantum-mechanics#explore-lessons",
  lessonListLabel: "Return to Module 2 Lesson List",
  objectives: [
    "Explain what energy quantization means and contrast it with continuous classical energy.",
    "Understand why spatial confinement (boundary conditions) forces discrete energy levels.",
    "Read and interpret an energy-level diagram, including ground state and excited states.",
    "Relate photon absorption and emission to energy differences ΔE = hf.",
    "Understand zero-point energy as a consequence of quantum confinement.",
  ],
  sections: [
    {
      id: "continuous-vs-discrete",
      number: "01",
      title: "Continuous Classical Energy vs. Discrete Quantum Steps",
      blocks: [
        {
          kind: "paragraph",
          text: "On a smooth ramp, a ball can rest at any height, giving it any continuous value of potential energy. Quantum systems that are **bound or confined** behave more like a staircase: only specific **allowed energy levels** $E_1, E_2, E_3, \\dots$ exist, with forbidden gaps in between.",
        },
        {
          kind: "paragraph",
          text: "The lowest possible allowed energy $E_1$ is called the **ground state**. Higher levels ($E_2, E_3, \\dots$) are **excited states**. Notice that **unconfined (free) particles** can still have continuous energies—quantization arises specifically from **confinement**.",
        },
        {
          kind: "interactive",
          widget: "classical-vs-quantum",
        },
      ],
    },
    {
      id: "confinement-boundary-conditions",
      number: "02",
      title: "Why Confinement Causes Quantization",
      blocks: [
        {
          kind: "paragraph",
          text: "Think of a guitar string fixed at both ends of length $L$. Because the ends cannot move, only standing waves that complete an integer number $n$ of half-wavelengths fit inside $L$: $L = n(\\lambda/2)$. Any other wavelength cancels itself out.",
        },
        {
          kind: "paragraph",
          text: "For a confined particle of mass $m$ in a 1D box of width $L$, combining the standing-wave condition $\\lambda_n = 2L/n$ with de Broglie's $p_n = h/\\lambda_n$ yields quantized kinetic energies:",
        },
        {
          kind: "equation",
          tex: "E_n = \\frac{p_n^2}{2m} = \\frac{n^2 h^2}{8mL^2}, \\qquad n = 1, 2, 3, \\dots",
          caption:
            "Allowed energies of a particle in a 1D infinite potential well of width $L$. Notice $E_1 > 0$ (zero-point energy).",
        },
        {
          kind: "quote",
          text: "**Zero-Point Energy ($E_1 > 0$):** Because $n = 0$ would mean $\\psi = 0$ everywhere (no particle at all!), the lowest state $n = 1$ still has nonzero energy $E_1 = h^2/(8mL^2)$. A confined quantum particle can never be completely at rest.",
        },
      ],
    },
    {
      id: "transitions-and-spectra",
      number: "03",
      title: "Quantum Jumps: Absorption and Emission",
      blocks: [
        {
          kind: "paragraph",
          text: "An atom or molecule can move between energy levels by absorbing or emitting a photon whose energy **exactly matches the gap** $\\Delta E$ between the initial and final states:",
        },
        {
          kind: "equation",
          tex: "\\Delta E = |E_{\\text{final}} - E_{\\text{initial}}| = hf = \\frac{hc}{\\lambda}",
          caption:
            "Bohr frequency condition linking level spacing $\\Delta E$ to the frequency $f$ or wavelength $\\lambda$ of absorbed/emitted light.",
        },
        {
          kind: "interactive",
          widget: "energy-levels",
        },
      ],
    },
    {
      id: "chemistry-relevance",
      number: "04",
      title: "Quantization in Molecular Chemistry",
      blocks: [
        {
          kind: "paragraph",
          text: "Every branch of spectroscopy in chemistry relies on energy quantization: **UV–Vis spectroscopy** probes quantized electronic orbital transitions, **IR spectroscopy** probes quantized molecular vibrations, and **NMR spectroscopy** probes quantized nuclear spin states in a magnetic field.",
        },
      ],
    },
  ],
  workedExamples: [
    {
      number: "01",
      title: "Photon Emitted in a Transition",
      prompt:
        "An electron drops from $E_3 = -1.51\\ \\text{eV}$ to $E_2 = -3.40\\ \\text{eV}$ in hydrogen. Find the emitted photon energy in eV and its wavelength in nm ($hc \\approx 1240\\ \\text{eV}\\cdot\\text{nm}$).",
      equation: "\\Delta E = E_3 - E_2, \\quad \\lambda = \\dfrac{hc}{\\Delta E}",
      steps: [
        { text: "Energy difference: $\\Delta E = -1.51 - (-3.40) = 1.89\\ \\text{eV}$." },
        {
          text: "Wavelength:",
          tex: "\\lambda = \\dfrac{1240\\ \\text{eV}\\cdot\\text{nm}}{1.89\\ \\text{eV}} \\approx 656\\ \\text{nm}",
        },
      ],
      answer:
        "$\\Delta E = 1.89\\ \\text{eV}$, $\\lambda \\approx 656\\ \\text{nm}$ (red Balmer-alpha line)",
    },
    {
      number: "02",
      title: "Scaling of Particle-in-a-Box Levels",
      prompt:
        "If the ground-state energy ($n=1$) of a particle in a box is $2.0\\ \\text{eV}$, what are the energies of $n=2$ and $n=3$?",
      equation: "E_n = n^2 E_1",
      steps: [
        { text: "$E_2 = 2^2 \\times 2.0\\ \\text{eV} = 8.0\\ \\text{eV}$." },
        { text: "$E_3 = 3^2 \\times 2.0\\ \\text{eV} = 18.0\\ \\text{eV}$." },
      ],
      answer: "$E_2 = 8.0\\ \\text{eV}$, $E_3 = 18.0\\ \\text{eV}$",
    },
    {
      number: "03",
      title: "Effect of Box Size on Energy Spacing",
      prompt:
        "In conjugated dye molecules, longer carbon chains act like wider 1D boxes ($L$ increases). What happens to the HOMO–LUMO energy gap?",
      equation: "E_n = \\dfrac{n^2 h^2}{8mL^2}",
      steps: [
        {
          text: "Because $L$ is in the denominator, increasing $L$ decreases all energies and shrinks the gap $\\Delta E$ between adjacent levels, shifting absorption to longer wavelengths (red-shift).",
        },
      ],
      answer: "The energy gap $\\Delta E$ decreases as box length $L$ increases.",
    },
  ],
  misconceptions: [
    {
      title:
        "All energies in the universe are always quantized, even for a free particle in empty space.",
      explanation:
        "Free, unconfined particles have a continuous energy spectrum. Quantization occurs when boundary conditions or attractive potentials confine a particle.",
    },
    {
      title: "Energy levels in every quantum system are evenly spaced.",
      explanation:
        "Only the harmonic oscillator has evenly spaced levels. In a 1D box, spacing grows (Eₙ ∝ n²); in the hydrogen atom, levels get closer together near E = 0 (Eₙ ∝ −1/n²).",
    },
    {
      title: "At T = 0 K, a confined electron has zero energy.",
      explanation:
        "A confined particle can only drop to n = 1, which still has nonzero zero-point energy E₁ > 0.",
    },
  ],
  quiz: [
    {
      id: "q1",
      question: "What causes the energy of a bound electron to become quantized?",
      options: [
        { key: "A", text: "Friction with the nucleus" },
        { key: "B", text: "Spatial confinement and wave boundary conditions" },
        { key: "C", text: "Relativistic mass increase" },
        { key: "D", text: "Gravitational attraction" },
      ],
      correctKey: "B",
      explanation:
        "Confining a matter wave imposes boundary conditions so only discrete standing-wave solutions can exist.",
    },
    {
      id: "q2",
      question: "What is the lowest allowed energy state of a quantum system called?",
      options: [
        { key: "A", text: "Zero-energy node" },
        { key: "B", text: "Ground state" },
        { key: "C", text: "Ionization state" },
        { key: "D", text: "Continuum state" },
      ],
      correctKey: "B",
      explanation:
        "The lowest-energy bound state is the ground state; all higher bound levels are excited states.",
    },
    {
      id: "q3",
      question: "For a particle in a 1D box, how does Eₙ depend on the quantum number n?",
      options: [
        { key: "A", text: "Eₙ ∝ n" },
        { key: "B", text: "Eₙ ∝ n²" },
        { key: "C", text: "Eₙ ∝ 1/n" },
        { key: "D", text: "Eₙ is independent of n" },
      ],
      correctKey: "B",
      explanation: "Eₙ = n²h² / (8mL²), so energy scales with n².",
    },
    {
      id: "q4",
      question:
        "When an atom emits a photon in a transition from E₂ to E₁, what is the photon's frequency?",
      options: [
        { key: "A", text: "f = (E₂ + E₁) / h" },
        { key: "B", text: "f = (E₂ − E₁) / h" },
        { key: "C", text: "f = h / (E₂ − E₁)" },
        { key: "D", text: "f = E₁ / h" },
      ],
      correctKey: "B",
      explanation: "By conservation of energy, hf = ΔE = E₂ − E₁, so f = (E₂ − E₁)/h.",
    },
    {
      id: "q5",
      question: "Why can't a particle in a box have n = 0 (zero energy)?",
      options: [
        {
          key: "A",
          text: "Because n = 0 corresponds to zero wavefunction everywhere, meaning no particle exists in the box",
        },
        { key: "B", text: "Because 0 is not a real number" },
        { key: "C", text: "Because photons would destroy the box" },
        { key: "D", text: "Because electrons have negative mass" },
      ],
      correctKey: "A",
      explanation:
        "Setting n = 0 makes ψ₀(x) = 0 everywhere, so the probability of finding the particle would be zero.",
    },
    {
      id: "q6",
      question:
        "If you make a confining box twice as wide (L → 2L), what happens to the ground-state energy E₁?",
      options: [
        { key: "A", text: "It becomes 4 times larger" },
        { key: "B", text: "It becomes 2 times larger" },
        { key: "C", text: "It becomes 1/4 as large" },
        { key: "D", text: "It stays unchanged" },
      ],
      correctKey: "C",
      explanation: "Because E₁ ∝ 1/L², doubling L divides E₁ by 2² = 4.",
    },
    {
      id: "q7",
      question:
        "An atom absorbs a photon of wavelength λ = 400 nm (hc ≈ 1240 eV·nm). What energy gap ΔE did the atom bridge?",
      options: [
        { key: "A", text: "1.55 eV" },
        { key: "B", text: "3.10 eV" },
        { key: "C", text: "6.20 eV" },
        { key: "D", text: "400 eV" },
      ],
      correctKey: "B",
      explanation: "ΔE = hc/λ = 1240 / 400 = 3.10 eV.",
    },
    {
      id: "q8",
      question:
        "Which statement accurately describes energy quantization across different quantum systems?",
      options: [
        { key: "A", text: "Every system in nature has Eₙ ∝ n²" },
        {
          key: "B",
          text: "Energy level patterns depend on the confining potential V(x); free particles have continuous energies",
        },
        { key: "C", text: "All systems have evenly spaced levels" },
        { key: "D", text: "Quantization only applies to photons" },
      ],
      correctKey: "B",
      explanation:
        "Different potentials (box, harmonic oscillator, Coulomb atom) yield different discrete spectra, while unbound particles are continuous.",
    },
  ],
  practiceProblems: [
    {
      number: "01",
      title: "Frequency and Wavelength from ΔE",
      prompt:
        "A molecular electronic transition requires $\\Delta E = 4.00 \\times 10^{-19}\\ \\text{J}$. Calculate the absorbed photon's frequency $f$ and wavelength $\\lambda$.",
      solution:
        "$f = \\Delta E / h = (4.00 \\times 10^{-19}) / (6.626 \\times 10^{-34}) = 6.04 \\times 10^{14}\\ \\text{Hz}$. $\\lambda = c / f = (2.998 \\times 10^8) / (6.04 \\times 10^{14}) = 496\\ \\text{nm}$ (blue-green).",
      answer: "$f = 6.04 \\times 10^{14}\\ \\text{Hz}$, $\\lambda = 496\\ \\text{nm}$.",
    },
    {
      number: "02",
      title: "1D Box Ground-State Energy",
      prompt:
        "Calculate the ground-state ($n=1$) energy in eV of an electron in a $1.0\\ \\text{nm}$ ($1.0 \\times 10^{-9}\\ \\text{m}$) 1D box.",
      solution:
        "$E_1 = h^2 / (8 m_e L^2) = (6.626 \\times 10^{-34})^2 / [8 (9.109 \\times 10^{-31})(1.0 \\times 10^{-9})^2] = 6.02 \\times 10^{-20}\\ \\text{J} = 0.376\\ \\text{eV}$.",
      answer: "$0.376\\ \\text{eV}$ ($6.02 \\times 10^{-20}\\ \\text{J}$).",
    },
    {
      number: "03",
      title: "Why Photon Energy ≠ Single State Energy",
      prompt:
        "Explain why an emission line in an atomic spectrum measures $|E_f - E_i|$ rather than $E_f$ alone.",
      solution:
        "A photon carries away only the *difference* in energy between the initial and final stationary states by conservation of energy: $hf = E_i - E_f$.",
      answer:
        "Spectroscopy measures energy differences $\\Delta E$, not absolute single-level energies.",
    },
  ],
  takeaways: [
    "Unconfined particles have continuous energies; confined particles have discrete (quantized) energy levels.",
    "Quantization arises because only specific standing matter waves satisfy the system's boundary conditions.",
    "Bound systems have a nonzero ground-state energy called zero-point energy.",
    "Absorption and emission of photons occur only at frequencies matching ΔE = hf.",
  ],
  furtherLearning: [
    {
      moduleLabel: "Module 2 · Lesson 8",
      title: "Wavefunctions and Their Physical Meaning",
      description: "Meet ψ(x), the mathematical function describing each quantized state.",
      href: "/modules/quantum-mechanics/wavefunctions",
    },
    {
      moduleLabel: "Module 2 · Lesson 10",
      title: "Schrödinger Equation",
      description: "See how quantized energies emerge directly as eigenvalues of Ĥψ = Eψ.",
      href: "/modules/quantum-mechanics/schrodinger-equation",
    },
  ],
  references: [
    {
      source: "OpenStax · University Physics Volume 3",
      title: "Chapter 7 — Quantum Mechanics",
      description: "Particle in a box, energy quantization, and atomic transitions.",
      url: "https://openstax.org/books/university-physics-volume-3/pages/7-introduction",
    },
    {
      source: "MIT OpenCourseWare · 5.61",
      title: "Physical Chemistry",
      description: "Particle-in-a-box model applied to conjugated organic molecules.",
      url: "https://ocw.mit.edu/courses/5-61-physical-chemistry-fall-2017/",
    },
  ],
  previous: {
    label: "Previous",
    title: "Lesson 6 — Heisenberg Uncertainty Principle",
    to: "/modules/quantum-mechanics/uncertainty-principle",
  },
  next: {
    label: "Next",
    title: "Lesson 8 — Wavefunctions and Their Physical Meaning",
    to: "/modules/quantum-mechanics/wavefunctions",
  },
};

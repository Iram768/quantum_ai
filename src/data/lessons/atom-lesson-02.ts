import type { LessonData } from "./types";

export const ATOM_LESSON_02: LessonData = {
  id: "03-02",
  eyebrow: "MODULE 03 · LESSON 02",
  title: "Hydrogen Atom and Its Quantum Mechanical Model",
  introParagraphs: [
    "The hydrogen atom—one proton and one electron—is the Rosetta Stone of quantum chemistry. It is the only neutral atom for which the non-relativistic Schrödinger equation can be solved **analytically in closed form**, giving us exact wavefunctions and exact energy levels without approximations.",
    "Even more remarkably, the mathematical concepts born from solving hydrogen—radial wavefunctions $R_{nl}(r)$, spherical harmonics $Y_l^{m_l}(\\theta,\\phi)$, quantum numbers $(n, l, m_l)$, and orbital degeneracy—form the basis set and conceptual language for every multi-electron atom and molecule in chemistry.",
  ],
  readingTime: "35–40 minutes",
  level: "Intermediate",
  prerequisite: "Lesson 1 — Structure of Atoms & Module 2 — Schrödinger Equation",
  moduleTitle: "Atomic Structure and Atomic Orbitals",
  moduleSlug: "atomic-structure",
  lessonListHref: "/modules/atomic-structure#explore-lessons",
  lessonListLabel: "Return to Module 3 Lesson List",
  objectives: [
    "Write the hydrogen atom Hamiltonian using reduced mass μ and the Coulomb potential V(r).",
    "Explain why reduced mass μ replaces electron mass mₑ for exact two-body center-of-mass separation.",
    "Understand separation of variables into radial wavefunction Rₙₗ(r) and spherical harmonics Yₗᵐ(θ, φ).",
    "Calculate hydrogen energy levels Eₙ = −13.6 / n² eV and transition wavelengths.",
    "Explain orbital degeneracy (n² spatial states per energy level n) and limitations of the non-relativistic Coulomb model.",
  ],
  sections: [
    {
      id: "hydrogen-hamiltonian",
      number: "01",
      title: "The Hydrogen Atom Hamiltonian and Reduced Mass",
      blocks: [
        {
          kind: "paragraph",
          text: "A hydrogen atom is a two-body system: a proton of mass $m_p$ and charge $+e$ attracting an electron of mass $m_e$ and charge $-e$ at separation distance $r$. In classical physics, the two particles orbit their shared center of mass; in quantum mechanics, separating center-of-mass motion leaves an effective one-body problem with **reduced mass** $\\mu$:",
        },
        {
          kind: "equation",
          tex: "\\mu = \\frac{m_e m_p}{m_e + m_p} \\approx 0.99946\\,m_e",
          caption:
            "Because $m_p \\approx 1836\\,m_e$, $\\mu$ is very close to $m_e$, yet including $\\mu$ accounts for nuclear motion (vital for isotope shifts like Deuterium vs. Hydrogen!).",
        },
        {
          kind: "paragraph",
          text: "Combining the 3D kinetic energy operator $-\\frac{\\hbar^2}{2\\mu}\\nabla^2$ with the attractive **Coulomb potential energy** $V(r) = -\\frac{e^2}{4\\pi\\epsilon_0 r}$ yields the hydrogen **time-independent Schrödinger equation**:",
        },
        {
          kind: "equation",
          tex: "\\hat{H}\\psi = E\\psi, \\qquad \\hat{H} = -\\frac{\\hbar^2}{2\\mu}\\nabla^2 - \\frac{e^2}{4\\pi\\epsilon_0 r}",
          caption: "The exact non-relativistic hydrogen Hamiltonian in SI units.",
        },
        {
          kind: "notation",
          items: [
            {
              symbol: "\\mu",
              meaning:
                "Reduced mass of the electron–proton pair ($\\approx 9.104 \\times 10^{-31}\\ \\text{kg}$).",
            },
            {
              symbol: "\\nabla^2",
              meaning: "Laplacian operator in 3D spherical coordinates $(r, \\theta, \\phi)$.",
            },
            {
              symbol: "\\epsilon_0",
              meaning:
                "Vacuum permittivity, $8.854 \\times 10^{-12}\\ \\text{C}^2\\text{N}^{-1}\\text{m}^{-2}$.",
            },
            { symbol: "r", meaning: "Distance between electron and proton ($r \\ge 0$)." },
          ],
        },
      ],
    },
    {
      id: "separation-spherical",
      number: "02",
      title: "Separation of Radial and Angular Variables",
      blocks: [
        {
          kind: "paragraph",
          text: "Because $V(r)$ depends **only on distance $r$** (spherically symmetric—independent of angles $\\theta$ and $\\phi$), we can factor the 3D wavefunction cleanly into a radial piece and an angular piece:",
        },
        {
          kind: "equation",
          tex: "\\psi_{n,l,m_l}(r,\\theta,\\phi) = R_{nl}(r)\\,Y_l^{m_l}(\\theta,\\phi)",
          caption:
            "Each factor introduces quantum numbers: $n$ and $l$ govern $R_{nl}(r)$; $l$ and $m_l$ govern the spherical harmonics $Y_l^{m_l}(\\theta,\\phi)$.",
        },
        {
          kind: "list",
          ordered: false,
          items: [
            "**Radial wavefunction $R_{nl}(r)$:** Controls how far the electron spreads from the nucleus and creates spherical **radial nodes** where $R_{nl}(r) = 0$.",
            "**Spherical harmonics $Y_l^{m_l}(\\theta,\\phi)$:** Universal angular functions for *any* central potential; they determine the 3D directional **shape** ($s, p, d, f$) and angular nodal planes/cones.",
          ],
        },
      ],
    },
    {
      id: "energy-levels-degeneracy",
      number: "03",
      title: "Quantized Energy Levels and Degeneracy",
      blocks: [
        {
          kind: "paragraph",
          text: "Requiring $R_{nl}(r)$ to remain finite at $r = 0$ and decay to zero as $r \\to \\infty$ forces energy to take only discrete negative values (bound states, $E < 0$ relative to an ionized free electron at $E = 0$):",
        },
        {
          kind: "equation",
          tex: "E_n = -\\frac{\\mu e^4}{2(4\\pi\\epsilon_0)^2\\hbar^2 n^2} \\approx -\\frac{13.606}{n^2}\\ \\text{eV}, \\qquad n = 1, 2, 3, \\dots",
          caption:
            "In hydrogen (without spin-orbit or relativistic corrections), $E_n$ depends **only** on $n$, not on $l$ or $m_l$!",
        },
        {
          kind: "paragraph",
          text: "Because $E_n$ depends solely on $n$, all $n^2$ spatial orbitals in shell $n$ (e.g., $2s$ and the three $2p$ orbitals for $n=2$) share the **exact same energy**—a property called **degeneracy**.",
        },
        {
          kind: "interactive",
          widget: "hydrogen-levels",
        },
      ],
    },
    {
      id: "orbital-prob-limitations",
      number: "04",
      title: "Probability Clouds and Limitations of the Simple Model",
      blocks: [
        {
          kind: "paragraph",
          text: "In the ground state ($1s$, $n=1, l=0, m_l=0$), $\\psi_{1s}(r) = \\frac{1}{\\sqrt{\\pi a_0^3}}e^{-r/a_0}$, where $a_0 \\approx 0.529\\ \\text{\\AA}$ is the **Bohr radius**. Notice that $|\\psi_{1s}|^2$ is spherically symmetric and highest right at the nucleus—yet the electron does not stay pinned there.",
        },
        {
          kind: "interactive",
          widget: "orbital-3d-viewer",
        },
        {
          kind: "quote",
          text: "**Limitations of the Simple Coulomb Model:** In real hydrogen, subtle **relativistic effects**, **spin–orbit coupling**, and the **Lamb shift** (QED) slightly split states of different $l$ and $j$. In multi-electron atoms, electron–electron repulsion breaks $l$-degeneracy completely (so $2s < 2p$).",
        },
      ],
    },
  ],
  workedExamples: [
    {
      number: "01",
      title: "Ionization Energy of Ground-State Hydrogen",
      prompt:
        "Calculate the minimum energy (in eV and $\\text{kJ/mol}$) required to ionize a hydrogen atom from its ground state ($n = 1$) to $n \\to \\infty$.",
      equation: "IE = E_\\infty - E_1 = 0 - (-13.606\\ \\text{eV})",
      steps: [
        { text: "Ground-state energy: $E_1 = -13.606 / 1^2 = -13.606\\ \\text{eV}$." },
        {
          text: "Ionized limit ($n \\to \\infty$): $E_\\infty = 0\\ \\text{eV}$, so $IE = 13.606\\ \\text{eV}$.",
        },
        {
          text: "Convert to $\\text{kJ/mol}$ ($1\\ \\text{eV/atom} = 96.485\\ \\text{kJ/mol}$): $13.606 \\times 96.485 \\approx 1312.8\\ \\text{kJ/mol}$.",
        },
      ],
      answer: "$13.61\\ \\text{eV}$ ($1313\\ \\text{kJ/mol}$)",
    },
    {
      number: "02",
      title: "Balmer-Alpha Emission Wavelength",
      prompt:
        "Find the wavelength (in nm) of the photon emitted when hydrogen relaxes from $n = 3$ to $n = 2$.",
      equation: "\\Delta E = E_3 - E_2, \\quad \\lambda = \\dfrac{hc}{\\Delta E}",
      steps: [
        {
          text: "$E_3 = -13.606 / 9 = -1.512\\ \\text{eV}$; $E_2 = -13.606 / 4 = -3.402\\ \\text{eV}$.",
        },
        { text: "$\\Delta E = -1.512 - (-3.402) = 1.890\\ \\text{eV}$." },
        {
          text: "$\\lambda = 1239.84\\ \\text{eV}\\cdot\\text{nm} / 1.890\\ \\text{eV} \\approx 656.0\\ \\text{nm}$ (red visible line).",
        },
      ],
      answer: "$656\\ \\text{nm}$",
    },
    {
      number: "03",
      title: "Degeneracy of the n = 3 Shell",
      prompt: "How many spatial orbitals in hydrogen have energy $E_3 = -13.6/9\\ \\text{eV}$?",
      equation: "\\text{Spatial degeneracy} = n^2",
      steps: [
        {
          text: "For $n = 3$, allowed subshells are $3s$ ($1$ orbital), $3p$ ($3$ orbitals), and $3d$ ($5$ orbitals).",
        },
        {
          text: "Total $= 1 + 3 + 5 = 9 = 3^2$ degenerate spatial orbitals (or $18$ spin-orbitals including spin).",
        },
      ],
      answer: "$9$ degenerate spatial orbitals.",
    },
  ],
  misconceptions: [
    {
      title: "In hydrogen, the 2s orbital has lower energy than the 2p orbitals.",
      explanation:
        "In a pure one-electron hydrogen atom (non-relativistic Coulomb model), 2s and 2p are strictly degenerate (same energy E₂ = −3.40 eV). Only in multi-electron atoms does electron shielding make 2s < 2p.",
    },
    {
      title:
        "The negative sign in Eₙ = −13.6/n² eV means the electron has negative mass or forbidden energy.",
      explanation:
        "Zero energy is defined as a separated proton and motionless free electron (r → ∞). Negative energy simply means the electron is bound and energy must be supplied to free it.",
    },
    {
      title: "The nucleus is completely motionless at the origin.",
      explanation:
        "Both proton and electron move around their center of mass; using reduced mass μ rather than mₑ accounts for this nuclear recoil.",
    },
    {
      title: "Every atom's energies obey Eₙ = −13.6/n² eV.",
      explanation:
        "That formula applies only to one-electron hydrogen (or −13.6 Z²/n² for one-electron ions like He⁺). Multi-electron atoms have electron–electron repulsion terms that cannot be solved analytically.",
    },
  ],
  quiz: [
    {
      id: "q1",
      question:
        "Why can the Schrödinger equation be solved analytically in closed form for hydrogen, unlike helium?",
      options: [
        { key: "A", text: "Helium has no nucleus" },
        {
          key: "B",
          text: "Hydrogen is a two-body central-force system with no electron–electron repulsion",
        },
        { key: "C", text: "Hydrogen electrons have zero mass" },
        { key: "D", text: "Helium violates the uncertainty principle" },
      ],
      correctKey: "B",
      explanation:
        "With only one electron and one nucleus, hydrogen reduces to an exact one-body central-potential problem.",
    },
    {
      id: "q2",
      question:
        "What does the potential energy V(r) = −e²/(4πε₀r) describe in the hydrogen Hamiltonian?",
      options: [
        { key: "A", text: "Gravitational attraction" },
        { key: "B", text: "Electrostatic Coulomb attraction between proton and electron" },
        { key: "C", text: "Strong nuclear force" },
        { key: "D", text: "Centrifugal repulsion" },
      ],
      correctKey: "B",
      explanation:
        "It is the attractive Coulomb potential between charges +e and −e separated by distance r.",
    },
    {
      id: "q3",
      question: "Why is reduced mass μ used in the hydrogen Hamiltonian instead of mₑ?",
      options: [
        { key: "A", text: "Because electrons lose mass near protons" },
        {
          key: "B",
          text: "To account exactly for the motion of both the electron and proton around their center of mass",
        },
        { key: "C", text: "To make the equation linear" },
        { key: "D", text: "To eliminate quantum numbers" },
      ],
      correctKey: "B",
      explanation:
        "Separating center-of-mass motion leaves relative motion governed by μ = mₑmₚ/(mₑ + mₚ).",
    },
    {
      id: "q4",
      question: "What is the energy of the n = 2 level in hydrogen?",
      options: [
        { key: "A", text: "−13.6 eV" },
        { key: "B", text: "−6.8 eV" },
        { key: "C", text: "−3.4 eV" },
        { key: "D", text: "+3.4 eV" },
      ],
      correctKey: "C",
      explanation: "E₂ = −13.6 / 2² = −13.6 / 4 = −3.4 eV.",
    },
    {
      id: "q5",
      question: "Why does ψₙₗₘ(r,θ,φ) separate into Rₙₗ(r) Yₗᵐ(θ,φ)?",
      options: [
        {
          key: "A",
          text: "Because the Coulomb potential V(r) depends only on radial distance r, not angles",
        },
        { key: "B", text: "Because θ and φ are always zero" },
        { key: "C", text: "Because electrons only move radially" },
        { key: "D", text: "Because Planck's constant is spherical" },
      ],
      correctKey: "A",
      explanation:
        "Spherical symmetry V(r) allows separation of variables into radial and angular factors.",
    },
    {
      id: "q6",
      question: "How many spatial orbitals in hydrogen are degenerate at n = 4?",
      options: [
        { key: "A", text: "4" },
        { key: "B", text: "8" },
        { key: "C", text: "16" },
        { key: "D", text: "32" },
      ],
      correctKey: "C",
      explanation: "Spatial degeneracy for shell n in hydrogen is n² = 4² = 16 orbitals.",
    },
    {
      id: "q7",
      question:
        "Which part of ψₙₗₘ(r,θ,φ) determines the directional shape (s, p, d, f) of an orbital?",
      options: [
        { key: "A", text: "Reduced mass μ" },
        { key: "B", text: "Spherical harmonics Yₗᵐ(θ,φ)" },
        { key: "C", text: "Only n" },
        { key: "D", text: "Vacuum permittivity ε₀" },
      ],
      correctKey: "B",
      explanation:
        "Angular dependence and nodal planes/cones come from the spherical harmonics Yₗᵐ(θ,φ).",
    },
    {
      id: "q8",
      question: "As n increases to very large values (n → ∞), what happens to Eₙ?",
      options: [
        { key: "A", text: "It approaches −∞" },
        { key: "B", text: "It approaches 0 eV (the ionization threshold)" },
        { key: "C", text: "It stays constant at −13.6 eV" },
        { key: "D", text: "It oscillates between +13.6 and −13.6 eV" },
      ],
      correctKey: "B",
      explanation: "As n → ∞, Eₙ = −13.6/n² → 0, where the electron becomes unbound.",
    },
  ],
  practiceProblems: [
    {
      number: "01",
      title: "Deuterium vs. Hydrogen Reduced Mass",
      prompt:
        "Deuterium ($^2\\text{H}$) has a nucleus roughly twice as heavy as protium ($^1\\text{H}$). Does deuterium's ground-state ionization energy increase or decrease slightly?",
      solution:
        "Increasing nuclear mass $m_N$ increases $\\mu = m_e m_N / (m_e + m_N)$ slightly closer to $m_e$. Since $|E_1| \\propto \\mu$, deuterium is slightly more tightly bound (by $\\sim 0.027\\%$).",
      answer: "Slightly increases (higher ionization energy).",
    },
    {
      number: "02",
      title: "Lyman-Alpha Photon Energy",
      prompt:
        "Calculate the energy (in eV) and wavelength (in nm) of a Lyman-alpha photon ($n = 2 \\to n = 1$) in hydrogen.",
      solution:
        "$\\Delta E = E_2 - E_1 = -3.402 - (-13.606) = 10.204\\ \\text{eV}$. Wavelength $\\lambda = 1239.84 / 10.204 \\approx 121.5\\ \\text{nm}$ (far UV).",
      answer: "$10.20\\ \\text{eV}$, $\\lambda \\approx 121.5\\ \\text{nm}$",
    },
    {
      number: "03",
      title: "One-Electron Ion He⁺",
      prompt:
        "For one-electron $\\text{He}^+$ ($Z = 2$), energies scale as $E_n = -13.6\\,Z^2/n^2\\ \\text{eV}$. Find its ground-state ionization energy.",
      solution:
        "$E_1(\\text{He}^+) = -13.6 \\times 2^2 / 1^2 = -54.4\\ \\text{eV}$, so $IE = 54.4\\ \\text{eV}$.",
      answer: "$54.4\\ \\text{eV}$",
    },
  ],
  takeaways: [
    "The hydrogen Hamiltonian Ĥ = −(ℏ²/2μ)∇² − e²/(4πε₀r) is exactly solvable in spherical coordinates.",
    "Wavefunctions factor into radial functions Rₙₗ(r) and spherical harmonics Yₗᵐ(θ,φ).",
    "Hydrogen bound energies are Eₙ = −13.6/n² eV, with n² degenerate spatial orbitals per shell n.",
    "Multi-electron atoms require approximate methods because electron–electron repulsion breaks l-degeneracy.",
  ],
  furtherLearning: [
    {
      moduleLabel: "Module 3 · Lesson 3",
      title: "Quantum Numbers",
      description: "See how n, l, mₗ, and mₛ arise and label every allowed electron state.",
      href: "/modules/atomic-structure/quantum-numbers",
    },
    {
      moduleLabel: "Module 3 · Lesson 13",
      title: "Radial and Angular Probability Distributions",
      description: "Inspect Rₙₗ(r) and Yₗᵐ(θ,φ) mathematically and graphically.",
      href: "/modules/atomic-structure/radial-angular-probability-distributions",
    },
  ],
  references: [
    {
      source: "OpenStax · University Physics Volume 3",
      title: "Section 8.1 — The Hydrogen Atom",
      description:
        "Schrödinger equation in spherical coordinates, quantum numbers, and hydrogen spectra.",
      url: "https://openstax.org/books/university-physics-volume-3/pages/8-1-the-hydrogen-atom",
    },
    {
      source: "MIT OpenCourseWare · 5.61",
      title: "Physical Chemistry",
      description: "Hydrogen atom Hamiltonian, reduced mass, and spherical harmonics.",
      url: "https://ocw.mit.edu/courses/5-61-physical-chemistry-fall-2017/",
    },
  ],
  previous: {
    label: "Previous",
    title: "Lesson 1 — Structure of Atoms",
    to: "/modules/atomic-structure/structure-of-atoms",
  },
  next: {
    label: "Next",
    title: "Lesson 3 — Quantum Numbers",
    to: "/modules/atomic-structure/quantum-numbers",
  },
};

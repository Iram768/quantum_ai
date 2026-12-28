import type { LessonData } from "./types";

export const ATOM_LESSON_11: LessonData = {
  id: "03-11",
  eyebrow: "MODULE 03 · LESSON 11",
  title: "Pauli Exclusion Principle",
  introParagraphs: [
    "If electrons simply sought the lowest available energy state, all $6$ electrons of Carbon or all $79$ electrons of Gold would pile into the $1s$ orbital—and every element in the universe would have nearly identical chemistry. Why doesn't matter collapse into a single $1s$ blob?",
    "In 1925, Wolfgang Pauli discovered the fundamental rule that builds the entire periodic table: **no two electrons in the same atom can occupy the identical complete quantum state**. Later, quantum mechanics revealed the deeper origin of this rule: electrons are **identical fermions** whose total multi-electron wavefunction must be **antisymmetric** under particle exchange.",
  ],
  readingTime: "30–35 minutes",
  level: "Intermediate",
  prerequisite: "Lesson 7 — Spin Quantum Number & Lesson 10 — Electron Configuration",
  moduleTitle: "Atomic Structure and Atomic Orbitals",
  moduleSlug: "atomic-structure",
  lessonListHref: "/modules/atomic-structure#explore-lessons",
  lessonListLabel: "Return to Module 3 Lesson List",
  objectives: [
    "State the Pauli exclusion principle in terms of the four quantum numbers (n, l, mₗ, mₛ).",
    "Explain why electrons are identical fermions (half-integer spin s = 1/2) and distinguish them from bosons.",
    "Write and interpret the two-electron antisymmetry condition Ψ(1, 2) = −Ψ(2, 1).",
    "Prove mathematically why Ψ(1, 2) vanishes if two electrons occupy the same spin-orbital.",
    "Explain how Pauli exclusion forces shell structure, the 2-electron-per-orbital limit, and chemical periodicity.",
  ],
  sections: [
    {
      id: "pauli-statement",
      number: "01",
      title: "The Pauli Exclusion Principle and Orbital Capacity",
      blocks: [
        {
          kind: "paragraph",
          text: "In an atom, every electron's state is specified by four quantum numbers $(n, l, m_l, m_s)$. The **Pauli exclusion principle** states: **no two electrons in the same atom can have the exact same set of all four quantum numbers**.",
        },
        {
          kind: "paragraph",
          text: "Because a spatial orbital $(n, l, m_l)$ only has two possible spin projections ($m_s = +1/2$ and $m_s = -1/2$), any single spatial orbital can hold **at most two electrons**, and they **must have opposite spins** (spin-paired, $\\uparrow\\downarrow$).",
        },
        {
          kind: "interactive",
          widget: "electron-config-builder",
        },
      ],
    },
    {
      id: "fermions-and-antisymmetry",
      number: "02",
      title: "Identical Fermions and Wavefunction Antisymmetry",
      blocks: [
        {
          kind: "paragraph",
          text: "Why does nature enforce this exclusion? In quantum mechanics, all electrons are **strictly indistinguishable**—you cannot paint electron 1 blue and electron 2 red. Swapping the labels of two electrons must leave all observable probability densities $|\\Psi(1, 2)|^2$ unchanged: $|\\Psi(2, 1)|^2 = |\\Psi(1, 2)|^2$.",
        },
        {
          kind: "paragraph",
          text: "This allows two fundamental classes of identical particles: **bosons** (integer spin $s = 0, 1, 2, \\dots$, symmetric: $\\Psi(1,2) = +\\Psi(2,1)$, such as photons) and **fermions** (half-integer spin $s = 1/2, 3/2, \\dots$, **antisymmetric**, such as electrons, protons, and neutrons):",
        },
        {
          kind: "equation",
          tex: "\\Psi(1, 2) = -\\Psi(2, 1)",
          caption:
            "Exchanging all coordinates (space and spin) of two electrons multiplies the total wavefunction $\\Psi$ by $-1$.",
        },
        {
          kind: "paragraph",
          text: "Look at what happens if you try to place both electrons into the **exact same spin-orbital** $\\chi$: then $\\Psi(1, 2) = \\chi(1)\\chi(2)$, so swapping $1 \\leftrightarrow 2$ gives $\\Psi(2,1) = \\Psi(1,2)$. Requiring $\\Psi(1,2) = -\\Psi(1,2)$ forces $\\Psi = 0$ everywhere—**zero probability of existing**! Instead, valid two-electron states use an antisymmetrized **Slater determinant**: $\\Psi(1,2) = \\frac{1}{\\sqrt{2}}[\\chi_a(1)\\chi_b(2) - \\chi_b(1)\\chi_a(2)]$.",
        },
      ],
    },
    {
      id: "periodic-table-consequence",
      number: "03",
      title: "Why Pauli Exclusion Creates the Periodic Table and Matter's Volume",
      blocks: [
        {
          kind: "paragraph",
          text: "Without the Pauli exclusion principle, all electrons in every atom would collapse into the $1s$ shell, eliminating valence shells, covalent bonds, and the rich diversity of the periodic table. Even the solidity of everyday matter—why your hand cannot pass through a table—owes far more to **Pauli exclusion pressure** resisting overlapping electron wavefunctions than to simple electrostatic repulsion alone!",
        },
        {
          kind: "interactive",
          widget: "quantum-number-validator",
        },
      ],
    },
  ],
  workedExamples: [
    {
      number: "01",
      title: "Checking Allowed vs. Forbidden Orbital Occupancies",
      prompt:
        "Identify which of these $2p$ orbital-box occupancies violate the Pauli exclusion principle: (a) $[\\uparrow\\downarrow][\\uparrow][\\ ]$, (b) $[\\uparrow\\uparrow][\\uparrow][\\ ]$, (c) $[\\uparrow][\\uparrow][\\uparrow]$.",
      equation: "(n, l, m_l, m_s)_1 \\ne (n, l, m_l, m_s)_2",
      steps: [
        { text: "(a) Two opposite spins in box 1, one in box 2 → **Allowed**." },
        {
          text: "(b) Two **parallel** spins ($\\uparrow\\uparrow$) in the same box share identical $(n, l, m_l, m_s)$ → **Forbidden (violates Pauli)**.",
        },
        {
          text: "(c) Three parallel spins in three *different* boxes ($m_l = -1, 0, +1$) → **Allowed** (and preferred by Hund's rule!).",
        },
      ],
      answer: "(b) violates Pauli exclusion; (a) and (c) are allowed.",
    },
    {
      number: "02",
      title: "Testing Antisymmetry of a Product State",
      prompt:
        "Show that $\\Psi(1, 2) = \\frac{1}{\\sqrt{2}}[\\chi_a(1)\\chi_b(2) - \\chi_b(1)\\chi_a(2)]$ satisfies $\\Psi(1, 2) = -\\Psi(2, 1)$ and vanishes when $\\chi_a = \\chi_b$.",
      equation: "\\Psi(2, 1) = \\dfrac{1}{\\sqrt{2}}[\\chi_a(2)\\chi_b(1) - \\chi_b(2)\\chi_a(1)]",
      steps: [
        {
          text: "Factor out $-1$: $\\Psi(2, 1) = -\\frac{1}{\\sqrt{2}}[\\chi_a(1)\\chi_b(2) - \\chi_b(1)\\chi_a(2)] = -\\Psi(1, 2)$.",
        },
        {
          text: "If $\\chi_a = \\chi_b$, the bracket becomes $\\chi_a(1)\\chi_a(2) - \\chi_a(1)\\chi_a(2) = 0$.",
        },
      ],
      answer: "Antisymmetric under exchange and identically zero if $\\chi_a = \\chi_b$.",
    },
    {
      number: "03",
      title: "Separating Space and Spin in Helium Ground State",
      prompt:
        "For Helium ($1s^2$), both electrons share the symmetric spatial wavefunction $\\psi_{1s}(r_1)\\psi_{1s}(r_2)$. What must be true of their spin part?",
      equation: "\\Psi_{\\text{total}} = \\Psi_{\\text{space}}(+) \\cdot \\Psi_{\\text{spin}}(-)",
      steps: [
        {
          text: "Total $\\Psi = \\Psi_{\\text{space}} \\times \\Psi_{\\text{spin}}$ must be antisymmetric.",
        },
        {
          text: "Since $\\Psi_{\\text{space}}$ is symmetric ($+1$ under swap), $\\Psi_{\\text{spin}}$ must be **antisymmetric**: $\\frac{1}{\\sqrt{2}}[\\alpha(1)\\beta(2) - \\beta(1)\\alpha(2)]$ (paired singlet spin).",
        },
      ],
      answer: "The spin wavefunction must be the antisymmetric singlet (opposite spins).",
    },
  ],
  misconceptions: [
    {
      title: "Pauli exclusion only forbids two electrons from having the same n, l, and mₗ.",
      explanation:
        "Two electrons CAN share the same spatial orbital (n, l, mₗ), provided they have opposite mₛ (+1/2 and −1/2).",
    },
    {
      title:
        "Pauli exclusion is caused by electrostatic Coulomb repulsion between two negative charges.",
      explanation:
        "Even if electrons had zero electric charge, fermionic antisymmetry Ψ(1,2) = −Ψ(2,1) would still forbid identical quantum states.",
    },
    {
      title: "All particles obey the Pauli exclusion principle.",
      explanation:
        "Only fermions (half-integer spin: electrons, protons, neutrons) obey Pauli exclusion; bosons (photons, He-4 atoms) can pile into the exact same quantum state.",
    },
    {
      title:
        "Two electrons in a 1s² orbital literally sit on opposite sides of the nucleus at all times.",
      explanation:
        "They occupy the same spatial probability cloud |ψ₁ₛ|²; spin pairing is a symmetry of the total two-electron state, not a fixed geometric separation.",
    },
  ],
  quiz: [
    {
      id: "q1",
      question: "What does the Pauli exclusion principle state for electrons in an atom?",
      options: [
        { key: "A", text: "Each shell holds at most 2 electrons" },
        {
          key: "B",
          text: "No two electrons in the same atom can share the exact same set of four quantum numbers (n, l, mₗ, mₛ)",
        },
        { key: "C", text: "Electrons must always have parallel spins" },
        { key: "D", text: "Electrons cannot occupy d orbitals" },
      ],
      correctKey: "B",
      explanation: "Every electron in an atom must have a unique 4-tuple (n, l, mₗ, mₛ).",
    },
    {
      id: "q2",
      question:
        "What is the maximum number of electrons that can occupy a single spatial orbital (such as 2p_z)?",
      options: [
        { key: "A", text: "1" },
        { key: "B", text: "2, with opposite spins" },
        { key: "C", text: "2, with parallel spins" },
        { key: "D", text: "6" },
      ],
      correctKey: "B",
      explanation: "Only two values of mₛ (+1/2 and −1/2) exist per spatial orbital.",
    },
    {
      id: "q3",
      question:
        "What mathematical symmetry must the total wavefunction of two electrons satisfy under particle exchange?",
      options: [
        { key: "A", text: "Ψ(1, 2) = +Ψ(2, 1)" },
        { key: "B", text: "Ψ(1, 2) = −Ψ(2, 1)" },
        { key: "C", text: "Ψ(1, 2) = 0 always" },
        { key: "D", text: "Ψ(1, 2) = 2Ψ(2, 1)" },
      ],
      correctKey: "B",
      explanation:
        "Electrons are fermions, so their total wavefunction is antisymmetric under exchange.",
    },
    {
      id: "q4",
      question:
        "What happens to an antisymmetric wavefunction if two electrons are placed in the exact same spin-orbital?",
      options: [
        { key: "A", text: "Its energy doubles" },
        { key: "B", text: "It becomes identically zero everywhere (impossible state)" },
        { key: "C", text: "It turns into a photon" },
        { key: "D", text: "It violates conservation of charge" },
      ],
      correctKey: "B",
      explanation: "Ψ(1,2) = −Ψ(1,2) forces Ψ = 0 everywhere.",
    },
    {
      id: "q5",
      question: "Which particles are fermions that obey the Pauli exclusion principle?",
      options: [
        { key: "A", text: "Photons (spin 1)" },
        { key: "B", text: "Electrons, protons, and neutrons (spin 1/2)" },
        { key: "C", text: "Higgs bosons (spin 0)" },
        { key: "D", text: "Gluons (spin 1)" },
      ],
      correctKey: "B",
      explanation: "Half-integer spin particles are fermions.",
    },
    {
      id: "q6",
      question: "Which configuration violates the Pauli exclusion principle?",
      options: [
        { key: "A", text: "1s² 2s² 2p⁶" },
        { key: "B", text: "1s² 2s³ 2p¹" },
        { key: "C", text: "1s² 2s¹ 2p¹" },
        { key: "D", text: "1s¹ 2s¹" },
      ],
      correctKey: "B",
      explanation:
        "2s³ places three electrons into a single s spatial orbital, which is impossible.",
    },
    {
      id: "q7",
      question:
        "If two electrons occupy the SAME spatial orbital, what must be true of their spin wavefunction?",
      options: [
        { key: "A", text: "It must be symmetric (parallel spins)" },
        { key: "B", text: "It must be antisymmetric (paired opposite spins)" },
        { key: "C", text: "It must be zero" },
        { key: "D", text: "Spin does not matter" },
      ],
      correctKey: "B",
      explanation:
        "Symmetric spatial part × antisymmetric spin part = antisymmetric total wavefunction.",
    },
    {
      id: "q8",
      question: "Why doesn't Carbon (Z = 6) put all 6 electrons into the 1s orbital?",
      options: [
        { key: "A", text: "1s is too far from the nucleus" },
        {
          key: "B",
          text: "Pauli exclusion limits 1s to 2 electrons, forcing the remaining 4 into n = 2",
        },
        { key: "C", text: "Carbon has only 2 protons" },
        { key: "D", text: "1s has negative capacity" },
      ],
      correctKey: "B",
      explanation:
        "Pauli exclusion caps 1s at 2 electrons, creating the shell structure of the periodic table.",
    },
  ],
  practiceProblems: [
    {
      number: "01",
      title: "Triplet vs. Singlet Spatial Symmetry",
      prompt:
        "If two electrons occupy an antisymmetric spatial state $\\frac{1}{\\sqrt{2}}[\\psi_a(1)\\psi_b(2) - \\psi_b(1)\\psi_a(2)]$, must their spin state be symmetric or antisymmetric?",
      solution:
        "Because $\\Psi_{\\text{total}} = \\Psi_{\\text{space}}\\Psi_{\\text{spin}}$ must be antisymmetric overall, an antisymmetric $\\Psi_{\\text{space}}$ requires a **symmetric** spin state (triplet, parallel spins!). Notice also that $\\Psi_{\\text{space}} = 0$ when $r_1 = r_2$, keeping parallel-spin electrons apart (the **Fermi hole**).",
      answer: "Symmetric spin state (parallel triplet).",
    },
    {
      number: "02",
      title: "Counting Spin-Orbitals in n = 2",
      prompt: "How many distinct spin-orbitals exist in the $n = 2$ shell?",
      solution:
        "$n^2 = 4$ spatial orbitals ($2s, 2p_x, 2p_y, 2p_z$) $\\times 2$ spin states $= 8$ spin-orbitals.",
      answer: "$8$ spin-orbitals.",
    },
    {
      number: "03",
      title: "Why Bosons Behave Differently",
      prompt: "Contrast photons (bosons) in a laser with electrons (fermions) in an atom.",
      solution:
        "Bosons satisfy $\\Psi(1,2) = +\\Psi(2,1)$, allowing arbitrarily many photons to occupy the exact same quantum mode (enabling lasers). Fermions satisfy $\\Psi(1,2) = -\\Psi(2,1)$, enforcing one particle per spin-orbital (enabling atomic shells and chemistry).",
      answer: "Bosons can share one state; fermions cannot.",
    },
  ],
  takeaways: [
    "No two electrons in an atom can share all four quantum numbers (n, l, mₗ, mₛ).",
    "Electrons are identical fermions whose total wavefunction must be antisymmetric: Ψ(1,2) = −Ψ(2,1).",
    "Antisymmetry forces each spatial orbital to hold at most 2 electrons with opposite spins.",
    "Pauli exclusion creates atomic shell structure, periodic chemical trends, and the stability/volume of bulk matter.",
  ],
  furtherLearning: [
    {
      moduleLabel: "Module 3 · Lesson 12",
      title: "Hund's Rule and Aufbau Principle",
      description:
        "See how parallel spins in degenerate orbitals minimize energy via reduced repulsion and exchange.",
      href: "/modules/atomic-structure/hunds-rule-aufbau-principle",
    },
    {
      moduleLabel: "Module 6 · Overview",
      title: "Computational Quantum Chemistry",
      description:
        "Learn how Hartree–Fock theory uses Slater determinants to enforce Pauli antisymmetry.",
      href: "/modules/computational-chemistry",
    },
  ],
  references: [
    {
      source: "OpenStax · Chemistry 2e",
      title: "Section 6.4 — Pauli Exclusion Principle",
      description: "Quantum numbers, orbital occupancy limits, and electron pairing.",
      url: "https://openstax.org/books/chemistry-2e/pages/6-4-electronic-structure-of-atoms-electron-configurations",
    },
    {
      source: "MIT OpenCourseWare · 5.61",
      title: "Physical Chemistry",
      description: "Fermion antisymmetry, Slater determinants, and multi-electron wavefunctions.",
      url: "https://ocw.mit.edu/courses/5-61-physical-chemistry-fall-2017/",
    },
  ],
  previous: {
    label: "Previous",
    title: "Lesson 10 — Electron Configuration",
    to: "/modules/atomic-structure/electron-configuration",
  },
  next: {
    label: "Next",
    title: "Lesson 12 — Hund's Rule and Aufbau Principle",
    to: "/modules/atomic-structure/hunds-rule-aufbau-principle",
  },
};

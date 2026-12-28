import type { LessonData } from "./types";

export const ATOM_LESSON_10: LessonData = {
  id: "03-10",
  eyebrow: "MODULE 03 · LESSON 10",
  title: "Electron Configuration",
  introParagraphs: [
    "Why is sodium explosively reactive with water while neon is completely inert? Why do transition metals display vivid colours and multiple oxidation states? Almost every chemical property of an element is written in its **ground-state electron configuration**—the distribution of its electrons across atomic orbitals.",
    "In this lesson, we combine the **Aufbau principle** ($n + l$ ordering), the **Pauli exclusion principle**, and **Hund's rule** to build configurations from Hydrogen ($Z=1$) through Zinc ($Z=30$), write noble-gas shorthand, and understand why transition-metal anomalies such as Chromium and Copper occur.",
  ],
  readingTime: "35–40 minutes",
  level: "Intermediate",
  prerequisite: "Lessons 3–7 — Quantum Numbers & Spin",
  moduleTitle: "Atomic Structure and Atomic Orbitals",
  moduleSlug: "atomic-structure",
  lessonListHref: "/modules/atomic-structure#explore-lessons",
  lessonListLabel: "Return to Module 3 Lesson List",
  objectives: [
    "Write complete and noble-gas shorthand electron configurations for elements Z = 1 to Z = 30.",
    "Apply the n + l (Madelung) energy ordering rule and explain why 4s fills before 3d.",
    "Draw orbital box diagrams using Pauli exclusion and Hund's rule.",
    "Distinguish ground-state from excited-state configurations and explain Cr (Z=24) and Cu (Z=29) exceptions accurately.",
    "Connect valence electron configurations to periodic-table blocks (s, p, d, f) and chemical reactivity.",
  ],
  sections: [
    {
      id: "orbital-filling-order",
      number: "01",
      title: "Aufbau Ordering and the n + l Rule",
      blocks: [
        {
          kind: "paragraph",
          text: "In multi-electron atoms, electron–electron shielding breaks $l$-degeneracy so subshells follow the approximate **Madelung ($n + l$) rule**: subshells fill in order of increasing $n + l$, and when two subshells have the same $n + l$, the one with smaller $n$ fills first:",
        },
        {
          kind: "equation",
          tex: "1s < 2s < 2p < 3s < 3p < 4s < 3d < 4p < 5s < 4d < 5p < 6s < 4f < 5d < 6p",
          caption:
            "For example, $4s$ has $n + l = 4 + 0 = 4$, whereas $3d$ has $n + l = 3 + 2 = 5$, so $4s$ fills before $3d$ in neutral K ($Z=19$) and Ca ($Z=20$).",
        },
        {
          kind: "interactive",
          widget: "electron-config-builder",
        },
      ],
    },
    {
      id: "ground-excited-shorthand",
      number: "02",
      title: "Noble-Gas Shorthand, Ground States, and Excited States",
      blocks: [
        {
          kind: "paragraph",
          text: "To focus on chemically active **valence electrons**, chemists abbreviate closed noble-gas core shells in brackets—such as $[\\text{Ne}] = 1s^2 2s^2 2p^6$ or $[\\text{Ar}] = 1s^2 2s^2 2p^6 3s^2 3p^6$. For example, Chlorine ($Z=17$) is $[\\text{Ne}]\\,3s^2 3p^5$. Any configuration that promotes an electron to a higher unoccupied orbital (e.g., $1s^2 2s^1 2p^1$ for Beryllium) is an **excited state**.",
        },
      ],
    },
    {
      id: "exceptions-and-limitations",
      number: "03",
      title: "Exceptions and Limitations of Simple Filling Rules",
      blocks: [
        {
          kind: "paragraph",
          text: "The $n + l$ diagram is a helpful guideline for neutral ground states, **not** an unbreakable law of nature. Once $3d$ begins filling across the first transition series, $3d$ and $4s$ energies sit very close together:",
        },
        {
          kind: "list",
          ordered: false,
          items: [
            "**Chromium ($Z = 24$):** $[\\text{Ar}]\\,3d^5 4s^1$ (not $3d^4 4s^2$).",
            "**Copper ($Z = 29$):** $[\\text{Ar}]\\,3d^{10} 4s^1$ (not $3d^9 4s^2$).",
            "**Transition-metal cations:** When forming ions like $\\text{Fe}^{2+}$ or $\\text{Ti}^{2+}$, electrons are **always removed from $4s$ first** (before $3d$), because in cations $3d$ drops well below $4s$ in energy!",
          ],
        },
        {
          kind: "quote",
          text: "**Why Cr and Cu deviate:** Their configurations are not arbitrary 'magic stability of half-filled/filled shells'—they arise from the quantum-mechanical balance between orbital energy, reduced $4s$–$4s$ Coulomb repulsion, and $d$–$d$ exchange stabilization.",
        },
        {
          kind: "interactive",
          widget: "shell-capacity-explorer",
        },
      ],
    },
  ],
  workedExamples: [
    {
      number: "01",
      title: "Configuration of Oxygen (Z = 8) and Phosphorus (Z = 15)",
      prompt:
        "Write full and noble-gas shorthand configurations for $\\text{O}$ ($Z=8$) and $\\text{P}$ ($Z=15$).",
      equation: "\\sum \\text{electrons} = Z",
      steps: [
        {
          text: "Oxygen ($Z=8$): $1s^2\\,2s^2\\,2p^4 = [\\text{He}]\\,2s^2 2p^4$ ($2$ unpaired $2p$ electrons).",
        },
        {
          text: "Phosphorus ($Z=15$): $1s^2\\,2s^2\\,2p^6\\,3s^2\\,3p^3 = [\\text{Ne}]\\,3s^2 3p^3$ ($3$ unpaired $3p$ electrons).",
        },
      ],
      answer: "O: $[\\text{He}]\\,2s^2 2p^4$; P: $[\\text{Ne}]\\,3s^2 3p^3$.",
    },
    {
      number: "02",
      title: "Comparing 4s vs. 3d Using n + l",
      prompt: "Use the $n + l$ rule to order $3d$, $4s$, and $4p$.",
      equation: "\\text{Order by } n + l\\text{ (then } n\\text{)}",
      steps: [
        { text: "$4s$: $4 + 0 = 4$." },
        { text: "$3d$: $3 + 2 = 5$ ($n = 3$)." },
        { text: "$4p$: $4 + 1 = 5$ ($n = 4 > 3$)." },
      ],
      answer: "$4s < 3d < 4p$.",
    },
    {
      number: "03",
      title: "Configuration of Fe (Z = 26) and Fe²⁺",
      prompt:
        "Write the ground-state configurations of neutral $\\text{Fe}$ ($Z=26$) and $\\text{Fe}^{2+}$.",
      equation: "\\text{Fe} \\to \\text{Fe}^{2+} + 2e^-\\ (4s\\text{ lost first})",
      steps: [
        { text: "Neutral Fe: $[\\text{Ar}]\\,3d^6 4s^2$." },
        {
          text: "Remove 2 electrons from the outermost $4s$ shell first: $\\text{Fe}^{2+} = [\\text{Ar}]\\,3d^6$.",
        },
      ],
      answer: "Fe: $[\\text{Ar}]\\,3d^6 4s^2$; $\\text{Fe}^{2+}$: $[\\text{Ar}]\\,3d^6$.",
    },
  ],
  misconceptions: [
    {
      title: "4s is always lower in energy than 3d, even in cations.",
      explanation:
        "In neutral K and Ca, 4s fills before 3d; once 3d is occupied or in transition-metal ions, 3d is lower than 4s, so 4s electrons are always lost first upon ionization.",
    },
    {
      title:
        "Half-filled and completely filled subshells have 'magical' stability that explains Cr and Cu on its own.",
      explanation:
        "The real cause is the quantitative trade-off between 4s–3d orbital energies, inter-electron Coulomb repulsion, and exchange energy.",
    },
    {
      title: "1s² 2s² 2p⁶ 3s¹ 3p¹ is an impossible configuration for Magnesium.",
      explanation:
        "It is a valid excited-state configuration (total 12 electrons), not an illegal Pauli violation—just higher in energy than the ground state [Ne] 3s².",
    },
    {
      title: "All valence electrons in Carbon (1s² 2s² 2p²) are paired.",
      explanation:
        "By Hund's rule, the two 2p electrons occupy separate p orbitals with parallel spins, making ground-state Carbon paramagnetic with 2 unpaired electrons.",
    },
  ],
  quiz: [
    {
      id: "q1",
      question: "What is the ground-state electron configuration of Nitrogen (Z = 7)?",
      options: [
        { key: "A", text: "1s² 2s² 2p³" },
        { key: "B", text: "1s² 2s³ 2p²" },
        { key: "C", text: "1s² 2s² 2p⁶" },
        { key: "D", text: "1s² 2s¹ 2p⁴" },
      ],
      correctKey: "A",
      explanation: "7 electrons fill 1s² (2), 2s² (2), and 2p³ (3).",
    },
    {
      id: "q2",
      question: "According to the n + l rule, which subshell fills immediately after 3p?",
      options: [
        { key: "A", text: "3d" },
        { key: "B", text: "4s" },
        { key: "C", text: "4p" },
        { key: "D", text: "5s" },
      ],
      correctKey: "B",
      explanation: "4s has n + l = 4, which is lower than 3d (n + l = 5).",
    },
    {
      id: "q3",
      question: "What is the ground-state configuration of Chromium (Z = 24)?",
      options: [
        { key: "A", text: "[Ar] 3d⁴ 4s²" },
        { key: "B", text: "[Ar] 3d⁵ 4s¹" },
        { key: "C", text: "[Ar] 3d⁶" },
        { key: "D", text: "[Ar] 3d³ 4s² 4p¹" },
      ],
      correctKey: "B",
      explanation:
        "Chromium adopts [Ar] 3d⁵ 4s¹ due to exchange stabilization and reduced 4s pairing repulsion.",
    },
    {
      id: "q4",
      question: "What is the ground-state configuration of Copper (Z = 29)?",
      options: [
        { key: "A", text: "[Ar] 3d⁹ 4s²" },
        { key: "B", text: "[Ar] 3d¹⁰ 4s¹" },
        { key: "C", text: "[Ar] 3d⁸ 4s² 4p¹" },
        { key: "D", text: "[Ar] 3d¹⁰ 4s²" },
      ],
      correctKey: "B",
      explanation: "Copper adopts [Ar] 3d¹⁰ 4s¹.",
    },
    {
      id: "q5",
      question:
        "Which subshell loses electrons FIRST when neutral Titanium ([Ar] 3d² 4s²) is oxidized to Ti²⁺?",
      options: [
        { key: "A", text: "3d" },
        { key: "B", text: "4s" },
        { key: "C", text: "3p" },
        { key: "D", text: "1s" },
      ],
      correctKey: "B",
      explanation: "Outer 4s electrons are removed before 3d, giving Ti²⁺ = [Ar] 3d².",
    },
    {
      id: "q6",
      question: "Which element has the noble-gas shorthand [Ne] 3s² 3p⁴?",
      options: [
        { key: "A", text: "Silicon (Z=14)" },
        { key: "B", text: "Phosphorus (Z=15)" },
        { key: "C", text: "Sulfur (Z=16)" },
        { key: "D", text: "Chlorine (Z=17)" },
      ],
      correctKey: "C",
      explanation: "[Ne] = 10 electrons + 2 + 4 = 16 electrons (Sulfur).",
    },
    {
      id: "q7",
      question: "Which configuration represents a valid EXCITED state of Carbon (Z = 6)?",
      options: [
        { key: "A", text: "1s² 2s² 2p²" },
        { key: "B", text: "1s² 2s¹ 2p³" },
        { key: "C", text: "1s³ 2s² 2p¹" },
        { key: "D", text: "1s² 2s² 2d²" },
      ],
      correctKey: "B",
      explanation:
        "1s² 2s¹ 2p³ obeys Pauli exclusion and has 6 electrons with one 2s electron promoted to 2p; C violates Pauli (1s³) and D uses nonexistent 2d.",
    },
    {
      id: "q8",
      question:
        "How many unpaired electrons are in a ground-state Manganese atom (Z = 25, [Ar] 3d⁵ 4s²)?",
      options: [
        { key: "A", text: "1" },
        { key: "B", text: "3" },
        { key: "C", text: "5" },
        { key: "D", text: "7" },
      ],
      correctKey: "C",
      explanation: "The five 3d electrons occupy all five 3d orbitals singly with parallel spins.",
    },
  ],
  practiceProblems: [
    {
      number: "01",
      title: "Isoelectronic Series",
      prompt:
        "Write the ground-state configurations for $\\text{N}^{3-}$, $\\text{O}^{2-}$, $\\text{F}^-$, $\\text{Ne}$, and $\\text{Na}^+$.",
      solution:
        "Every one of these five species has $10$ electrons, giving the identical closed-shell configuration $1s^2 2s^2 2p^6$ ($[\\text{Ne}]$).",
      answer: "All five are $1s^2 2s^2 2p^6$.",
    },
    {
      number: "02",
      title: "Transition-Metal Ion Unpaired Electrons",
      prompt:
        "Find the electron configuration and number of unpaired electrons in $\\text{V}^{3+}$ ($Z = 23$).",
      solution:
        "Neutral V is $[\\text{Ar}]\\,3d^3 4s^2$. Removing $3$ electrons ($4s^2$ first, then one $3d$) gives $\\text{V}^{3+} = [\\text{Ar}]\\,3d^2$ ($2$ unpaired electrons).",
      answer: "$[\\text{Ar}]\\,3d^2$, $2$ unpaired electrons.",
    },
    {
      number: "03",
      title: "Periodic-Table Block Prediction",
      prompt:
        "An element has ground-state valence configuration $4s^2 4p^3$. Identify its period, group/block, and atomic number.",
      solution:
        "Highest $n = 4$ (Period 4), $p$-block ($1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^{10} 4p^3$), total $Z = 33$ (Arsenic, Group 15).",
      answer: "Period 4, $p$-block, Group 15, Arsenic ($Z = 33$).",
    },
  ],
  takeaways: [
    "Ground-state configurations fill orbitals approximately in order of increasing n + l (Aufbau).",
    "Noble-gas shorthand highlights valence electrons that govern chemical bonding.",
    "Cr ([Ar] 3d⁵ 4s¹) and Cu ([Ar] 3d¹⁰ 4s¹) reflect the delicate energy balance between 3d and 4s.",
    "Transition-metal cations lose 4s electrons before 3d electrons.",
  ],
  furtherLearning: [
    {
      moduleLabel: "Module 3 · Lesson 11",
      title: "Pauli Exclusion Principle",
      description:
        "See the fermion wavefunction antisymmetry behind the 2-electron-per-orbital limit.",
      href: "/modules/atomic-structure/pauli-exclusion-principle",
    },
    {
      moduleLabel: "Module 3 · Lesson 12",
      title: "Hund's Rule and Aufbau Principle",
      description: "Explore pairing energy, exchange stabilization, and orbital box diagrams.",
      href: "/modules/atomic-structure/hunds-rule-aufbau-principle",
    },
  ],
  references: [
    {
      source: "OpenStax · Chemistry 2e",
      title: "Section 6.4 — Electronic Structure of Atoms",
      description: "Aufbau filling, noble-gas shorthand, and periodic table blocks.",
      url: "https://openstax.org/books/chemistry-2e/pages/6-4-electronic-structure-of-atoms-electron-configurations",
    },
    {
      source: "NIST · Atomic Spectra Database",
      title: "Ground States and Ionization Energies of Neutral Atoms",
      description: "Verified experimental ground-state configurations including Cr and Cu.",
      url: "https://physics.nist.gov/PhysRefData/ASD/levels_form.html",
    },
  ],
  previous: {
    label: "Previous",
    title: "Lesson 9 — Shapes and Orientations of Orbitals",
    to: "/modules/atomic-structure/orbital-shapes-orientations",
  },
  next: {
    label: "Next",
    title: "Lesson 11 — Pauli Exclusion Principle",
    to: "/modules/atomic-structure/pauli-exclusion-principle",
  },
};

import type { LessonData } from "./types";

export const ATOM_LESSON_04: LessonData = {
  id: "03-04",
  eyebrow: "MODULE 03 · LESSON 04",
  title: "Principal Quantum Number",
  introParagraphs: [
    "Of the four quantum numbers, the **principal quantum number** $n$ is the primary organizer of atomic shells. It sets the overall radial scale of an atomic orbital, determines the total number of subshells and orbitals in a shell, and—in one-electron atoms—completely determines the energy.",
    "In this lesson, we derive why shell $n$ contains exactly $n$ subshells, $n^2$ spatial orbitals, and a maximum of $2n^2$ electrons, and contrast how $n$ behaves in hydrogen versus multi-electron atoms.",
  ],
  readingTime: "25–30 minutes",
  level: "Intermediate",
  prerequisite: "Lesson 3 — Quantum Numbers",
  moduleTitle: "Atomic Structure and Atomic Orbitals",
  moduleSlug: "atomic-structure",
  lessonListHref: "/modules/atomic-structure#explore-lessons",
  lessonListLabel: "Return to Module 3 Lesson List",
  objectives: [
    "Define the principal quantum number n and its allowed integer values (1, 2, 3, ...).",
    "Map n = 1, 2, 3, 4 to traditional X-ray shell letters K, L, M, N.",
    "Derive why shell n has n subshells, n² orbitals, and maximum electron capacity 2n².",
    "Explain how n controls average radial size ⟨r⟩ ∝ n² and total node count n − 1.",
    "Contrast hydrogen (energy depends only on n) with multi-electron atoms (energy depends on both n and l).",
  ],
  sections: [
    {
      id: "definition-and-shells",
      number: "01",
      title: "Definition, Allowed Values, and Shell Notation",
      blocks: [
        {
          kind: "paragraph",
          text: "The **principal quantum number** $n$ can take any positive integer value $n = 1, 2, 3, 4, \\dots$ All orbitals sharing the same value of $n$ belong to the same **principal shell** (historically labelled **K, L, M, N, O** in X-ray spectroscopy for $n = 1, 2, 3, 4, 5$).",
        },
        {
          kind: "paragraph",
          text: "Physically, increasing $n$ moves the electron farther from the nucleus on average: for hydrogen, the expectation value of radius for an $s$ orbital scales as $\\langle r \\rangle = \\frac{3}{2}n^2 a_0$, and the total number of nodes in any orbital is $n - 1$.",
        },
      ],
    },
    {
      id: "counting-orbitals-capacity",
      number: "02",
      title: "Why Orbitals = n² and Capacity = 2n²",
      blocks: [
        {
          kind: "paragraph",
          text: "For a given $n$, the azimuthal quantum number $l$ runs from $0$ to $n - 1$ (giving $n$ distinct subshells). Each subshell $l$ contains $2l + 1$ orbitals. Summing the odd integers from $l = 0$ to $n - 1$ gives a famous identity:",
        },
        {
          kind: "equation",
          tex: "l = 0, 1, \\dots, n - 1 \\implies \\text{Orbitals in shell } n = \\sum_{l=0}^{n-1}(2l + 1) = n^2, \\qquad \\text{Max electrons} = 2n^2",
          caption:
            "Multiplying $n^2$ spatial orbitals by $2$ spin states per orbital ($m_s = \\pm 1/2$) gives $2n^2$ maximum electrons.",
        },
        {
          kind: "interactive",
          widget: "shell-capacity-explorer",
        },
      ],
    },
    {
      id: "hydrogen-vs-multielectron",
      number: "03",
      title: "Shell Energy: Hydrogen vs. Multi-Electron Atoms",
      blocks: [
        {
          kind: "paragraph",
          text: "In hydrogen ($1\\,e^-$), energy depends **only on $n$**: $E_n = -13.6/n^2\\ \\text{eV}$. In multi-electron atoms, inner electrons **shield** outer electrons from the full nuclear charge, while $s$ electrons **penetrate** closer to the nucleus than $p$ or $d$ electrons of the same $n$. Consequently, subshells within the same shell $n$ split in energy ($ns < np < nd < nf$).",
        },
        {
          kind: "interactive",
          widget: "radial-distribution-plot",
        },
      ],
    },
  ],
  workedExamples: [
    {
      number: "01",
      title: "Capacity of the M Shell (n = 3)",
      prompt:
        "Find the number of subshells, orbitals, and maximum electrons in the $M$ shell ($n = 3$).",
      equation: "\\text{Orbitals} = n^2, \\quad \\text{Max electrons} = 2n^2",
      steps: [
        { text: "$M$ shell corresponds to $n = 3$, giving $3$ subshells ($3s, 3p, 3d$)." },
        { text: "Orbitals $= 3^2 = 9$; maximum electrons $= 2(3^2) = 18$." },
      ],
      answer: "$3$ subshells, $9$ orbitals, $18$ electrons max.",
    },
    {
      number: "02",
      title: "Average Radius Scaling in Hydrogen",
      prompt:
        "Compare the average radius $\\langle r \\rangle = \\frac{3}{2}n^2 a_0$ of a $1s$ orbital versus a $3s$ orbital in hydrogen.",
      equation: "\\langle r \\rangle_{ns} = \\dfrac{3}{2}n^2 a_0",
      steps: [
        { text: "For $1s$: $\\langle r \\rangle = 1.5\\,a_0$." },
        { text: "For $3s$: $\\langle r \\rangle = 1.5(9)\\,a_0 = 13.5\\,a_0$ (9 times larger!)." },
      ],
      answer: "$1.5\\,a_0$ vs. $13.5\\,a_0$ ($9\\times$ larger).",
    },
    {
      number: "03",
      title: "Total Nodes in Shell n = 4",
      prompt: "How many total nodes does *any* orbital in the $N$ shell ($n = 4$) possess?",
      equation: "\\text{Total nodes} = n - 1",
      steps: [
        {
          text: "Substitute $n = 4$: $4 - 1 = 3$ total nodes (whether $4s$, $4p$, $4d$, or $4f$).",
        },
      ],
      answer: "$3$ total nodes.",
    },
  ],
  misconceptions: [
    {
      title: "The maximum electron capacity of shell n is n².",
      explanation:
        "n² is the number of spatial orbitals; since each orbital holds 2 electrons (mₛ = ±1/2), max electron capacity is 2n².",
    },
    {
      title: "In all atoms, all orbitals with the same n have the exact same energy.",
      explanation:
        "Only one-electron atoms (H, He⁺, Li²⁺) have complete l-degeneracy; in multi-electron atoms, shielding and penetration split ns < np < nd < nf.",
    },
    {
      title: "Period 3 of the periodic table has 18 elements because M shell capacity is 18.",
      explanation:
        "Although n = 3 can hold 18 electrons total, the 3d subshell fills after 4s (in Period 4), so Period 3 only fills 3s and 3p (8 elements).",
    },
    {
      title: "n = 0 is the ground state.",
      explanation:
        "n starts at 1 (K shell); n = 0 has no physical solution in the hydrogen Schrödinger equation.",
    },
  ],
  quiz: [
    {
      id: "q1",
      question: "Which X-ray shell letter corresponds to n = 2?",
      options: [
        { key: "A", text: "K" },
        { key: "B", text: "L" },
        { key: "C", text: "M" },
        { key: "D", text: "N" },
      ],
      correctKey: "B",
      explanation: "n = 1, 2, 3, 4 map to K, L, M, N.",
    },
    {
      id: "q2",
      question: "How many spatial orbitals are in the n = 4 (N) shell?",
      options: [
        { key: "A", text: "4" },
        { key: "B", text: "8" },
        { key: "C", text: "16" },
        { key: "D", text: "32" },
      ],
      correctKey: "C",
      explanation: "Total orbitals in shell n equal n² = 4² = 16.",
    },
    {
      id: "q3",
      question: "What is the maximum number of electrons in the n = 5 shell?",
      options: [
        { key: "A", text: "25" },
        { key: "B", text: "32" },
        { key: "C", text: "50" },
        { key: "D", text: "18" },
      ],
      correctKey: "C",
      explanation: "2n² = 2(5²) = 50 electrons.",
    },
    {
      id: "q4",
      question: "As n increases, how does the average orbital size change?",
      options: [
        { key: "A", text: "It shrinks" },
        { key: "B", text: "It increases significantly (roughly as n²)" },
        { key: "C", text: "It stays constant" },
        { key: "D", text: "It drops to zero" },
      ],
      correctKey: "B",
      explanation: "Higher-n wavefunctions extend much farther from the nucleus (⟨r⟩ ∝ n²).",
    },
    {
      id: "q5",
      question: "How many subshells exist in shell n = 3?",
      options: [
        { key: "A", text: "1" },
        { key: "B", text: "2" },
        { key: "C", text: "3 (3s, 3p, 3d)" },
        { key: "D", text: "9" },
      ],
      correctKey: "C",
      explanation: "l runs from 0 to n − 1, giving n = 3 subshells.",
    },
    {
      id: "q6",
      question: "Why does 2s have lower energy than 2p in a carbon atom (Z = 6)?",
      options: [
        { key: "A", text: "Carbon has no 2p orbitals" },
        {
          key: "B",
          text: "2s electrons penetrate closer to the nucleus and experience less shielding than 2p",
        },
        { key: "C", text: "2p has smaller n" },
        { key: "D", text: "Electrons in 2s have smaller charge" },
      ],
      correctKey: "B",
      explanation:
        "Radial penetration gives 2s higher effective nuclear charge Z_eff and lower energy than 2p.",
    },
    {
      id: "q7",
      question: "How many total nodes does a 3d orbital have?",
      options: [
        { key: "A", text: "0" },
        { key: "B", text: "1" },
        { key: "C", text: "2" },
        { key: "D", text: "3" },
      ],
      correctKey: "C",
      explanation: "Total nodes = n − 1 = 3 − 1 = 2.",
    },
    {
      id: "q8",
      question: "Which value of n is NOT allowed?",
      options: [
        { key: "A", text: "n = 1" },
        { key: "B", text: "n = 0" },
        { key: "C", text: "n = 4" },
        { key: "D", text: "n = 7" },
      ],
      correctKey: "B",
      explanation: "n must be a positive integer (1, 2, 3, ...).",
    },
  ],
  practiceProblems: [
    {
      number: "01",
      title: "Verifying the Sum of Odd Integers",
      prompt:
        "List the orbital counts $2l + 1$ for $l = 0, 1, 2, 3$ in shell $n = 4$ and verify that their sum equals $n^2$.",
      solution: "$1\\ (4s) + 3\\ (4p) + 5\\ (4d) + 7\\ (4f) = 16 = 4^2$.",
      answer: "$1 + 3 + 5 + 7 = 16 = 4^2$.",
    },
    {
      number: "02",
      title: "Cumulative Electron Capacity",
      prompt: "How many total electrons can fit across shells $n = 1, 2, 3$ combined?",
      solution: "$2(1^2) + 2(2^2) + 2(3^2) = 2 + 8 + 18 = 28$ electrons.",
      answer: "$28$ electrons.",
    },
    {
      number: "03",
      title: "Hydrogen vs. Lithium Energy Ordering",
      prompt:
        "In $\\text{H}$ vs. $\\text{Li}$ ($Z = 3$), compare the relative energies of $2s$ and $2p$.",
      solution:
        "In $\\text{H}$ (1 electron), $E_{2s} = E_{2p}$. In $\\text{Li}$ (3 electrons), the $1s^2$ core shields $2p$ more than $2s$, so $E_{2s} < E_{2p}$.",
      answer: "Equal in H; $E_{2s} < E_{2p}$ in Li.",
    },
  ],
  takeaways: [
    "Principal quantum number n = 1, 2, 3, ... labels shells K, L, M, ... and sets overall orbital size.",
    "Shell n contains n subshells, n² spatial orbitals, and up to 2n² electrons.",
    "Total nodes in any orbital equal n − 1.",
    "In multi-electron atoms, shielding and penetration split subshells of the same n (ns < np < nd < nf).",
  ],
  furtherLearning: [
    {
      moduleLabel: "Module 3 · Lesson 5",
      title: "Azimuthal Quantum Number",
      description:
        "See how l defines subshells, orbital angular momentum, and radial vs. angular nodes.",
      href: "/modules/atomic-structure/azimuthal-quantum-number",
    },
    {
      moduleLabel: "Module 3 · Lesson 13",
      title: "Radial and Angular Probability Distributions",
      description: "Visualize how radial penetration makes 2s lower in energy than 2p.",
      href: "/modules/atomic-structure/radial-angular-probability-distributions",
    },
  ],
  references: [
    {
      source: "OpenStax · Chemistry 2e",
      title: "Section 6.3 — Development of Quantum Theory",
      description: "Shells, subshells, and principal quantum number n.",
      url: "https://openstax.org/books/chemistry-2e/pages/6-3-development-of-quantum-theory",
    },
    {
      source: "MIT OpenCourseWare · 5.111SC",
      title: "Principles of Chemical Science",
      description: "Shielding, penetration, and multi-electron energy ordering.",
      url: "https://ocw.mit.edu/courses/5-111sc-principles-of-chemical-science-fall-2014/",
    },
  ],
  previous: {
    label: "Previous",
    title: "Lesson 3 — Quantum Numbers",
    to: "/modules/atomic-structure/quantum-numbers",
  },
  next: {
    label: "Next",
    title: "Lesson 5 — Azimuthal Quantum Number",
    to: "/modules/atomic-structure/azimuthal-quantum-number",
  },
};

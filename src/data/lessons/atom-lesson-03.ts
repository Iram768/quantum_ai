import type { LessonData } from "./types";

export const ATOM_LESSON_03: LessonData = {
  id: "03-03",
  eyebrow: "MODULE 03 · LESSON 03",
  title: "Quantum Numbers",
  introParagraphs: [
    "In Lesson 2, we saw that solving the 3D Schrödinger equation for hydrogen naturally introduces three integer labels—$n$, $l$, and $m_l$—to keep the wavefunction finite, single-valued, and normalizable. Including intrinsic electron spin adds a fourth label, $m_s$.",
    "Together, the **four quantum numbers** $(n, l, m_l, m_s)$ act like a complete quantum address for every electron state in an atom. Mastering their exact rules and restrictions is essential before we build orbital shapes and periodic-table configurations.",
  ],
  readingTime: "30–35 minutes",
  level: "Intermediate",
  prerequisite: "Lesson 2 — Hydrogen Atom and Its Quantum Mechanical Model",
  moduleTitle: "Atomic Structure and Atomic Orbitals",
  moduleSlug: "atomic-structure",
  lessonListHref: "/modules/atomic-structure#explore-lessons",
  lessonListLabel: "Return to Module 3 Lesson List",
  objectives: [
    "Explain why quantum numbers arise naturally from boundary conditions on 3D wavefunctions.",
    "State the meaning and allowed values of n, l, mₗ, and mₛ.",
    "Distinguish an orbital (specified by n, l, mₗ) from a complete electron spin-state (n, l, mₗ, mₛ).",
    "Identify valid vs. invalid quantum-number combinations and explain which rule is violated.",
    "Understand that mₛ describes intrinsic quantum spin, not a spinning classical sphere.",
  ],
  sections: [
    {
      id: "why-quantum-numbers",
      number: "01",
      title: "Why Do Quantum Numbers Exist?",
      blocks: [
        {
          kind: "paragraph",
          text: "Whenever a wave is confined in 3D, it must satisfy three independent boundary conditions (one for radius $r$ and two for angles $\\theta$ and $\\phi$). Just as a rectangular drumhead has two integer mode numbers $(n_x, n_y)$, a 3D atomic wavefunction requires **three spatial quantum numbers** $(n, l, m_l)$—plus **spin** $m_s$ from relativistic quantum mechanics.",
        },
        {
          kind: "notation",
          items: [
            {
              symbol: "n = 1, 2, 3, \\dots",
              meaning:
                "**Principal quantum number:** determines shell, orbital size, and hydrogenic energy.",
            },
            {
              symbol: "l = 0, 1, \\dots, n - 1",
              meaning:
                "**Azimuthal (angular momentum) quantum number:** determines subshell ($s, p, d, f$), orbital shape, and $|\\mathbf{L}|$.",
            },
            {
              symbol: "m_l = -l, \\dots, 0, \\dots, +l",
              meaning:
                "**Magnetic quantum number:** determines spatial orientation ($2l + 1$ orbitals per subshell) and $L_z$.",
            },
            {
              symbol: "m_s = +\\tfrac{1}{2}, -\\tfrac{1}{2}",
              meaning:
                "**Spin magnetic quantum number:** intrinsic two-valued spin projection of the electron (not a literal spinning ball).",
            },
          ],
        },
      ],
    },
    {
      id: "hierarchical-restrictions",
      number: "02",
      title: "Hierarchical Rules and Allowed Combinations",
      blocks: [
        {
          kind: "paragraph",
          text: "Notice that the quantum numbers are **nested**: $n$ limits $l$, and $l$ limits $m_l$, whereas $m_s$ is always $\\pm 1/2$ regardless of $(n, l, m_l)$. Testing whether a 4-tuple $(n, l, m_l, m_s)$ is valid is simply checking all four inequalities in order:",
        },
        {
          kind: "equation",
          tex: "n \\in \\{1, 2, 3, \\dots\\}, \\quad 0 \\le l \\le n - 1, \\quad -l \\le m_l \\le +l, \\quad m_s \\in \\left\\{+\\tfrac{1}{2}, -\\tfrac{1}{2}\\right\\}",
        },
        {
          kind: "interactive",
          widget: "quantum-number-validator",
        },
      ],
    },
    {
      id: "orbitals-vs-states",
      number: "03",
      title: "Spatial Orbitals vs. Electron Spin-States",
      blocks: [
        {
          kind: "paragraph",
          text: "A **spatial orbital** $\\psi_{n,l,m_l}(r,\\theta,\\phi)$ is uniquely specified by **three** quantum numbers $(n, l, m_l)$—for example, $(2, 1, 0)$ denotes a $2p_z$ orbital. Adding the fourth quantum number $m_s$ specifies a complete **electron state** (spin-orbital). Because $m_s$ has two values, each spatial orbital can hold at most two electrons with opposite spins.",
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
      title: "Validating Quantum-Number Sets",
      prompt:
        "Determine whether each set $(n, l, m_l, m_s)$ is valid or invalid: (a) $(3, 2, -2, +1/2)$, (b) $(2, 2, 0, -1/2)$, (c) $(4, 1, -2, +1/2)$.",
      equation: "0 \\le l \\le n - 1, \\qquad -l \\le m_l \\le +l",
      steps: [
        {
          text: "(a) $n=3 \\implies l \\le 2$ (ok), $m_l = -2 \\in [-2, 2]$ (ok), $m_s = +1/2$ (ok) → **Valid ($3d$ electron)**.",
        },
        {
          text: "(b) $n=2 \\implies l$ can only be $0$ or $1$, so $l=2$ is **Invalid** (there is no $2d$ subshell).",
        },
        { text: "(c) $l=1 \\implies m_l \\in \\{-1, 0, +1\\}$, so $m_l = -2$ is **Invalid**." },
      ],
      answer: "(a) Valid; (b) Invalid ($l \\ge n$); (c) Invalid ($|m_l| > l$).",
    },
    {
      number: "02",
      title: "Counting Orbitals for n = 3",
      prompt:
        "List all $(l, m_l)$ pairs allowed in the $n = 3$ shell and count the total orbitals.",
      equation: "\\sum_{l=0}^{n-1} (2l + 1) = n^2",
      steps: [
        { text: "$l = 0$ ($3s$): $m_l = 0$ ($1$ orbital)." },
        { text: "$l = 1$ ($3p$): $m_l = -1, 0, +1$ ($3$ orbitals)." },
        { text: "$l = 2$ ($3d$): $m_l = -2, -1, 0, +1, +2$ ($5$ orbitals)." },
      ],
      answer: "$1 + 3 + 5 = 9$ orbitals (holding up to $18$ electrons).",
    },
    {
      number: "03",
      title: "Identifying a Subshell from (n, l)",
      prompt: "Give the subshell designation and maximum electron capacity for $n = 4, l = 3$.",
      equation: "\\text{Max electrons in subshell} = 2(2l + 1)",
      steps: [
        { text: "$n = 4$ and $l = 3$ ($f$ subshell) gives **$4f$**." },
        {
          text: "Number of $m_l$ values $= 2(3) + 1 = 7$ orbitals, so capacity $= 2 \\times 7 = 14$ electrons.",
        },
      ],
      answer: "$4f$ subshell, $7$ orbitals, $14$ electrons maximum.",
    },
  ],
  misconceptions: [
    {
      title: "l can equal n (e.g., 2d or 3f orbitals exist).",
      explanation:
        "Because l runs from 0 to n − 1, l must be strictly less than n. Thus 1p, 2d, and 3f do not exist.",
    },
    {
      title: "mₛ = +1/2 means an electron is physically spinning clockwise like a tiny sphere.",
      explanation:
        "Electron spin is an intrinsic quantum mechanical angular momentum with no classical spinning-sphere analogue (a classical point-like radius would require surface speeds far exceeding c).",
    },
    {
      title: "mₗ can be +1/2 or −1/2.",
      explanation: "Only mₛ takes half-integer values (±1/2); n, l, and mₗ are always integers.",
    },
    {
      title: "Four quantum numbers specify an entire subshell.",
      explanation:
        "(n, l) specifies a subshell; (n, l, mₗ) specifies one orbital; all four (n, l, mₗ, mₛ) specify a single electron spin-state.",
    },
  ],
  quiz: [
    {
      id: "q1",
      question: "Which set of quantum numbers (n, l, mₗ, mₛ) is ALLOWED?",
      options: [
        { key: "A", text: "(2, 2, 1, +1/2)" },
        { key: "B", text: "(3, 1, −2, −1/2)" },
        { key: "C", text: "(3, 2, −1, +1/2)" },
        { key: "D", text: "(1, 0, 0, +1)" },
      ],
      correctKey: "C",
      explanation: "For n=3, l=2 is valid (≤ n−1), mₗ=−1 is in [−2, +2], and mₛ=+1/2 is valid.",
    },
    {
      id: "q2",
      question: "What subshell corresponds to n = 5, l = 2?",
      options: [
        { key: "A", text: "5s" },
        { key: "B", text: "5p" },
        { key: "C", text: "5d" },
        { key: "D", text: "5f" },
      ],
      correctKey: "C",
      explanation: "l = 0, 1, 2, 3 map to s, p, d, f, so n = 5, l = 2 is 5d.",
    },
    {
      id: "q3",
      question: "How many orbitals exist in an f subshell (l = 3)?",
      options: [
        { key: "A", text: "3" },
        { key: "B", text: "5" },
        { key: "C", text: "7" },
        { key: "D", text: "14" },
      ],
      correctKey: "C",
      explanation: "There are 2l + 1 = 2(3) + 1 = 7 values of mₗ (−3 to +3).",
    },
    {
      id: "q4",
      question: "Which quantum number(s) determine the spatial orbital (without spin)?",
      options: [
        { key: "A", text: "n only" },
        { key: "B", text: "n and l" },
        { key: "C", text: "n, l, and mₗ" },
        { key: "D", text: "mₛ only" },
      ],
      correctKey: "C",
      explanation: "A spatial wavefunction ψₙ,ₗ,ₘₗ depends on n, l, and mₗ.",
    },
    {
      id: "q5",
      question: "Why is (2, 1, +2, −1/2) forbidden?",
      options: [
        { key: "A", text: "n cannot be 2" },
        { key: "B", text: "mₛ cannot be −1/2" },
        { key: "C", text: "For l = 1, mₗ cannot exceed +1" },
        { key: "D", text: "l cannot be 1 when n = 2" },
      ],
      correctKey: "C",
      explanation: "mₗ must lie between −l and +l (−1, 0, or +1 when l = 1).",
    },
    {
      id: "q6",
      question: "What are the only possible values of mₛ for an electron?",
      options: [
        { key: "A", text: "−1, 0, +1" },
        { key: "B", text: "+1/2 and −1/2" },
        { key: "C", text: "0 and 1" },
        { key: "D", text: "Any integer" },
      ],
      correctKey: "B",
      explanation: "An electron is a spin-1/2 particle, so mₛ = ±1/2.",
    },
    {
      id: "q7",
      question:
        "How many electrons in a single atom can share the exact quantum numbers n = 3, l = 1, mₗ = 0?",
      options: [
        { key: "A", text: "1" },
        { key: "B", text: "2 (one with mₛ = +1/2, one with mₛ = −1/2)" },
        { key: "C", text: "6" },
        { key: "D", text: "10" },
      ],
      correctKey: "B",
      explanation:
        "One spatial orbital holds at most 2 electrons with opposite spin quantum numbers.",
    },
    {
      id: "q8",
      question: "Which subshell label is IMPOSSIBLE?",
      options: [
        { key: "A", text: "4s" },
        { key: "B", text: "3p" },
        { key: "C", text: "2d" },
        { key: "D", text: "5f" },
      ],
      correctKey: "C",
      explanation: "A d subshell requires l = 2, which requires n ≥ 3.",
    },
  ],
  practiceProblems: [
    {
      number: "01",
      title: "Maximum Electrons with Given Quantum Numbers",
      prompt:
        "In an atom, how many electrons at most can have: (a) $n = 4, l = 2$; (b) $n = 3, m_l = 0$; (c) $n = 2, l = 1, m_s = +1/2$?",
      solution:
        "(a) $4d$ subshell has $5$ orbitals $\\times 2 = 10$ electrons. (b) $m_l = 0$ occurs once in $3s$, once in $3p$, and once in $3d$ ($3$ orbitals $\\times 2 = 6$ electrons). (c) $2p$ has $3$ orbitals, each holding $1$ electron with $m_s = +1/2$ ($3$ electrons).",
      answer: "(a) $10$; (b) $6$; (c) $3$.",
    },
    {
      number: "02",
      title: "Fixing an Invalid Set",
      prompt:
        "Why is $(3, 3, -1, +1/2)$ invalid, and what is the smallest change to $n$ that makes it valid?",
      solution:
        "When $n = 3$, $l$ can be at most $2$, so $l = 3$ is forbidden. Raising $n$ to $4$ allows $l = 3$ ($4f$ orbital) with $m_l = -1$.",
      answer: "Invalid because $l = n$; changing $n = 3 \\to n = 4$ makes it a valid $4f$ state.",
    },
    {
      number: "03",
      title: "Orbital vs. Spin-Orbital",
      prompt:
        "Explain clearly why $(2, 1, -1)$ describes an orbital whereas $(2, 1, -1, -1/2)$ describes an electron state.",
      solution:
        "$(2, 1, -1)$ specifies the spatial wavefunction $\\psi_{2,1,-1}(r,\\theta,\\phi)$ (a $2p$ orbital), which can accommodate two spin states. Adding $m_s = -1/2$ selects one specific spin-orbital.",
      answer: "3 numbers = spatial orbital; 4 numbers = complete electron spin-state.",
    },
  ],
  takeaways: [
    "Quantum numbers n, l, mₗ arise from 3D wavefunction boundary conditions; mₛ arises from intrinsic electron spin.",
    "Restrictions: n ≥ 1, 0 ≤ l ≤ n − 1, −l ≤ mₗ ≤ +l, and mₛ = ±1/2.",
    "(n, l, mₗ) defines a spatial orbital; (n, l, mₗ, mₛ) defines a single electron state.",
    "Spin mₛ is purely quantum-mechanical and not a classical rotating sphere.",
  ],
  furtherLearning: [
    {
      moduleLabel: "Module 3 · Lesson 4",
      title: "Principal Quantum Number",
      description: "Explore how n governs shell size, orbital count n², and capacity 2n².",
      href: "/modules/atomic-structure/principal-quantum-number",
    },
    {
      moduleLabel: "Module 3 · Lesson 11",
      title: "Pauli Exclusion Principle",
      description: "See why no two electrons in an atom can share all four quantum numbers.",
      href: "/modules/atomic-structure/pauli-exclusion-principle",
    },
  ],
  references: [
    {
      source: "OpenStax · Chemistry 2e",
      title: "Section 6.3 — Development of Quantum Theory",
      description: "Allowed values and physical meanings of the four quantum numbers.",
      url: "https://openstax.org/books/chemistry-2e/pages/6-3-development-of-quantum-theory",
    },
    {
      source: "MIT OpenCourseWare · 5.111SC",
      title: "Principles of Chemical Science",
      description: "Quantum numbers, orbitals, and multi-electron notation.",
      url: "https://ocw.mit.edu/courses/5-111sc-principles-of-chemical-science-fall-2014/",
    },
  ],
  previous: {
    label: "Previous",
    title: "Lesson 2 — Hydrogen Atom and Its Quantum Mechanical Model",
    to: "/modules/atomic-structure/hydrogen-atom-quantum-model",
  },
  next: {
    label: "Next",
    title: "Lesson 4 — Principal Quantum Number",
    to: "/modules/atomic-structure/principal-quantum-number",
  },
};

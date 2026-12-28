import type { LessonData } from "./types";

export const ATOM_LESSON_05: LessonData = {
  id: "03-05",
  eyebrow: "MODULE 03 · LESSON 05",
  title: "Azimuthal Quantum Number",
  introParagraphs: [
    "While $n$ sets the overall shell scale, the **azimuthal (or orbital angular momentum) quantum number** $l$ gives atomic orbitals their rich chemical geometry: spherical $s$ orbitals, dumbbell $p$ orbitals, cloverleaf $d$ orbitals, and complex $f$ orbitals.",
    "Mathematically, $l$ controls the magnitude of the electron's **orbital angular momentum** $|\\mathbf{L}|$ and dictates how many **angular nodes** vs. **radial nodes** an orbital contains.",
  ],
  readingTime: "25–30 minutes",
  level: "Intermediate",
  prerequisite: "Lesson 4 — Principal Quantum Number",
  moduleTitle: "Atomic Structure and Atomic Orbitals",
  moduleSlug: "atomic-structure",
  lessonListHref: "/modules/atomic-structure#explore-lessons",
  lessonListLabel: "Return to Module 3 Lesson List",
  objectives: [
    "State the allowed values of l for a given principal quantum number n (0 ≤ l ≤ n − 1).",
    "Map l = 0, 1, 2, 3 to s, p, d, f subshell designations.",
    "Calculate orbital angular momentum magnitude |L| = √(l(l + 1)) ħ.",
    "Compute radial nodes (n − l − 1) and angular nodes (l) for any orbital.",
    "Explain why l does not represent a classical circular orbit.",
  ],
  sections: [
    {
      id: "subshells-and-l",
      number: "01",
      title: "Subshells: Mapping l to s, p, d, f",
      blocks: [
        {
          kind: "paragraph",
          text: "For any principal shell $n$, the azimuthal quantum number $l$ takes integer values $0, 1, 2, \\dots, n - 1$. Chemists denote these subshells using historical spectroscopic letters: **$s$** (*sharp*, $l=0$), **$p$** (*principal*, $l=1$), **$d$** (*diffuse*, $l=2$), and **$f$** (*fundamental*, $l=3$), followed alphabetically by $g, h, \\dots$ for $l \\ge 4$.",
        },
        {
          kind: "interactive",
          widget: "shell-capacity-explorer",
        },
      ],
    },
    {
      id: "orbital-angular-momentum",
      number: "02",
      title: "Orbital Angular Momentum Magnitude |L|",
      blocks: [
        {
          kind: "paragraph",
          text: "Solving the angular part of the Schrödinger equation shows that the squared orbital angular momentum operator $\\hat{L}^2$ has eigenvalues $l(l + 1)\\hbar^2$. Taking the square root gives the quantized **magnitude** of orbital angular momentum:",
        },
        {
          kind: "equation",
          tex: "|\\mathbf{L}| = \\sqrt{l(l + 1)}\\,\\hbar",
          caption:
            "Notice that for an $s$ orbital ($l = 0$), $|\\mathbf{L}| = 0$! An $s$ electron has zero net orbital angular momentum, consistent with a spherically symmetric cloud.",
        },
        {
          kind: "quote",
          text: "**Physical Caution:** Orbital angular momentum is a quantum mechanical observable of the 3D wavefunction—it does **not** mean the electron is physically flying around a classical circle.",
        },
      ],
    },
    {
      id: "nodes-and-shape",
      number: "03",
      title: "How l Splits Total Nodes into Angular and Radial Nodes",
      blocks: [
        {
          kind: "paragraph",
          text: "Every orbital in shell $n$ has $n - 1$ total nodes. The azimuthal quantum number $l$ equals the number of **angular nodes** (planar or conical surfaces where the angular wavefunction $Y_l^{m_l}$ vanishes), leaving the rest as spherical **radial nodes**:",
        },
        {
          kind: "equation",
          tex: "\\text{Angular nodes} = l, \\qquad \\text{Radial nodes} = n - l - 1, \\qquad \\text{Total nodes} = n - 1",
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
      title: "Angular Momentum of a 3d Electron",
      prompt:
        "Calculate the orbital angular momentum magnitude $|\\mathbf{L}|$ of an electron in a $3d$ orbital in units of $\\hbar$ and in $\\text{J}\\cdot\\text{s}$.",
      equation: "|\\mathbf{L}| = \\sqrt{l(l + 1)}\\,\\hbar",
      steps: [
        { text: "For a $d$ subshell, $l = 2$." },
        {
          text: "$|\\mathbf{L}| = \\sqrt{2(2 + 1)}\\,\\hbar = \\sqrt{6}\\,\\hbar \\approx 2.449\\,\\hbar$.",
        },
        {
          text: "In SI units: $2.449 \\times 1.055 \\times 10^{-34} \\approx 2.58 \\times 10^{-34}\\ \\text{J}\\cdot\\text{s}$.",
        },
      ],
      answer: "$\\sqrt{6}\\,\\hbar \\approx 2.58 \\times 10^{-34}\\ \\text{J}\\cdot\\text{s}$",
    },
    {
      number: "02",
      title: "Counting Radial and Angular Nodes",
      prompt: "Find the angular, radial, and total nodes for a $4p$ orbital and a $3d$ orbital.",
      equation: "\\text{Angular} = l, \\quad \\text{Radial} = n - l - 1",
      steps: [
        { text: "For $4p$ ($n=4, l=1$): angular $= 1$, radial $= 4 - 1 - 1 = 2$, total $= 3$." },
        { text: "For $3d$ ($n=3, l=2$): angular $= 2$, radial $= 3 - 2 - 1 = 0$, total $= 2$." },
      ],
      answer: "$4p$: 1 angular, 2 radial (3 total); $3d$: 2 angular, 0 radial (2 total).",
    },
    {
      number: "03",
      title: "Why an s Electron Has Zero Orbital Angular Momentum",
      prompt: "Show that $|\\mathbf{L}| = 0$ for any $ns$ orbital ($1s, 2s, 3s, \\dots$).",
      equation: "|\\mathbf{L}| = \\sqrt{0(0+1)}\\,\\hbar = 0",
      steps: [{ text: "Every $s$ subshell has $l = 0$, making $\\sqrt{0(1)}\\,\\hbar = 0$." }],
      answer:
        "$|\\mathbf{L}| = 0$ (impossible in Bohr's circular orbit model, where $L = n\\hbar \\ge \\hbar$!).",
    },
  ],
  misconceptions: [
    {
      title: "Orbital angular momentum equals lℏ rather than √(l(l+1)) ℏ.",
      explanation:
        "Because of quantum uncertainty between Lₓ, Lᵧ, and L_z, |L| = √(l(l+1))ℏ is strictly larger than lℏ whenever l ≥ 1.",
    },
    {
      title: "An s electron has L = ℏ in the ground state (as in Bohr's model).",
      explanation:
        "Bohr incorrectly predicted L = 1ℏ for 1s; quantum mechanics proves 1s has l = 0 and |L| = 0.",
    },
    {
      title: "All p orbitals have zero radial nodes.",
      explanation:
        "2p has 0 radial nodes (2 − 1 − 1 = 0), but 3p has 1 radial node and 4p has 2 radial nodes.",
    },
    {
      title: "l directly determines the energy of an orbital in hydrogen.",
      explanation:
        "In one-electron hydrogen, energy depends only on n. Only in multi-electron atoms does l affect orbital energy via penetration and shielding.",
    },
  ],
  quiz: [
    {
      id: "q1",
      question: "What subshell corresponds to l = 3?",
      options: [
        { key: "A", text: "s" },
        { key: "B", text: "p" },
        { key: "C", text: "d" },
        { key: "D", text: "f" },
      ],
      correctKey: "D",
      explanation: "l = 0, 1, 2, 3 correspond to s, p, d, f.",
    },
    {
      id: "q2",
      question:
        "What is the orbital angular momentum magnitude |L| of an electron in a p orbital (l = 1)?",
      options: [
        { key: "A", text: "1ℏ" },
        { key: "B", text: "√2 ℏ" },
        { key: "C", text: "√6 ℏ" },
        { key: "D", text: "0" },
      ],
      correctKey: "B",
      explanation: "|L| = √(1(1+1)) ℏ = √2 ℏ.",
    },
    {
      id: "q3",
      question: "How many radial nodes does a 3s orbital have?",
      options: [
        { key: "A", text: "0" },
        { key: "B", text: "1" },
        { key: "C", text: "2" },
        { key: "D", text: "3" },
      ],
      correctKey: "C",
      explanation: "Radial nodes = n − l − 1 = 3 − 0 − 1 = 2.",
    },
    {
      id: "q4",
      question: "How many angular nodes does any d orbital (l = 2) have?",
      options: [
        { key: "A", text: "0" },
        { key: "B", text: "1" },
        { key: "C", text: "2" },
        { key: "D", text: "3" },
      ],
      correctKey: "C",
      explanation: "Angular nodes always equal l, so every d orbital has 2 angular nodes.",
    },
    {
      id: "q5",
      question: "For n = 4, what is the maximum allowed value of l?",
      options: [
        { key: "A", text: "2" },
        { key: "B", text: "3" },
        { key: "C", text: "4" },
        { key: "D", text: "5" },
      ],
      correctKey: "B",
      explanation: "l runs from 0 up to n − 1 = 3.",
    },
    {
      id: "q6",
      question: "Why does a 2s orbital penetrate closer to the nucleus than a 2p orbital?",
      options: [
        {
          key: "A",
          text: "2s has l = 0, so it has no angular node at r = 0 and possesses an inner radial probability lobe",
        },
        { key: "B", text: "2s has larger n" },
        { key: "C", text: "2p has negative mass" },
        { key: "D", text: "2s has two angular nodes" },
      ],
      correctKey: "A",
      explanation:
        "Because l = 0 has no centrifugal barrier or angular node at the nucleus, 2s retains probability density near r = 0.",
    },
    {
      id: "q7",
      question: "Which orbital has 1 angular node and 1 radial node?",
      options: [
        { key: "A", text: "2p" },
        { key: "B", text: "3s" },
        { key: "C", text: "3p" },
        { key: "D", text: "3d" },
      ],
      correctKey: "C",
      explanation: "Angular nodes = l = 1 (p); radial nodes = n − l − 1 = 1 ⇒ n = 3 (3p).",
    },
    {
      id: "q8",
      question: "What is |L| for an electron in a 4s orbital?",
      options: [
        { key: "A", text: "4ℏ" },
        { key: "B", text: "√20 ℏ" },
        { key: "C", text: "0" },
        { key: "D", text: "ℏ" },
      ],
      correctKey: "C",
      explanation: "Every s orbital has l = 0, so |L| = √(0·1)ℏ = 0.",
    },
  ],
  practiceProblems: [
    {
      number: "01",
      title: "Identifying an Orbital from Its Nodes",
      prompt:
        "An atomic orbital has $2$ angular nodes and $2$ radial nodes. Identify its subshell ($nl$).",
      solution:
        "Angular nodes $= l = 2$ ($d$ orbital). Radial nodes $= n - l - 1 = 2 \\implies n - 2 - 1 = 2 \\implies n = 5$.",
      answer: "$5d$ orbital.",
    },
    {
      number: "02",
      title: "Angular Momentum of an f Electron",
      prompt: "Compute $|\\mathbf{L}|$ in multiples of $\\hbar$ for an electron in a $4f$ orbital.",
      solution:
        "For $f$, $l = 3$: $|\\mathbf{L}| = \\sqrt{3(3+1)}\\,\\hbar = \\sqrt{12}\\,\\hbar = 2\\sqrt{3}\\,\\hbar \\approx 3.464\\,\\hbar$.",
      answer: "$\\sqrt{12}\\,\\hbar \\approx 3.464\\,\\hbar$",
    },
    {
      number: "03",
      title: "Comparing Node Counts Across n = 4",
      prompt: "List (angular nodes, radial nodes) for $4s$, $4p$, $4d$, and $4f$.",
      solution:
        "$4s$: (0, 3); $4p$: (1, 2); $4d$: (2, 1); $4f$: (3, 0). Every subshell sums to $n - 1 = 3$ total nodes.",
      answer: "$4s(0,3)$, $4p(1,2)$, $4d(2,1)$, $4f(3,0)$.",
    },
  ],
  takeaways: [
    "Azimuthal quantum number l = 0, 1, ..., n − 1 labels s, p, d, f subshells.",
    "Orbital angular momentum magnitude is quantized: |L| = √(l(l + 1)) ħ.",
    "Angular nodes = l; radial nodes = n − l − 1; total nodes = n − 1.",
    "In multi-electron atoms, shielding and penetration cause subshell energies to depend on l.",
  ],
  furtherLearning: [
    {
      moduleLabel: "Module 3 · Lesson 6",
      title: "Magnetic Quantum Number",
      description: "See how mₗ quantizes the z-component L_z and orients orbitals in 3D space.",
      href: "/modules/atomic-structure/magnetic-quantum-number",
    },
    {
      moduleLabel: "Module 3 · Lesson 8",
      title: "s, p, d and f Orbitals",
      description: "Inspect 3D models and nodal planes of s, p, d, and f orbitals.",
      href: "/modules/atomic-structure/s-p-d-f-orbitals",
    },
  ],
  references: [
    {
      source: "OpenStax · University Physics Volume 3",
      title: "Section 8.2 — Orbital Magnetic Dipole Moment of the Electron",
      description: "Orbital angular momentum quantization and subshell structure.",
      url: "https://openstax.org/books/university-physics-volume-3/pages/8-2-orbital-magnetic-dipole-moment-of-the-electron",
    },
    {
      source: "MIT OpenCourseWare · 5.61",
      title: "Physical Chemistry",
      description: "Angular momentum eigenvalues and hydrogenic radial/angular nodes.",
      url: "https://ocw.mit.edu/courses/5-61-physical-chemistry-fall-2017/",
    },
  ],
  previous: {
    label: "Previous",
    title: "Lesson 4 — Principal Quantum Number",
    to: "/modules/atomic-structure/principal-quantum-number",
  },
  next: {
    label: "Next",
    title: "Lesson 6 — Magnetic Quantum Number",
    to: "/modules/atomic-structure/magnetic-quantum-number",
  },
};

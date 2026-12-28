import type { LessonData } from "./types";

export const ATOM_LESSON_12: LessonData = {
  id: "03-12",
  eyebrow: "MODULE 03 · LESSON 12",
  title: "Hund's Rule and Aufbau Principle",
  introParagraphs: [
    "Once an atom has multiple degenerate orbitals at the same energy—such as the three $2p$ orbitals or five $3d$ orbitals—how do electrons arrange themselves in the ground state? Do two electrons pair up in $2p_x$, or spread out across $2p_x$, $2p_y$, and $2p_z$ with parallel spins?",
    "In this lesson, we examine how the **Aufbau principle**, **Pauli exclusion principle**, and **Hund's rule of maximum multiplicity** work together—and explain the real quantum-mechanical physics (**pairing energy**, **electron–electron repulsion**, and **exchange stabilization**) behind Hund's rule rather than treating it as an unexplained rule of thumb.",
  ],
  readingTime: "30–35 minutes",
  level: "Intermediate",
  prerequisite: "Lesson 10 — Electron Configuration & Lesson 11 — Pauli Exclusion Principle",
  moduleTitle: "Atomic Structure and Atomic Orbitals",
  moduleSlug: "atomic-structure",
  lessonListHref: "/modules/atomic-structure#explore-lessons",
  lessonListLabel: "Return to Module 3 Lesson List",
  objectives: [
    "Explain how the Aufbau principle, Pauli exclusion principle, and Hund's rule jointly govern ground-state filling.",
    "Apply Hund's rule to maximize total spin multiplicity (2S + 1) across degenerate p, d, and f orbitals.",
    "Explain the physical origins of Hund's rule: reduced Coulomb repulsion and quantum exchange energy.",
    "Understand electron pairing energy and when strong ligand fields can overcome Hund's rule (low-spin complexes).",
    "Draw and critique orbital box diagrams for p, d, and f subshells, noting common exceptions.",
  ],
  sections: [
    {
      id: "aufbau-and-hund",
      number: "01",
      title: "Aufbau Principle and Hund's Rule Working Together",
      blocks: [
        {
          kind: "paragraph",
          text: "The **Aufbau principle** (from German *Aufbau*, 'building up') fills subshells starting from lowest effective orbital energy upward (approximately ordered by $n + l$). **Pauli exclusion** limits each orbital to $2$ opposite-spin electrons. Finally, **Hund's first rule** states that for degenerate orbitals in the same subshell, the lowest-energy ground state **maximizes total spin $S$** (and spin multiplicity $2S + 1$): electrons occupy separate orbitals singly with **parallel spins** before pairing up.",
        },
        {
          kind: "interactive",
          widget: "electron-config-builder",
        },
      ],
    },
    {
      id: "physics-behind-hund",
      number: "02",
      title: "The Real Physics Behind Hund's Rule",
      blocks: [
        {
          kind: "paragraph",
          text: "Hund's rule is **not** magic—two concrete physical effects make the parallel-spin arrangement lower in energy:",
        },
        {
          kind: "list",
          ordered: true,
          items: [
            "**Reduced spatial overlap (pairing energy):** Putting two electrons into the *same* orbital ($2p_x^2$) forces them into the same region of space, costing **Coulomb pairing repulsion**. Putting them into orthogonal orbitals ($2p_x^1 2p_y^1$) keeps them farther apart on average.",
            "**Quantum exchange stabilization:** By the Pauli antisymmetry rule you learned in Lesson 11, two electrons with **parallel spins** (symmetric spin) must have an **antisymmetric spatial wavefunction** $\\Psi_{\\text{space}}(1,2) = -\\Psi_{\\text{space}}(2,1)$, which vanishes whenever $\\mathbf{r}_1 = \\mathbf{r}_2$. This keeps parallel-spin electrons out of each other's way (the **Fermi hole**), lowering their mutual Coulomb repulsion (**exchange energy**).",
          ],
        },
      ],
    },
    {
      id: "limits-and-exceptions",
      number: "03",
      title: "Limits of Simplified Filling Rules",
      blocks: [
        {
          kind: "paragraph",
          text: "Remember that Hund's rule applies to **ground states of isolated atoms with degenerate orbitals**. In **transition-metal coordination complexes** (like $[\\text{Fe}(\\text{CN})_6]^{4-}$), ligands split the five $3d$ orbitals into $t_{2g}$ and $e_g$ sets separated by $\\Delta_o$. When $\\Delta_o$ exceeds the **pairing energy** $P$, electrons pair up in the lower $t_{2g}$ orbitals (**low-spin**) rather than jumping up to $e_g$! Similarly, neutral Cr ($3d^5 4s^1$) and Cu ($3d^{10} 4s^1$) show that $n+l$ ordering has subtle exceptions when $4s$ and $3d$ energies nearly overlap.",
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
      title: "Orbital Box Diagram for Carbon (2p²) and Nitrogen (2p³)",
      prompt:
        "Compare the ground-state $2p$ orbital occupancy of $\\text{C}$ ($Z=6$) and $\\text{N}$ ($Z=7$).",
      equation: "\\text{Multiplicity} = 2S + 1",
      steps: [
        {
          text: "Carbon ($2p^2$): $[\\uparrow][\\uparrow][\\ ]$ → $S = 1$, multiplicity $2(1)+1 = 3$ (triplet), $2$ unpaired electrons.",
        },
        {
          text: "Nitrogen ($2p^3$): $[\\uparrow][\\uparrow][\\uparrow]$ → $S = 3/2$, multiplicity $2(3/2)+1 = 4$ (quartet), $3$ unpaired electrons.",
        },
      ],
      answer: "C: $2$ unpaired ($2S+1=3$); N: $3$ unpaired ($2S+1=4$).",
    },
    {
      number: "02",
      title: "Unpaired Electrons in Iron (Fe, 3d⁶)",
      prompt:
        "Place $6$ electrons into five degenerate $3d$ orbitals according to Hund's rule and Pauli exclusion.",
      equation: "3d^6 \\implies S = 4 \\times \\tfrac{1}{2} = 2",
      steps: [
        {
          text: "First $5$ electrons go singly into all five $3d$ boxes with parallel spins: $[\\uparrow][\\uparrow][\\uparrow][\\uparrow][\\uparrow]$.",
        },
        {
          text: "The $6$th electron must pair with opposite spin in one box: $[\\uparrow\\downarrow][\\uparrow][\\uparrow][\\uparrow][\\uparrow]$.",
        },
      ],
      answer: "$4$ unpaired electrons ($S = 2$, quintet).",
    },
    {
      number: "03",
      title: "High-Spin vs. Low-Spin d⁶ Complex",
      prompt:
        "Why does $[\\text{Fe}(\\text{H}_2\\text{O})_6]^{2+}$ ($d^6$) have $4$ unpaired electrons, whereas $[\\text{Fe}(\\text{CN})_6]^{4-}$ ($d^6$) has $0$ unpaired electrons?",
      equation:
        "\\Delta_o < P\\ (\\text{high-spin}) \\quad \\text{vs.} \\quad \\Delta_o > P\\ (\\text{low-spin})",
      steps: [
        {
          text: "$\\text{H}_2\\text{O}$ creates a small splitting $\\Delta_o < P$, so electrons stay unpaired across $t_{2g}^4 e_g^2$ (high-spin).",
        },
        {
          text: "$\\text{CN}^-$ creates a large splitting $\\Delta_o > P$, making it cheaper to pair all $6$ electrons in $t_{2g}^6$ (low-spin, diamagnetic).",
        },
      ],
      answer:
        "$\\Delta_o < P$ gives high-spin ($4$ unpaired); $\\Delta_o > P$ gives low-spin ($0$ unpaired).",
    },
  ],
  misconceptions: [
    {
      title: "Hund's rule applies even when orbitals have very different energies.",
      explanation:
        "Hund's rule governs degenerate (equal-energy) orbitals in a subshell; if an energy gap Δ exceeds pairing energy P, electrons pair in the lower orbital.",
    },
    {
      title: "Hund's rule says parallel spins attract each other magnetically.",
      explanation:
        "Spin–spin magnetic attraction is tiny; the real stabilization comes from reduced electrostatic repulsion (spatial separation and the exchange Fermi hole).",
    },
    {
      title: "In 2p², one electron must be ↑ and the other ↓ in separate boxes.",
      explanation:
        "By Hund's rule, separate boxes in the ground state take parallel spins (both ↑, or both ↓) to maximize exchange stabilization.",
    },
    {
      title: "The Aufbau n + l rule predicts every element's ground state without exception.",
      explanation:
        "Roughly 20 elements in the d- and f-blocks (starting with Cr and Cu) deviate from naive n + l filling due to close subshell energies and electron–electron interactions.",
    },
  ],
  quiz: [
    {
      id: "q1",
      question:
        "According to Hund's rule, how do 3 electrons occupy three degenerate 2p orbitals in the ground state?",
      options: [
        { key: "A", text: "Two paired in 2pₓ, one in 2pᵧ" },
        { key: "B", text: "One in each 2p orbital with parallel spins" },
        { key: "C", text: "One in each 2p orbital with alternating ↑ ↓ ↑ spins" },
        { key: "D", text: "All three in 2p_z" },
      ],
      correctKey: "B",
      explanation:
        "Maximizing total spin places one electron in each degenerate orbital with parallel spins.",
    },
    {
      id: "q2",
      question:
        "What is the primary physical reason parallel-spin electrons in separate orbitals have lower energy?",
      options: [
        {
          key: "A",
          text: "Reduced Coulomb repulsion and quantum exchange stabilization (Fermi hole)",
        },
        { key: "B", text: "Gravitational attraction" },
        { key: "C", text: "Nuclear fusion" },
        { key: "D", text: "Zero mass" },
      ],
      correctKey: "A",
      explanation:
        "Antisymmetric spatial wavefunctions keep parallel-spin electrons apart, lowering electron–electron repulsion.",
    },
    {
      id: "q3",
      question: "How many unpaired electrons does a ground-state Oxygen atom (2p⁴) have?",
      options: [
        { key: "A", text: "0" },
        { key: "B", text: "1" },
        { key: "C", text: "2" },
        { key: "D", text: "4" },
      ],
      correctKey: "C",
      explanation: "Four 2p electrons fill as [↑↓][↑][↑], leaving 2 unpaired electrons.",
    },
    {
      id: "q4",
      question: "In the n + l rule, if two subshells have the SAME n + l value, which fills first?",
      options: [
        { key: "A", text: "The one with larger n" },
        { key: "B", text: "The one with smaller n" },
        { key: "C", text: "The one with larger l" },
        { key: "D", text: "Neither can fill" },
      ],
      correctKey: "B",
      explanation: "For example, 3d (3+2=5) precedes 4p (4+1=5) because 3 < 4.",
    },
    {
      id: "q5",
      question:
        "What is the spin multiplicity 2S + 1 of a ground-state Nitrogen atom (three parallel unpaired electrons, S = 3/2)?",
      options: [
        { key: "A", text: "1 (singlet)" },
        { key: "B", text: "2 (doublet)" },
        { key: "C", text: "3 (triplet)" },
        { key: "D", text: "4 (quartet)" },
      ],
      correctKey: "D",
      explanation: "2(3/2) + 1 = 4.",
    },
    {
      id: "q6",
      question:
        "When does an octahedral d⁶ complex adopt a low-spin (all paired in t₂g) configuration instead of following Hund's rule across all five d orbitals?",
      options: [
        { key: "A", text: "When crystal-field splitting Δₒ is larger than the pairing energy P" },
        { key: "B", text: "When Δₒ = 0" },
        { key: "C", text: "When Pauli exclusion fails" },
        { key: "D", text: "Never" },
      ],
      correctKey: "A",
      explanation:
        "When the orbital energy gap Δₒ exceeds pairing energy P, pairing in lower orbitals is energetically favoured.",
    },
    {
      id: "q7",
      question: "How many unpaired electrons are in a ground-state Gadolinium(III) ion (4f⁷)?",
      options: [
        { key: "A", text: "1" },
        { key: "B", text: "3" },
        { key: "C", text: "5" },
        { key: "D", text: "7" },
      ],
      correctKey: "D",
      explanation:
        "An f subshell has 7 orbitals, so 4f⁷ places one parallel-spin electron in each (explaining Gd³⁺'s huge paramagnetism used in MRI contrast agents!).",
    },
    {
      id: "q8",
      question:
        "Which orbital box diagram for 2p² is an EXCITED state (valid by Pauli, but violates Hund's rule)?",
      options: [
        { key: "A", text: "[↑][↑][ ]" },
        { key: "B", text: "[↑↓][ ][ ]" },
        { key: "C", text: "[↑↑][ ][ ]" },
        { key: "D", text: "[↓][↓][ ]" },
      ],
      correctKey: "B",
      explanation:
        "[↑↓][ ][ ] obeys Pauli exclusion (so it is a valid excited state) but has higher repulsion than [↑][↑][ ]; [↑↑] violates Pauli outright.",
    },
  ],
  practiceProblems: [
    {
      number: "01",
      title: "Unpaired Electrons Across Period 2",
      prompt:
        "List the number of unpaired electrons in ground-state $\\text{B}, \\text{C}, \\text{N}, \\text{O}, \\text{F}, \\text{Ne}$.",
      solution:
        "B ($2p^1$): $1$; C ($2p^2$): $2$; N ($2p^3$): $3$; O ($2p^4$): $2$; F ($2p^5$): $1$; Ne ($2p^6$): $0$.",
      answer: "$1, 2, 3, 2, 1, 0$.",
    },
    {
      number: "02",
      title: "Ordering Subshells with n + l = 6",
      prompt:
        "Find all subshells with $n + l = 6$ ($l \\le 3$) and arrange them in Aufbau filling order.",
      solution:
        "$4d$ ($4+2=6$), $5p$ ($5+1=6$), $6s$ ($6+0=6$). Ordered by increasing $n$: $4d < 5p < 6s$.",
      answer: "$4d < 5p < 6s$.",
    },
    {
      number: "03",
      title: "Why Gd³⁺ Is Used in MRI Contrast Agents",
      prompt:
        "Use Hund's rule to explain why $\\text{Gd}^{3+}$ ($[\\text{Xe}]\\,4f^7$) is strongly paramagnetic.",
      solution:
        "With $7$ degenerate $4f$ orbitals and $7$ electrons, Hund's rule places $1$ unpaired electron in each orbital with parallel spins ($S = 7/2$), giving a huge magnetic moment that accelerates water proton relaxation in MRI.",
      answer: "$7$ unpaired parallel $4f$ electrons ($S = 7/2$).",
    },
  ],
  takeaways: [
    "Aufbau ordering (n + l), Pauli exclusion, and Hund's rule work together to predict ground-state configurations.",
    "Hund's rule maximizes total spin S across degenerate orbitals to minimize Coulomb repulsion and maximize exchange stabilization.",
    "Pairing energy P competes with orbital splitting Δ in transition-metal complexes (high-spin vs. low-spin).",
    "Simplified filling rules have well-understood exceptions (such as Cr and Cu) where subshell energies are nearly degenerate.",
  ],
  furtherLearning: [
    {
      moduleLabel: "Module 3 · Lesson 13",
      title: "Radial and Angular Probability Distributions",
      description:
        "See the radial wavefunctions Rₙₗ(r) and radial probability P(r) = r²|Rₙₗ(r)|² in full detail.",
      href: "/modules/atomic-structure/radial-angular-probability-distributions",
    },
    {
      moduleLabel: "Module 4 · Lesson 15",
      title: "Magnetic Properties and Paramagnetism",
      description: "Apply unpaired electron spin to molecular orbital diagrams of O₂ and B₂.",
      href: "/modules/molecular-orbital-theory",
    },
  ],
  references: [
    {
      source: "OpenStax · Chemistry 2e",
      title: "Section 6.4 — Hund's Rule & Electron Configurations",
      description: "Orbital box diagrams, Aufbau order, and unpaired spins.",
      url: "https://openstax.org/books/chemistry-2e/pages/6-4-electronic-structure-of-atoms-electron-configurations",
    },
    {
      source: "MIT OpenCourseWare · 5.61",
      title: "Physical Chemistry",
      description: "Exchange energy, Slater determinants, and physical basis of Hund's rules.",
      url: "https://ocw.mit.edu/courses/5-61-physical-chemistry-fall-2017/",
    },
  ],
  previous: {
    label: "Previous",
    title: "Lesson 11 — Pauli Exclusion Principle",
    to: "/modules/atomic-structure/pauli-exclusion-principle",
  },
  next: {
    label: "Next",
    title: "Lesson 13 — Radial and Angular Probability Distributions",
    to: "/modules/atomic-structure/radial-angular-probability-distributions",
  },
};

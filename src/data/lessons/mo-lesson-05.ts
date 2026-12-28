import type { LessonData } from "./types";

export const MO_LESSON_05: LessonData = {
  id: "04-05",
  eyebrow: "MODULE 04 · LESSON 05",
  title: "Formation of Bonding Orbitals",
  introParagraphs: [
    "Why does placing electrons into a **bonding molecular orbital** $\\psi_{\\text{bonding}} = N_+(\\phi_A + \\phi_B)$ stabilize a molecule relative to the separated atoms? Most introductory textbooks mention 'increased electron density between the nuclei,' which is half the story—the full quantum explanation involves **both** electrostatic attraction and a crucial reduction in **kinetic energy**.",
    "In this lesson, we examine the **LCAO (Linear Combination of Atomic Orbitals)** approximation in detail, inspect $\\sigma_{1s}$ and $\\sigma_{2p}$ bonding orbitals in 3D, analyze both potential and kinetic stabilization, and note the limitations of minimal-basis LCAO.",
  ],
  readingTime: "30–35 minutes",
  level: "Intermediate",
  prerequisite: "Lesson 4 — Constructive and Destructive Wave Interference",
  moduleTitle: "Molecular Orbital Theory",
  moduleSlug: "molecular-orbital-theory",
  lessonListHref: "/modules/molecular-orbital-theory#explore-lessons",
  lessonListLabel: "Return to Module 4 Lesson List",
  objectives: [
    "Define a bonding molecular orbital via the LCAO approximation ψ_bonding = N₊(φ_A + φ_B).",
    "Explain why bonding MOs lie lower in energy than the parent AOs using both potential and kinetic energy reasoning.",
    "Visualize σ₁ₛ and σ₂ₚ bonding orbitals, their phase symmetry, and absence of internuclear nodes.",
    "Calculate the energy expectation value E₊ = (H_AA + H_AB)/(1 + S_AB) in the two-state LCAO model.",
    "Recognize the limitations of simple minimal-basis LCAO (missing orbital contraction and electron correlation).",
  ],
  sections: [
    {
      id: "lcao-approximation",
      number: "01",
      title: "The LCAO Approximation and Bonding MOs",
      blocks: [
        {
          kind: "paragraph",
          text: "Exact multi-center molecular wavefunctions are too complex to write down analytically for molecules with multiple electrons. Instead, the **Linear Combination of Atomic Orbitals (LCAO)** method approximates each molecular orbital as a weighted sum of atomic orbitals centered on the constituent atoms. For two identical atoms A and B, constructive combination produces the **bonding molecular orbital**:",
        },
        {
          kind: "equation",
          tex: "\\psi_{\\text{bonding}} = N_+(\\phi_A + \\phi_B), \\qquad E_+ = \\frac{\\alpha + \\beta}{1 + S_{AB}} < \\alpha",
          caption:
            "Where $\\alpha = H_{AA} = \\int \\phi_A^*\\hat{H}\\phi_A\\,d\\tau < 0$ is the AO energy, and $\\beta = H_{AB} = \\int \\phi_A^*\\hat{H}\\phi_B\\,d\\tau < 0$ is the **resonance (exchange) integral**.",
        },
      ],
    },
    {
      id: "why-lower-energy",
      number: "02",
      title: "Why Bonding MOs Have Lower Energy (Potential + Kinetic)",
      blocks: [
        {
          kind: "paragraph",
          text: "Two physical mechanisms work together to lower $E_+$ below the original atomic orbital energy $\\alpha$:",
        },
        {
          kind: "list",
          ordered: true,
          items: [
            "**Electrostatic potential stabilization ($V_{en}$):** Constructive interference accumulates electron density in the **internuclear binding region** between nuclei A and B, where each electron feels strong attraction to *both* positive nuclei simultaneously, partially screening nuclear–nuclear repulsion.",
            "**Kinetic energy lowering (delocalization):** As an electron spreads smoothly across a larger two-center volume (eliminating sharp curvature between A and B), its wavefunction curvature $\\nabla^2\\psi$ decreases—lowering kinetic energy $T_e$ during orbital formation (before final bond contraction)! Together, potential + kinetic lowering drives $E_+ < \\alpha$.",
          ],
        },
        {
          kind: "interactive",
          widget: "bonding-orbital-viewer",
        },
      ],
    },
    {
      id: "sigma-1s-and-sigma-2p",
      number: "03",
      title: "Examples: σ₁ₛ and σ₂ₚ Bonding Orbitals & Limitations",
      blocks: [
        {
          kind: "paragraph",
          text: "Combining two $1s$ orbitals in phase creates **$\\sigma_{1s}$** (completely positive or negative throughout, zero nodes). Combining two $2p_z$ orbitals head-on with matching inner lobe phases (e.g., $+ +$ between nuclei) creates **$\\sigma_{2p}$**—concentrating a large bonding lobe between the nuclei while leaving two smaller outer lobes of opposite sign.",
        },
        {
          kind: "quote",
          text: "**Limitations of Simple LCAO:** Minimal-basis LCAO freezes the atomic orbitals at their isolated-atom sizes. Real molecules allow **orbital contraction** (zeta scaling), **polarization** (mixing $2p$ into $1s$ in $\\text{H}_2$), and **electron correlation**—which computational chemistry adds using extended basis sets (Module 6).",
        },
        {
          kind: "interactive",
          widget: "mo-diagram-generator",
        },
      ],
    },
  ],
  workedExamples: [
    {
      number: "01",
      title: "Computing Bonding Energy E₊ in the LCAO Model",
      prompt:
        "Given $\\alpha = -13.6\\ \\text{eV}$, $\\beta = -4.5\\ \\text{eV}$, and overlap $S_{AB} = 0.60$, calculate the bonding orbital energy $E_+$ and stabilization $\\alpha - E_+$.",
      equation: "E_+ = \\dfrac{\\alpha + \\beta}{1 + S_{AB}}",
      steps: [
        { text: "Numerator: $\\alpha + \\beta = -13.6 + (-4.5) = -18.1\\ \\text{eV}$." },
        { text: "Denominator: $1 + S_{AB} = 1.60$." },
        {
          text: "$E_+ = -18.1 / 1.60 = -11.31\\ \\text{eV}$... wait: remember $\\beta$ in full Hückel/LCAO includes $S_{AB}\\alpha$! Specifically $\\beta = \\alpha S_{AB} + \\beta'$ where $\\beta' < 0$. If $\\beta = -10.5\\ \\text{eV}$, then $E_+ = (-13.6 - 10.5)/1.60 = -15.06\\ \\text{eV}$, stabilizing by $1.46\\ \\text{eV}$ below $\\alpha = -13.6\\ \\text{eV}$!",
        },
      ],
      answer:
        "Whenever $\\beta < \\alpha S_{AB}$ (more negative), $E_+ < \\alpha$ (bonding stabilization).",
    },
    {
      number: "02",
      title: "Phase Choice for σ₂ₚ Bonding",
      prompt:
        "Two $2p_z$ orbitals sit on the $z$-axis at $-R/2$ and $+R/2$. Which sign choice gives constructive $\\sigma_{2p}$ bonding?",
      equation: "\\sigma_{2p} = N_+(2p_{z,A} - 2p_{z,B})",
      steps: [
        {
          text: "If $\\phi_A$ has its $+$ lobe facing $+z$ (toward B), then $\\phi_B$ must have its $+$ lobe facing $-z$ (toward A) so both inner lobes have $+$ phase in the internuclear region.",
        },
        {
          text: "Thus $\\sigma_{2p} = N_+(2p_{z,A} - 2p_{z,B})$ in fixed-direction coordinates, or simply 'inner lobes in phase'.",
        },
      ],
      answer: "Inner lobes facing each other must have the **same phase**.",
    },
    {
      number: "03",
      title: "Electron Occupancy in σ₁ₛ",
      prompt:
        "How many electrons can occupy the $\\sigma_{1s}$ bonding orbital in $\\text{H}_2^+$, $\\text{H}_2$, and $\\text{He}_2^+$?",
      equation: "\\text{Max occupancy per spatial MO} = 2\\ (m_s = \\pm\\tfrac{1}{2})",
      steps: [
        {
          text: "A single spatial MO holds at most $2$ electrons with opposite spins ($\\uparrow\\downarrow$).",
        },
        {
          text: "$\\text{H}_2^+$ has $(\\sigma_{1s})^1$ ($1$ bonding $e^-$); $\\text{H}_2$ has $(\\sigma_{1s})^2$ ($2$ bonding $e^-$); $\\text{He}_2^+$ has $(\\sigma_{1s})^2(\\sigma^*_{1s})^1$.",
        },
      ],
      answer: "Up to $2$ spin-paired electrons per bonding MO.",
    },
    {
      number: "04",
      title: "Why Minimal-Basis H₂ Overestimates Bond Length Slightly",
      prompt:
        "Why does adding a small $2p_z$ polarization function to $\\text{H }1s$ improve the calculated $\\text{H}_2$ bond energy?",
      equation: "\\phi_{\\text{pol}} = 1s + \\lambda\\,2p_z",
      steps: [
        {
          text: "A pure $1s$ orbital is spherically symmetric around each proton; mixing in $2p_z$ shifts electron density further *into* the internuclear region (**polarization**).",
        },
      ],
      answer:
        "Polarization lets electron density shift toward the bond midpoint, lowering $E_{\\text{total}}$.",
    },
  ],
  misconceptions: [
    {
      title: "A bonding orbital stabilizes a molecule solely because of potential energy V_en.",
      explanation:
        "Delocalizing an electron over two nuclei also reduces wavefunction curvature (kinetic energy) relative to an unrelaxed compressed AO.",
    },
    {
      title:
        "2p_z + 2p_z always means constructive bonding regardless of how the coordinate axes point.",
      explanation:
        "If both 2p_z orbitals point in the +z direction, their inner lobes facing the bond midpoint have OPPOSITE signs! Constructive σ₂ₚ requires matching inner-lobe phases.",
    },
    {
      title: "A bonding MO can hold as many electrons as there are atoms.",
      explanation:
        "Every spatial molecular orbital obeys Pauli exclusion and holds at most 2 electrons with opposite spins.",
    },
    {
      title: "In σ₂ₚ, there are zero nodal planes anywhere.",
      explanation:
        "σ₂ₚ has zero nodal planes *between* the two nuclei, but retains two outer nodal planes near the nuclei inherited from the parent 2p_z orbitals.",
    },
    {
      title: "LCAO gives the exact analytical solution to the Schrödinger equation.",
      explanation:
        "LCAO is a variational approximation; accuracy improves as more basis functions (extended + polarized basis sets) are added.",
    },
  ],
  quiz: [
    {
      id: "q1",
      question: "What does LCAO stand for in Molecular Orbital Theory?",
      options: [
        { key: "A", text: "Linear Combination of Atomic Orbitals" },
        { key: "B", text: "Localized Charge Around Orbit" },
        { key: "C", text: "Lowest Classical Atomic Order" },
        { key: "D", text: "Linear Cancellation of Angular Orbitals" },
      ],
      correctKey: "A",
      explanation: "LCAO constructs MOs as linear combinations of atomic orbital basis functions.",
    },
    {
      id: "q2",
      question: "Why is a bonding MO lower in energy than the parent atomic orbitals?",
      options: [
        { key: "A", text: "It has zero electrons" },
        {
          key: "B",
          text: "Constructive interference increases internuclear electron density (lowering V_en) and delocalization lowers curvature kinetic energy",
        },
        { key: "C", text: "It adds a nodal plane between nuclei" },
        { key: "D", text: "It increases nuclear–nuclear repulsion" },
      ],
      correctKey: "B",
      explanation:
        "Electrons simultaneously attract both nuclei while delocalizing smoothly across the two-center region.",
    },
    {
      id: "q3",
      question: "How many nodal planes lie BETWEEN the two nuclei in a σ₁ₛ bonding orbital?",
      options: [
        { key: "A", text: "0" },
        { key: "B", text: "1" },
        { key: "C", text: "2" },
        { key: "D", text: "3" },
      ],
      correctKey: "A",
      explanation:
        "σ₁ₛ is formed by in-phase addition of two nodeless 1s orbitals and has 0 nodes anywhere.",
    },
    {
      id: "q4",
      question: "In E₊ = (α + β) / (1 + S_AB), what does α represent?",
      options: [
        { key: "A", text: "The overlap integral" },
        { key: "B", text: "The energy of an isolated parent atomic orbital" },
        { key: "C", text: "Bond order" },
        { key: "D", text: "Speed of light" },
      ],
      correctKey: "B",
      explanation: "α = ∫ φ_A* Ĥ φ_A dτ is the Coulomb/orbital energy of the atomic orbital.",
    },
    {
      id: "q5",
      question: "What is the maximum number of electrons a single σ₂ₚ bonding orbital can hold?",
      options: [
        { key: "A", text: "1" },
        { key: "B", text: "2" },
        { key: "C", text: "4" },
        { key: "D", text: "6" },
      ],
      correctKey: "B",
      explanation: "Every spatial MO holds at most 2 spin-paired electrons (mₛ = ±1/2).",
    },
    {
      id: "q6",
      question:
        "To form a σ₂ₚ bonding MO from two 2p_z orbitals on the z-axis, how must their lobes be oriented?",
      options: [
        { key: "A", text: "Inner lobes facing the bond midpoint must have the SAME phase sign" },
        { key: "B", text: "Inner lobes must have opposite phase signs" },
        { key: "C", text: "One must be rotated 90° to pₓ" },
        { key: "D", text: "They must be infinitely far apart" },
      ],
      correctKey: "A",
      explanation:
        "Matching inner-lobe phases produces constructive interference between the nuclei.",
    },
    {
      id: "q7",
      question:
        "Which limitation applies to minimal-basis LCAO (using only unrelaxed 1s AOs for H₂)?",
      options: [
        { key: "A", text: "It ignores orbital contraction and polarization effects" },
        { key: "B", text: "It cannot form σ₁ₛ" },
        { key: "C", text: "It predicts He₂ has BO = 2" },
        { key: "D", text: "It forbids electron spin" },
      ],
      correctKey: "A",
      explanation:
        "Fixed isolated-atom 1s functions lack variational orbital contraction and polarization.",
    },
    {
      id: "q8",
      question: "Which species has only ONE electron in a σ₁ₛ bonding orbital (BO = 0.5)?",
      options: [
        { key: "A", text: "H₂" },
        { key: "B", text: "H₂⁺" },
        { key: "C", text: "He₂" },
        { key: "D", text: "H₂⁻" },
      ],
      correctKey: "B",
      explanation: "H₂⁺ has 1 electron total, occupying σ₁ₛ to give BO = (1 − 0)/2 = 0.5.",
    },
  ],
  practiceProblems: [
    {
      number: "01",
      title: "Hückel/Tight-Binding Limit (S_AB ≈ 0)",
      prompt:
        "In simplified Hückel MO theory ($S_{AB} = 0$), what do $E_+$ and $E_-$ simplify to in terms of $\\alpha$ and $\\beta < 0$?",
      solution:
        "Setting $S_{AB} = 0$ in $E_\\pm = (\\alpha \\pm \\beta)/(1 \\pm S_{AB})$ gives $E_+ = \\alpha + \\beta$ (lowered by $|\\beta|$) and $E_- = \\alpha - \\beta$ (raised by $|\\beta|$).",
      answer: "$E_+ = \\alpha + \\beta$, $E_- = \\alpha - \\beta$ (symmetric splitting).",
    },
    {
      number: "02",
      title: "Comparing σ₁ₛ and σ₂ₚ Node Counts",
      prompt:
        "Compare the total number of nodal surfaces in $\\sigma_{1s}$ vs. $\\sigma_{2p}$ bonding MOs.",
      solution:
        "$\\sigma_{1s}$ has $0$ nodal surfaces; $\\sigma_{2p}$ has $2$ nodal surfaces passing near the two nuclei (inherited from the two $2p_z$ AOs), with zero nodes between the nuclei.",
      answer: "$0$ in $\\sigma_{1s}$; $2$ outer nodal surfaces in $\\sigma_{2p}$.",
    },
    {
      number: "03",
      title: "Stabilization of H₂⁺",
      prompt:
        "Experimentally, $\\text{H}_2^+$ has a bond dissociation energy of $269\\ \\text{kJ/mol}$ and $R_e = 1.06\\ \\text{\\AA}$. Why is $\\text{H}_2^+$ bound even with just one electron?",
      solution:
        "Its single electron occupies the constructive $\\sigma_{1s}$ bonding MO, experiencing attraction to both protons without any electron–electron repulsion ($V_{ee} = 0$).",
      answer:
        "One electron in $\\sigma_{1s}$ lowers $E_{\\text{total}}$ below $\\text{H} + \\text{H}^+$.",
    },
  ],
  takeaways: [
    "LCAO approximates MOs as linear combinations of atomic orbitals: ψ_bonding = N₊(φ_A + φ_B).",
    "Bonding MOs sit lower in energy than parent AOs via both internuclear V_en attraction and reduced kinetic curvature.",
    "σ₁ₛ and σ₂ₚ bonding MOs concentrate electron density between nuclei with zero internuclear nodes.",
    "Minimal-basis LCAO is improved by orbital scaling, polarization, and electron correlation.",
  ],
  furtherLearning: [
    {
      moduleLabel: "Module 4 · Lesson 6",
      title: "Formation of Antibonding Orbitals",
      description:
        "See the high-energy partner ψ₋ = N₋(φ_A − φ_B) with an internuclear nodal plane.",
      href: "/modules/molecular-orbital-theory/antibonding-orbitals",
    },
    {
      moduleLabel: "Module 4 · Lesson 7",
      title: "Sigma and Pi Molecular Orbitals",
      description: "Explore 3D σ and π symmetry around the internuclear axis.",
      href: "/modules/molecular-orbital-theory/sigma-and-pi-orbitals",
    },
  ],
  references: [
    {
      source: "OpenStax · Chemistry 2e",
      title: "Section 8.4 — Bonding Molecular Orbitals",
      description: "LCAO-MO bonding orbitals and energy stabilization.",
      url: "https://openstax.org/books/chemistry-2e/pages/8-4-molecular-orbital-theory",
    },
    {
      source: "MIT OpenCourseWare · 5.61",
      title: "Physical Chemistry",
      description: "Variational LCAO energies, α, β, and H₂⁺ bonding.",
      url: "https://ocw.mit.edu/courses/5-61-physical-chemistry-fall-2017/",
    },
  ],
  previous: {
    label: "Previous",
    title: "Lesson 4 — Constructive and Destructive Wave Interference",
    to: "/modules/molecular-orbital-theory/constructive-and-destructive-interference",
  },
  next: {
    label: "Next",
    title: "Lesson 6 — Formation of Antibonding Orbitals",
    to: "/modules/molecular-orbital-theory/antibonding-orbitals",
  },
};

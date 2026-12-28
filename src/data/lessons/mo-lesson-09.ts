import type { LessonData } from "./types";

export const MO_LESSON_09: LessonData = {
  id: "04-09",
  eyebrow: "MODULE 04 · LESSON 09",
  title: "Electronic Configuration of H₂",
  introParagraphs: [
    "Everything you have learned in Part 1 of Module 4—potential energy curves, LCAO wavefunctions, constructive and destructive interference, bonding vs. antibonding $\\sigma$ orbitals, and MO energy diagrams—comes together cleanly in the simplest neutral molecule in the universe: **dihydrogen ($\\text{H}_2$)**.",
    "In this capstone lesson of Part 1, we walk step by step from two isolated $1s^1$ hydrogen atoms to the $(\\sigma_{1s})^2$ configuration of $\\text{H}_2$, compute its bond order $BO = (N_b - N_a)/2 = 1$, analyze its potential energy curve $E(R)$ and dissociation into $\\text{H} + \\text{H}$, compare MO and VB descriptions, and examine the exact limitations of the simple MO model.",
  ],
  readingTime: "30–35 minutes",
  level: "Intermediate",
  prerequisite: "Lesson 8 — Molecular Orbital Energy Diagrams",
  moduleTitle: "Molecular Orbital Theory",
  moduleSlug: "molecular-orbital-theory",
  lessonListHref: "/modules/molecular-orbital-theory#explore-lessons",
  lessonListLabel: "Return to Module 4 Lesson List",
  objectives: [
    "Construct the complete MO energy diagram and electronic configuration (σ₁ₛ)² for H₂ from two H 1s¹ atoms.",
    "Apply the bond order formula BO = (N_b − N_a)/2 step by step to H₂, H₂⁺, and H₂⁻.",
    "Relate H₂'s bond order of 1 to its experimental bond length (0.74 Å), bond energy (436 kJ/mol), and diamagnetism.",
    "Connect the H₂ MO diagram to the potential energy curve E(R) and dissociation limit.",
    "Compare simple MO theory with VB theory on H₂ and state the limitations of minimal-basis restricted MO theory.",
  ],
  sections: [
    {
      id: "h2-ao-to-mo",
      number: "01",
      title: "From Two H 1s¹ Atoms to σ₁ₛ and σ*₁ₛ",
      blocks: [
        {
          kind: "paragraph",
          text: "Each isolated Hydrogen atom has ground-state configuration $1s^1$ ($E_{1s} = -13.6\\ \\text{eV}$), bringing $1$ atomic orbital and $1$ electron ($2$ total electrons for $\\text{H}_2$). As the two protons approach, the two $1s$ orbitals overlap symmetrically ($S_{AB} > 0$) to form two molecular orbitals:",
        },
        {
          kind: "equation",
          tex: "\\sigma_{1s} = N_+(1s_A + 1s_B)\\ (\\text{bonding}), \\qquad \\sigma^*_{1s} = N_-(1s_A - 1s_B)\\ (\\text{antibonding})",
          caption:
            "Both electrons enter the lower-energy $\\sigma_{1s}$ orbital with opposite spins, giving the ground-state molecular configuration **$(\\sigma_{1s})^2$** and leaving $\\sigma^*_{1s}$ empty.",
        },
        {
          kind: "interactive",
          widget: "h2-mo-explorer",
        },
      ],
    },
    {
      id: "bond-order-and-stability",
      number: "02",
      title: "Bond Order Calculation & Molecular Stability",
      blocks: [
        {
          kind: "paragraph",
          text: "The **bond order (BO)** measures the net number of shared electron pairs stabilizing a bond:",
        },
        {
          kind: "equation",
          tex: "BO = \\frac{N_b - N_a}{2} = \\frac{2 - 0}{2} = 1",
          caption:
            "Where $N_b = 2$ (electrons in bonding $\\sigma_{1s}$) and $N_a = 0$ (electrons in antibonding $\\sigma^*_{1s}$).",
        },
        {
          kind: "paragraph",
          text: "Because $BO = 1 > 0$ and both electrons are spin-paired ($\\uparrow\\downarrow$), MO theory correctly predicts that $\\text{H}_2$ has a **stable single covalent bond** ($R_e = 0.74\\ \\text{\\AA}$, $D_0 = 436\\ \\text{kJ/mol}$) and is **diamagnetic**. Inspect both $\\sigma_{1s}$ and $\\sigma^*_{1s}$ in 3D below:",
        },
        {
          kind: "interactive",
          widget: "mo-3d-viewer",
        },
      ],
    },
    {
      id: "energy-curve-and-limitations",
      number: "03",
      title: "Dissociation Curve, VB Comparison, and Limitations",
      blocks: [
        {
          kind: "paragraph",
          text: "Along the potential energy curve $E(R)$, at $R_e = 0.74\\ \\text{\\AA}$ the energy sits $436\\ \\text{kJ/mol}$ below two separated $\\text{H}$ atoms. As $R$ stretches toward dissociation, overlap $S_{AB} \\to 0$ and the $\\sigma_{1s}$–$\\sigma^*_{1s}$ splitting collapses back toward $-13.6\\ \\text{eV}$.",
        },
        {
          kind: "interactive",
          widget: "potential-energy-curve",
        },
        {
          kind: "quote",
          text: "**Limitations of Simple MO Theory for H₂:** A single-determinant $(\\sigma_{1s})^2$ wavefunction gives only ~75% of the exact bond energy (missing electron correlation—two electrons avoiding each other dynamically) and dissociates to a 50/50 mix of neutral $\\text{H}+\\text{H}$ and ionic $\\text{H}^++\\text{H}^-$ unless configuration interaction with $(\\sigma^*_{1s})^2$ is included.",
        },
      ],
    },
  ],
  workedExamples: [
    {
      number: "01",
      title: "Bond Order & Stability of H₂⁺, H₂, and H₂⁻",
      prompt:
        "Write the MO configuration, bond order, and magnetic character of $\\text{H}_2^+$, $\\text{H}_2$, and $\\text{H}_2^-$.",
      equation: "BO = \\dfrac{N_b - N_a}{2}",
      steps: [
        {
          text: "$\\text{H}_2^+$ ($1\\ e^-$): $(\\sigma_{1s})^1$, $BO = (1-0)/2 = 0.5$, paramagnetic ($1$ unpaired).",
        },
        {
          text: "$\\text{H}_2$ ($2\\ e^-$): $(\\sigma_{1s})^2$, $BO = (2-0)/2 = 1.0$, diamagnetic ($0$ unpaired).",
        },
        {
          text: "$\\text{H}_2^-$ ($3\\ e^-$): $(\\sigma_{1s})^2(\\sigma^*_{1s})^1$, $BO = (2-1)/2 = 0.5$, paramagnetic ($1$ unpaired).",
        },
      ],
      answer:
        "BO: $0.5, 1.0, 0.5$; $\\text{H}_2$ is strongest and shortest ($0.74\\ \\text{\\AA}$ vs. $1.06\\ \\text{\\AA}$ for $\\text{H}_2^+$).",
    },
    {
      number: "02",
      title: "Excited State of H₂ (σ₁ₛ → σ*₁ₛ)",
      prompt:
        "If UV light excites one electron in $\\text{H}_2$ from $\\sigma_{1s}$ to $\\sigma^*_{1s}$, calculate the new bond order and predict what happens.",
      equation: "\\text{H}_2^*:\\ (\\sigma_{1s})^1(\\sigma^*_{1s})^1 \\implies BO = 0",
      steps: [
        {
          text: "Configuration becomes $(\\sigma_{1s})^1(\\sigma^*_{1s})^1$: $N_b = 1$, $N_a = 1$.",
        },
        { text: "$BO = (1 - 1)/2 = 0$ → bond breaks (photodissociation into two H atoms!)." },
      ],
      answer: "$BO = 0$ (antibonding excitation breaks the $\\text{H–H}$ bond).",
    },
    {
      number: "03",
      title: "Comparing Minimal-Basis vs. Exact H₂ Dissociation Energy",
      prompt:
        "Minimal-basis MO theory (fixed $1s$ exponent $\\zeta = 1$) predicts $D_e \\approx 259\\ \\text{kJ/mol}$ ($R_e = 0.85\\ \\text{\\AA}$), whereas experiment is $D_e = 458\\ \\text{kJ/mol}$ ($R_e = 0.74\\ \\text{\\AA}$). What two physical improvements close most of this gap?",
      equation:
        "D_e(\\text{minimal}) \\approx 259\\ \\text{kJ/mol} \\longrightarrow D_e(\\text{exact}) = 458\\ \\text{kJ/mol}",
      steps: [
        {
          text: "(1) Scaling orbital exponent $\\zeta \\approx 1.197$ (**orbital contraction**) and adding $2p_z$ polarization raises $D_e$ to $\\sim 350\\ \\text{kJ/mol}$.",
        },
        {
          text: "(2) Including **electron correlation** (CI / $(\\sigma^*_{1s})^2$ mixing) recovers the remaining energy to reach $458\\ \\text{kJ/mol}$.",
        },
      ],
      answer: "Orbital contraction/polarization + electron correlation.",
    },
    {
      number: "04",
      title: "Why H₂²⁻ Does Not Exist",
      prompt:
        "Use MO theory to show why the dianion $\\text{H}_2^{2-}$ ($4$ electrons) is unbound.",
      equation: "\\text{H}_2^{2-}:\\ (\\sigma_{1s})^2(\\sigma^*_{1s})^2 \\implies BO = 0",
      steps: [
        { text: "Four electrons fill $(\\sigma_{1s})^2(\\sigma^*_{1s})^2$." },
        {
          text: "$BO = (2 - 2)/2 = 0$ (isoelectronic with unstable $\\text{He}_2$, plus extra Coulomb repulsion!).",
        },
      ],
      answer: "$BO = 0$ (completely unstable).",
    },
  ],
  misconceptions: [
    {
      title: "In H₂, each electron stays on its original proton.",
      explanation:
        "In MO theory, both electrons occupy the delocalized σ₁ₛ molecular orbital spanning both protons equally.",
    },
    {
      title: "Bond order 0.5 means half a molecule exists.",
      explanation:
        "BO = 0.5 (as in H₂⁺) represents a genuine, experimentally observed one-electron covalent bond (269 kJ/mol), roughly half as strong as H₂'s two-electron bond.",
    },
    {
      title: "The σ*₁ₛ orbital does not exist in H₂ because it is empty.",
      explanation:
        "σ*₁ₛ is an unoccupied virtual MO that governs H₂ UV absorption and photodissociation.",
    },
    {
      title: "Simple restricted MO theory gives the exact energy of H₂ at all distances R.",
      explanation:
        "Without configuration interaction, single-determinant MO theory misses electron correlation and fails at the R → ∞ dissociation limit.",
    },
    {
      title: "Spin-paired electrons in σ₁ₛ attract each other magnetically.",
      explanation:
        "Opposite spins are required by Pauli exclusion so both electrons can share the low-energy σ₁ₛ spatial orbital; the stabilization comes from V_en and delocalization, not magnetic attraction.",
    },
  ],
  quiz: [
    {
      id: "q1",
      question: "What is the ground-state MO configuration of H₂?",
      options: [
        { key: "A", text: "(σ₁ₛ)¹(σ*₁ₛ)¹" },
        { key: "B", text: "(σ₁ₛ)²" },
        { key: "C", text: "(σ*₁ₛ)²" },
        { key: "D", text: "(π₂ₚ)²" },
      ],
      correctKey: "B",
      explanation: "Two electrons fill the lowest-energy bonding σ₁ₛ orbital with opposite spins.",
    },
    {
      id: "q2",
      question: "What is the bond order of H₂?",
      options: [
        { key: "A", text: "0" },
        { key: "B", text: "0.5" },
        { key: "C", text: "1.0" },
        { key: "D", text: "2.0" },
      ],
      correctKey: "C",
      explanation: "BO = (N_b − N_a)/2 = (2 − 0)/2 = 1.0.",
    },
    {
      id: "q3",
      question: "Is ground-state H₂ paramagnetic or diamagnetic?",
      options: [
        { key: "A", text: "Paramagnetic (2 unpaired electrons)" },
        { key: "B", text: "Diamagnetic (all electrons spin-paired in σ₁ₛ)" },
        { key: "C", text: "Ferromagnetic" },
        { key: "D", text: "Has zero electrons" },
      ],
      correctKey: "B",
      explanation: "Both electrons in σ₁ₛ are paired (↑↓), leaving zero unpaired spins.",
    },
    {
      id: "q4",
      question: "What is the bond order of H₂⁺ (1 electron)?",
      options: [
        { key: "A", text: "0" },
        { key: "B", text: "0.5" },
        { key: "C", text: "1.0" },
        { key: "D", text: "1.5" },
      ],
      correctKey: "B",
      explanation: "With 1 electron in σ₁ₛ, BO = (1 − 0)/2 = 0.5.",
    },
    {
      id: "q5",
      question: "Which species has a LONGER equilibrium bond length: H₂ or H₂⁺?",
      options: [
        { key: "A", text: "H₂ (0.74 Å)" },
        { key: "B", text: "H₂⁺ (1.06 Å, because BO = 0.5 is weaker than BO = 1.0)" },
        { key: "C", text: "Both are 0.74 Å" },
        { key: "D", text: "H₂⁺ has Rₑ = 0" },
      ],
      correctKey: "B",
      explanation: "Lower bond order (0.5 vs. 1.0) produces a weaker, longer bond.",
    },
    {
      id: "q6",
      question: "What happens to H₂'s bond order if one electron is excited from σ₁ₛ to σ*₁ₛ?",
      options: [
        { key: "A", text: "Increases to 2" },
        { key: "B", text: "Drops to 0" },
        { key: "C", text: "Stays 1" },
        { key: "D", text: "Drops to 0.5" },
      ],
      correctKey: "B",
      explanation: "N_b = 1 and N_a = 1 gives BO = (1 − 1)/2 = 0.",
    },
    {
      id: "q7",
      question: "What happens to the σ₁ₛ and σ*₁ₛ energy gap as internuclear distance R → ∞?",
      options: [
        { key: "A", text: "It grows infinitely large" },
        {
          key: "B",
          text: "It shrinks to zero as both MOs collapse back to the isolated H 1s energy (−13.6 eV)",
        },
        { key: "C", text: "It stays constant" },
        { key: "D", text: "σ*₁ₛ drops below σ₁ₛ" },
      ],
      correctKey: "B",
      explanation: "As overlap S_AB → 0, bonding and antibonding splitting vanishes.",
    },
    {
      id: "q8",
      question:
        "Which flaw appears when simple single-determinant MO theory stretches H₂ to R → ∞?",
      options: [
        {
          key: "A",
          text: "It gives a 50% ionic (H⁺H⁻) component at dissociation instead of purely neutral H + H",
        },
        { key: "B", text: "It predicts H₂ is paramagnetic at Rₑ" },
        { key: "C", text: "It omits the σ₁ₛ orbital" },
        { key: "D", text: "It violates Pauli exclusion" },
      ],
      correctKey: "A",
      explanation:
        "Restricted (σ₁ₛ)² retains equal covalent and ionic weights at large R unless CI with (σ*₁ₛ)² is added.",
    },
  ],
  practiceProblems: [
    {
      number: "01",
      title: "Comparing H₂⁺ and H₂⁻",
      prompt:
        "Both $\\text{H}_2^+$ and $\\text{H}_2^-$ have $BO = 0.5$. Which one is more stable experimentally, and why?",
      solution:
        "$\\text{H}_2^+$ has $1$ electron ($V_{ee} = 0$) and $D_0 = 269\\ \\text{kJ/mol}$, whereas $\\text{H}_2^-$ has $3$ electrons (extra $V_{ee}$ repulsion and asymmetric antibonding $\\sigma^*_{1s}$ destabilization!), making $\\text{H}_2^-$ barely bound or unstable.",
      answer: "$\\text{H}_2^+$ is much more stable ($V_{ee} = 0$ and no antibonding electron).",
    },
    {
      number: "02",
      title: "LUMO of Ground-State H₂",
      prompt:
        "Identify the HOMO and LUMO of ground-state $\\text{H}_2$ and explain what electronic transition requires the lowest energy.",
      solution:
        "HOMO $= \\sigma_{1s}$ (doubly occupied); LUMO $= \\sigma^*_{1s}$ (empty). Lowest valence excitation is $\\sigma_{1s} \\to \\sigma^*_{1s}$ (deep UV).",
      answer:
        "HOMO $= \\sigma_{1s}$, LUMO $= \\sigma^*_{1s}$; transition $\\sigma_{1s} \\to \\sigma^*_{1s}$.",
    },
    {
      number: "03",
      title: "Predicting Isotopologue D₂ Bond Length",
      prompt:
        "Does replacing Hydrogen with Deuterium ($\\text{D}_2$) change the electronic MO diagram or $R_e$ noticeably?",
      solution:
        "Under the Born–Oppenheimer approximation, $V(R)$ and the MO diagram depend only on nuclear charge ($+1$), so $R_e \\approx 0.74\\ \\text{\\AA}$ is nearly identical; only zero-point vibrational energy $E_0$ drops (making $D_0(\\text{D}_2) > D_0(\\text{H}_2)$).",
      answer:
        "Electronic MO diagram and $R_e$ are virtually identical; $\\text{D}_2$ has lower $E_0$ and slightly higher $D_0$.",
    },
  ],
  takeaways: [
    "H₂ combines two H 1s¹ AOs into σ₁ₛ (bonding) and σ*₁ₛ (antibonding), giving ground state (σ₁ₛ)².",
    "Bond order BO = (N_b − N_a)/2 = (2 − 0)/2 = 1 predicts a stable, diamagnetic single bond (Rₑ = 0.74 Å, 436 kJ/mol).",
    "H₂⁺ and H₂⁻ both have BO = 0.5, while (σ₁ₛ)¹(σ*₁ₛ)¹ excited H₂ has BO = 0 and dissociates.",
    "Simple restricted MO theory requires electron correlation / CI to describe H₂ dissociation accurately at large R.",
  ],
  furtherLearning: [
    {
      moduleLabel: "Module 4 · Overview",
      title: "Explore All Module 4 Topics",
      description:
        "Review Part 1 (Lessons 1–9) and see upcoming Part 2 diatomic & frontier MO chapters (Lessons 10–18).",
      href: "/modules/molecular-orbital-theory",
    },
    {
      moduleLabel: "Module 4 · Lesson 10 (Upcoming)",
      title: "MO Theory of He₂",
      description: "Apply the exact same σ₁ₛ / σ*₁ₛ diagram to Helium.",
    },
  ],
  references: [
    {
      source: "OpenStax · Chemistry 2e",
      title: "Section 8.4 — The Hydrogen Molecule (H₂)",
      description: "MO diagram, bond order, and stability of H₂ and H₂⁺.",
      url: "https://openstax.org/books/chemistry-2e/pages/8-4-molecular-orbital-theory",
    },
    {
      source: "MIT OpenCourseWare · 5.61",
      title: "Physical Chemistry",
      description: "LCAO-MO of H₂, correlation error, and dissociation limit.",
      url: "https://ocw.mit.edu/courses/5-61-physical-chemistry-fall-2017/",
    },
  ],
  previous: {
    label: "Previous",
    title: "Lesson 8 — Molecular Orbital Energy Diagrams",
    to: "/modules/molecular-orbital-theory/mo-energy-diagrams",
  },
};

import type { LessonData } from "./types";

export const MO_LESSON_01: LessonData = {
  id: "04-01",
  eyebrow: "MODULE 04 · LESSON 01",
  title: "Why Do Atoms Form Chemical Bonds?",
  introParagraphs: [
    "Why do two isolated hydrogen atoms spontaneously snap together to form a stable $\\text{H}_2$ molecule, releasing $436\\ \\text{kJ/mol}$ of energy, whereas two helium atoms bounce apart? Every chemical reaction, crystal lattice, and biomolecular fold is governed by the fundamental energetic balance that decides whether atoms bind or repel.",
    "In this opening chapter of Module 4, we dissect the **total molecular energy** $E_{\\text{total}} = T_e + V_{en} + V_{ee} + V_{nn}$, introduce the **Born–Oppenheimer approximation** that lets us plot potential energy curves $E(R)$, and explain why quantum mechanics—not classical electrostatics alone—is required to understand chemical bonding.",
  ],
  readingTime: "35–40 minutes",
  level: "Intermediate",
  prerequisite: "Module 3 — Atomic Structure and Atomic Orbitals",
  moduleTitle: "Molecular Orbital Theory",
  moduleSlug: "molecular-orbital-theory",
  lessonListHref: "/modules/molecular-orbital-theory#explore-lessons",
  lessonListLabel: "Return to Module 4 Lesson List",
  objectives: [
    "Define a chemical bond energetically as a net potential-energy minimum relative to separated atoms.",
    "Write and interpret all four terms in the molecular energy expression E_total = T_e + V_en + V_ee + V_nn.",
    "Explain the Born–Oppenheimer approximation and why nuclear positions are treated as fixed parameters R.",
    "Read a potential energy curve E(R) to identify equilibrium bond distance Rₑ and dissociation energy Dₑ.",
    "Explain why classical electrostatics fails to produce stable covalent bonds and why quantum mechanics is required.",
  ],
  sections: [
    {
      id: "what-is-a-bond",
      number: "01",
      title: "What Is a Chemical Bond? Energy Stabilization",
      blocks: [
        {
          kind: "paragraph",
          text: "A **chemical bond** exists between two atoms when the total energy of the combined system at some finite internuclear separation $R_e$ is **lower** than the sum of the energies of the completely separated atoms ($R \\to \\infty$). Because nature favours lower potential energy, work would have to be supplied to pull the bound atoms back apart.",
        },
        {
          kind: "paragraph",
          text: "Notice that a bond is not a physical stick or hook between nuclei—it is a **quantum-mechanical redistribution of electron wavefunctions** that lowers total energy.",
        },
      ],
    },
    {
      id: "total-molecular-energy",
      number: "02",
      title: "The Four Contributions to Total Molecular Energy",
      blocks: [
        {
          kind: "paragraph",
          text: "Consider two atoms approaching each other. Under the **Born–Oppenheimer approximation**, nuclei are roughly $1836\\text{–}400{,}000$ times heavier than electrons, so electrons adjust almost instantaneously to any nuclear geometry. Fixing the nuclei at separation $R$ removes nuclear kinetic energy from the electronic problem, leaving four energy terms:",
        },
        {
          kind: "equation",
          tex: "E_{\\text{total}}(R) = T_e + V_{en} + V_{ee} + V_{nn}",
          caption:
            "Total electronic + nuclear-repulsion energy at fixed internuclear distance $R$.",
        },
        {
          kind: "notation",
          items: [
            {
              symbol: "T_e > 0",
              meaning:
                "**Electronic kinetic energy:** energy of electron motion and wavefunction curvature ($-\\frac{\\hbar^2}{2m_e}\\sum \\nabla_i^2$). Expanding an orbital across two nuclei lowers curvature and kinetic energy.",
            },
            {
              symbol: "V_{en} < 0",
              meaning:
                "**Electron–nucleus attraction:** attractive Coulomb pull between negatively charged electrons and *both* positively charged nuclei—the primary stabilizing term.",
            },
            {
              symbol: "V_{ee} > 0",
              meaning:
                "**Electron–electron repulsion:** repulsive Coulomb energy between electrons (absent in $\\text{H}_2^+$, present in $\\text{H}_2$ and larger molecules).",
            },
            {
              symbol: "V_{nn} > 0",
              meaning:
                "**Nucleus–nucleus repulsion:** $+Z_A Z_B e^2 / (4\\pi\\epsilon_0 R)$, which shoots to $+\\infty$ as $R \\to 0$.",
            },
          ],
        },
      ],
    },
    {
      id: "potential-energy-curve",
      number: "03",
      title: "The Potential Energy Curve: Equilibrium Rₑ and Dissociation Energy Dₑ",
      blocks: [
        {
          kind: "paragraph",
          text: "Plotting $E_{\\text{total}}(R)$ against internuclear distance $R$ produces a **potential energy curve** (shown below using an illustrative Morse model for $\\text{H}_2$). Three distinct distance regimes appear:",
        },
        {
          kind: "list",
          ordered: false,
          items: [
            "**Large $R$ ($R \\gg R_e$):** Electron clouds barely overlap; $E(R) \\approx 0$ (reference energy of two isolated atoms).",
            "**Intermediate $R \\approx R_e$:** Electrons delocalize over both nuclei, lowering $T_e$ and strengthening $V_{en}$ enough to outweigh $V_{ee} + V_{nn}$. At the minimum **$R_e$** (**equilibrium bond length**, $0.74\\ \\text{\\AA}$ for $\\text{H}_2$), net force $-dE/dR = 0$ and depth **$D_e$** ($436\\ \\text{kJ/mol}$ electronic well depth $\\approx 458\\ \\text{kJ/mol}$ before zero-point vibration) measures bond strength.",
            "**Short $R$ ($R < R_e$):** Nuclear repulsion $V_{nn} \\propto 1/R$ and Pauli kinetic-energy repulsion surge upward, forming a steep repulsive wall that prevents nuclear fusion at room temperature.",
          ],
        },
        {
          kind: "interactive",
          widget: "potential-energy-curve",
        },
      ],
    },
    {
      id: "why-qm-needed",
      number: "04",
      title: "Why Classical Physics Cannot Explain Covalent Bonds",
      blocks: [
        {
          kind: "paragraph",
          text: "By **Earnshaw's theorem** in classical electrostatics, no arrangement of static point charges can achieve stable equilibrium—and classical orbiting electrons would radiate away energy and collapse. Even more strikingly, why do two *neutral* hydrogen atoms share electrons at all? Quantum mechanics supplies the missing physics: **wavefunction delocalization** across two centers lowers kinetic energy curvature, **constructive interference** places electron density in the internuclear binding region, and **Pauli spin pairing** allows two electrons to share the stabilized bonding state.",
        },
        {
          kind: "interactive",
          widget: "h2-mo-explorer",
        },
      ],
    },
  ],
  workedExamples: [
    {
      number: "01",
      title: "Computing Nuclear–Nuclear Repulsion V_nn in H₂",
      prompt:
        "Calculate the proton–proton repulsion $V_{nn} = \\frac{e^2}{4\\pi\\epsilon_0 R_e}$ in $\\text{H}_2$ at $R_e = 0.741\\ \\text{\\AA}$ ($7.41 \\times 10^{-11}\\ \\text{m}$), in Joules and eV.",
      equation: "V_{nn} = \\dfrac{e^2}{4\\pi\\epsilon_0 R_e}",
      steps: [
        {
          text: "Use $e^2/(4\\pi\\epsilon_0) = 2.307 \\times 10^{-28}\\ \\text{J}\\cdot\\text{m}$.",
        },
        {
          text: "Divide by $R_e = 7.41 \\times 10^{-11}\\ \\text{m}$: $V_{nn} = 3.113 \\times 10^{-18}\\ \\text{J}$.",
        },
        {
          text: "Convert to eV ($1\\ \\text{eV} = 1.602 \\times 10^{-19}\\ \\text{J}$): $V_{nn} = 19.43\\ \\text{eV}$.",
        },
      ],
      answer:
        "$V_{nn} = 3.11 \\times 10^{-18}\\ \\text{J} = 19.43\\ \\text{eV}$ (which must be overcome by $V_{en}$!).",
    },
    {
      number: "02",
      title: "Comparing Dₑ and D₀ (Zero-Point Vibration)",
      prompt:
        "If $\\text{H}_2$ has electronic well depth $D_e = 458\\ \\text{kJ/mol}$ and vibrational zero-point energy $E_0 = 26\\ \\text{kJ/mol}$, find the experimental bond dissociation energy $D_0$.",
      equation: "D_0 = D_e - E_0",
      steps: [
        {
          text: "Even at $0\\ \\text{K}$, quantum uncertainty keeps the $\\text{H}_2$ bond vibrating with $E_0 = 26\\ \\text{kJ/mol}$.",
        },
        {
          text: "Subtract from well depth: $D_0 = 458 - 26 = 432\\ \\text{kJ/mol}$ (experimentally $436\\ \\text{kJ/mol}$ at $298\\ \\text{K}$).",
        },
      ],
      answer: "$D_0 = 432\\ \\text{kJ/mol}$.",
    },
    {
      number: "03",
      title: "Identifying Force Direction from E(R)",
      prompt:
        "Using the slope $dE/dR$ of a potential energy curve, determine whether the net force $F = -dE/dR$ is attractive or repulsive at $R = 0.50\\ \\text{\\AA}$ vs. $R = 1.50\\ \\text{\\AA}$ for $\\text{H}_2$.",
      equation: "F(R) = -\\dfrac{dE}{dR}",
      steps: [
        {
          text: "At $R = 0.50\\ \\text{\\AA} < R_e$, the curve slopes downward to the right ($dE/dR < 0$), so $F = -dE/dR > 0$ (**repulsive**, pushing atoms apart).",
        },
        {
          text: "At $R = 1.50\\ \\text{\\AA} > R_e$, the curve slopes upward to the right ($dE/dR > 0$), so $F < 0$ (**attractive**, pulling atoms together).",
        },
      ],
      answer: "Repulsive at $0.50\\ \\text{\\AA}$; attractive at $1.50\\ \\text{\\AA}$.",
    },
    {
      number: "04",
      title: "Born–Oppenheimer Mass Ratio Justification",
      prompt:
        "Compare the mass of an $\\text{H}_2$ proton to an electron, and explain why $T_n$ can be omitted when computing $E(R)$.",
      equation: "\\dfrac{m_p}{m_e} \\approx 1836",
      steps: [
        {
          text: "Because protons are $\\sim 1836\\times$ heavier than electrons, electrons move orders of magnitude faster and relax instantaneously to any fixed $R$.",
        },
      ],
      answer:
        "Mass ratio $\\ge 1836$ decouples fast electronic motion from slow nuclear vibration.",
    },
  ],
  misconceptions: [
    {
      title:
        "Chemical bonds store energy like compressed springs and 'release' energy when broken.",
      explanation:
        "Breaking a stable chemical bond ALWAYS requires an input of energy (ΔH > 0, endothermic). Energy is only released when new, stronger bonds form.",
    },
    {
      title: "Atoms form bonds simply because they 'want' an octet.",
      explanation:
        "The octet rule is a useful bookkeeping pattern, not a physical force. Bonds form because delocalizing electrons over multiple nuclei lowers total quantum energy E_total.",
    },
    {
      title: "Only attractive forces act at the equilibrium bond length Rₑ.",
      explanation:
        "At Rₑ, strong attractions (V_en) and strong repulsions (V_nn + V_ee + kinetic confinement) are both present and balance so dE/dR = 0.",
    },
    {
      title: "At R = 0, potential energy is at its lowest minimum.",
      explanation: "As R → 0, nuclear–nuclear repulsion V_nn ∝ 1/R diverges to +∞.",
    },
    {
      title: "The Born–Oppenheimer approximation says nuclei never move at all.",
      explanation:
        "It separates timescales: electronic energy E(R) is solved at fixed nuclear positions R, and E(R) then serves as the potential energy surface on which nuclei vibrate and rotate.",
    },
  ],
  quiz: [
    {
      id: "q1",
      question:
        "Which term in E_total = T_e + V_en + V_ee + V_nn provides the primary attractive stabilization in a molecule?",
      options: [
        { key: "A", text: "V_nn (nucleus–nucleus)" },
        { key: "B", text: "V_ee (electron–electron)" },
        { key: "C", text: "V_en (electron–nucleus attraction)" },
        { key: "D", text: "T_e (kinetic energy)" },
      ],
      correctKey: "C",
      explanation:
        "Coulomb attraction between negative electrons and positive nuclei (V_en < 0) stabilizes the molecule.",
    },
    {
      id: "q2",
      question: "What is true at the equilibrium bond length Rₑ on a potential energy curve E(R)?",
      options: [
        { key: "A", text: "E(R) is at a maximum" },
        {
          key: "B",
          text: "The slope dE/dR = 0 (attractive and repulsive forces balance at a minimum)",
        },
        { key: "C", text: "V_nn = 0" },
        { key: "D", text: "T_e = 0" },
      ],
      correctKey: "B",
      explanation: "At the potential well minimum Rₑ, net force F = −dE/dR = 0.",
    },
    {
      id: "q3",
      question: "Why does the Born–Oppenheimer approximation work so well for molecules?",
      options: [
        { key: "A", text: "Nuclei have zero charge" },
        {
          key: "B",
          text: "Nuclei are thousands of times heavier than electrons, so electrons adjust almost instantaneously to any nuclear separation R",
        },
        { key: "C", text: "Electrons are heavier than protons" },
        { key: "D", text: "Molecules never vibrate" },
      ],
      correctKey: "B",
      explanation:
        "The large nuclear-to-electron mass ratio (≥ 1836) separates fast electronic motion from slow nuclear motion.",
    },
    {
      id: "q4",
      question:
        "What happens to total energy E(R) when two atoms are pushed much closer together than Rₑ?",
      options: [
        { key: "A", text: "It drops to −∞" },
        {
          key: "B",
          text: "It rises steeply due to nuclear–nuclear repulsion V_nn and Pauli kinetic repulsion",
        },
        { key: "C", text: "It stays constant" },
        { key: "D", text: "The bond becomes infinitely strong" },
      ],
      correctKey: "B",
      explanation: "Short-range V_nn ∝ 1/R and Pauli exclusion create a steep repulsive wall.",
    },
    {
      id: "q5",
      question:
        "What does breaking a stable chemical bond (pulling atoms from Rₑ to R → ∞) require?",
      options: [
        { key: "A", text: "An input of energy equal to the bond dissociation energy" },
        { key: "B", text: "Release of energy" },
        { key: "C", text: "Zero energy" },
        { key: "D", text: "Removal of protons" },
      ],
      correctKey: "A",
      explanation:
        "Separated atoms sit higher in energy than the bound minimum, so dissociation absorbs energy.",
    },
    {
      id: "q6",
      question: "Why can't classical electrostatics alone explain a stable H₂ bond?",
      options: [
        {
          key: "A",
          text: "Classical charges cannot achieve stable static equilibrium (Earnshaw's theorem) and lack wavefunction delocalization",
        },
        { key: "B", text: "Hydrogen has no electrons" },
        { key: "C", text: "Coulomb's law fails for protons" },
        { key: "D", text: "Classical physics forbids positive charges" },
      ],
      correctKey: "A",
      explanation:
        "Quantum wavefunction delocalization, interference, and spin pairing are essential for covalent bonding.",
    },
    {
      id: "q7",
      question:
        "Why is experimental D₀ slightly smaller than the electronic potential well depth Dₑ?",
      options: [
        { key: "A", text: "Because of vibrational zero-point energy E₀ > 0" },
        { key: "B", text: "Because Rₑ = 0" },
        { key: "C", text: "Because V_en > 0" },
        { key: "D", text: "Because electrons have spin 1" },
      ],
      correctKey: "A",
      explanation:
        "D₀ = Dₑ − E₀ because quantum molecules retain zero-point vibrational energy even at 0 K.",
    },
    {
      id: "q8",
      question:
        "If two atoms approach and E(R) has NO minimum below the separated-atom energy (only a repulsive curve), what occurs?",
      options: [
        { key: "A", text: "A triple bond forms" },
        { key: "B", text: "No stable covalent bond forms (as in He₂)" },
        { key: "C", text: "Rₑ = 0 Å" },
        { key: "D", text: "Infinite dissociation energy" },
      ],
      correctKey: "B",
      explanation:
        "Without a potential energy well below the asymptote, the atoms repel and remain unbound.",
    },
  ],
  practiceProblems: [
    {
      number: "01",
      title: "Morse Potential Evaluation",
      prompt:
        "For the Morse model $E(R) = D_e[(1 - e^{-a(R - R_e)})^2 - 1]$ with $D_e = 436\\ \\text{kJ/mol}$, $R_e = 0.74\\ \\text{\\AA}$, $a = 1.94\\ \\text{\\AA}^{-1}$, compute $E(R)$ at $R = 0.74\\ \\text{\\AA}$ and $R = 1.50\\ \\text{\\AA}$.",
      solution:
        "At $R = 0.74\\ \\text{\\AA}$: $1 - e^0 = 0 \\implies E = -436\\ \\text{kJ/mol}$. At $R = 1.50\\ \\text{\\AA}$: $a(R - R_e) = 1.94(0.76) = 1.474$, $e^{-1.474} = 0.229$, $(1 - 0.229)^2 - 1 = 0.594 - 1 = -0.406$, so $E \\approx -177\\ \\text{kJ/mol}$.",
      answer: "$-436\\ \\text{kJ/mol}$ at $R_e$; $-177\\ \\text{kJ/mol}$ at $1.50\\ \\text{\\AA}$.",
    },
    {
      number: "02",
      title: "Sign of Each Energy Term",
      prompt:
        "Classify each term in $E_{\\text{total}} = T_e + V_{en} + V_{ee} + V_{nn}$ as strictly positive ($>0$) or strictly negative ($<0$) for a neutral molecule.",
      solution:
        "$T_e > 0$ (kinetic energy), $V_{ee} > 0$ (like-charge repulsion), $V_{nn} > 0$ (nuclear repulsion), and $V_{en} < 0$ (unlike-charge attraction).",
      answer: "$T_e, V_{ee}, V_{nn} > 0$; $V_{en} < 0$.",
    },
    {
      number: "03",
      title: "Virial Theorem Insight in H₂",
      prompt:
        "At equilibrium $R_e$, the molecular virial theorem states $\\langle T \\rangle = -E_{\\text{total}}$ and $\\langle V \\rangle = 2 E_{\\text{total}}$. If forming $\\text{H}_2$ lowers $E_{\\text{total}}$ by $\\Delta E = -458\\ \\text{kJ/mol}$, what happens to overall average kinetic energy $\\langle T \\rangle$ at $R_e$?",
      solution:
        "Lowering $E_{\\text{total}}$ by $458\\ \\text{kJ/mol}$ means $\\langle T \\rangle$ actually **increases** by $+458\\ \\text{kJ/mol}$ while $\\langle V \\rangle$ drops by $-916\\ \\text{kJ/mol}$ (net $-458\\ \\text{kJ/mol}$) due to orbital contraction around the nuclei!",
      answer:
        "$\\langle T \\rangle$ increases by $+458\\ \\text{kJ/mol}$ while $\\langle V \\rangle$ drops by $-916\\ \\text{kJ/mol}$.",
    },
  ],
  takeaways: [
    "Chemical bonds form when E_total(R) = T_e + V_en + V_ee + V_nn reaches a minimum lower than separated atoms.",
    "The Born–Oppenheimer approximation fixes nuclear positions R while solving electronic energy E(R).",
    "At equilibrium Rₑ, attractive and repulsive forces balance (dE/dR = 0) with well depth Dₑ.",
    "Quantum wavefunction delocalization, interference, and spin pairing are required to explain covalent bonds.",
  ],
  furtherLearning: [
    {
      moduleLabel: "Module 4 · Lesson 2",
      title: "Valence Bond Theory Versus Molecular Orbital Theory",
      description: "Compare localized electron-pair bonding with delocalized molecular orbitals.",
      href: "/modules/molecular-orbital-theory/vb-vs-mo-theory",
    },
    {
      moduleLabel: "Module 4 · Lesson 9",
      title: "Electronic Configuration of H₂",
      description: "Apply MO theory quantitatively to the H₂ molecule.",
      href: "/modules/molecular-orbital-theory/mo-theory-h2",
    },
  ],
  references: [
    {
      source: "OpenStax · Chemistry 2e",
      title: "Section 8.1 & 8.4 — Covalent Bonding and Molecular Orbital Theory",
      description:
        "Potential energy curves, bond lengths, and quantum origins of chemical bonding.",
      url: "https://openstax.org/books/chemistry-2e/pages/8-4-molecular-orbital-theory",
    },
    {
      source: "MIT OpenCourseWare · 5.61",
      title: "Physical Chemistry",
      description: "Born–Oppenheimer approximation, molecular Hamiltonians, and H₂⁺/H₂ bonding.",
      url: "https://ocw.mit.edu/courses/5-61-physical-chemistry-fall-2017/",
    },
  ],
  next: {
    label: "Next",
    title: "Lesson 2 — Valence Bond Theory Versus Molecular Orbital Theory",
    to: "/modules/molecular-orbital-theory/vb-vs-mo-theory",
  },
};

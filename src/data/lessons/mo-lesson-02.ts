import type { LessonData } from "./types";

export const MO_LESSON_02: LessonData = {
  id: "04-02",
  eyebrow: "MODULE 04 · LESSON 02",
  title: "Valence Bond Theory Versus Molecular Orbital Theory",
  introParagraphs: [
    "Quantum chemistry offers two major frameworks for describing covalent bonds: **Valence Bond (VB) theory** and **Molecular Orbital (MO) theory**. Both begin from the exact same Schrödinger equation and atomic orbitals, yet they construct approximate many-electron wavefunctions in fundamentally different ways.",
    "Understanding why VB theory excels at localized bond geometries and dissociation limits—while MO theory excels at delocalized $\\pi$ systems, spectroscopy, and predicting $\\text{O}_2$ paramagnetism—gives you the judgment to choose the right model for any chemical problem.",
  ],
  readingTime: "30–35 minutes",
  level: "Intermediate",
  prerequisite: "Lesson 1 — Why Do Atoms Form Chemical Bonds?",
  moduleTitle: "Molecular Orbital Theory",
  moduleSlug: "molecular-orbital-theory",
  lessonListHref: "/modules/molecular-orbital-theory#explore-lessons",
  lessonListLabel: "Return to Module 4 Lesson List",
  objectives: [
    "Contrast localized electron-pair bonding in VB theory with delocalized molecular orbitals in MO theory.",
    "Compare the two-electron wavefunctions Ψ_VB and Ψ_MO for H₂ and identify their built-in approximations.",
    "Explain why simple Lewis/VB pictures fail to predict O₂ paramagnetism while MO theory succeeds naturally.",
    "Summarize the strengths and limitations of both VB and MO theories across chemistry.",
    "Understand why both theories converge to the exact same answer when extended (configuration interaction / resonance).",
  ],
  sections: [
    {
      id: "two-philosophies",
      number: "01",
      title: "Localized Pairs (VB) vs. Delocalized Orbitals (MO)",
      blocks: [
        {
          kind: "paragraph",
          text: "**Valence Bond (VB) theory**—pioneered by Heitler, London, and Linus Pauling—keeps electrons localized between specific pairs of atoms. Two half-filled atomic orbitals (often **hybridized** as $sp^3, sp^2, sp$) overlap, and two electrons with opposite spins pair up in that shared bond.",
        },
        {
          kind: "paragraph",
          text: "**Molecular Orbital (MO) theory**—pioneered by Hund and Mulliken—abandons localized atom-to-atom bonds first: **all valence atomic orbitals across the entire molecule combine** into molecule-wide **molecular orbitals (MOs)** (both bonding and antibonding), and all electrons are then fed into those MOs using Aufbau, Pauli, and Hund rules.",
        },
      ],
    },
    {
      id: "mathematical-comparison-h2",
      number: "02",
      title: "Mathematical Contrast in H₂: Ionic Terms vs. Dissociation",
      blocks: [
        {
          kind: "paragraph",
          text: "Comparing the spatial wavefunctions of $\\text{H}_2$ reveals the exact mathematical difference between the two models:",
        },
        {
          kind: "equation",
          tex: "\\Psi_{\\text{VB}}(1, 2) \\propto \\phi_A(1)\\phi_B(2) + \\phi_B(1)\\phi_A(2)",
          caption:
            "**Pure covalent VB:** Electron 1 is on A and 2 on B (or vice versa)—never both on the same atom.",
        },
        {
          kind: "equation",
          tex: "\\Psi_{\\text{MO}}(1, 2) \\propto [\\phi_A(1) + \\phi_B(1)][\\phi_A(2) + \\phi_B(2)] = \\underbrace{\\phi_A(1)\\phi_B(2) + \\phi_B(1)\\phi_A(2)}_{50\\%\\text{ covalent}} + \\underbrace{\\phi_A(1)\\phi_A(2) + \\phi_B(1)\\phi_B(2)}_{50\\%\\text{ ionic } (\\text{H}^-\\text{H}^+)}",
          caption:
            "**Simple MO:** Equal weight ($50\\%/50\\%$) on covalent and ionic terms—causing simple restricted MO theory to overestimate energy at large $R \\to \\infty$!",
        },
        {
          kind: "interactive",
          widget: "vb-vs-mo-explorer",
        },
      ],
    },
    {
      id: "o2-paramagnetism-and-summary",
      number: "03",
      title: "Why MO Theory Explains O₂ Paramagnetism—and Comparison Summary",
      blocks: [
        {
          kind: "paragraph",
          text: "Pour liquid oxygen between the poles of a strong magnet and it hangs suspended—proving $\\text{O}_2$ is **paramagnetic** (has unpaired electrons). A standard Lewis/VB structure pairs every electron into an $\\text{O}=\\text{O}$ double bond and four lone pairs, predicting zero unpaired spins. MO theory naturally places the last two electrons into two degenerate $\\pi^*_{2p}$ orbitals with **parallel spins**, predicting both bond order $2$ and $2$ unpaired electrons!",
        },
        {
          kind: "list",
          ordered: false,
          items: [
            "**Scale & Scope:** VB describes localized 2-center bonds and hybridization ($\\text{CH}_4$ tetrahedral angles); MO describes delocalized $\\pi$ networks (benzene), spectroscopy, and computational quantum chemistry.",
            "**Excited States & Spectra:** VB needs multiple resonance structures; MO directly provides discrete orbital energies (HOMO $\\to$ LUMO transitions, photoelectron spectra).",
            "**Ultimate Convergence:** Adding **ionic resonance** to VB or **configuration interaction** (mixing $\\sigma^2$ with $\\sigma^{*2}$) to MO makes both methods converge to the exact same full-CI wavefunction!",
          ],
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
      title: "Expanding the MO Wavefunction of H₂",
      prompt:
        "Expand $(\\phi_A(1) + \\phi_B(1))(\\phi_A(2) + \\phi_B(2))$ and classify each term as covalent or ionic.",
      equation: "\\Psi_{\\text{MO}} = \\sigma_{1s}(1)\\sigma_{1s}(2)",
      steps: [
        {
          text: "Multiply out: $\\phi_A(1)\\phi_A(2) + \\phi_A(1)\\phi_B(2) + \\phi_B(1)\\phi_A(2) + \\phi_B(1)\\phi_B(2)$.",
        },
        {
          text: "Terms $\\phi_A(1)\\phi_B(2) + \\phi_B(1)\\phi_A(2)$ put one electron on each proton (**covalent**).",
        },
        {
          text: "Terms $\\phi_A(1)\\phi_A(2) + \\phi_B(1)\\phi_B(2)$ put both electrons on one proton (**ionic** $\\text{H}^-\\text{H}^+$ or $\\text{H}^+\\text{H}^-$).",
        },
      ],
      answer: "50% covalent + 50% ionic in simple MO theory.",
    },
    {
      number: "02",
      title: "Counting Unpaired Electrons in O₂ (VB vs. MO)",
      prompt:
        "Compare the number of unpaired electrons predicted for $\\text{O}_2$ ($12$ valence electrons) by Lewis/VB vs. MO theory.",
      equation:
        "\\text{O}_2:\\ (\\sigma_{2s})^2(\\sigma^*_{2s})^2(\\sigma_{2p})^2(\\pi_{2p})^4(\\pi^*_{2p})^2",
      steps: [
        {
          text: "Lewis/VB: $2$ bonding pairs + $4$ lone pairs = $12$ paired electrons ($0$ unpaired → wrong).",
        },
        {
          text: "MO theory: two degenerate $\\pi^*_{2p}$ orbitals hold $2$ electrons with parallel spins by Hund's rule ($2$ unpaired → matches experiment!).",
        },
      ],
      answer: "VB: $0$ unpaired; MO: $2$ unpaired (paramagnetic).",
    },
    {
      number: "03",
      title: "Delocalization in Benzene (C₆H₆)",
      prompt:
        "How do VB theory and MO theory explain why all six $\\text{C–C}$ bonds in benzene have identical length ($1.39\\ \\text{\\AA}$)?",
      equation: "\\psi_{\\pi}\\ (\\text{delocalized } 6\\,p_z\\text{ ring})",
      steps: [
        {
          text: "VB theory averages two equivalent Kekulé **resonance structures** with alternating single/double bonds.",
        },
        {
          text: "MO theory combines all six $2p_z$ orbitals directly into **delocalized $\\pi$ molecular orbitals** spanning the entire ring equally.",
        },
      ],
      answer:
        "VB uses resonance between localized structures; MO uses inherently delocalized ring MOs.",
    },
    {
      number: "04",
      title: "When to Prefer VB vs. MO in Practice",
      prompt:
        "Choose the more natural introductory framework for (a) predicting tetrahedral $109.5^\\circ$ angles in $\\text{CH}_4$, and (b) interpreting a UV–Vis absorption spectrum of a conjugated dye.",
      equation:
        "\\text{VB (geometry)} \\quad \\text{vs.} \\quad \\text{MO (}\\Delta E_{\\text{HOMO–LUMO}}\\text{)}",
      steps: [
        {
          text: "(a) Localized $sp^3$ hybridization in VB immediately explains $109.5^\\circ$ tetrahedral geometry.",
        },
        {
          text: "(b) Conjugated $\\pi \\to \\pi^*$ HOMO–LUMO gaps in MO theory directly predict UV–Vis photon energies.",
        },
      ],
      answer: "(a) VB ($sp^3$ hybridization); (b) MO (HOMO–LUMO energy levels).",
    },
  ],
  misconceptions: [
    {
      title: "Valence Bond theory is completely wrong and replaced by Molecular Orbital theory.",
      explanation:
        "Both are valid approximate methods from quantum mechanics; modern computational chemistry uses both (and when fully extended with ionic/excited terms, they become mathematically identical).",
    },
    {
      title: "In MO theory, electrons are still restricted to one pair of neighbouring atoms.",
      explanation:
        "Canonical molecular orbitals are delocalized over the entire molecule, not localized between two atoms.",
    },
    {
      title: "Simple MO theory describes H₂ dissociation at R → ∞ perfectly.",
      explanation:
        "Restricted MO theory forces 50% ionic (H⁺H⁻) weight even at infinite separation, giving too high a dissociation energy unless antibonding configuration interaction is included.",
    },
    {
      title: "A molecular orbital is just another name for a hybrid atomic orbital.",
      explanation:
        "Hybrid orbitals (sp³, sp²) are combinations of atomic orbitals on a SINGLE atom (used in VB); molecular orbitals are combinations across MULTIPLE atoms.",
    },
    {
      title: "Only MO theory obeys the Pauli exclusion principle.",
      explanation: "Both VB and MO wavefunctions obey Pauli antisymmetry and spin pairing.",
    },
  ],
  quiz: [
    {
      id: "q1",
      question: "How does Valence Bond (VB) theory picture a covalent bond?",
      options: [
        { key: "A", text: "As electrons delocalized equally across the entire molecule" },
        {
          key: "B",
          text: "As a localized electron pair shared in overlapping atomic (or hybrid) orbitals between two specific atoms",
        },
        { key: "C", text: "As pure ionic attraction" },
        { key: "D", text: "Without wavefunctions" },
      ],
      correctKey: "B",
      explanation:
        "VB theory builds localized two-electron bonds from overlapping atomic/hybrid orbitals.",
    },
    {
      id: "q2",
      question:
        "Which experimental property of O₂ is explained naturally by MO theory but missed by simple Lewis/VB structures?",
      options: [
        { key: "A", text: "O₂ is a gas at room temperature" },
        {
          key: "B",
          text: "O₂ is paramagnetic with two unpaired electrons in degenerate π*₂ₚ orbitals",
        },
        { key: "C", text: "Oxygen has atomic number 8" },
        { key: "D", text: "O₂ contains protons" },
      ],
      correctKey: "B",
      explanation: "Hund's rule in MO theory leaves two unpaired parallel-spin electrons in π*₂ₚ.",
    },
    {
      id: "q3",
      question: "What flaw appears in simple restricted MO theory for H₂ as R → ∞?",
      options: [
        { key: "A", text: "It omits covalent terms" },
        { key: "B", text: "It keeps 50% ionic (H⁺H⁻) character at infinite separation" },
        { key: "C", text: "It predicts zero bond energy at Rₑ" },
        { key: "D", text: "It predicts H₂ is paramagnetic" },
      ],
      correctKey: "B",
      explanation:
        "Simple MO gives equal covalent and ionic weights, overestimating dissociation energy.",
    },
    {
      id: "q4",
      question:
        "Which framework is most directly used by computational chemistry software (Hartree–Fock / DFT) to compute orbital energies and photoelectron spectra?",
      options: [
        { key: "A", text: "Molecular Orbital theory" },
        { key: "B", text: "Bohr's circular orbits" },
        { key: "C", text: "Dalton's solid spheres" },
        { key: "D", text: "Thomson's plum pudding" },
      ],
      correctKey: "A",
      explanation:
        "Computational quantum chemistry computes delocalized canonical MOs and their orbital eigenvalues.",
    },
    {
      id: "q5",
      question: "How do hybrid orbitals (sp³, sp²) differ from molecular orbitals (σ, π)?",
      options: [
        {
          key: "A",
          text: "Hybrid orbitals mix AOs on one atom; MOs combine AOs across multiple atoms",
        },
        { key: "B", text: "Hybrid orbitals hold 6 electrons" },
        { key: "C", text: "MOs cannot form σ bonds" },
        { key: "D", text: "They are identical" },
      ],
      correctKey: "A",
      explanation:
        "Hybridization is single-center mixing used in VB; MOs are multi-center linear combinations.",
    },
    {
      id: "q6",
      question:
        "What happens when VB theory includes ionic resonance structures and MO theory includes configuration interaction?",
      options: [
        { key: "A", text: "They diverge further" },
        { key: "B", text: "Both converge to the exact same quantum-mechanical wavefunction" },
        { key: "C", text: "Both violate Pauli exclusion" },
        { key: "D", text: "Both give zero energy" },
      ],
      correctKey: "B",
      explanation:
        "In the complete limit, extended VB and CI-MO are mathematically equivalent descriptions of the exact state.",
    },
    {
      id: "q7",
      question: "Why does MO theory naturally include antibonding orbitals (σ*, π*)?",
      options: [
        {
          key: "A",
          text: "Combining N atomic orbitals must conserve total states and produce N molecular orbitals (bonding + antibonding)",
        },
        { key: "B", text: "Antibonding orbitals hold positrons" },
        { key: "C", text: "Only antibonding orbitals exist in H₂" },
        { key: "D", text: "To double the nuclear charge" },
      ],
      correctKey: "A",
      explanation:
        "Combining 2 AOs produces 2 MOs: one lower-energy bonding and one higher-energy antibonding.",
    },
    {
      id: "q8",
      question:
        "Which phenomenon is explained directly by MO HOMO–LUMO energy gaps without needing resonance drawings?",
      options: [
        { key: "A", text: "UV–Vis electronic absorption spectra of molecules" },
        { key: "B", text: "Nuclear mass number A" },
        { key: "C", text: "Gravitational acceleration" },
        { key: "D", text: "Neutron decay" },
      ],
      correctKey: "A",
      explanation:
        "Electronic transitions promote an electron from an occupied MO (HOMO) to an unoccupied MO (LUMO).",
    },
  ],
  practiceProblems: [
    {
      number: "01",
      title: "Improving H₂ MO Dissociation",
      prompt:
        "Explain qualitatively how mixing the antibonding $(\\sigma^*_{1s})^2$ configuration into $(\\sigma_{1s})^2$ cancels the unphysical ionic terms at large $R$.",
      solution:
        "Notice $(\\sigma^*_{1s})^2 = [\\phi_A(1)-\\phi_B(1)][\\phi_A(2)-\\phi_B(2)]$ has **positive** ionic terms and **negative** covalent terms. Subtracting $\\lambda(\\sigma^*_{1s})^2$ from $(\\sigma_{1s})^2$ cancels the ionic terms $\\phi_A(1)\\phi_A(2) + \\phi_B(1)\\phi_B(2)$, recovering the pure covalent VB state at large $R$!",
      answer:
        "Configuration interaction $(\\sigma_{1s})^2 - \\lambda(\\sigma^*_{1s})^2$ cancels unphysical ionic terms.",
    },
    {
      number: "02",
      title: "Comparing VB and MO on NO (Nitric Oxide)",
      prompt:
        "Nitric oxide ($\text{NO}$) has $11$ valence electrons. Which theory handles odd-electron radicals cleanly without awkward half-bond drawings?",
      solution:
        "MO theory simply places $11$ electrons into $\\text{NO}$'s MO diagram, giving $(\\sigma_{2s})^2(\\sigma^*_{2s})^2(\\pi_{2p})^4(\\sigma_{2p})^2(\\pi^*_{2p})^1$ → **Bond Order = 2.5** and $1$ unpaired electron.",
      answer: "MO theory gives $\\text{BO} = 2.5$ and $1$ unpaired $\\pi^*$ electron directly.",
    },
    {
      number: "03",
      title: "Photoelectron Spectroscopy of CH₄",
      prompt:
        "In $\\text{CH}_4$, VB theory uses four equivalent $sp^3$ C–H bonds, yet photoelectron spectroscopy shows **two** distinct valence ionization bands ($1:3$ intensity ratio). Why does MO theory explain this immediately?",
      solution:
        "In MO theory, the four $\\text{C–H}$ bonding MOs form one totally symmetric $a_1$ orbital (from $\\text{C }2s$) and three degenerate $t_2$ orbitals (from $\\text{C }2p$), matching the $1:3$ photoelectron spectrum!",
      answer:
        "Delocalized MOs split into $1\\ a_1$ and $3\\ t_2$ levels, matching photoelectron data.",
    },
  ],
  takeaways: [
    "VB theory describes localized electron-pair bonds between specific atoms; MO theory forms delocalized molecule-wide orbitals.",
    "Simple VB omits ionic character; simple MO overweights ionic character at dissociation.",
    "MO theory naturally explains O₂ paramagnetism, fractional bond orders, and electronic spectra.",
    "Extended VB (with resonance) and CI-MO converge to the exact same quantum description.",
  ],
  furtherLearning: [
    {
      moduleLabel: "Module 4 · Lesson 3",
      title: "Atomic Orbital Overlap",
      description: "Study the overlap integral S_AB and symmetry rules governing MO formation.",
      href: "/modules/molecular-orbital-theory/atomic-orbital-overlap",
    },
    {
      moduleLabel: "Module 4 · Lesson 8",
      title: "Molecular Orbital Energy Diagrams",
      description: "Build complete MO diagrams for H₂ through F₂.",
      href: "/modules/molecular-orbital-theory/mo-energy-diagrams",
    },
  ],
  references: [
    {
      source: "OpenStax · Chemistry 2e",
      title: "Chapter 8 — Advanced Theories of Covalent Bonding",
      description: "Valence bond hybridization vs. molecular orbital delocalization.",
      url: "https://openstax.org/books/chemistry-2e/pages/8-4-molecular-orbital-theory",
    },
    {
      source: "MIT OpenCourseWare · 5.61",
      title: "Physical Chemistry",
      description:
        "Mathematical comparison of Heitler–London VB and Hund–Mulliken MO wavefunctions.",
      url: "https://ocw.mit.edu/courses/5-61-physical-chemistry-fall-2017/",
    },
  ],
  previous: {
    label: "Previous",
    title: "Lesson 1 — Why Do Atoms Form Chemical Bonds?",
    to: "/modules/molecular-orbital-theory/why-chemical-bonds-form",
  },
  next: {
    label: "Next",
    title: "Lesson 3 — Atomic Orbital Overlap",
    to: "/modules/molecular-orbital-theory/atomic-orbital-overlap",
  },
};

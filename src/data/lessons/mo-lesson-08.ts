import type { LessonData } from "./types";

export const MO_LESSON_08: LessonData = {
  id: "04-08",
  eyebrow: "MODULE 04 · LESSON 08",
  title: "Molecular Orbital Energy Diagrams",
  introParagraphs: [
    "A **molecular orbital energy diagram** is the master roadmap of a molecule's electronic structure. It places the isolated atomic orbitals of the two atoms on the left and right flanks, arranges the resulting bonding and antibonding molecular orbitals by energy down the center, and fills them using the **Aufbau**, **Pauli**, and **Hund** rules.",
    "In this crucial chapter, we go beyond memorizing diagrams to explain **why** the energy order of $\\sigma_{2p}$ and $\\pi_{2p}$ switches across Period 2—using **$s\\text{–}p$ orbital mixing** to explain why $\\pi_{2p} < \\sigma_{2p}$ in $\\text{B}_2, \\text{C}_2, \\text{N}_2$ whereas $\\sigma_{2p} < \\pi_{2p}$ in $\\text{O}_2, \\text{F}_2$.",
  ],
  readingTime: "35–40 minutes",
  level: "Intermediate",
  prerequisite: "Lesson 7 — Sigma and Pi Molecular Orbitals",
  moduleTitle: "Molecular Orbital Theory",
  moduleSlug: "molecular-orbital-theory",
  lessonListHref: "/modules/molecular-orbital-theory#explore-lessons",
  lessonListLabel: "Return to Module 4 Lesson List",
  objectives: [
    "Construct a complete homonuclear diatomic MO energy diagram step by step (AO flanks, MO center, electron filling).",
    "Distinguish core (1s) vs. valence (2s, 2p) orbitals in second-period diatomic molecules.",
    "Explain s–p orbital mixing physically and why it pushes σ₂ₚ above π₂ₚ in B₂, C₂, and N₂.",
    "Explain why larger 2s–2p energy separation in O₂ and F₂ keeps σ₂ₚ below π₂ₚ.",
    "Calculate bond order BO = (N_b − N_a)/2 and predict paramagnetism vs. diamagnetism from any MO diagram.",
  ],
  sections: [
    {
      id: "anatomy-of-mo-diagram",
      number: "01",
      title: "Anatomy & Construction Rules for MO Energy Diagrams",
      blocks: [
        {
          kind: "paragraph",
          text: "To construct an MO diagram for a homonuclear diatomic $\\text{X}_2$:",
        },
        {
          kind: "list",
          ordered: true,
          items: [
            "**Place AOs on left and right:** For Period 1 ($\text{H}_2, \\text{He}_2$), use $1s$. For Period 2 ($\text{Li}_2$ through $\\text{F}_2$), tightly bound $1s$ core electrons remain essentially nonbonding ($KK$ core) while $2s$ and $2p$ valence orbitals mix strongly.",
            "**Form symmetry-matched MOs in the center:** Two $2s$ AOs form $\\sigma_{2s}$ and $\\sigma^*_{2s}$; two $2p_z$ AOs form $\\sigma_{2p}$ and $\\sigma^*_{2p}$; four $2p_{x,y}$ AOs form two degenerate $\\pi_{2p}$ and two degenerate $\\pi^*_{2p}$ MOs ($8$ valence AOs $\\to 8$ valence MOs).",
            "**Fill total valence electrons from lowest energy up:** Obey **Pauli exclusion** ($\\le 2\\,e^-$ per MO with opposite spins) and **Hund's rule** (fill degenerate $\\pi_{2p}$ or $\\pi^*_{2p}$ orbitals singly with parallel spins before pairing).",
          ],
        },
      ],
    },
    {
      id: "sp-mixing-explained",
      number: "02",
      title: "Why Ordering Changes Across Period 2: s–p Mixing",
      blocks: [
        {
          kind: "paragraph",
          text: "Because head-on $\\sigma_{2p}$ overlap is larger than side-by-side $\\pi_{2p}$ overlap, you might expect $\\sigma_{2p}$ to *always* sit lower in energy than $\\pi_{2p}$. That simple picture holds for **$\\text{O}_2$ and $\\text{F}_2$**, yet experiments (photoelectron spectroscopy and $\\text{B}_2$ paramagnetism!) prove that in **$\\text{B}_2, \\text{C}_2,$ and $\\text{N}_2$**, **$\\pi_{2p}$ lies below $\\sigma_{2p}$**.",
        },
        {
          kind: "paragraph",
          text: "Why? Notice that $\\sigma_{2s}$ and $\\sigma_{2p}$ share the **exact same $\\sigma$ cylindrical symmetry**! Whenever two orbitals of the same symmetry lie close in energy, they **mix** (quantum-mechanical level repulsion): the lower orbital ($\\sigma_{2s}$) is pushed *down*, and the upper orbital ($\\sigma_{2p}$) is pushed **up**—often above $\\pi_{2p}$ (which has $\\pi$ symmetry and cannot mix with $2s$!).",
        },
        {
          kind: "equation",
          tex: "\\text{B}_2, \\text{C}_2, \\text{N}_2\\ (\\text{small } 2s\\text{–}2p\\text{ gap}):\\ \\sigma_{2s} < \\sigma^*_{2s} < \\pi_{2p} < \\sigma_{2p} < \\pi^*_{2p} < \\sigma^*_{2p}",
        },
        {
          kind: "equation",
          tex: "\\text{O}_2, \\text{F}_2\\ (\\text{large } 2s\\text{–}2p\\text{ gap}):\\ \\sigma_{2s} < \\sigma^*_{2s} < \\sigma_{2p} < \\pi_{2p} < \\pi^*_{2p} < \\sigma^*_{2p}",
          caption:
            "As nuclear charge $Z$ increases from B to F, $2s$ penetrates closer to the nucleus and drops much faster than $2p$, widening the $2s$–$2p$ gap from $\\sim 5\\ \\text{eV}$ (B) to $\\sim 20\\ \\text{eV}$ (F) and shutting off $s$–$p$ mixing!",
        },
        {
          kind: "interactive",
          widget: "mo-diagram-generator",
        },
      ],
    },
    {
      id: "limitations-of-diagrams",
      number: "03",
      title: "Interpreting Diagrams & Limitations",
      blocks: [
        {
          kind: "paragraph",
          text: "From any completed MO diagram, we read off the **molecular electronic configuration**, **bond order** $BO = (N_b - N_a)/2$, **magnetism** (unpaired spins = paramagnetic; all paired = diamagnetic), and the **HOMO/LUMO** frontier orbitals. Keep in mind that simplified textbook diagrams treat orbital energies as fixed ladders—in real molecules, orbital energies shift with charge, bond length, and electron–electron repulsion.",
        },
        {
          kind: "interactive",
          widget: "mo-3d-viewer",
        },
      ],
    },
  ],
  workedExamples: [
    {
      number: "01",
      title: "B₂ Magnetism Proves s–p Mixing",
      prompt:
        "Predict the magnetic behaviour of $\\text{B}_2$ ($6$ valence electrons) with $s$–$p$ mixing ($\\pi_{2p} < \\sigma_{2p}$) versus without $s$–$p$ mixing ($\\sigma_{2p} < \\pi_{2p}$).",
      equation: "\\text{B}_2:\\ (\\sigma_{2s})^2(\\sigma^*_{2s})^2(\\pi_{2p})^2",
      steps: [
        {
          text: "Without $s$–$p$ mixing: $(\\sigma_{2s})^2(\\sigma^*_{2s})^2(\\sigma_{2p})^2$ → all paired (**diamagnetic**).",
        },
        {
          text: "With $s$–$p$ mixing ($\\pi_{2p}$ below $\\sigma_{2p}$): the last $2$ electrons enter two degenerate $\\pi_{2p}$ orbitals with parallel spins (**paramagnetic**, $2$ unpaired electrons)—matching experiment!",
        },
      ],
      answer:
        "Paramagnetic ($2$ unpaired $\\pi_{2p}$ electrons), confirming $\\pi_{2p} < \\sigma_{2p}$ in $\\text{B}_2$.",
    },
    {
      number: "02",
      title: "MO Configuration & Bond Order of N₂",
      prompt:
        "Write the valence MO configuration, bond order, and magnetic character of $\\text{N}_2$ ($10$ valence electrons).",
      equation: "BO = \\dfrac{N_b - N_a}{2}",
      steps: [
        {
          text: "Using $\\text{B}_2/\\text{C}_2/\\text{N}_2$ ordering: $(\\sigma_{2s})^2(\\sigma^*_{2s})^2(\\pi_{2p})^4(\\sigma_{2p})^2$.",
        },
        { text: "$N_b = 2 + 4 + 2 = 8$; $N_a = 2$." },
        { text: "$BO = (8 - 2)/2 = 3.0$ (triple bond), $0$ unpaired electrons (**diamagnetic**)." },
      ],
      answer: "$BO = 3$, diamagnetic.",
    },
    {
      number: "03",
      title: "MO Configuration & Bond Order of F₂",
      prompt:
        "Write the valence MO configuration, bond order, and magnetic character of $\\text{F}_2$ ($14$ valence electrons).",
      equation: "BO = \\dfrac{N_b - N_a}{2}",
      steps: [
        {
          text: "Using $\\text{O}_2/\\text{F}_2$ ordering: $(\\sigma_{2s})^2(\\sigma^*_{2s})^2(\\sigma_{2p})^2(\\pi_{2p})^4(\\pi^*_{2p})^4$.",
        },
        { text: "$N_b = 8$, $N_a = 2 + 4 = 6$." },
        { text: "$BO = (8 - 6)/2 = 1.0$ (single bond), all paired (**diamagnetic**)." },
      ],
      answer: "$BO = 1$, diamagnetic.",
    },
    {
      number: "04",
      title: "Why C₂ Is Diamagnetic with Two π Bonds",
      prompt:
        "Show why $\\text{C}_2$ ($8$ valence electrons) is diamagnetic and has two $\\pi$ bonds and zero net $\\sigma$ bond in its ground-state MO configuration.",
      equation: "\\text{C}_2:\\ (\\sigma_{2s})^2(\\sigma^*_{2s})^2(\\pi_{2p})^4",
      steps: [
        { text: "With $s$–$p$ mixing: $(\\sigma_{2s})^2(\\sigma^*_{2s})^2(\\pi_{2p})^4$." },
        {
          text: "$\\sigma_{2s}^2$ and $\\sigma^*_{2s}^2$ cancel; all $4$ bonding electrons sit in $(\\pi_{2p})^4$ ($BO = 2$, diamagnetic).",
        },
      ],
      answer:
        "$(\\sigma_{2s})^2(\\sigma^*_{2s})^2(\\pi_{2p})^4$, $BO = 2$ (two $\\pi$ bonds), diamagnetic.",
    },
  ],
  misconceptions: [
    {
      title:
        "Students just have to memorize two arbitrary diagrams for N₂ vs. O₂ with no physical reason.",
      explanation:
        "The switch is caused by s–p mixing: σ₂ₛ and σ₂ₚ share σ symmetry and repel each other when the 2s–2p energy gap is small (B₂, C₂, N₂), pushing σ₂ₚ above π₂ₚ.",
    },
    {
      title: "π₂ₚ orbitals also mix with σ₂ₛ.",
      explanation:
        "Only orbitals of the SAME symmetry (σ with σ) can mix; π orbitals have a nodal plane along the axis and cannot mix with s orbitals.",
    },
    {
      title: "Core 1s electrons change the bond order of Period 2 diatomics.",
      explanation:
        "1s² on each atom fills both σ₁ₛ² and σ*₁ₛ² equally (2 − 2 = 0 net contribution to bond order).",
    },
    {
      title: "Every diatomic molecule with an even number of electrons must be diamagnetic.",
      explanation:
        "B₂ (6 valence e⁻) and O₂ (12 valence e⁻) both have even electron counts yet are paramagnetic due to Hund's rule in degenerate π/π* levels!",
    },
    {
      title: "Combining 8 valence AOs can produce 10 or 6 valence MOs.",
      explanation:
        "The total number of MOs ALWAYS equals the total number of atomic orbitals combined.",
    },
  ],
  quiz: [
    {
      id: "q1",
      question: "Why does σ₂ₚ lie ABOVE π₂ₚ in B₂, C₂, and N₂?",
      options: [
        { key: "A", text: "Because π₂ₚ mixes with 1s" },
        {
          key: "B",
          text: "Because s–p mixing between σ₂ₛ and σ₂ₚ (same σ symmetry, small 2s–2p gap) pushes σ₂ₚ up above π₂ₚ",
        },
        { key: "C", text: "Because N₂ has no 2s electrons" },
        { key: "D", text: "Because π₂ₚ has 3 orbitals" },
      ],
      correctKey: "B",
      explanation: "Strong s–p mixing when the 2s–2p gap is small raises σ₂ₚ above π₂ₚ.",
    },
    {
      id: "q2",
      question: "Why does σ₂ₚ sit BELOW π₂ₚ in O₂ and F₂?",
      options: [
        {
          key: "A",
          text: "Higher nuclear charge lowers 2s much faster than 2p, widening the 2s–2p gap and weakening s–p mixing",
        },
        { key: "B", text: "O₂ has no 2p_z orbital" },
        { key: "C", text: "π₂ₚ becomes antibonding" },
        { key: "D", text: "Pauli exclusion changes" },
      ],
      correctKey: "A",
      explanation:
        "Across Period 2, the 2s–2p energy gap grows large enough in O and F that s–p mixing is weak.",
    },
    {
      id: "q3",
      question:
        "How many valence MOs are formed when two Period 2 atoms combine their 2s and 2p valence orbitals?",
      options: [
        { key: "A", text: "4" },
        { key: "B", text: "6" },
        { key: "C", text: "8" },
        { key: "D", text: "10" },
      ],
      correctKey: "C",
      explanation: "4 valence AOs per atom × 2 atoms = 8 valence MOs.",
    },
    {
      id: "q4",
      question:
        "Which molecule is paramagnetic with 2 unpaired electrons in π₂ₚ (bonding) orbitals?",
      options: [
        { key: "A", text: "B₂" },
        { key: "B", text: "C₂" },
        { key: "C", text: "N₂" },
        { key: "D", text: "F₂" },
      ],
      correctKey: "A",
      explanation: "B₂ has (σ₂ₛ)²(σ*₂ₛ)²(π₂ₚ)² with 2 parallel-spin electrons in degenerate π₂ₚ.",
    },
    {
      id: "q5",
      question: "What is the bond order of C₂ (8 valence electrons)?",
      options: [
        { key: "A", text: "1" },
        { key: "B", text: "2" },
        { key: "C", text: "2.5" },
        { key: "D", text: "3" },
      ],
      correctKey: "B",
      explanation: "N_b = 6, N_a = 2 ⇒ BO = (6 − 2)/2 = 2.",
    },
    {
      id: "q6",
      question: "What is the bond order of O₂ (12 valence electrons)?",
      options: [
        { key: "A", text: "1" },
        { key: "B", text: "1.5" },
        { key: "C", text: "2" },
        { key: "D", text: "3" },
      ],
      correctKey: "C",
      explanation: "N_b = 8, N_a = 4 ⇒ BO = (8 − 4)/2 = 2.",
    },
    {
      id: "q7",
      question: "Why can't π₂ₚ orbitals mix with 2s orbitals?",
      options: [
        {
          key: "A",
          text: "They have different symmetries (π has an axial nodal plane; 2s is cylindrically symmetric)",
        },
        { key: "B", text: "2s is always empty" },
        { key: "C", text: "π₂ₚ has n = 1" },
        { key: "D", text: "Both are antibonding" },
      ],
      correctKey: "A",
      explanation: "Only orbitals of matching symmetry can mix.",
    },
    {
      id: "q8",
      question: "Which Period 2 homonuclear diatomic has the HIGHEST bond order (3.0)?",
      options: [
        { key: "A", text: "C₂" },
        { key: "B", text: "N₂" },
        { key: "C", text: "O₂" },
        { key: "D", text: "F₂" },
      ],
      correctKey: "B",
      explanation: "N₂ has N_b = 8, N_a = 2, giving BO = 3.0.",
    },
  ],
  practiceProblems: [
    {
      number: "01",
      title: "Diatomic Ions N₂⁺ and N₂⁻",
      prompt:
        "Find the bond order and unpaired electron count for $\\text{N}_2^+$ ($9$ valence $e^-$) and $\\text{N}_2^-$ ($11$ valence $e^-$).",
      solution:
        "$\\text{N}_2^+$ removes one $\\sigma_{2p}$ electron: $\\text{BO} = (7-2)/2 = 2.5$, $1$ unpaired. $\\text{N}_2^-$ adds one $\\pi^*_{2p}$ electron: $\\text{BO} = (8-3)/2 = 2.5$, $1$ unpaired.",
      answer: "Both have $\\text{BO} = 2.5$ and $1$ unpaired electron.",
    },
    {
      number: "02",
      title: "Li₂ vs. Be₂ Stability",
      prompt:
        "Using valence MO diagrams, explain why $\\text{Li}_2$ ($D_e \\approx 105\\ \\text{kJ/mol}$) exists in the gas phase while $\\text{Be}_2$ has $\\text{BO} = 0$.",
      solution:
        "$\\text{Li}_2$ ($2$ valence $e^-$) fills $(\\sigma_{2s})^2$ ($\\text{BO}=1$). $\\text{Be}_2$ ($4$ valence $e^-$) fills $(\\sigma_{2s})^2(\\sigma^*_{2s})^2$ ($\\text{BO}=0$).",
      answer: "$\\text{Li}_2$: $\\text{BO}=1$; $\\text{Be}_2$: $\\text{BO}=0$.",
    },
    {
      number: "03",
      title: "Why s–p Mixing Strengthens σ₂ₛ and Weakens σ₂ₚ",
      prompt:
        "In $s$–$p$ mixing, $\\sigma_{2s}$ drops in energy and $\\sigma_{2p}$ rises. What happens to the energy of $\\sigma^*_{2s}$ vs. $\\sigma^*_{2p}$?",
      solution:
        "Similarly, $\\sigma^*_{2s}$ and $\\sigma^*_{2p}$ share $\\sigma^*$ symmetry and repel: $\\sigma^*_{2s}$ is pushed down (becoming less antibonding) while $\\sigma^*_{2p}$ is pushed up.",
      answer: "$\\sigma^*_{2s}$ drops; $\\sigma^*_{2p}$ rises.",
    },
  ],
  takeaways: [
    "MO energy diagrams place AOs on the flanks and MOs in the center, filled by Aufbau, Pauli, and Hund rules.",
    "s–p mixing (same σ symmetry, small 2s–2p gap) pushes σ₂ₚ above π₂ₚ in B₂, C₂, and N₂.",
    "Large 2s–2p separation in O₂ and F₂ keeps σ₂ₚ below π₂ₚ.",
    "MO diagrams directly predict bond order BO = (N_b − N_a)/2 and magnetic character (e.g., B₂ and O₂ paramagnetism).",
  ],
  furtherLearning: [
    {
      moduleLabel: "Module 4 · Lesson 9",
      title: "Electronic Configuration of H₂",
      description: "Walk through the complete MO analysis of H₂ step by step.",
      href: "/modules/molecular-orbital-theory/mo-theory-h2",
    },
    {
      moduleLabel: "Module 4 · Lesson 12 (Upcoming)",
      title: "MO Theory of B₂, C₂ and N₂",
      description: "Dive deeper into second-row diatomics with s–p mixing.",
    },
  ],
  references: [
    {
      source: "OpenStax · Chemistry 2e",
      title: "Section 8.4 — Second-Period Diatomic MO Diagrams",
      description: "s–p mixing, bond order, and paramagnetism of B₂ and O₂.",
      url: "https://openstax.org/books/chemistry-2e/pages/8-4-molecular-orbital-theory",
    },
    {
      source: "MIT OpenCourseWare · 5.111SC",
      title: "Principles of Chemical Science",
      description: "Constructing MO energy diagrams and explaining σ₂ₚ/π₂ₚ crossover.",
      url: "https://ocw.mit.edu/courses/5-111sc-principles-of-chemical-science-fall-2014/",
    },
  ],
  previous: {
    label: "Previous",
    title: "Lesson 7 — Sigma and Pi Molecular Orbitals",
    to: "/modules/molecular-orbital-theory/sigma-and-pi-orbitals",
  },
  next: {
    label: "Next",
    title: "Lesson 9 — Electronic Configuration of H₂",
    to: "/modules/molecular-orbital-theory/mo-theory-h2",
  },
};

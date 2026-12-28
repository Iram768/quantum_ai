import type { LessonData } from "./types";

export const MO_LESSON_06: LessonData = {
  id: "04-06",
  eyebrow: "MODULE 04 · LESSON 06",
  title: "Formation of Antibonding Orbitals",
  introParagraphs: [
    "Whenever two atomic orbitals combine in Molecular Orbital Theory, total quantum states must be conserved: combining two atomic orbitals produces **two** molecular orbitals—one stabilized **bonding** orbital ($\\psi_+$) and one destabilized **antibonding** orbital ($\\psi_-$), denoted with an asterisk such as $\\sigma^*_{1s}$ or $\\pi^*_{2p}$.",
    "Understanding why antibonding orbitals sit higher in energy than the parent atomic orbitals—and why occupying them weakens or completely destroys a chemical bond—explains why $\\text{He}_2$ does not exist as a stable molecule, why $\\text{O}_2$ has bond order $2$ rather than $3$, and how UV light breaks bonds via $\\pi \\to \\pi^*$ excitations.",
  ],
  readingTime: "30–35 minutes",
  level: "Intermediate",
  prerequisite: "Lesson 5 — Formation of Bonding Orbitals",
  moduleTitle: "Molecular Orbital Theory",
  moduleSlug: "molecular-orbital-theory",
  lessonListHref: "/modules/molecular-orbital-theory#explore-lessons",
  lessonListLabel: "Return to Module 4 Lesson List",
  objectives: [
    "Define an antibonding molecular orbital via destructive LCAO combination ψ_antibonding = N₋(φ_A − φ_B).",
    "Explain why an internuclear nodal plane raises both kinetic energy (curvature) and potential destabilization.",
    "Interpret antibonding asterisk notation (σ*, π*) and distinguish σ* from π* nodal geometry.",
    "Explain why antibonding orbitals sit slightly MORE above α than bonding orbitals sit below α (asymmetric splitting).",
    "Connect antibonding orbital occupation to reduced bond order, longer bonds, and photochemical bond cleavage.",
  ],
  sections: [
    {
      id: "antibonding-definition",
      number: "01",
      title: "Destructive Combination and the Internuclear Nodal Plane",
      blocks: [
        {
          kind: "paragraph",
          text: "Subtracting two normalized atomic orbitals of the same phase (equivalent to adding them with **opposite phases**) yields the **antibonding molecular orbital**:",
        },
        {
          kind: "equation",
          tex: "\\psi_{\\text{antibonding}} = N_-(\\phi_A - \\phi_B), \\qquad E_- = \\frac{\\alpha - \\beta}{1 - S_{AB}} > \\alpha",
          caption:
            "Because $\\psi_{\\text{antibonding}}$ vanishes identically at the symmetry midpoint between identical nuclei A and B, it possesses an **internuclear nodal plane** perpendicular to the bond axis.",
        },
        {
          kind: "paragraph",
          text: "Notice two physical consequences of this nodal plane: (1) **Electrostatic destabilization:** electron density is evacuated from the binding region between the nuclei and pushed onto the outer ends behind each nucleus, leaving the positive nuclei poorly screened from each other; (2) **Kinetic energy increase:** forcing $\\psi_-$ to plunge steeply through zero at the midpoint increases wavefunction curvature $\\nabla^2\\psi$, raising kinetic energy $T_e$.",
        },
        {
          kind: "interactive",
          widget: "antibonding-orbital-viewer",
        },
      ],
    },
    {
      id: "asymmetric-splitting",
      number: "02",
      title: "Why Antibonding Destabilization Exceeds Bonding Stabilization",
      blocks: [
        {
          kind: "paragraph",
          text: "Look closely at the denominators in the LCAO energy formulas: $1 + S_{AB}$ for bonding vs. $1 - S_{AB}$ for antibonding! Because $0 < S_{AB} < 1$, dividing by $1 - S_{AB} < 1$ makes $|E_- - \\alpha|$ **strictly larger** than $|E_+ - \\alpha|$:",
        },
        {
          kind: "equation",
          tex: "\\Delta E_{\\text{destab}} = E_- - \\alpha > \\alpha - E_+ = \\Delta E_{\\text{stab}}",
          caption:
            "This **asymmetric splitting** is why $\\text{He}_2$ ($(\\sigma_{1s})^2(\\sigma^*_{1s})^2$) is actually *higher* in energy than two separated Helium atoms!",
        },
      ],
    },
    {
      id: "sigma-star-vs-pi-star",
      number: "03",
      title: "σ* vs. π* Orbitals and Chemical Consequences",
      blocks: [
        {
          kind: "paragraph",
          text: "Every bonding symmetry has a matching antibonding partner marked with an asterisk (**\\***): **$\\sigma^*_{1s}$** and **$\\sigma^*_{2p}$** have $1$ perpendicular nodal plane between the nuclei (while remaining cylindrically symmetric around the bond axis), whereas **$\\pi^*_{2p}$** has **two** perpendicular nodal planes—one *containing* the bond axis (inherited from $p_x$ or $p_y$) and one *between* the nuclei.",
        },
        {
          kind: "paragraph",
          text: "Occupying an antibonding orbital cancels the stabilization of an occupied bonding orbital, lowering **bond order** $BO = (N_b - N_a)/2$. In photochemistry, exciting an electron from $\\pi \\to \\pi^*$ or $n \\to \\sigma^*$ populates an antibonding orbital, weakening or breaking the bond—the basis of sunscreens absorbing UV light and photochemical reactions.",
        },
        {
          kind: "interactive",
          widget: "wave-interference-mo",
        },
      ],
    },
  ],
  workedExamples: [
    {
      number: "01",
      title: "Asymmetric Splitting Calculation",
      prompt:
        "In a two-state model with $\\alpha = -13.6\\ \\text{eV}$, $S_{AB} = 0.50$, and $H_{AB} - S_{AB}\\alpha = -3.0\\ \\text{eV}$, compute both $\\Delta E_{\\text{stab}} = \\alpha - E_+$ and $\\Delta E_{\\text{destab}} = E_- - \\alpha$.",
      equation: "\\Delta E_{\\pm} = \\pm \\dfrac{H_{AB} - S_{AB}\\alpha}{1 \\pm S_{AB}}",
      steps: [
        {
          text: "Bonding stabilization: $\\alpha - E_+ = \\frac{3.0}{1 + 0.50} = 2.00\\ \\text{eV}$.",
        },
        {
          text: "Antibonding destabilization: $E_- - \\alpha = \\frac{3.0}{1 - 0.50} = 6.00\\ \\text{eV}$.",
        },
      ],
      answer:
        "Bonding lowers by $2.00\\ \\text{eV}$; antibonding raises by $6.00\\ \\text{eV}$ ($3\\times$ larger!).",
    },
    {
      number: "02",
      title: "Why Filling Both σ₁ₛ and σ*₁ₛ Destabilizes He₂",
      prompt:
        "Using the energies from Example 1, calculate the net electronic energy change for $2$ electrons in $\\sigma_{1s}$ plus $2$ electrons in $\\sigma^*_{1s}$ relative to $4$ AO electrons.",
      equation: "\\Delta E_{\\text{net}} = 2(E_+ - \\alpha) + 2(E_- - \\alpha) > 0",
      steps: [
        { text: "Two bonding electrons stabilize by $2(-2.00) = -4.00\\ \\text{eV}$." },
        { text: "Two antibonding electrons destabilize by $2(+6.00) = +12.00\\ \\text{eV}$." },
        { text: "Net change $= +8.00\\ \\text{eV} > 0$ (repulsive!)." },
      ],
      answer: "Net $+8.00\\ \\text{eV}$ destabilization—explaining why $\\text{He}_2$ is unbound.",
    },
    {
      number: "03",
      title: "Counting Nodal Planes in π*₂ₚ",
      prompt:
        "Identify all nodal planes of the $\\pi^*_{2p_x}$ antibonding orbital when the bond lies along $z$.",
      equation: "\\pi^*_{2p_x} \\propto x\\,(e^{-r_A/2a_0} - e^{-r_B/2a_0})",
      steps: [
        {
          text: "Parent $2p_x$ orbitals already have the $yz$-plane ($x=0$) containing the $z$-axis.",
        },
        {
          text: "Out-of-phase subtraction adds the perpendicular $xy$-plane ($z=0$) between the nuclei.",
        },
      ],
      answer: "Two perpendicular nodal planes: $x = 0$ and $z = 0$.",
    },
    {
      number: "04",
      title: "Effect of π*₂ₚ Occupation in O₂ vs. O₂⁺",
      prompt:
        "Removing one electron from $\\text{O}_2$ forms $\\text{O}_2^+$. Does the $\\text{O–O}$ bond get stronger or weaker, and why?",
      equation: "BO = \\dfrac{N_b - N_a}{2}",
      steps: [
        {
          text: "In $\\text{O}_2$, the highest occupied electrons sit in the **antibonding** $\\pi^*_{2p}$ orbitals.",
        },
        {
          text: "Removing an antibonding electron raises bond order from $(8 - 4)/2 = 2.0$ to $(8 - 3)/2 = 2.5$, **strengthening** and shortening the bond!",
        },
      ],
      answer: "Stronger and shorter ($\\text{BO}$ rises from $2.0$ to $2.5$).",
    },
  ],
  misconceptions: [
    {
      title: "An antibonding orbital is always empty and never exists unless excited.",
      explanation:
        "Antibonding orbitals are always present in the MO diagram, and in molecules like He₂, O₂, and F₂ they are occupied in the ground state.",
    },
    {
      title: "Bonding stabilization and antibonding destabilization are always equal in magnitude.",
      explanation:
        "Because of nonzero overlap S_AB > 0, dividing by (1 − S_AB) makes antibonding destabilization strictly larger than bonding stabilization.",
    },
    {
      title: "An electron in an antibonding orbital sits outside the molecule completely.",
      explanation:
        "Antibonding electrons are still bound to the molecule (just with higher energy and density shifted away from the internuclear midpoint).",
    },
    {
      title: "The asterisk (*) in σ* means the orbital is negatively charged.",
      explanation:
        "The asterisk denotes antibonding character (destructive interference with an internuclear nodal plane), not electric charge.",
    },
    {
      title: "Occupying a π* orbital breaks the entire molecule apart immediately.",
      explanation:
        "Each antibonding electron only reduces bond order by 0.5; O₂ has two π* electrons yet remains a strong double-bonded molecule (BO = 2).",
    },
  ],
  quiz: [
    {
      id: "q1",
      question:
        "What structural feature sits directly between the two nuclei in every homonuclear antibonding orbital (σ*, π*)?",
      options: [
        { key: "A", text: "Maximum electron density" },
        { key: "B", text: "A perpendicular nodal plane where ψ = 0" },
        { key: "C", text: "A proton" },
        { key: "D", text: "Zero kinetic energy" },
      ],
      correctKey: "B",
      explanation:
        "Destructive interference forces ψ = 0 on the bisecting plane between identical nuclei.",
    },
    {
      id: "q2",
      question: "Why is an antibonding orbital higher in energy than its parent atomic orbitals?",
      options: [
        {
          key: "A",
          text: "Electron density is pushed out of the internuclear binding region and wavefunction curvature increases",
        },
        { key: "B", text: "It holds 4 electrons" },
        { key: "C", text: "It has zero overlap" },
        { key: "D", text: "It has negative mass" },
      ],
      correctKey: "A",
      explanation:
        "Both reduced nuclear screening between nuclei and sharper curvature across the node raise energy.",
    },
    {
      id: "q3",
      question:
        "How many perpendicular nodal planes does a π*₂ₚ orbital have (when the bond axis is z)?",
      options: [
        { key: "A", text: "0" },
        { key: "B", text: "1" },
        { key: "C", text: "2 (one containing the bond axis, one bisecting the bond)" },
        { key: "D", text: "4" },
      ],
      correctKey: "C",
      explanation:
        "π*₂ₚ combines the axial nodal plane of π with the internuclear nodal plane of antibonding.",
    },
    {
      id: "q4",
      question: "Why is |E₋ − α| larger than |E₊ − α| when S_AB > 0?",
      options: [
        { key: "A", text: "Because 1 − S_AB < 1 + S_AB in the LCAO energy denominator" },
        { key: "B", text: "Because β > 0" },
        { key: "C", text: "Because S_AB = 0" },
        { key: "D", text: "Because electrons have spin 1" },
      ],
      correctKey: "A",
      explanation:
        "Dividing by smaller (1 − S_AB) makes antibonding destabilization larger than bonding stabilization.",
    },
    {
      id: "q5",
      question:
        "What happens to the bond order when 1 electron is added to an antibonding orbital?",
      options: [
        { key: "A", text: "It increases by 0.5" },
        { key: "B", text: "It decreases by 0.5" },
        { key: "C", text: "It stays unchanged" },
        { key: "D", text: "It doubles" },
      ],
      correctKey: "B",
      explanation: "BO = (N_b − N_a)/2, so increasing N_a by 1 lowers BO by 0.5.",
    },
    {
      id: "q6",
      question:
        "Which species has a STRONGER bond: O₂ (BO = 2.0) or O₂⁻ (superoxide, one extra electron in π*₂ₚ)?",
      options: [
        { key: "A", text: "O₂⁻" },
        { key: "B", text: "O₂" },
        { key: "C", text: "Both are identical" },
        { key: "D", text: "O₂⁻ has BO = 3" },
      ],
      correctKey: "B",
      explanation:
        "Adding an antibonding electron lowers O₂⁻'s bond order to 1.5, weakening and lengthening the bond.",
    },
    {
      id: "q7",
      question: "What does the asterisk (*) in σ*₁ₛ denote?",
      options: [
        { key: "A", text: "An excited 2s orbital" },
        { key: "B", text: "An antibonding molecular orbital formed by destructive interference" },
        { key: "C", text: "A negative ion" },
        { key: "D", text: "A pi orbital" },
      ],
      correctKey: "B",
      explanation: "The asterisk * universally labels antibonding MOs.",
    },
    {
      id: "q8",
      question: "Why does He₂ fail to form a stable covalent bond?",
      options: [
        { key: "A", text: "Helium has no 1s orbitals" },
        {
          key: "B",
          text: "Both σ₁ₛ and σ*₁ₛ are doubly occupied (BO = 0), and asymmetric splitting makes He₂ higher in energy than 2 He atoms",
        },
        { key: "C", text: "He has 4 protons" },
        { key: "D", text: "σ*₁ₛ is lower in energy than σ₁ₛ" },
      ],
      correctKey: "B",
      explanation:
        "Equal bonding and antibonding occupation yields BO = 0 and net destabilization.",
    },
  ],
  practiceProblems: [
    {
      number: "01",
      title: "Bond Order Trend Across O₂⁺, O₂, O₂⁻, O₂²⁻",
      prompt:
        "Given $\\text{O}_2$ ends at $(\\pi^*_{2p})^2$, compute the bond order of $\\text{O}_2^+$, $\\text{O}_2$, $\\text{O}_2^-$, and $\\text{O}_2^{2-}$ and rank their bond lengths.",
      solution:
        "$N_b = 8$ for all four; $N_a = 3, 4, 5, 6$ respectively → $\\text{BO} = 2.5, 2.0, 1.5, 1.0$. Higher bond order means shorter bond: $\\text{O}_2^+ < \\text{O}_2 < \\text{O}_2^- < \\text{O}_2^{2-}$.",
      answer:
        "BO: $2.5, 2.0, 1.5, 1.0$; bond length increases $\\text{O}_2^+ < \\text{O}_2 < \\text{O}_2^- < \\text{O}_2^{2-}$.",
    },
    {
      number: "02",
      title: "Asymmetric Splitting with S = 0.25",
      prompt: "If $S_{AB} = 0.25$, what is the ratio $(E_- - \\alpha)/(\\alpha - E_+)$?",
      solution: "Ratio $= (1 + S_{AB}) / (1 - S_{AB}) = 1.25 / 0.75 = 5/3 \\approx 1.67$.",
      answer: "$1.67$ ($67\\%$ larger destabilization).",
    },
    {
      number: "03",
      title: "Photodissociation Mechanism",
      prompt:
        "Explain why absorbing a UV photon that promotes an electron from $\\sigma_{1s} \\to \\sigma^*_{1s}$ in $\\text{H}_2$ causes the molecule to fly apart.",
      solution:
        "In $(\\sigma_{1s})^1(\\sigma^*_{1s})^1$, $N_b = 1$ and $N_a = 1$, dropping $\\text{BO}$ to $(1-1)/2 = 0$ on a repulsive potential curve.",
      answer: "Bond order drops from $1$ to $0$, making the excited state dissociative.",
    },
  ],
  takeaways: [
    "Antibonding MOs ψ_antibonding = N₋(φ_A − φ_B) arise from destructive out-of-phase AO combination.",
    "They feature an internuclear nodal plane, push density outward, and sit higher in energy than parent AOs.",
    "Because 1 − S_AB < 1 + S_AB, antibonding destabilization exceeds bonding stabilization.",
    "Occupying antibonding MOs lowers bond order BO = (N_b − N_a)/2.",
  ],
  furtherLearning: [
    {
      moduleLabel: "Module 4 · Lesson 7",
      title: "Sigma and Pi Molecular Orbitals",
      description: "Compare σ and π symmetries in 3D.",
      href: "/modules/molecular-orbital-theory/sigma-and-pi-orbitals",
    },
    {
      moduleLabel: "Module 4 · Lesson 8",
      title: "Molecular Orbital Energy Diagrams",
      description: "See how bonding and antibonding levels stack in second-row diatomics.",
      href: "/modules/molecular-orbital-theory/mo-energy-diagrams",
    },
  ],
  references: [
    {
      source: "OpenStax · Chemistry 2e",
      title: "Section 8.4 — Bonding and Antibonding Orbitals",
      description: "Destructive interference, nodal planes, and bond order.",
      url: "https://openstax.org/books/chemistry-2e/pages/8-4-molecular-orbital-theory",
    },
    {
      source: "MIT OpenCourseWare · 5.61",
      title: "Physical Chemistry",
      description: "Asymmetric LCAO splitting and antibonding destabilization.",
      url: "https://ocw.mit.edu/courses/5-61-physical-chemistry-fall-2017/",
    },
  ],
  previous: {
    label: "Previous",
    title: "Lesson 5 — Formation of Bonding Orbitals",
    to: "/modules/molecular-orbital-theory/bonding-orbitals",
  },
  next: {
    label: "Next",
    title: "Lesson 7 — Sigma and Pi Molecular Orbitals",
    to: "/modules/molecular-orbital-theory/sigma-and-pi-orbitals",
  },
};

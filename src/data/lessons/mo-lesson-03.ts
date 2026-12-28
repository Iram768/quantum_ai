import type { LessonData } from "./types";

export const MO_LESSON_03: LessonData = {
  id: "04-03",
  eyebrow: "MODULE 04 · LESSON 03",
  title: "Atomic Orbital Overlap",
  introParagraphs: [
    "When two atoms approach each other, their atomic orbital wavefunctions $\\phi_A(\\mathbf{r})$ and $\\phi_B(\\mathbf{r})$ begin to occupy the same region of space. Yet not every pair of nearby orbitals can combine to form a molecular orbital: they must satisfy strict **symmetry**, **energy-matching**, and **distance** criteria.",
    "In this lesson, we introduce the **overlap integral** $S_{AB} = \\int \\phi_A^*(\\mathbf{r})\\phi_B(\\mathbf{r})\\,d\\tau$, explore $s\\text{–}s$, $s\\text{–}p$, and $p\\text{–}p$ overlaps, prove why certain orientations yield **exactly zero overlap** by symmetry, and clarify why overlap alone does not determine bond strength.",
  ],
  readingTime: "30–35 minutes",
  level: "Intermediate",
  prerequisite: "Lesson 2 — VB vs. MO Theory & Module 3 — Orbital Shapes",
  moduleTitle: "Molecular Orbital Theory",
  moduleSlug: "molecular-orbital-theory",
  lessonListHref: "/modules/molecular-orbital-theory#explore-lessons",
  lessonListLabel: "Return to Module 4 Lesson List",
  objectives: [
    "Define the overlap integral S_AB = ∫ φ_A*(r) φ_B(r) dτ and state its physical bounds (−1 ≤ S_AB ≤ +1).",
    "Explain why the sign of S_AB depends on chosen orbital phase conventions while |S_AB| measures overlap magnitude.",
    "State the three conditions for effective MO formation: nonzero symmetry overlap, comparable AO energies, and suitable distance.",
    "Distinguish head-on (σ) overlap, side-by-side (π) overlap, and symmetry-forbidden (S_AB = 0) combinations.",
    "Explain the limitations of using overlap magnitude alone to predict bond dissociation energy.",
  ],
  sections: [
    {
      id: "overlap-integral",
      number: "01",
      title: "The Overlap Integral S_AB",
      blocks: [
        {
          kind: "paragraph",
          text: "Suppose $\\phi_A(\\mathbf{r})$ and $\\phi_B(\\mathbf{r})$ are normalized atomic orbitals centered on atoms $A$ and $B$ ($\\int |\\phi_A|^2\\,d\\tau = \\int |\\phi_B|^2\\,d\\tau = 1$). We quantify how strongly the two wavefunctions overlap in space via the **overlap integral** $S_{AB}$:",
        },
        {
          kind: "equation",
          tex: "S_{AB} = \\int_{\\text{all space}} \\phi_A^*(\\mathbf{r})\\,\\phi_B(\\mathbf{r})\\,d\\tau",
          caption:
            "Because $\\phi_A$ and $\\phi_B$ are normalized, $-1 \\le S_{AB} \\le +1$ (with $S_{AB} = 1$ only if $A$ and $B$ coincide with identical orbitals, and $S_{AB} \\to 0$ as $R \\to \\infty$).",
        },
        {
          kind: "paragraph",
          text: "**Important sign convention:** Whether $S_{AB}$ is positive or negative depends on which lobe we label $+$ or $-$! Flipping the sign of $\\phi_B \\to -\\phi_B$ flips $S_{AB} \\to -S_{AB}$ without changing any physical observable. What matters physically is whether **$S_{AB} \\ne 0$** (effective interaction) or **$S_{AB} = 0$** (zero net interaction).",
        },
      ],
    },
    {
      id: "three-conditions-mo",
      number: "02",
      title: "Three Conditions for Effective Orbital Interaction",
      blocks: [
        {
          kind: "list",
          ordered: true,
          items: [
            "**Matching symmetry ($S_{AB} \\ne 0$):** Regions of matching sign and opposite sign cannot cancel identically. For example, an $s$ orbital and a perpendicular $p_x$ orbital (when the bond lies along $z$) have $+\\cdot+$ overlap above the axis and $+\\cdot-$ overlap below the axis, forcing **$S_{AB} = 0$**.",
            "**Comparable orbital energy ($E_A \\approx E_B$):** In perturbation theory, energy splitting scales roughly as $\\Delta E \\propto \\beta^2 / |E_A - E_B|$. Core $1s$ orbitals of Oxygen ($-543\\ \\text{eV}$) barely interact with Hydrogen $1s$ ($-13.6\\ \\text{eV}$), remaining nonbonding core orbitals.",
            "**Appropriate internuclear distance $R$:** Too far apart, $S_{AB} \\to 0$ exponentially; too close, $V_{nn}$ repulsion overwhelms bonding.",
          ],
        },
        {
          kind: "interactive",
          widget: "orbital-overlap-lab",
        },
      ],
    },
    {
      id: "overlap-types-limitations",
      number: "03",
      title: "Head-On vs. Side-by-Side Overlap & Limitations",
      blocks: [
        {
          kind: "paragraph",
          text: "Head-on overlaps along the internuclear $z$-axis ($s+s$, $s+p_z$, $p_z+p_z$) produce cylindrically symmetric **$\\sigma$** overlap, which is typically larger than side-by-side **$\\pi$** overlap ($p_x + p_x$ or $p_y + p_y$) at typical bond lengths. However, **larger overlap $S_{AB}$ does not automatically guarantee a stronger bond**: $\\text{F}_2$ has significant $2p$–$2p$ overlap yet a weak bond ($159\\ \\text{kJ/mol}$) because lone-pair–lone-pair repulsion and antibonding $\\pi^*$ occupation destabilize the molecule!",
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
      title: "1s–1s Overlap Integral in H₂",
      prompt:
        "For two hydrogen $1s$ orbitals separated by $R$ (in Bohr radii $a_0$), the exact overlap integral is $S(R) = e^{-R/a_0}\\left(1 + \\frac{R}{a_0} + \\frac{R^2}{3a_0^2}\\right)$. Evaluate $S$ at $R = 0$, $R = 1.4\\,a_0$ ($\\text{H}_2$ equilibrium), and $R = 10\\,a_0$.",
      equation: "S(R) = e^{-R/a_0}\\left(1 + \\dfrac{R}{a_0} + \\dfrac{R^2}{3a_0^2}\\right)",
      steps: [
        { text: "At $R = 0$: $S(0) = e^0(1) = 1.00$ (complete overlap)." },
        {
          text: "At $R = 1.4\\,a_0$ ($0.74\\ \\text{\\AA}$): $e^{-1.4}(1 + 1.4 + 1.96/3) = 0.2466 \\times 3.053 \\approx 0.753$.",
        },
        { text: "At $R = 10\\,a_0$: $e^{-10}(1 + 10 + 33.3) \\approx 0.0020$ (essentially zero)." },
      ],
      answer: "$S(0)=1.00$, $S(1.4\\,a_0)=0.753$, $S(10\\,a_0)=0.0020$.",
    },
    {
      number: "02",
      title: "Proving Zero Overlap Between s and pₓ (z-Axis Bond)",
      prompt:
        "Show by symmetry why $S_{AB} = \\int \\phi_{1s}(\\mathbf{r})\\,\\phi_{2p_x}(\\mathbf{r})\\,d\\tau = 0$ when nuclei A and B both lie on the $z$-axis.",
      equation:
        "\\phi_{1s}(-x, y, z) = +\\phi_{1s}(x, y, z), \\quad \\phi_{2p_x}(-x, y, z) = -\\phi_{2p_x}(x, y, z)",
      steps: [
        {
          text: "Reflect across the $yz$-plane ($x \\to -x$): $\\phi_{1s}$ is symmetric (even), while $\\phi_{2p_x} \\propto x$ is antisymmetric (odd).",
        },
        {
          text: "Every positive volume element at $(+x, y, z)$ has an exact negative twin at $(-x, y, z)$, so the integral over all space cancels to $0$.",
        },
      ],
      answer: "$S_{AB} = 0$ identically by mirror symmetry.",
    },
    {
      number: "03",
      title: "Why C 1s and H 1s Do Not Form a Bonding MO in CH₄",
      prompt:
        "Even though Carbon $1s$ and Hydrogen $1s$ both have $s$-symmetry along any $\\text{C–H}$ axis, why don't they mix strongly?",
      equation: "\\Delta E_{\\text{mix}} \\propto \\dfrac{\\beta^2}{|E_A - E_B|}",
      steps: [
        {
          text: "Carbon $1s$ sits near $-290\\ \\text{eV}$ and is tightly contracted near the Carbon nucleus ($S_{AB} \\approx 0$ at $1.09\\ \\text{\\AA}$), far below Hydrogen $1s$ ($-13.6\\ \\text{eV}$).",
        },
        { text: "Both energy mismatch and tiny spatial overlap keep $\\text{C }1s$ nonbonding." },
      ],
      answer: "Huge energy gap and negligible spatial overlap keep C $1s$ nonbonding.",
    },
    {
      number: "04",
      title: "Phase Flip Convention Check",
      prompt:
        "If you multiply $\\phi_B(\\mathbf{r})$ by $-1$ everywhere, what happens to $S_{AB}$ and to the resulting MO energies?",
      equation: "\\phi_B \\to -\\phi_B \\implies S_{AB} \\to -S_{AB}",
      steps: [
        {
          text: "$S_{AB} \\to -S_{AB}$, while $\\phi_A + \\phi_B$ and $\\phi_A - \\phi_B$ simply swap labels.",
        },
        { text: "Physical MO energies and electron densities remain completely unchanged." },
      ],
      answer: "$S_{AB}$ flips sign; physical energies are invariant.",
    },
  ],
  misconceptions: [
    {
      title: "A negative overlap integral S_AB < 0 always means antibonding repulsion.",
      explanation:
        "If you flip the phase sign of one AO, S_AB flips sign—yet combining them with opposite sign (destructive interference) still yields the same bonding and antibonding pair!",
    },
    {
      title: "Any two orbitals on neighbouring atoms will form a bond if they are close enough.",
      explanation:
        "Symmetry-mismatched pairs (such as s with perpendicular pₓ) have S_AB = 0 at ALL distances and cannot form a net bonding MO.",
    },
    {
      title: "Larger overlap S_AB always guarantees a stronger chemical bond.",
      explanation:
        "Bond strength also depends on orbital energies, nuclear repulsion, antibonding occupation, and lone-pair repulsions (as seen in F₂).",
    },
    {
      title: "S_AB is the same as the electron probability density.",
      explanation:
        "S_AB = ∫ φ_A* φ_B dτ is an inner-product integral across all space (a single number in [−1, 1]), whereas ρ(r) = |ψ(r)|² is a spatial density function.",
    },
    {
      title: "Core 1s orbitals on heavy atoms participate equally in covalent bonding.",
      explanation:
        "Core orbitals are tightly bound near the nucleus (tiny overlap with neighbours and huge energy mismatch), so only valence orbitals dominate bonding.",
    },
  ],
  quiz: [
    {
      id: "q1",
      question: "What does the overlap integral S_AB = ∫ φ_A*(r) φ_B(r) dτ measure?",
      options: [
        { key: "A", text: "The nuclear mass" },
        { key: "B", text: "The spatial overlap between normalized atomic orbitals φ_A and φ_B" },
        { key: "C", text: "The ionization energy of atom A" },
        { key: "D", text: "The number of neutrons" },
      ],
      correctKey: "B",
      explanation: "S_AB integrates the product of the two atomic wavefunctions over all 3D space.",
    },
    {
      id: "q2",
      question: "For normalized AOs, what is the maximum possible magnitude |S_AB|?",
      options: [
        { key: "A", text: "0.5" },
        { key: "B", text: "1.0" },
        { key: "C", text: "2.0" },
        { key: "D", text: "∞" },
      ],
      correctKey: "B",
      explanation: "By the Cauchy–Schwarz inequality for normalized functions, |S_AB| ≤ 1.",
    },
    {
      id: "q3",
      question:
        "If two nuclei lie on the z-axis, which orbital pair has EXACTLY ZERO overlap by symmetry?",
      options: [
        { key: "A", text: "1s and 2s" },
        { key: "B", text: "1s and 2p_z" },
        { key: "C", text: "1s and 2pₓ" },
        { key: "D", text: "2pₓ and 2pₓ" },
      ],
      correctKey: "C",
      explanation:
        "Positive and negative lobes of 2pₓ cancel identically against spherically symmetric 1s.",
    },
    {
      id: "q4",
      question: "Which pair of conditions is BOTH required for strong covalent MO mixing?",
      options: [
        { key: "A", text: "Nonzero overlap S_AB ≠ 0 AND comparable AO energies" },
        { key: "B", text: "Zero overlap AND infinite distance" },
        { key: "C", text: "Core 1s shells only" },
        { key: "D", text: "Opposite nuclear charges" },
      ],
      correctKey: "A",
      explanation: "Effective mixing requires compatible symmetry (S_AB ≠ 0) and matched energies.",
    },
    {
      id: "q5",
      question:
        "Why does σ overlap (head-on p_z + p_z) typically exceed π overlap (side-by-side pₓ + pₓ) at bond distance?",
      options: [
        {
          key: "A",
          text: "Head-on lobes point directly into the internuclear region along the bond axis",
        },
        { key: "B", text: "pₓ has no nodes" },
        { key: "C", text: "π orbitals have n = 1" },
        { key: "D", text: "p_z holds 6 electrons" },
      ],
      correctKey: "A",
      explanation: "Direct axial alignment maximizes overlap density between the nuclei.",
    },
    {
      id: "q6",
      question: "What happens to S_AB as internuclear distance R → ∞?",
      options: [
        { key: "A", text: "S_AB → 1" },
        { key: "B", text: "S_AB → 0 exponentially" },
        { key: "C", text: "S_AB → ∞" },
        { key: "D", text: "S_AB stays constant" },
      ],
      correctKey: "B",
      explanation:
        "Because atomic orbitals decay exponentially with distance, their overlap vanishes as R → ∞.",
    },
    {
      id: "q7",
      question:
        "Why can't overlap magnitude S_AB alone predict that F₂ has a stronger bond than Cl₂?",
      options: [
        {
          key: "A",
          text: "Lone-pair–lone-pair repulsion and antibonding occupancy also strongly influence net bond dissociation energy",
        },
        { key: "B", text: "F₂ has zero overlap" },
        { key: "C", text: "Cl₂ has no 3p orbitals" },
        { key: "D", text: "S_AB is always zero for halogens" },
      ],
      correctKey: "A",
      explanation:
        "Compact F₂ suffers strong lone-pair repulsion that weakens its F–F bond relative to Cl₂.",
    },
    {
      id: "q8",
      question:
        "If you flip the phase sign of orbital φ_B everywhere (φ_B → −φ_B), what happens to S_AB?",
      options: [
        { key: "A", text: "It becomes zero" },
        { key: "B", text: "It flips sign (S_AB → −S_AB), leaving physical observables unchanged" },
        { key: "C", text: "The molecule dissociates" },
        { key: "D", text: "It doubles" },
      ],
      correctKey: "B",
      explanation: "Overall AO sign is a phase convention; physical MO energies are invariant.",
    },
  ],
  practiceProblems: [
    {
      number: "01",
      title: "Symmetry Classification Along the z-Axis",
      prompt:
        "Classify each AO pair (nuclei on $z$-axis) as $\\sigma$, $\\pi$, or zero overlap ($S_{AB} = 0$): (a) $2s + 2p_z$, (b) $2p_y + 2p_y$, (c) $2p_z + 2p_x$, (d) $2s + 3d_{z^2}$.",
      solution:
        "(a) Both cylindrically symmetric around $z$ → $\\sigma$. (b) Side-by-side in $yz$-plane → $\\pi$. (c) $p_z$ is even in $x$, $p_x$ is odd in $x$ → $0$. (d) Both cylindrically symmetric around $z$ → $\\sigma$.",
      answer: "(a) $\\sigma$, (b) $\\pi$, (c) $0$, (d) $\\sigma$.",
    },
    {
      number: "02",
      title: "Hydrogen 1s Overlap at Long Range",
      prompt:
        "Using $S(R) = e^{-R/a_0}(1 + R/a_0 + R^2/(3a_0^2))$, calculate $S$ at $R = 4.0\\,a_0$.",
      solution:
        "$e^{-4} = 0.01832$; $1 + 4 + 16/3 = 10.333$; $S(4\\,a_0) = 0.01832 \\times 10.333 \\approx 0.189$.",
      answer: "$S(4\\,a_0) \\approx 0.189$.",
    },
    {
      number: "03",
      title: "Core vs. Valence Overlap",
      prompt:
        "Explain why Li $1s$ orbitals ($r \\sim 0.3\\,a_0$) remain effectively nonbonding in $\\text{Li}_2$ ($R_e = 5.05\\,a_0$), while Li $2s$ orbitals form a bond.",
      solution:
        "At $R_e = 5.05\\,a_0$, contracted $1s$ orbitals have negligible overlap ($S_{1s,1s} < 10^{-3}$), whereas diffuse $2s$ orbitals overlap substantially.",
      answer:
        "Contracted $1s$ core has negligible overlap at $R_e$; diffuse $2s$ overlaps strongly.",
    },
  ],
  takeaways: [
    "The overlap integral S_AB = ∫ φ_A* φ_B dτ ranges from −1 to +1 and measures spatial AO overlap.",
    "Effective MO formation requires nonzero symmetry overlap (S_AB ≠ 0), matched orbital energies, and suitable distance.",
    "Symmetry-mismatched pairs (e.g., s + pₓ along z) have S_AB = 0 at all distances.",
    "Overlap alone does not dictate bond strength; repulsions and antibonding electrons also matter.",
  ],
  furtherLearning: [
    {
      moduleLabel: "Module 4 · Lesson 4",
      title: "Constructive and Destructive Wave Interference",
      description: "See how S_AB enters the interference cross-term 2 Re(φ_A* φ_B) in |ψ|².",
      href: "/modules/molecular-orbital-theory/constructive-and-destructive-interference",
    },
    {
      moduleLabel: "Module 4 · Lesson 7",
      title: "Sigma and Pi Molecular Orbitals",
      description: "Explore 3D σ and π molecular orbital symmetries.",
      href: "/modules/molecular-orbital-theory/sigma-and-pi-orbitals",
    },
  ],
  references: [
    {
      source: "OpenStax · Chemistry 2e",
      title: "Section 8.4 — Molecular Orbital Theory",
      description: "Orbital overlap, symmetry, and energy matching.",
      url: "https://openstax.org/books/chemistry-2e/pages/8-4-molecular-orbital-theory",
    },
    {
      source: "MIT OpenCourseWare · 5.61",
      title: "Physical Chemistry",
      description: "Exact 1s–1s overlap integral S(R) and secular equations.",
      url: "https://ocw.mit.edu/courses/5-61-physical-chemistry-fall-2017/",
    },
  ],
  previous: {
    label: "Previous",
    title: "Lesson 2 — Valence Bond Theory Versus Molecular Orbital Theory",
    to: "/modules/molecular-orbital-theory/vb-vs-mo-theory",
  },
  next: {
    label: "Next",
    title: "Lesson 4 — Constructive and Destructive Wave Interference",
    to: "/modules/molecular-orbital-theory/constructive-and-destructive-interference",
  },
};

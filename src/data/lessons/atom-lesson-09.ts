import type { LessonData } from "./types";

export const ATOM_LESSON_09: LessonData = {
  id: "03-09",
  eyebrow: "MODULE 03 · LESSON 09",
  title: "Shapes and Orientations of Orbitals",
  introParagraphs: [
    "Why does a carbon atom form tetrahedral bonds while transition metals form octahedral and square-planar complexes? The directional geometry of chemistry is inherited directly from the **3D orientations** and **nodal planes** of $p, d,$ and $f$ orbitals.",
    "In this lesson, we examine how Cartesian orbital orientations ($p_x, p_y, p_z$ and the five $d$ orbitals) arise, why $d_{x^2-y^2}$ and $d_{z^2}$ point *along* axes while $d_{xy}, d_{xz}, d_{yz}$ point *between* axes, and why plotted orbital surfaces are probability contours rather than hard physical walls.",
  ],
  readingTime: "30–35 minutes",
  level: "Intermediate",
  prerequisite: "Lesson 8 — s, p, d and f Orbitals",
  moduleTitle: "Atomic Structure and Atomic Orbitals",
  moduleSlug: "atomic-structure",
  lessonListHref: "/modules/atomic-structure#explore-lessons",
  lessonListLabel: "Return to Module 3 Lesson List",
  objectives: [
    "Explain why s orbitals are spherically symmetric while p, d, and f orbitals are directional.",
    "Distinguish the three p orbital orientations (pₓ, pᵧ, p_z) and their nodal planes.",
    "Contrast d orbitals with lobes along axes (d_z², d_x²−y²) vs. between axes (d_xy, d_xz, d_yz).",
    "Understand why a plotted orbital boundary is an isosurface (e.g., 90% probability), not a hard physical edge.",
    "Connect orbital orientation and phase to σ and π bonding and crystal-field splitting.",
  ],
  sections: [
    {
      id: "symmetry-and-boundaries",
      number: "01",
      title: "Why Orbitals Have Shapes—and What Boundary Surfaces Really Mean",
      blocks: [
        {
          kind: "paragraph",
          text: "An orbital wavefunction $\\psi_{n,l,m_l}(r,\\theta,\\phi)$ extends smoothly all the way to $r \\to \\infty$. Because there is no sharp outer edge where the electron suddenly stops, chemists draw a **boundary surface** (isosurface of constant $|\\psi|$ or constant $|\\psi|^2$) chosen to enclose a specified fraction—commonly **90%**—of the electron's total probability.",
        },
        {
          kind: "quote",
          text: "**Key Distinction:** A plotted 90% boundary surface is a *visualization convention*, not a solid shell. Roughly 10% of the electron's probability density lies outside that surface!",
        },
      ],
    },
    {
      id: "p-and-d-orientations",
      number: "02",
      title: "Cartesian Orientations: p and d Orbitals",
      blocks: [
        {
          kind: "paragraph",
          text: "For $p$ orbitals ($l=1$), the three real orbitals **$p_x, p_y, p_z$** point along the $x, y,$ and $z$ axes respectively, each with one nodal plane perpendicular to its axis ($x=0$, $y=0$, $z=0$).",
        },
        {
          kind: "paragraph",
          text: "For $d$ orbitals ($l=2$), the five orientations split naturally into two geometric groups that are central to coordination chemistry:",
        },
        {
          kind: "list",
          ordered: false,
          items: [
            "**Between the axes ($t_{2g}$ set in octahedral complexes): $d_{xy}, d_{xz}, d_{yz}$.** Their four lobes lie at $45^\\circ$ between the coordinate axes, with nodal planes *on* the coordinate axes (e.g., $x=0$ and $y=0$ for $d_{xy}$).",
            "**Along the axes ($e_g$ set in octahedral complexes): $d_{x^2-y^2}$ and $d_{z^2}$.** $d_{x^2-y^2}$ has four lobes pointing directly along $\\pm x$ and $\\pm y$; $d_{z^2}$ has two large lobes along $\\pm z$ plus an equatorial torus in the $xy$-plane.",
          ],
        },
        {
          kind: "interactive",
          widget: "orbital-3d-viewer",
        },
      ],
    },
    {
      id: "bonding-and-crystal-field",
      number: "03",
      title: "How Orbital Orientations Drive Chemical Bonding",
      blocks: [
        {
          kind: "paragraph",
          text: "Directional orbitals govern both organic and inorganic chemistry. Head-on overlap of $p_z$ orbitals along the bond axis forms a **$\\sigma$ bond**, while side-by-side overlap of parallel $p_x$ or $p_y$ orbitals forms a **$\\pi$ bond**. In octahedral transition-metal complexes, ligands approach along $\\pm x, \\pm y, \\pm z$, repelling the axial $d_{z^2}$ and $d_{x^2-y^2}$ orbitals more strongly than the off-axis $d_{xy}, d_{xz}, d_{yz}$ orbitals—creating the crystal-field splitting $\\Delta_o$ responsible for gemstone colours!",
        },
        {
          kind: "interactive",
          widget: "zeeman-orientation",
        },
      ],
    },
  ],
  workedExamples: [
    {
      number: "01",
      title: "Classifying d-Orbital Nodal Planes",
      prompt: "Which Cartesian axis has **zero** electron density in a $d_{xy}$ orbital?",
      equation: "\\psi_{3d_{xy}} \\propto x y\\,e^{-r/(3a_0)}",
      steps: [
        { text: "Along the $z$-axis, $x = 0$ and $y = 0$, so $xy = 0$." },
        {
          text: "In fact, both the $xz$-plane ($y=0$) and $yz$-plane ($x=0$) are nodal planes intersecting along the $z$-axis.",
        },
      ],
      answer:
        "The $z$-axis (as well as the $x$- and $y$-axes themselves, since $xy=0$ on all three axes!).",
    },
    {
      number: "02",
      title: "Octahedral Ligand Repulsion",
      prompt:
        "If six negative point ligands approach a metal ion along $\\pm x, \\pm y, \\pm z$, which $3d$ orbitals rise highest in energy?",
      equation: "\\Delta_o = E(e_g) - E(t_{2g})",
      steps: [
        {
          text: "$d_{x^2-y^2}$ lobes point directly along $\\pm x, \\pm y$; $d_{z^2}$ lobes point directly along $\\pm z$.",
        },
        {
          text: "$d_{xy}, d_{xz}, d_{yz}$ point *between* the axes, avoiding head-on ligand repulsion.",
        },
      ],
      answer: "$d_{x^2-y^2}$ and $d_{z^2}$ ($e_g$ set) rise highest in energy.",
    },
    {
      number: "03",
      title: "Forming σ vs. π Overlap Along the z-Axis",
      prompt:
        "If two atoms lie on the $z$-axis, which $2p$ orbitals form a $\\sigma$ bond and which form $\\pi$ bonds?",
      equation: "\\sigma\\ (\\text{end-on } 2p_z), \\quad \\pi\\ (\\text{side-on } 2p_x, 2p_y)",
      steps: [
        { text: "$2p_z$ points along the internuclear $z$-axis → head-on **$\\sigma$ overlap**." },
        {
          text: "$2p_x$ and $2p_y$ are perpendicular to the $z$-axis → side-by-side **$\\pi$ overlap**.",
        },
      ],
      answer: "$2p_z$ forms $\\sigma$; $2p_x$ and $2p_y$ form $\\pi$.",
    },
  ],
  misconceptions: [
    {
      title: "The 90% boundary surface is an impenetrable shell outside which probability is zero.",
      explanation:
        "Wavefunctions decay exponentially and remain nonzero everywhere except on nodal surfaces; 10% of the electron probability lies outside the 90% contour.",
    },
    {
      title: "pₓ, pᵧ, and p_z have different energies in an isolated atom.",
      explanation:
        "By rotational symmetry, all three p orbitals of a given shell are strictly degenerate in an isolated atom (until ligands or external fields break symmetry).",
    },
    {
      title: "d_x²−y² has lobes between the x and y axes.",
      explanation:
        "d_x²−y² has lobes directly ON the ±x and ±y axes (where x² − y² is maximum); d_xy has lobes between the axes (at 45°).",
    },
    {
      title:
        "Adding two p orbitals together with opposite orientations gives a spherical s orbital.",
      explanation:
        "p_x, p_y, and p_z are mutually orthogonal; only summing their squared densities |pₓ|² + |pᵧ|² + |p_z|² produces a spherically symmetric total density (Unsöld's theorem).",
    },
  ],
  quiz: [
    {
      id: "q1",
      question: "Which d orbitals have lobes pointing directly ALONG the coordinate axes?",
      options: [
        { key: "A", text: "d_xy and d_xz" },
        { key: "B", text: "d_x²−y² and d_z²" },
        { key: "C", text: "d_yz and d_xy" },
        { key: "D", text: "All five d orbitals" },
      ],
      correctKey: "B",
      explanation: "d_x²−y² lies along ±x and ±y; d_z² lies along ±z (with an equatorial torus).",
    },
    {
      id: "q2",
      question: "What does a typical 90% orbital boundary surface represent?",
      options: [
        { key: "A", text: "A hard physical wall enclosing the electron" },
        { key: "B", text: "A constant-|ψ| contour enclosing 90% of the electron's probability" },
        { key: "C", text: "The path traced by the electron in 1 second" },
        { key: "D", text: "The radius where ψ = 0" },
      ],
      correctKey: "B",
      explanation: "It is a probability-contour surface enclosing 90% of ∫|ψ|² dτ.",
    },
    {
      id: "q3",
      question: "Which nodal plane belongs to the 2p_y orbital?",
      options: [
        { key: "A", text: "xy-plane (z = 0)" },
        { key: "B", text: "xz-plane (y = 0)" },
        { key: "C", text: "yz-plane (x = 0)" },
        { key: "D", text: "None" },
      ],
      correctKey: "B",
      explanation: "2p_y ∝ y, which vanishes on the plane y = 0 (the xz-plane).",
    },
    {
      id: "q4",
      question: "At what angle to the x and y axes do the lobes of 3d_xy point?",
      options: [
        { key: "A", text: "0° and 90°" },
        { key: "B", text: "45° and 135° (between the axes)" },
        { key: "C", text: "30°" },
        { key: "D", text: "60°" },
      ],
      correctKey: "B",
      explanation: "The product xy is maximized along |x| = |y|, i.e. 45° between the axes.",
    },
    {
      id: "q5",
      question: "Why do pₓ, pᵧ, and p_z have identical energies in a free atom?",
      options: [
        {
          key: "A",
          text: "Because a free atom is spherically symmetric with no preferred Cartesian direction",
        },
        { key: "B", text: "Because they have different n" },
        { key: "C", text: "Because they have zero angular momentum" },
        { key: "D", text: "Because m_s = 0" },
      ],
      correctKey: "A",
      explanation: "In an isotropic Coulomb field, all three spatial orientations are equivalent.",
    },
    {
      id: "q6",
      question: "Which statement about |pₓ|² + |pᵧ|² + |p_z|² is true (Unsöld's theorem)?",
      options: [
        { key: "A", text: "It equals zero" },
        { key: "B", text: "It is spherically symmetric (independent of θ and φ)" },
        { key: "C", text: "It points along the z-axis" },
        { key: "D", text: "It is negative" },
      ],
      correctKey: "B",
      explanation:
        "Since x² + y² + z² = r², a filled p³ or p⁶ subshell has a spherically symmetric electron density.",
    },
    {
      id: "q7",
      question:
        "If two atoms approach along the x-axis, which p orbitals overlap head-on to form a σ bond?",
      options: [
        { key: "A", text: "pₓ" },
        { key: "B", text: "pᵧ" },
        { key: "C", text: "p_z" },
        { key: "D", text: "None" },
      ],
      correctKey: "A",
      explanation: "pₓ points directly along the internuclear x-axis.",
    },
    {
      id: "q8",
      question: "How many angular nodes does any f orbital have?",
      options: [
        { key: "A", text: "1" },
        { key: "B", text: "2" },
        { key: "C", text: "3" },
        { key: "D", text: "4" },
      ],
      correctKey: "C",
      explanation: "Angular nodes = l = 3 for all f orbitals.",
    },
  ],
  practiceProblems: [
    {
      number: "01",
      title: "Unsöld's Theorem for p Orbitals",
      prompt:
        "Show algebraically that summing the angular parts of $p_x, p_y, p_z$ squared ($\\propto x^2/r^2 + y^2/r^2 + z^2/r^2$) is independent of angle.",
      solution:
        "Because $x^2 + y^2 + z^2 = r^2$, the sum $(x^2 + y^2 + z^2)/r^2 = r^2/r^2 = 1$, a constant independent of $(\\theta, \\phi)$.",
      answer: "Constant $= 1$ (spherically symmetric).",
    },
    {
      number: "02",
      title: "Identifying Nodal Planes from Formulas",
      prompt: "Identify the two nodal planes of $d_{yz} \\propto yz$.",
      solution: "$yz = 0$ whenever $y = 0$ ($xz$-plane) or $z = 0$ ($xy$-plane).",
      answer: "$y = 0$ and $z = 0$ planes.",
    },
    {
      number: "03",
      title: "Square-Planar Complex Splitting",
      prompt:
        "In a square-planar complex, four ligands lie along $\\pm x$ and $\\pm y$ (none along $\\pm z$). Which $d$ orbital experiences the strongest repulsion?",
      solution:
        "$d_{x^2-y^2}$ has all four lobes pointing directly at the four ligands along $\\pm x, \\pm y$, making it highest in energy.",
      answer: "$d_{x^2-y^2}$.",
    },
  ],
  takeaways: [
    "Orbital boundary surfaces are probability contours (often 90%), not hard walls.",
    "pₓ, pᵧ, p_z align along Cartesian axes with one perpendicular nodal plane each.",
    "d_x²−y² and d_z² point along axes; d_xy, d_xz, d_yz point at 45° between axes.",
    "Directional orbital orientations explain σ/π bonding and transition-metal crystal-field splitting.",
  ],
  furtherLearning: [
    {
      moduleLabel: "Module 3 · Lesson 10",
      title: "Electron Configuration",
      description: "See how electrons populate s, p, d, and f orbitals across the periodic table.",
      href: "/modules/atomic-structure/electron-configuration",
    },
    {
      moduleLabel: "Module 4 · Lesson 7",
      title: "Sigma and Pi Molecular Orbitals",
      description: "Apply directional p-orbital overlaps to diatomic molecules.",
      href: "/modules/molecular-orbital-theory",
    },
  ],
  references: [
    {
      source: "OpenStax · Chemistry 2e",
      title: "Section 6.3 — Orbital Shapes and Orientations",
      description: "Boundary surfaces and Cartesian orientations of s, p, d, f orbitals.",
      url: "https://openstax.org/books/chemistry-2e/pages/6-3-development-of-quantum-theory",
    },
    {
      source: "MIT OpenCourseWare · 5.111SC",
      title: "Principles of Chemical Science",
      description: "Orbital symmetry, nodal planes, and chemical bonding.",
      url: "https://ocw.mit.edu/courses/5-111sc-principles-of-chemical-science-fall-2014/",
    },
  ],
  previous: {
    label: "Previous",
    title: "Lesson 8 — s, p, d and f Orbitals",
    to: "/modules/atomic-structure/s-p-d-f-orbitals",
  },
  next: {
    label: "Next",
    title: "Lesson 10 — Electron Configuration",
    to: "/modules/atomic-structure/electron-configuration",
  },
};

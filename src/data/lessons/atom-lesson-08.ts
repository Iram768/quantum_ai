import type { LessonData } from "./types";

export const ATOM_LESSON_08: LessonData = {
  id: "03-08",
  eyebrow: "MODULE 03 · LESSON 08",
  title: "s, p, d and f Orbitals",
  introParagraphs: [
    "What does an atomic orbital actually look like, and why do chemists draw spheres, dumbbells, and four-leaf clovers? An **atomic orbital** is not a solid container or a miniature racetrack—it is a three-dimensional one-electron wavefunction $\\psi_{n,l,m_l}(r,\\theta,\\phi)$ obtained from solving the Schrödinger equation.",
    "In this chapter, we examine all four chemically important orbital families—$s, p, d,$ and $f$—unpacking their exact mathematical wavefunctions, radial and angular nodal structures, positive/negative phase signs, and probability densities $\\rho(\\mathbf{r}) = |\\psi(\\mathbf{r})|^2$.",
  ],
  readingTime: "35–40 minutes",
  level: "Intermediate",
  prerequisite: "Lessons 4–6 — Principal, Azimuthal, and Magnetic Quantum Numbers",
  moduleTitle: "Atomic Structure and Atomic Orbitals",
  moduleSlug: "atomic-structure",
  lessonListHref: "/modules/atomic-structure#explore-lessons",
  lessonListLabel: "Return to Module 3 Lesson List",
  objectives: [
    "Distinguish clearly between a classical orbit and a quantum mechanical atomic orbital.",
    "Write and interpret the node-count rules: total nodes = n − 1, angular nodes = l, radial nodes = n − l − 1.",
    "Explain the symmetry, angular nodes, and phase signs of s, p, d, and f orbitals.",
    "Distinguish wavefunction phase (ψ > 0 vs. ψ < 0) from probability density ρ(r) = |ψ(r)|² ≥ 0.",
    "Describe how orbitals of the same subshell (e.g., 1s, 2s, 3s or 2p, 3p) gain additional radial nodes as n increases.",
  ],
  sections: [
    {
      id: "orbit-vs-orbital",
      number: "01",
      title: "Orbital vs. Orbit: Wavefunctions in 3D Space",
      blocks: [
        {
          kind: "paragraph",
          text: "A Bohr **orbit** is a flat 2D circular path with a well-defined radius and momentum—which violates Heisenberg's uncertainty principle. An **atomic orbital** is a 3D standing-wave **wavefunction** $\\psi_{n,l,m_l}(r,\\theta,\\phi)$ whose squared magnitude gives the **probability density** $\\rho(\\mathbf{r}) = |\\psi(\\mathbf{r})|^2$ of locating the electron at point $\\mathbf{r}$.",
        },
        {
          kind: "equation",
          tex: "\\rho(\\mathbf{r}) = |\\psi(\\mathbf{r})|^2, \\qquad \\text{Total nodes} = n - 1 = \\underbrace{l}_{\\text{angular}} + \\underbrace{(n - l - 1)}_{\\text{radial}}",
          caption:
            "Every orbital has $l$ angular nodes (planes or cones passing through the nucleus) and $n - l - 1$ spherical radial nodes.",
        },
      ],
    },
    {
      id: "phase-vs-density",
      number: "02",
      title: "Wavefunction Phase vs. Probability Density",
      blocks: [
        {
          kind: "paragraph",
          text: "Why do textbooks colour one lobe of a $2p$ orbital blue ($+$) and the opposite lobe red/coral ($-$)? Those signs represent the **algebraic phase** of $\\psi(\\mathbf{r})$, **not** electric charge! Both lobes carry negative electron charge because $\\rho(\\mathbf{r}) = |\\psi(\\mathbf{r})|^2 \\ge 0$ is identical in both lobes. Yet phase sign is vital in chemistry: when two atoms approach, lobes of the **same sign** overlap constructively to form bonding molecular orbitals, whereas opposite-sign lobes cancel destructively.",
        },
        {
          kind: "interactive",
          widget: "orbital-3d-viewer",
        },
      ],
    },
    {
      id: "s-p-d-f-families",
      number: "03",
      title: "The Four Orbital Families: s, p, d, and f",
      blocks: [
        {
          kind: "list",
          ordered: false,
          items: [
            "**$s$ orbitals ($l = 0$, $1$ per shell):** Spherically symmetric ($Y_0^0 = 1/\\sqrt{4\\pi}$), zero angular nodes. $1s$ has $0$ radial nodes; $2s$ has $1$ spherical node at $r = 2a_0$ separating a positive inner core from a negative outer shell; $3s$ has $2$ radial nodes.",
            "**$p$ orbitals ($l = 1$, $3$ per shell):** Dumbbell-shaped with **1 angular nodal plane** passing through the nucleus ($x=0$ for $p_x$, $y=0$ for $p_y$, $z=0$ for $p_z$). Each $p$ orbital has two lobes of opposite phase. $2p$ has $0$ radial nodes; $3p$ adds $1$ spherical radial node at $r = 6a_0$.",
            "**$d$ orbitals ($l = 2$, $5$ per shell):** Have **2 angular nodes** ($d_{xy}, d_{xz}, d_{yz}, d_{x^2-y^2}$ each have two perpendicular nodal planes forming four alternating-phase cloverleaf lobes; $d_{z^2}$ has two conical nodal surfaces at $3z^2 - r^2 = 0$, producing a $z$-dumbbell and a negative equatorial torus/donut).",
            "**$f$ orbitals ($l = 3$, $7$ per shell):** Complex multi-lobed geometries with **3 angular nodes** (planar or conical), starting at $n = 4$ ($4f$), central to lanthanide/actinide magnetism and spectroscopy.",
          ],
        },
        {
          kind: "interactive",
          widget: "radial-distribution-plot",
        },
      ],
    },
  ],
  workedExamples: [
    {
      number: "01",
      title: "Complete Node Breakdown for 3p and 4d",
      prompt:
        "Determine the angular, radial, and total node counts for a $3p_z$ orbital and a $4d_{xy}$ orbital.",
      equation:
        "\\text{Angular} = l, \\quad \\text{Radial} = n - l - 1, \\quad \\text{Total} = n - 1",
      steps: [
        {
          text: "For $3p_z$ ($n=3, l=1$): angular $= 1$ ($xy$-plane $z=0$); radial $= 3 - 1 - 1 = 1$; total $= 2$.",
        },
        {
          text: "For $4d_{xy}$ ($n=4, l=2$): angular $= 2$ ($x=0$ and $y=0$ planes); radial $= 4 - 2 - 1 = 1$; total $= 3$.",
        },
      ],
      answer: "$3p_z$: 1 angular, 1 radial (2 total); $4d_{xy}$: 2 angular, 1 radial (3 total).",
    },
    {
      number: "02",
      title: "Locating the Radial Node of 2s",
      prompt:
        "Given $\\psi_{2s}(r) \\propto (2 - r/a_0)e^{-r/(2a_0)}$, find the radius of its spherical node and the sign of $\\psi_{2s}$ inside vs. outside.",
      equation: "\\psi_{2s}(r) = 0 \\implies 2 - \\dfrac{r}{a_0} = 0",
      steps: [
        { text: "Setting $2 - r/a_0 = 0$ gives $r = 2a_0$ (since $e^{-r/(2a_0)} > 0$)." },
        { text: "For $r < 2a_0$, $\\psi_{2s} > 0$; for $r > 2a_0$, $\\psi_{2s} < 0$." },
      ],
      answer: "Spherical node at $r = 2a_0$.",
    },
    {
      number: "03",
      title: "Conical Nodes of 3dz²",
      prompt:
        "Given $Y_2^0(\\theta) \\propto 3\\cos^2\\theta - 1$, find the polar angles $\\theta$ of the two conical nodal surfaces of $3d_{z^2}$.",
      equation: "3\\cos^2\\theta - 1 = 0",
      steps: [
        { text: "$\\cos\\theta = \\pm 1/\\sqrt{3} \\approx \\pm 0.5774$." },
        { text: "$\\theta = 54.7^\\circ$ (upper cone) and $\\theta = 125.3^\\circ$ (lower cone)." },
      ],
      answer: "Two cones at $\\theta = 54.7^\\circ$ and $125.3^\\circ$.",
    },
  ],
  misconceptions: [
    {
      title:
        "Positive and negative orbital lobes represent positive and negative electric charges.",
      explanation:
        "The electron is always negatively charged everywhere; + and − indicate the algebraic sign (phase) of the wavefunction ψ, while |ψ|² is non-negative in both lobes.",
    },
    {
      title:
        "The two lobes of a 2p orbital are two separate regions between which the electron hops through the nucleus.",
      explanation:
        "A single electron occupies the entire standing-wave wavefunction simultaneously; the nodal plane simply has zero probability density.",
    },
    {
      title:
        "3d_z² has a different quantum number l from the other four 3d orbitals because it has a torus instead of four lobes.",
      explanation:
        "All five 3d orbitals have n = 3, l = 2, and 2 angular nodes—3d_z² simply has two conical nodes instead of two perpendicular planes.",
    },
    {
      title: "An orbital surface diagram shows a hard container wall where the electron stops.",
      explanation:
        "Orbital boundary surfaces enclose a chosen fraction (typically 90%) of total probability; |ψ|² actually decays smoothly to infinity.",
    },
  ],
  quiz: [
    {
      id: "q1",
      question:
        "What does the colour difference (+ vs. −) on opposite lobes of a 2p orbital represent?",
      options: [
        { key: "A", text: "Positron vs. electron charge" },
        { key: "B", text: "Opposite algebraic signs (phase) of the wavefunction ψ" },
        { key: "C", text: "Spin-up vs. spin-down" },
        { key: "D", text: "Hot vs. cold regions" },
      ],
      correctKey: "B",
      explanation:
        "Lobe colours indicate the sign/phase of ψ, which governs constructive vs. destructive bonding overlap.",
    },
    {
      id: "q2",
      question: "How many angular nodes and radial nodes does a 3pz orbital have?",
      options: [
        { key: "A", text: "0 angular, 2 radial" },
        { key: "B", text: "1 angular, 1 radial" },
        { key: "C", text: "2 angular, 0 radial" },
        { key: "D", text: "1 angular, 2 radial" },
      ],
      correctKey: "B",
      explanation: "Angular = l = 1; radial = n − l − 1 = 3 − 1 − 1 = 1.",
    },
    {
      id: "q3",
      question: "Which orbital is spherically symmetric with 1 radial node?",
      options: [
        { key: "A", text: "1s" },
        { key: "B", text: "2s" },
        { key: "C", text: "2p" },
        { key: "D", text: "3s" },
      ],
      correctKey: "B",
      explanation: "2s has l = 0 (spherical) and radial nodes = 2 − 0 − 1 = 1.",
    },
    {
      id: "q4",
      question: "What are the angular nodes of the 3d_z² orbital?",
      options: [
        { key: "A", text: "Two perpendicular planes" },
        { key: "B", text: "Two conical surfaces at θ ≈ 54.7° and 125.3°" },
        { key: "C", text: "Zero angular nodes" },
        { key: "D", text: "Three planes" },
      ],
      correctKey: "B",
      explanation:
        "3cos²θ − 1 = 0 defines two cones separating the z-lobes from the equatorial donut.",
    },
    {
      id: "q5",
      question: "How many orbitals make up a complete f subshell?",
      options: [
        { key: "A", text: "3" },
        { key: "B", text: "5" },
        { key: "C", text: "7" },
        { key: "D", text: "14" },
      ],
      correctKey: "C",
      explanation: "For l = 3, 2l + 1 = 7 spatial orbitals.",
    },
    {
      id: "q6",
      question: "If ψ(r) = −0.20 a₀^(−3/2) at a point, what is the probability density ρ(r) there?",
      options: [
        { key: "A", text: "−0.20 a₀⁻³" },
        { key: "B", text: "+0.04 a₀⁻³" },
        { key: "C", text: "0" },
        { key: "D", text: "+0.20 a₀⁻³" },
      ],
      correctKey: "B",
      explanation: "ρ(r) = |ψ(r)|² = (−0.20)² = +0.04 a₀⁻³ ≥ 0.",
    },
    {
      id: "q7",
      question: "Which orbital family first appears at principal quantum number n = 4?",
      options: [
        { key: "A", text: "s" },
        { key: "B", text: "p" },
        { key: "C", text: "d" },
        { key: "D", text: "f" },
      ],
      correctKey: "D",
      explanation: "f orbitals require l = 3, which requires n ≥ 4.",
    },
    {
      id: "q8",
      question: "What is the total number of nodes in ANY 5d orbital?",
      options: [
        { key: "A", text: "2" },
        { key: "B", text: "3" },
        { key: "C", text: "4" },
        { key: "D", text: "5" },
      ],
      correctKey: "C",
      explanation: "Total nodes = n − 1 = 5 − 1 = 4 (2 angular + 2 radial).",
    },
  ],
  practiceProblems: [
    {
      number: "01",
      title: "Nodal Planes of 3d Orbitals",
      prompt: "Write the equations of the two nodal planes for $3d_{xz}$ and for $3d_{x^2-y^2}$.",
      solution:
        "$3d_{xz} \\propto xz \\implies x = 0$ ($yz$-plane) and $z = 0$ ($xy$-plane). $3d_{x^2-y^2} \\propto x^2 - y^2 = (x-y)(x+y) \\implies x = y$ and $x = -y$ planes.",
      answer: "$3d_{xz}$: $x=0, z=0$; $3d_{x^2-y^2}$: $x=y, x=-y$.",
    },
    {
      number: "02",
      title: "Radial Nodes of 3s",
      prompt:
        "Given $\\psi_{3s}(r) \\propto (27 - 18(r/a_0) + 2(r/a_0)^2)e^{-r/(3a_0)}$, solve for the two radial node radii in units of $a_0$.",
      solution:
        "Let $u = r/a_0$: $2u^2 - 18u + 27 = 0 \\implies u = \\frac{18 \\pm \\sqrt{324 - 216}}{4} = \\frac{18 \\pm \\sqrt{108}}{4} \\approx 7.10$ and $1.90$.",
      answer: "$r \\approx 1.90\\,a_0$ and $r \\approx 7.10\\,a_0$.",
    },
    {
      number: "03",
      title: "Why Phase Matters for H₂ Bonding",
      prompt:
        "Explain why overlapping two $1s$ orbitals with the same sign ($\\psi_A + \\psi_B$) builds electron density between nuclei, whereas opposite signs ($\\psi_A - \\psi_B$) create a nodal plane.",
      solution:
        "Between nuclei, $\\psi_A + \\psi_B$ interferes constructively, raising $|\\psi|^2$; $\\psi_A - \\psi_B$ passes through zero at the midpoint, creating an antibonding nodal plane.",
      answer: "Same-phase = constructive bonding; opposite-phase = destructive antibonding node.",
    },
  ],
  takeaways: [
    "Atomic orbitals are 3D standing-wave wavefunctions ψₙ,ₗ,ₘₗ, not fixed classical orbits.",
    "Total nodes = n − 1, split into l angular nodes and n − l − 1 radial nodes.",
    "Orbital colours represent wavefunction phase (+/−), whereas probability density ρ = |ψ|² is always non-negative.",
    "s (1), p (3), d (5), and f (7) orbitals form the geometric building blocks for all chemical bonding.",
  ],
  furtherLearning: [
    {
      moduleLabel: "Module 3 · Lesson 9",
      title: "Shapes and Orientations of Orbitals",
      description:
        "Examine Cartesian orientations, lobes along vs. between axes, and boundary surfaces.",
      href: "/modules/atomic-structure/orbital-shapes-orientations",
    },
    {
      moduleLabel: "Module 4 · Overview",
      title: "Molecular Orbital Theory",
      description: "Combine atomic orbitals with matching phases to form σ and π molecular bonds.",
      href: "/modules/molecular-orbital-theory",
    },
  ],
  references: [
    {
      source: "OpenStax · Chemistry 2e",
      title: "Section 6.3 — Shapes of Atomic Orbitals",
      description: "s, p, d, f orbital shapes, phases, and nodal surfaces.",
      url: "https://openstax.org/books/chemistry-2e/pages/6-3-development-of-quantum-theory",
    },
    {
      source: "MIT OpenCourseWare · 5.61",
      title: "Physical Chemistry",
      description: "Real atomic orbitals, spherical harmonics, and nodal geometry.",
      url: "https://ocw.mit.edu/courses/5-61-physical-chemistry-fall-2017/",
    },
  ],
  previous: {
    label: "Previous",
    title: "Lesson 7 — Spin Quantum Number",
    to: "/modules/atomic-structure/spin-quantum-number",
  },
  next: {
    label: "Next",
    title: "Lesson 9 — Shapes and Orientations of Orbitals",
    to: "/modules/atomic-structure/orbital-shapes-orientations",
  },
};

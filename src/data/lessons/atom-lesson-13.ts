import type { LessonData } from "./types";

export const ATOM_LESSON_13: LessonData = {
  id: "03-13",
  eyebrow: "MODULE 03 · LESSON 13",
  title: "Radial and Angular Probability Distributions",
  introParagraphs: [
    "Why is the probability density $|\\psi_{1s}(r)|^2$ of a hydrogen $1s$ electron **highest right at the nucleus ($r = 0$)**, yet the **most probable distance** from the nucleus is $r = a_0 = 0.529\\ \\text{\\AA}$? Resolving this famous apparent paradox requires understanding the difference between **probability density** and **radial probability distribution**.",
    "In this capstone lesson of Module 3, we unpack the full mathematical separation $\\psi_{nlm}(r,\\theta,\\phi) = R_{nl}(r)Y_l^m(\\theta,\\phi)$, derive the spherical volume element $d\\tau = r^2\\sin\\theta\\,dr\\,d\\theta\\,d\\phi$, explain why the $r^2$ shell-area factor appears in $P(r) = r^2|R_{nl}(r)|^2$, and compare $1s$, $2s$, and $2p$ radial distributions.",
  ],
  readingTime: "35–40 minutes",
  level: "Intermediate to Advanced",
  prerequisite: "Lesson 2 — Hydrogen Atom Model & Lesson 8 — s, p, d and f Orbitals",
  moduleTitle: "Atomic Structure and Atomic Orbitals",
  moduleSlug: "atomic-structure",
  lessonListHref: "/modules/atomic-structure#explore-lessons",
  lessonListLabel: "Return to Module 3 Lesson List",
  objectives: [
    "Write the separated 3D wavefunction ψₙₗₘ(r,θ,φ) = Rₙₗ(r) Yₗᵐ(θ,φ) and define each factor.",
    "Distinguish wavefunction ψ, 3D probability density ρ = |ψ|², radial probability distribution P(r), and angular distribution |Yₗᵐ|².",
    "Explain why the spherical volume element dτ = r² sinθ dr dθ dφ introduces the r² factor in P(r) = r²|Rₙₗ(r)|².",
    "Calculate the most probable radius r_mp and compare it with expectation value ⟨r⟩ and radial nodes.",
    "Compare 1s, 2s, and 2p radial distributions to explain orbital penetration and shielding.",
  ],
  sections: [
    {
      id: "radial-angular-separation",
      number: "01",
      title: "Separating Radial and Angular Wavefunctions",
      blocks: [
        {
          kind: "paragraph",
          text: "In spherical coordinates $(r, \\theta, \\phi)$, every hydrogenic orbital splits into a **radial wavefunction** $R_{nl}(r)$ (depending on distance $r$) and a normalized **spherical harmonic** $Y_l^m(\\theta, \\phi)$ (depending on polar angle $\\theta$ and azimuthal angle $\\phi$):",
        },
        {
          kind: "equation",
          tex: "\\psi_{nlm}(r, \\theta, \\phi) = R_{nl}(r)\\,Y_l^m(\\theta, \\phi), \\qquad \\rho(r, \\theta, \\phi) = |\\psi(r, \\theta, \\phi)|^2 = |R_{nl}(r)|^2\\,|Y_l^m(\\theta, \\phi)|^2",
          caption:
            "Because $\\int_0^\\pi \\int_0^{2\\pi} |Y_l^m(\\theta,\\phi)|^2 \\sin\\theta\\,d\\theta\\,d\\phi = 1$, integrating $\\rho$ over all angles leaves only the radial part!",
        },
        {
          kind: "notation",
          items: [
            {
              symbol: "R_{nl}(r)",
              meaning:
                "Radial wavefunction; governs radial extent and creates $n - l - 1$ radial nodes.",
            },
            {
              symbol: "Y_l^m(\\theta,\\phi)",
              meaning:
                "Angular wavefunction (spherical harmonic); creates directional lobes and $l$ angular nodes.",
            },
            {
              symbol: "\\rho(r,\\theta,\\phi)",
              meaning:
                "3D probability density (probability per unit volume, units $\\text{m}^{-3}$ or $a_0^{-3}$).",
            },
            {
              symbol: "d\\tau",
              meaning:
                "Spherical volume element: $d\\tau = r^2\\sin\\theta\\,dr\\,d\\theta\\,d\\phi$.",
            },
          ],
        },
      ],
    },
    {
      id: "why-r-squared-appears",
      number: "02",
      title: "Why P(r) Has an r² Factor: Probability Density vs. Radial Probability",
      blocks: [
        {
          kind: "paragraph",
          text: "Suppose we ask: *What is the probability $P(r)\\,dr$ of finding the electron anywhere inside a thin spherical shell of radius $r$ and thickness $dr$ (at any angle)?* In spherical coordinates, the volume element is:",
        },
        {
          kind: "equation",
          tex: "d\\tau = r^2 \\sin\\theta\\,dr\\,d\\theta\\,d\\phi",
          caption:
            "Integrating over all angles ($\\int_0^{2\\pi} d\\phi \\int_0^\\pi \\sin\\theta\\,d\\theta = 4\\pi$) gives the spherical shell volume $dV = 4\\pi r^2\\,dr$.",
        },
        {
          kind: "paragraph",
          text: "When we use normalized spherical harmonics ($\\int |Y_l^m|^2 \\sin\\theta\\,d\\theta\\,d\\phi = 1$), the radial probability distribution simplifies cleanly to:",
        },
        {
          kind: "equation",
          tex: "P(r)\\,dr = r^2 |R_{nl}(r)|^2\\,dr",
          caption:
            "Notice the competition: at $r = 0$, $r^2 = 0$ (zero shell volume!), while at large $r$, $|R_{nl}(r)|^2 \\to 0$ exponentially. Between them, $P(r)$ rises to a peak at the **most probable radius** $r_{\\text{mp}}$!",
        },
        {
          kind: "interactive",
          widget: "radial-distribution-plot",
        },
      ],
    },
    {
      id: "comparing-1s-2s-2p",
      number: "03",
      title: "Comparing 1s, 2s, and 2p: Nodes, Most Probable Radius, and ⟨r⟩",
      blocks: [
        {
          kind: "paragraph",
          text: "Look closely at the radial plots for $1s$, $2s$, and $2p$:",
        },
        {
          kind: "list",
          ordered: false,
          items: [
            "**$1s$ ($n=1, l=0$):** $R_{1s}(r) = 2 a_0^{-3/2} e^{-r/a_0}$. Zero nodes. $|R_{1s}|^2$ peaks at $r=0$, yet $P_{1s}(r) = 4 a_0^{-3} r^2 e^{-2r/a_0}$ vanishes at $r=0$ and peaks at **$r_{\\text{mp}} = a_0$**. Because $P_{1s}(r)$ has a long outer tail, the average radius is larger: **$\\langle r \\rangle = 1.5\\,a_0$**.",
            "**$2s$ ($n=2, l=0$):** Has **$1$ radial node** at $r = 2a_0$, producing a small **inner penetration hump** near $r \\approx 0.76\\,a_0$ and a main outer peak at $r_{\\text{mp}} \\approx 5.24\\,a_0$ ($\\langle r \\rangle = 6.0\\,a_0$).",
            "**$2p$ ($n=2, l=1$):** Has **$0$ radial nodes**, peaking at $r_{\\text{mp}} = 4.0\\,a_0$ ($\\langle r \\rangle = 5.0\\,a_0$). Notice that although $2p$ has a smaller average radius than $2s$, $2s$ has an inner radial lobe *closer* to the nucleus—giving $2s$ stronger nuclear penetration and lower energy in multi-electron atoms!",
          ],
        },
        {
          kind: "interactive",
          widget: "orbital-3d-viewer",
        },
      ],
    },
  ],
  workedExamples: [
    {
      number: "01",
      title: "Deriving the Most Probable Radius of 1s",
      prompt:
        "Maximize $P_{1s}(r) = \\frac{4}{a_0^3} r^2 e^{-2r/a_0}$ to prove that $r_{\\text{mp}} = a_0$.",
      equation: "\\dfrac{dP_{1s}}{dr} = 0",
      steps: [
        {
          text: "Differentiate $r^2 e^{-2r/a_0}$ by the product rule: $\\left(2r - \\frac{2r^2}{a_0}\\right)e^{-2r/a_0} = 0$.",
        },
        {
          text: "Ignore $r = 0$ (minimum) and $r \\to \\infty$: $2r(1 - r/a_0) = 0 \\implies r = a_0$.",
        },
      ],
      answer: "$r_{\\text{mp}} = a_0 = 0.529\\ \\text{\\AA}$.",
    },
    {
      number: "02",
      title: "Expectation Value ⟨r⟩ vs. Most Probable Radius",
      prompt:
        "Use the hydrogen expectation formula $\\langle r \\rangle_{nl} = \\frac{a_0}{2}[3n^2 - l(l+1)]$ to compute $\\langle r \\rangle$ for $1s$, $2s$, and $2p$.",
      equation: "\\langle r \\rangle_{nl} = \\dfrac{a_0}{2}\\left[3n^2 - l(l+1)\\right]",
      steps: [
        { text: "$1s$ ($n=1, l=0$): $\\frac{a_0}{2}[3(1) - 0] = 1.50\\,a_0$." },
        { text: "$2s$ ($n=2, l=0$): $\\frac{a_0}{2}[3(4) - 0] = 6.00\\,a_0$." },
        { text: "$2p$ ($n=2, l=1$): $\\frac{a_0}{2}[3(4) - 2] = 5.00\\,a_0$." },
      ],
      answer: "$1s$: $1.50\\,a_0$; $2s$: $6.00\\,a_0$; $2p$: $5.00\\,a_0$.",
    },
    {
      number: "03",
      title: "Why Probability Inside a Tiny Sphere Near r = 0 Is Small",
      prompt:
        "Even though $|\\psi_{1s}(0)|^2$ is maximum at $r=0$, why is the probability of finding the $1s$ electron inside $0 \\le r \\le 0.01\\,a_0$ tiny?",
      equation: "P(0 \\le r \\le R) = \\int_0^R r^2 |R_{1s}(r)|^2\\,dr",
      steps: [
        {
          text: "The volume of a sphere of radius $0.01\\,a_0$ is $\\frac{4}{3}\\pi (0.01\\,a_0)^3 \\approx 4.2 \\times 10^{-6}\\,a_0^3$.",
        },
        {
          text: "Multiplying peak density $\\frac{1}{\\pi a_0^3}$ by that tiny volume gives $P \\approx 1.3 \\times 10^{-6}$ ($0.00013\\%$).",
        },
      ],
      answer: "$P \\approx 1.3 \\times 10^{-6}$—tiny volume near $r=0$ outweighs peak density.",
    },
  ],
  misconceptions: [
    {
      title:
        "Probability density |ψ(r)|² and radial probability distribution P(r) = r²|R(r)|² are the same function.",
      explanation:
        "|ψ(r)|² is probability per unit volume (maximum at r = 0 for s orbitals), whereas P(r) multiplies by spherical shell area 4πr², forcing P(0) = 0.",
    },
    {
      title: "Because P₁ₛ(0) = 0, a 1s electron can never be found at the nucleus.",
      explanation:
        "The probability density |ψ₁ₛ(0)|² is actually highest at the nucleus (which is why s-electrons can undergo nuclear electron capture and Fermi contact coupling in NMR!). P(0) = 0 simply reflects that a sphere of radius 0 has zero volume.",
    },
    {
      title: "The most probable radius r_mp and the average radius ⟨r⟩ are always equal.",
      explanation:
        "Because P(r) is skewed with a long outer tail, ⟨r⟩ is larger than r_mp (e.g., 1.50 a₀ vs. 1.00 a₀ for 1s).",
    },
    {
      title: "2s has a smaller average radius than 2p because 2s is lower in energy.",
      explanation:
        "In fact, ⟨r⟩₂ₛ = 6.0 a₀ > ⟨r⟩₂ₚ = 5.0 a₀! 2s is lower in energy in multi-electron atoms because of its inner penetration lobe, not a smaller average radius.",
    },
  ],
  quiz: [
    {
      id: "q1",
      question:
        "How does the 3D hydrogenic wavefunction ψₙₗₘ(r,θ,φ) factorize in spherical coordinates?",
      options: [
        { key: "A", text: "Rₙₗ(r) + Yₗᵐ(θ,φ)" },
        { key: "B", text: "Rₙₗ(r) Yₗᵐ(θ,φ)" },
        { key: "C", text: "r² sinθ" },
        { key: "D", text: "Rₙₗ(r) / Yₗᵐ(θ,φ)" },
      ],
      correctKey: "B",
      explanation:
        "Separation of variables gives the product of radial Rₙₗ(r) and angular Yₗᵐ(θ,φ).",
    },
    {
      id: "q2",
      question:
        "Why does the factor r² appear in the radial probability distribution P(r) = r²|Rₙₗ(r)|²?",
      options: [
        {
          key: "A",
          text: "From the spherical volume element dτ = r² sinθ dr dθ dφ (shell surface area 4πr²)",
        },
        { key: "B", text: "Because electrons travel in circles of area πr²" },
        { key: "C", text: "Because Coulomb force scales as r²" },
        { key: "D", text: "Because n² = r²" },
      ],
      correctKey: "A",
      explanation:
        "Integrating over spherical shells of radius r introduces the geometric factor r² from dτ.",
    },
    {
      id: "q3",
      question:
        "For the hydrogen 1s orbital, where does |ψ₁ₛ(r)|² peak vs. where does P₁ₛ(r) peak?",
      options: [
        { key: "A", text: "Both peak at r = 0" },
        { key: "B", text: "|ψ₁ₛ|² peaks at r = 0; P₁ₛ(r) peaks at r = a₀" },
        { key: "C", text: "Both peak at r = 1.5 a₀" },
        { key: "D", text: "|ψ₁ₛ|² peaks at r = a₀; P₁ₛ(r) peaks at r = 0" },
      ],
      correctKey: "B",
      explanation:
        "Density is maximum at the nucleus, while shell-integrated radial probability peaks at the Bohr radius a₀.",
    },
    {
      id: "q4",
      question: "What is the expectation value ⟨r⟩ for a hydrogen 1s electron?",
      options: [
        { key: "A", text: "0" },
        { key: "B", text: "1.0 a₀" },
        { key: "C", text: "1.5 a₀" },
        { key: "D", text: "2.0 a₀" },
      ],
      correctKey: "C",
      explanation: "⟨r⟩ = (a₀/2)[3(1²) − 0] = 1.5 a₀.",
    },
    {
      id: "q5",
      question:
        "Which orbital has a small inner penetration peak close to the nucleus AND one radial node?",
      options: [
        { key: "A", text: "1s" },
        { key: "B", text: "2s" },
        { key: "C", text: "2p" },
        { key: "D", text: "3d" },
      ],
      correctKey: "B",
      explanation: "2s has 1 radial node at r = 2a₀ and an inner radial lobe near 0.76 a₀.",
    },
    {
      id: "q6",
      question: "What is the spherical coordinate volume element dτ?",
      options: [
        { key: "A", text: "dr dθ dφ" },
        { key: "B", text: "r² sinθ dr dθ dφ" },
        { key: "C", text: "r cosθ dr dθ dφ" },
        { key: "D", text: "4πr dr" },
      ],
      correctKey: "B",
      explanation: "dτ = r² sinθ dr dθ dφ in spherical polar coordinates.",
    },
    {
      id: "q7",
      question: "At a radial node of Rₙₗ(r), what equals zero?",
      options: [
        { key: "A", text: "Only r" },
        { key: "B", text: "Both Rₙₗ(r) and P(r) = r²|Rₙₗ(r)|²" },
        { key: "C", text: "Only Yₗᵐ(θ,φ)" },
        { key: "D", text: "Principal quantum number n" },
      ],
      correctKey: "B",
      explanation:
        "Wherever Rₙₗ(r) = 0, the radial probability distribution P(r) = r²|Rₙₗ(r)|² also drops to zero.",
    },
    {
      id: "q8",
      question:
        "Which part of ψₙₗₘ(r,θ,φ) creates the dumbbell and cloverleaf shapes of p and d orbitals?",
      options: [
        { key: "A", text: "The radial wavefunction Rₙₗ(r)" },
        { key: "B", text: "The angular spherical harmonic Yₗᵐ(θ,φ)" },
        { key: "C", text: "The volume element dr" },
        { key: "D", text: "The reduced mass μ" },
      ],
      correctKey: "B",
      explanation: "Directional orbital shapes and angular nodes come from |Yₗᵐ(θ,φ)|².",
    },
  ],
  practiceProblems: [
    {
      number: "01",
      title: "Most Probable Radius of 2p",
      prompt:
        "Given $P_{2p}(r) \\propto r^4 e^{-r/a_0}$, differentiate to find the most probable radius $r_{\\text{mp}}$ of a hydrogen $2p$ electron.",
      solution:
        "$\\frac{d}{dr}(r^4 e^{-r/a_0}) = (4r^3 - r^4/a_0)e^{-r/a_0} = 0 \\implies r = 4a_0$.",
      answer: "$r_{\\text{mp}} = 4a_0$.",
    },
    {
      number: "02",
      title: "Comparing 3s, 3p, and 3d Average Radii",
      prompt:
        "Use $\\langle r \\rangle_{nl} = \\frac{a_0}{2}[3n^2 - l(l+1)]$ to order $\\langle r \\rangle$ for $3s$, $3p$, and $3d$.",
      solution:
        "$3s$ ($l=0$): $13.5\\,a_0$; $3p$ ($l=1$): $12.5\\,a_0$; $3d$ ($l=2$): $10.5\\,a_0$.",
      answer: "$\\langle r \\rangle_{3d} < \\langle r \\rangle_{3p} < \\langle r \\rangle_{3s}$.",
    },
    {
      number: "03",
      title: "Why 3s Still Penetrates Better Than 3d",
      prompt:
        "If $\\langle r \\rangle_{3d} = 10.5\\,a_0$ is smaller than $\\langle r \\rangle_{3s} = 13.5\\,a_0$, why is $3s$ lower in energy than $3d$ in Potassium ($Z=19$)?",
      solution:
        "$3s$ has two inner radial probability peaks close to the nucleus (zero angular barrier, $l=0$), whereas $3d$ ($l=2$) has $r^2$ in $R_{3d}(r)$ that keeps it away from the core, so $3d$ is strongly shielded by core electrons.",
      answer: "$3s$ has inner radial penetration lobes near $r=0$; $3d$ does not.",
    },
  ],
  takeaways: [
    "ψₙₗₘ(r,θ,φ) = Rₙₗ(r)Yₗᵐ(θ,φ) separates radial distance from angular shape.",
    "The spherical volume element dτ = r² sinθ dr dθ dφ introduces r² into the radial probability distribution P(r) = r²|Rₙₗ(r)|².",
    "|ψ|², P(r), r_mp, and ⟨r⟩ answer different physical questions and generally peak at different radii.",
    "Radial penetration of inner s-lobes explains multi-electron subshell energy splitting (ns < np < nd < nf).",
  ],
  furtherLearning: [
    {
      moduleLabel: "Module 4 · Overview",
      title: "Molecular Orbital Theory",
      description:
        "Combine atomic orbitals from Module 3 to build σ, π, bonding, and antibonding molecular orbitals.",
      href: "/modules/molecular-orbital-theory",
    },
    {
      moduleLabel: "Module 3 · Lesson 8",
      title: "s, p, d and f Orbitals",
      description: "Revisit the 3D orbital shapes and nodal planes.",
      href: "/modules/atomic-structure/s-p-d-f-orbitals",
    },
  ],
  references: [
    {
      source: "OpenStax · University Physics Volume 3",
      title: "Section 8.1 — Radial Probability Distributions",
      description: "Radial wavefunctions, 4πr²|R|² plots, and Bohr radius.",
      url: "https://openstax.org/books/university-physics-volume-3/pages/8-1-the-hydrogen-atom",
    },
    {
      source: "MIT OpenCourseWare · 5.61",
      title: "Physical Chemistry",
      description: "Hydrogenic radial/angular wavefunctions, penetration, and expectation values.",
      url: "https://ocw.mit.edu/courses/5-61-physical-chemistry-fall-2017/",
    },
  ],
  previous: {
    label: "Previous",
    title: "Lesson 12 — Hund's Rule and Aufbau Principle",
    to: "/modules/atomic-structure/hunds-rule-aufbau-principle",
  },
  continueModule: {
    title: "Continue to Module 4: Molecular Orbital Theory",
    to: "/modules/$moduleId",
    params: { moduleId: "molecular-orbital-theory" },
  },
};

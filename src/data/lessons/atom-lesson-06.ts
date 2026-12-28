import type { LessonData } from "./types";

export const ATOM_LESSON_06: LessonData = {
  id: "03-06",
  eyebrow: "MODULE 03 · LESSON 06",
  title: "Magnetic Quantum Number",
  introParagraphs: [
    "Knowing a subshell ($s, p, d, f$) tells us an orbital's general shape, but not how it is **oriented in 3D space**. Why are there three $p$ orbitals ($p_x, p_y, p_z$), five $d$ orbitals, and seven $f$ orbitals?",
    "The answer lies in the **magnetic quantum number** $m_l$, which quantizes the $z$-component of orbital angular momentum (**space quantization**) and reveals itself dramatically when an atom is placed in an external magnetic field (the **Zeeman effect**).",
  ],
  readingTime: "25–30 minutes",
  level: "Intermediate",
  prerequisite: "Lesson 5 — Azimuthal Quantum Number",
  moduleTitle: "Atomic Structure and Atomic Orbitals",
  moduleSlug: "atomic-structure",
  lessonListHref: "/modules/atomic-structure#explore-lessons",
  lessonListLabel: "Return to Module 3 Lesson List",
  objectives: [
    "State the allowed values of mₗ for a given l (−l ≤ mₗ ≤ +l) and count the 2l + 1 orbitals in a subshell.",
    "Distinguish angular momentum magnitude |L| = √(l(l+1))ħ from its quantized z-component L_z = mₗħ.",
    "Explain space quantization and why L_z is always strictly smaller than |L| for l ≥ 1.",
    "Understand how an external magnetic field removes mₗ degeneracy (Zeeman effect).",
    "Connect mₗ to the spatial orientations of p, d, and f orbitals.",
  ],
  sections: [
    {
      id: "allowed-ml-and-count",
      number: "01",
      title: "Allowed Values of mₗ and Subshell Multiplicity",
      blocks: [
        {
          kind: "paragraph",
          text: "In spherical coordinates, requiring the azimuthal wavefunction $\\Phi(\\phi) = e^{i m_l \\phi}$ to be single-valued after a full $2\\pi$ rotation forces $m_l$ to be an integer. Combined with the polar boundary conditions, $m_l$ can take $2l + 1$ integer values:",
        },
        {
          kind: "equation",
          tex: "m_l \\in \\{-l, -l + 1, \\dots, 0, \\dots, +l - 1, +l\\} \\qquad (2l + 1\\ \\text{orbitals per subshell})",
          caption:
            "For $s$ ($l=0$): $1$ orbital; $p$ ($l=1$): $3$ orbitals; $d$ ($l=2$): $5$ orbitals; $f$ ($l=3$): $7$ orbitals.",
        },
      ],
    },
    {
      id: "space-quantization",
      number: "02",
      title: "Space Quantization: L_z = mₗħ",
      blocks: [
        {
          kind: "paragraph",
          text: "When we choose a reference axis (conventionally the $z$-axis, e.g. along an external magnetic field), the $z$-component of orbital angular momentum is quantized in integer multiples of $\\hbar$:",
        },
        {
          kind: "equation",
          tex: "L_z = m_l \\hbar",
          caption:
            "Because $|\\mathbf{L}| = \\sqrt{l(l+1)}\\,\\hbar > l\\hbar \\ge |L_z|$ for $l \\ge 1$, the angular momentum vector can never align completely along the $z$-axis (otherwise $L_x = L_y = 0$, violating angular-momentum uncertainty!).",
        },
        {
          kind: "interactive",
          widget: "orbital-3d-viewer",
        },
      ],
    },
    {
      id: "zeeman-effect",
      number: "03",
      title: "The Zeeman Effect: Breaking Degeneracy with a Magnetic Field",
      blocks: [
        {
          kind: "paragraph",
          text: "In empty space (no external field), all $2l + 1$ orbitals of a subshell have the exact same energy (**degenerate**). When an external magnetic field $\\mathbf{B}$ is applied along $z$, the orbital magnetic dipole moment $\\mu_z \\propto -m_l$ interacts with $B$, splitting the single energy level into $2l + 1$ closely spaced levels—the **Zeeman effect**, used to measure magnetic fields in stars and in NMR/EPR spectroscopy!",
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
      title: "Allowed mₗ Values and L_z for a d Subshell",
      prompt:
        "List all allowed $m_l$ values and corresponding $L_z$ projections for a $d$ subshell ($l = 2$).",
      equation: "L_z = m_l \\hbar, \\quad m_l = -2, -1, 0, +1, +2",
      steps: [
        { text: "There are $2(2) + 1 = 5$ allowed values of $m_l$." },
        { text: "Corresponding projections: $L_z = -2\\hbar, -\\hbar, 0, +\\hbar, +2\\hbar$." },
      ],
      answer: "$5$ orbitals with $L_z \\in \\{-2\\hbar, -\\hbar, 0, +\\hbar, +2\\hbar\\}$.",
    },
    {
      number: "02",
      title: "Comparing |L| and Maximum L_z for l = 1",
      prompt:
        "For a $2p$ electron ($l = 1$), compare the total magnitude $|\\mathbf{L}|$ with the maximum possible $L_z$.",
      equation: "|\\mathbf{L}| = \\sqrt{l(l+1)}\\,\\hbar, \\quad L_{z,\\max} = l\\hbar",
      steps: [
        {
          text: "$|\\mathbf{L}| = \\sqrt{1(2)}\\,\\hbar = \\sqrt{2}\\,\\hbar \\approx 1.414\\,\\hbar$.",
        },
        { text: "$L_{z,\\max} = +1\\hbar < 1.414\\,\\hbar$." },
      ],
      answer: "$|\\mathbf{L}| = 1.414\\,\\hbar > L_{z,\\max} = 1\\,\\hbar$.",
    },
    {
      number: "03",
      title: "Zeeman Splitting of a p Subshell",
      prompt:
        "How many distinct sublevels does a $2p$ level split into when placed in a uniform magnetic field $B$ (ignoring spin)?",
      equation: "\\text{Sublevels} = 2l + 1",
      steps: [
        { text: "For $2p$, $l = 1$, so $m_l = -1, 0, +1$." },
        { text: "Each $m_l$ shifts by $\\Delta E = m_l \\mu_B B$, yielding $3$ distinct levels." },
      ],
      answer: "$3$ levels ($m_l = -1, 0, +1$).",
    },
  ],
  misconceptions: [
    {
      title: "mₗ = 0 always means the orbital is spherical.",
      explanation:
        "Only l = 0 (s) is spherical. For l = 1, mₗ = 0 corresponds to the dumbbell-shaped p_z orbital, and for l = 2, mₗ = 0 corresponds to d_z².",
    },
    {
      title: "pₓ and pᵧ correspond individually to mₗ = +1 and mₗ = −1.",
      explanation:
        "Complex spherical harmonics Y₁^(±1) have definite L_z = ±ℏ; real Cartesian orbitals pₓ and pᵧ are linear combinations (sum and difference) of mₗ = +1 and mₗ = −1.",
    },
    {
      title: "An electron's angular momentum vector can point straight along the z-axis.",
      explanation:
        "Because √(l(l+1)) > l for l ≥ 1, |L| > L_z, so L always tilts at a minimum angle away from the z-axis.",
    },
    {
      title: "mₗ represents a physical orbit tilting like a classical gyroscope.",
      explanation:
        "Space quantization reflects discrete eigenvalues of the angular momentum operator L̂_z on 3D wavefunctions, not classical spinning rings.",
    },
  ],
  quiz: [
    {
      id: "q1",
      question: "How many orbitals exist in a subshell with azimuthal quantum number l = 2?",
      options: [
        { key: "A", text: "2" },
        { key: "B", text: "3" },
        { key: "C", text: "5" },
        { key: "D", text: "7" },
      ],
      correctKey: "C",
      explanation: "2l + 1 = 2(2) + 1 = 5 orbitals.",
    },
    {
      id: "q2",
      question: "What is L_z for an electron with mₗ = −2?",
      options: [
        { key: "A", text: "−2ℏ" },
        { key: "B", text: "+2ℏ" },
        { key: "C", text: "√6 ℏ" },
        { key: "D", text: "0" },
      ],
      correctKey: "A",
      explanation: "L_z = mₗℏ = −2ℏ.",
    },
    {
      id: "q3",
      question: "Which set lists ALL allowed mₗ values for an f subshell (l = 3)?",
      options: [
        { key: "A", text: "0, 1, 2, 3" },
        { key: "B", text: "−3, −2, −1, 0, +1, +2, +3" },
        { key: "C", text: "−2, −1, 0, +1, +2" },
        { key: "D", text: "−1/2, +1/2" },
      ],
      correctKey: "B",
      explanation: "mₗ runs in integer steps from −l to +l (−3 to +3).",
    },
    {
      id: "q4",
      question: "What does the Zeeman effect demonstrate?",
      options: [
        { key: "A", text: "Atomic nuclei contain neutrons" },
        { key: "B", text: "An external magnetic field splits degenerate mₗ energy levels" },
        { key: "C", text: "Electrons have zero mass" },
        { key: "D", text: "s orbitals have nodal planes" },
      ],
      correctKey: "B",
      explanation: "External magnetic fields lift the degeneracy between different mₗ states.",
    },
    {
      id: "q5",
      question: "Why is |L| always larger than the maximum possible L_z for l ≥ 1?",
      options: [
        { key: "A", text: "Because √(l(l+1)) > l, reflecting quantum uncertainty in Lₓ and Lᵧ" },
        { key: "B", text: "Because L_z is always zero" },
        { key: "C", text: "Because ℏ is negative" },
        { key: "D", text: "Because electrons have no angular momentum" },
      ],
      correctKey: "A",
      explanation:
        "L̂ₓ, L̂ᵧ, and L̂_z do not commute, so Lₓ and Lᵧ cannot simultaneously be zero when L_z = lℏ.",
    },
    {
      id: "q6",
      question:
        "In real-valued Cartesian orbital notation, which orbital corresponds to l = 1, mₗ = 0?",
      options: [
        { key: "A", text: "pₓ" },
        { key: "B", text: "pᵧ" },
        { key: "C", text: "p_z" },
        { key: "D", text: "s" },
      ],
      correctKey: "C",
      explanation: "Y₁⁰(θ,φ) ∝ cosθ = z/r, which is the p_z orbital aligned along the z-axis.",
    },
    {
      id: "q7",
      question: "What is the value of mₗ for any s orbital?",
      options: [
        { key: "A", text: "0 only" },
        { key: "B", text: "−1, 0, +1" },
        { key: "C", text: "+1/2 or −1/2" },
        { key: "D", text: "1" },
      ],
      correctKey: "A",
      explanation: "For l = 0, the only integer in [−0, +0] is mₗ = 0.",
    },
    {
      id: "q8",
      question: "How many spatial orientations exist for an orbital with l = 4 (g subshell)?",
      options: [
        { key: "A", text: "5" },
        { key: "B", text: "7" },
        { key: "C", text: "9" },
        { key: "D", text: "18" },
      ],
      correctKey: "C",
      explanation: "2l + 1 = 2(4) + 1 = 9 orientations.",
    },
  ],
  practiceProblems: [
    {
      number: "01",
      title: "Minimum Tilt Angle of Orbital Angular Momentum",
      prompt:
        "For $l = 2$, $L_{z,\\max} = 2\\hbar$ and $|\\mathbf{L}| = \\sqrt{6}\\,\\hbar$. Find the minimum angle $\\theta_{\\min} = \\arccos(L_{z,\\max}/|\\mathbf{L}|)$ between $\\mathbf{L}$ and the $z$-axis.",
      solution:
        "$\\cos\\theta_{\\min} = 2 / \\sqrt{6} \\approx 0.8165 \\implies \\theta_{\\min} \\approx 35.3^\\circ$.",
      answer: "$35.3^\\circ$ (never $0^\\circ$).",
    },
    {
      number: "02",
      title: "Real d Orbitals vs. Complex mₗ",
      prompt:
        "Which real $3d$ orbital has $m_l = 0$, and which pairs of $m_l$ combine to form the remaining four?",
      solution:
        "$3d_{z^2}$ corresponds directly to $m_l = 0$; $3d_{xz}, 3d_{yz}$ are real combinations of $m_l = \\pm 1$; $3d_{x^2-y^2}, 3d_{xy}$ are real combinations of $m_l = \\pm 2$.",
      answer: "$d_{z^2}$ ($0$); $d_{xz}, d_{yz}$ ($\\pm 1$); $d_{x^2-y^2}, d_{xy}$ ($\\pm 2$).",
    },
    {
      number: "03",
      title: "Counting Zeeman Lines",
      prompt:
        "If a $3d$ level splits in a magnetic field (ignoring spin), how many distinct energies result?",
      solution: "For $l = 2$, $m_l \\in \\{-2, -1, 0, +1, +2\\}$ gives $5$ evenly spaced energies.",
      answer: "$5$ levels.",
    },
  ],
  takeaways: [
    "Magnetic quantum number mₗ runs from −l to +l in integer steps, giving 2l + 1 orbitals per subshell.",
    "The z-component of orbital angular momentum is quantized as L_z = mₗℏ.",
    "Because |L| = √(l(l+1))ℏ > lℏ for l ≥ 1, angular momentum never aligns purely along z (space quantization).",
    "An external magnetic field splits degenerate mₗ levels (the Zeeman effect).",
  ],
  furtherLearning: [
    {
      moduleLabel: "Module 3 · Lesson 7",
      title: "Spin Quantum Number",
      description: "Meet the fourth quantum number mₛ = ±1/2 and the Stern–Gerlach experiment.",
      href: "/modules/atomic-structure/spin-quantum-number",
    },
    {
      moduleLabel: "Module 3 · Lesson 9",
      title: "Shapes and Orientations of Orbitals",
      description: "Explore how mₗ shapes pₓ, pᵧ, p_z and the five d orbitals.",
      href: "/modules/atomic-structure/orbital-shapes-orientations",
    },
  ],
  references: [
    {
      source: "OpenStax · University Physics Volume 3",
      title: "Section 8.2 — Space Quantization & Zeeman Effect",
      description: "Quantized angular momentum projections and magnetic field splitting.",
      url: "https://openstax.org/books/university-physics-volume-3/pages/8-2-orbital-magnetic-dipole-moment-of-the-electron",
    },
    {
      source: "MIT OpenCourseWare · 5.61",
      title: "Physical Chemistry",
      description: "Spherical harmonics, L_z eigenvalues, and real orbital combinations.",
      url: "https://ocw.mit.edu/courses/5-61-physical-chemistry-fall-2017/",
    },
  ],
  previous: {
    label: "Previous",
    title: "Lesson 5 — Azimuthal Quantum Number",
    to: "/modules/atomic-structure/azimuthal-quantum-number",
  },
  next: {
    label: "Next",
    title: "Lesson 7 — Spin Quantum Number",
    to: "/modules/atomic-structure/spin-quantum-number",
  },
};

import type { LessonData } from "./types";

export const ATOM_LESSON_01: LessonData = {
  id: "03-01",
  eyebrow: "MODULE 03 · LESSON 01",
  title: "Structure of Atoms",
  introParagraphs: [
    "Every substance you can see, breathe, or synthesize in a laboratory is built from atoms. Yet an atom is not a tiny solid marble: nearly all of its mass is packed into a positively charged nucleus roughly ten thousand times smaller than the atom itself, surrounded by a diffuse quantum-mechanical cloud of electrons.",
    "In this opening lesson of Module 3, we trace how experiments transformed our picture of the atom—from Dalton's indivisible spheres to Rutherford's nucleus, Bohr's quantized rings, and finally the quantum mechanical orbital model—while establishing the exact nuclear and electronic accounting (atomic number, mass number, isotopes, and ions) used throughout chemistry.",
  ],
  readingTime: "30–35 minutes",
  level: "Beginner to Intermediate",
  prerequisite: "Module 2 — Introduction to Quantum Mechanics",
  moduleTitle: "Atomic Structure and Atomic Orbitals",
  moduleSlug: "atomic-structure",
  lessonListHref: "/modules/atomic-structure#explore-lessons",
  lessonListLabel: "Return to Module 3 Lesson List",
  objectives: [
    "Describe the subatomic composition of an atom: protons, neutrons, and electrons, with their charges and masses.",
    "Define atomic number (Z), mass number (A), isotopes, and ions, and write standard nuclide notation.",
    "Trace the historical progression from Dalton, Thomson, and Rutherford to Bohr and Schrödinger.",
    "Explain why classical electrodynamics predicts nuclear collapse and how quantum mechanics resolves atomic stability.",
    "Contrast Bohr's circular-orbit schematic with the quantum mechanical probability-cloud description.",
  ],
  sections: [
    {
      id: "subatomic-particles",
      number: "01",
      title: "What Is an Atom? Nucleus and Electrons",
      blocks: [
        {
          kind: "paragraph",
          text: "An **atom** is the smallest unit of a chemical element that retains the element's chemical identity. It consists of two sharply different regions: a tiny, dense central **nucleus** (radius $\\sim 10^{-15}\\ \\text{m}$) containing positively charged **protons** and electrically neutral **neutrons**, and a much larger surrounding region (radius $\\sim 10^{-10}\\ \\text{m}$) occupied by negatively charged **electrons**.",
        },
        {
          kind: "notation",
          items: [
            {
              symbol: "p^+\\ (\\text{Proton})",
              meaning:
                "Charge $+e = +1.602 \\times 10^{-19}\\ \\text{C}$, mass $m_p \\approx 1.6726 \\times 10^{-27}\\ \\text{kg}$ ($\\approx 1836\\,m_e$). Defines the element.",
            },
            {
              symbol: "n^0\\ (\\text{Neutron})",
              meaning:
                "Charge $0\\ \\text{C}$, mass $m_n \\approx 1.6749 \\times 10^{-27}\\ \\text{kg}$. Stabilizes the nucleus against proton–proton repulsion.",
            },
            {
              symbol: "e^-\\ (\\text{Electron})",
              meaning:
                "Charge $-e = -1.602 \\times 10^{-19}\\ \\text{C}$, mass $m_e \\approx 9.109 \\times 10^{-31}\\ \\text{kg}$. Governs chemical bonding and spectra.",
            },
          ],
        },
      ],
    },
    {
      id: "atomic-accounting",
      number: "02",
      title: "Atomic Number, Mass Number, Isotopes, and Ions",
      blocks: [
        {
          kind: "paragraph",
          text: "Every nuclide is uniquely specified by two integers: the **atomic number** $Z$ (number of protons) and the **mass number** $A$ (total number of protons and neutrons, $A = Z + N$). Changing $Z$ changes the element itself; changing $N$ produces **isotopes** of the same element; changing the electron count produces **ions**.",
        },
        {
          kind: "equation",
          tex: "{}^{A}_{Z}\\text{X}^{q}, \\qquad A = Z + N, \\qquad q = Z - n_{e^-}",
          caption:
            "Standard nuclide notation: $Z$ = protons, $N$ = neutrons, $A$ = nucleons, and net charge $q$ (in units of $e$).",
        },
        {
          kind: "interactive",
          widget: "atom-builder",
        },
      ],
    },
    {
      id: "historical-models",
      number: "03",
      title: "From Dalton to Schrödinger: How Atomic Models Evolved",
      blocks: [
        {
          kind: "paragraph",
          text: "Our understanding of atomic structure emerged through a series of crucial experiments—cathode-ray deflection (Thomson), gold-foil alpha scattering (Rutherford), atomic line spectra (Bohr), and matter-wave mechanics (Schrödinger and Heisenberg).",
        },
        {
          kind: "interactive",
          widget: "atomic-timeline",
        },
      ],
    },
    {
      id: "classical-failure-and-qm",
      number: "04",
      title: "Why Classical Atoms Collapse—and How Quantum Mechanics Saves Them",
      blocks: [
        {
          kind: "paragraph",
          text: "In Rutherford's classical nuclear model, an electron orbiting a proton undergoes continuous centripetal acceleration. According to Maxwell's classical electromagnetism, any accelerating charge radiates electromagnetic waves, loses energy continuously, and would spiral into the nucleus in roughly $10^{-11}\\ \\text{s}$!",
        },
        {
          kind: "paragraph",
          text: "Quantum mechanics resolves this catastrophe in two ways you met in Module 2: (1) confinement to an atomic volume raises kinetic energy via the **Heisenberg uncertainty principle** ($\\Delta x\\,\\Delta p \\ge \\hbar/2$), preventing collapse to a point; and (2) electrons occupy **stationary eigenstates** of the Schrödinger equation whose probability density $|\\psi(\\mathbf{r})|^2$ is constant in time and does not radiate.",
        },
        {
          kind: "quote",
          text: "**Important:** Atomic orbital diagrams show **probability density clouds** $|\\psi(\\mathbf{r})|^2$, never literal circular tracks or planetary paths.",
        },
      ],
    },
  ],
  workedExamples: [
    {
      number: "01",
      title: "Counting Subatomic Particles in an Ion",
      prompt:
        "Determine the numbers of protons, neutrons, and electrons in ${}^{56}_{26}\\text{Fe}^{3+}$.",
      equation: "Z = 26, \\quad A = Z + N = 56, \\quad q = Z - n_{e^-}",
      steps: [
        { text: "Atomic number $Z = 26$, so there are $26$ protons." },
        { text: "Neutrons: $N = A - Z = 56 - 26 = 30$ neutrons." },
        {
          text: "Charge $+3$ means $3$ fewer electrons than protons: $n_{e^-} = 26 - 3 = 23$ electrons.",
        },
      ],
      answer: "$26$ protons, $30$ neutrons, $23$ electrons.",
    },
    {
      number: "02",
      title: "Comparing Isotopes of Carbon",
      prompt:
        "Compare ${}^{12}_{6}\\text{C}$ and ${}^{14}_{6}\\text{C}$ in terms of nuclear composition and chemical reactivity.",
      equation: "N = A - Z",
      steps: [
        {
          text: "Both have $Z = 6$ protons and $6$ electrons (when neutral), so both are Carbon with nearly identical chemical bonding.",
        },
        {
          text: "${}^{12}\\text{C}$ has $12 - 6 = 6$ neutrons (stable); ${}^{14}\\text{C}$ has $14 - 6 = 8$ neutrons (radioactive, used in radiocarbon dating).",
        },
      ],
      answer: "Same $Z=6$ and electron count; different neutron counts ($6$ vs. $8$).",
    },
    {
      number: "03",
      title: "Nuclear vs. Atomic Volume Ratio",
      prompt:
        "If an atom has radius $r_{\\text{atom}} \\approx 1.0 \\times 10^{-10}\\ \\text{m}$ and its nucleus has radius $r_{\\text{nuc}} \\approx 2.0 \\times 10^{-15}\\ \\text{m}$, estimate what fraction of the atom's volume is occupied by the nucleus.",
      equation:
        "\\dfrac{V_{\\text{nuc}}}{V_{\\text{atom}}} = \\left(\\dfrac{r_{\\text{nuc}}}{r_{\\text{atom}}}\\right)^3",
      steps: [
        {
          text: "Radius ratio: $r_{\\text{nuc}} / r_{\\text{atom}} = (2.0 \\times 10^{-15}) / (1.0 \\times 10^{-10}) = 2.0 \\times 10^{-5}$.",
        },
        { text: "Cube the ratio: $(2.0 \\times 10^{-5})^3 = 8.0 \\times 10^{-15}$." },
      ],
      answer:
        "Only $\\sim 8 \\times 10^{-15}$ of the atom's volume—an atom is overwhelmingly diffuse electron probability cloud.",
    },
  ],
  misconceptions: [
    {
      title: "Electrons orbit the nucleus in neat circular rings like planets around the Sun.",
      explanation:
        "Bohr rings are a helpful schematic for counting energy shells, but real electrons are described by 3D quantum wavefunctions ψ(r,θ,φ) with no definite trajectory.",
    },
    {
      title: "Isotopes of an element have completely different chemical reactions.",
      explanation:
        "Chemistry is governed primarily by electron configuration and nuclear charge Z, which are identical across isotopes (aside from tiny kinetic isotope effects from mass differences).",
    },
    {
      title: "Cations (+ charge) are formed by gaining protons.",
      explanation:
        "Changing proton count changes the element (nuclear reaction). Chemical cations form by losing negatively charged electrons.",
    },
    {
      title: "The nucleus takes up most of the space in an atom because it has 99.9% of the mass.",
      explanation:
        "Despite holding >99.9% of the mass, the nucleus occupies roughly 10⁻¹⁴ to 10⁻¹⁵ of the atomic volume.",
    },
  ],
  quiz: [
    {
      id: "q1",
      question:
        "Which subatomic particle uniquely determines the chemical identity (element) of an atom?",
      options: [
        { key: "A", text: "Neutron" },
        { key: "B", text: "Proton (atomic number Z)" },
        { key: "C", text: "Valence electron" },
        { key: "D", text: "Positron" },
      ],
      correctKey: "B",
      explanation: "The atomic number Z (number of protons) defines the element.",
    },
    {
      id: "q2",
      question: "How many neutrons are in ³⁷₁₇Cl⁻?",
      options: [
        { key: "A", text: "17" },
        { key: "B", text: "18" },
        { key: "C", text: "20" },
        { key: "D", text: "37" },
      ],
      correctKey: "C",
      explanation:
        "N = A − Z = 37 − 17 = 20 neutrons (the −1 charge only adds one electron, making 18 electrons).",
    },
    {
      id: "q3",
      question:
        "Which experiment proved that an atom's positive charge and mass are concentrated in a tiny central nucleus?",
      options: [
        { key: "A", text: "Thomson cathode-ray experiment" },
        { key: "B", text: "Rutherford gold-foil alpha-scattering experiment" },
        { key: "C", text: "Millikan oil-drop experiment" },
        { key: "D", text: "Davisson–Germer experiment" },
      ],
      correctKey: "B",
      explanation:
        "Large-angle deflections of alpha particles showed a dense, positively charged nucleus.",
    },
    {
      id: "q4",
      question: "Why would a classical Rutherford atom be unstable?",
      options: [
        { key: "A", text: "Neutrons repel protons" },
        {
          key: "B",
          text: "An accelerating classical electron continuously radiates electromagnetic energy and spirals into the nucleus",
        },
        { key: "C", text: "Protons decay in 10⁻¹¹ s" },
        { key: "D", text: "Gravity pulls electrons out of the atom" },
      ],
      correctKey: "B",
      explanation:
        "Classical electrodynamics predicts rapid radiative collapse of orbiting charges.",
    },
    {
      id: "q5",
      question: "What do isotopes of the same element always share?",
      options: [
        { key: "A", text: "Same mass number A" },
        { key: "B", text: "Same neutron number N" },
        { key: "C", text: "Same atomic number Z (proton count)" },
        { key: "D", text: "Same nuclear stability" },
      ],
      correctKey: "C",
      explanation: "Isotopes have identical Z (protons) and different N (neutrons).",
    },
    {
      id: "q6",
      question: "In the quantum mechanical model, how is an electron in an atom described?",
      options: [
        {
          key: "A",
          text: "By a 3D wavefunction ψ whose squared modulus |ψ|² gives probability density",
        },
        { key: "B", text: "As a stationary dot sitting on the nucleus" },
        { key: "C", text: "As a planet on a fixed elliptical track" },
        { key: "D", text: "As pure positive charge" },
      ],
      correctKey: "A",
      explanation:
        "Electrons occupy stationary wavefunctions (orbitals) characterized by probability density |ψ|².",
    },
    {
      id: "q7",
      question: "A neutral atom loses 2 electrons. What species is formed?",
      options: [
        { key: "A", text: "An isotope with A − 2" },
        { key: "B", text: "A 2+ cation" },
        { key: "C", text: "A 2− anion" },
        { key: "D", text: "A different element with Z − 2" },
      ],
      correctKey: "B",
      explanation: "Losing two negative electrons leaves an excess positive charge of +2.",
    },
    {
      id: "q8",
      question: "What is the key limitation of Bohr's 1913 atomic model?",
      options: [
        { key: "A", text: "It could not predict hydrogen's spectrum" },
        {
          key: "B",
          text: "It assumed fixed circular trajectories and failed for multi-electron atoms",
        },
        { key: "C", text: "It omitted the nucleus" },
        { key: "D", text: "It used 3D spherical harmonics" },
      ],
      correctKey: "B",
      explanation:
        "Bohr's model worked for one-electron ions but failed for He and molecules, and violated uncertainty by assigning fixed circular orbits.",
    },
  ],
  practiceProblems: [
    {
      number: "01",
      title: "Nuclide Identification",
      prompt:
        "An ion has $16$ protons, $18$ neutrons, and $18$ electrons. Write its complete nuclide symbol ${}^A_Z\\text{X}^q$.",
      solution:
        "With $Z = 16$, the element is Sulfur ($\\text{S}$). Mass number $A = 16 + 18 = 34$. Charge $q = 16 - 18 = -2$.",
      answer: "${}^{34}_{16}\\text{S}^{2-}$",
    },
    {
      number: "02",
      title: "Comparing Nuclear and Electronic Mass",
      prompt:
        "What percentage of a ${}^{12}_{6}\\text{C}$ atom's mass resides in its $6$ electrons? ($m_p \\approx m_n \\approx 1836\\,m_e$)",
      solution:
        "Nucleus has $12$ nucleons $\\approx 12 \\times 1836 = 22{,}032\\,m_e$. Electrons contribute $6\\,m_e$. Fraction $= 6 / (22{,}032 + 6) \\approx 2.72 \\times 10^{-4} = 0.027\\%$.",
      answer: "Roughly $0.027\\%$ (over $99.97\\%$ of the mass is in the nucleus).",
    },
    {
      number: "03",
      title: "Evaluating Models",
      prompt:
        "Explain in 2–3 sentences why Rutherford's model needed Bohr's quantization, and why Bohr's model in turn needed Schrödinger's wave mechanics.",
      solution:
        "Rutherford's classical nuclear model predicted radiative collapse in $10^{-11}\\ \\text{s}$ and continuous spectra. Bohr stabilized hydrogen by quantizing angular momentum, but fixed circular paths violated $\\Delta x\\,\\Delta p \\ge \\hbar/2$ and failed for multi-electron atoms; Schrödinger's 3D wavefunctions resolved both.",
      answer:
        "Classical collapse → Bohr quantization → 3D quantum wavefunctions for multi-electron chemistry.",
    },
  ],
  takeaways: [
    "Atoms consist of a tiny, massive nucleus (protons Z + neutrons N) surrounded by a diffuse electron probability cloud.",
    "Mass number A = Z + N; isotopes differ in N, while ions differ in electron count.",
    "Classical nuclear atoms would collapse via radiation; quantum mechanics stabilizes atoms via uncertainty kinetic energy and stationary eigenstates.",
    "Atomic orbitals represent probability amplitudes ψ(r) and probability densities |ψ(r)|², not classical planetary tracks.",
  ],
  furtherLearning: [
    {
      moduleLabel: "Module 3 · Lesson 2",
      title: "Hydrogen Atom and Its Quantum Mechanical Model",
      description:
        "Solve the quantum mechanical model of the hydrogen atom from the Coulomb Hamiltonian.",
      href: "/modules/atomic-structure/hydrogen-atom-quantum-model",
    },
    {
      moduleLabel: "Module 3 · Lesson 8",
      title: "s, p, d and f Orbitals",
      description:
        "Explore the 3D shapes and nodal surfaces that emerge from atomic wavefunctions.",
      href: "/modules/atomic-structure/s-p-d-f-orbitals",
    },
  ],
  references: [
    {
      source: "OpenStax · Chemistry 2e",
      title: "Chapter 2 & Chapter 6 — Atoms and Electronic Structure",
      description:
        "Subatomic particles, isotopes, and the transition from Bohr to quantum orbitals.",
      url: "https://openstax.org/books/chemistry-2e/pages/6-3-development-of-quantum-theory",
    },
    {
      source: "MIT OpenCourseWare · 5.111SC",
      title: "Principles of Chemical Science",
      description: "Discovery of the electron, nucleus, and quantum mechanical atomic structure.",
      url: "https://ocw.mit.edu/courses/5-111sc-principles-of-chemical-science-fall-2014/",
    },
  ],
  next: {
    label: "Next",
    title: "Lesson 2 — Hydrogen Atom and Its Quantum Mechanical Model",
    to: "/modules/atomic-structure/hydrogen-atom-quantum-model",
  },
};

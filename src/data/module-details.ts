export type ModuleLessonDetail = {
  /** Two-digit lesson number, e.g. "01". */
  number: string;
  /** Exact lesson title. */
  title: string;
  /** Clear one-sentence lesson description. */
  description: string;
  /** Short topic badge label. */
  topic: string;
  /** Unique planned URL path for this lesson. */
  plannedRoute?: string;
  /** Optional route when the lesson page already exists. */
  href?: string;
};

export type ModuleVisualTopic = {
  title: string;
  description: string;
};

export type ModuleDetail = {
  slug: string;
  id: string;
  number: number;
  eyebrow: string;
  title: string;
  /** Paragraphs for the module introduction. */
  introParagraphs: string[];
  lessonCount: number;
  duration: string;
  level: string;
  prerequisite: string;
  /** Numbered list of learning objectives shown as cards. */
  objectives: string[];
  /** Complete ordered list of lessons with descriptions and topic labels. */
  lessons: ModuleLessonDetail[];
  /** Short callout note (Module 1) or connection to previous/next modules (Modules 2–8). */
  learningNoteTitle: string;
  learningNoteEyebrow?: string;
  learningNoteBody: string;
  /** Optional "What Comes Next?" callout at the bottom of the module overview. */
  nextModuleCallout?: {
    title: string;
    body: string;
    buttonLabel?: string;
  };
  /** Flag to show the Module 1 interactive mathematics lab. */
  visualLab?: "foundations";
  /** Visual learning topics shown alongside the featured figure for Modules 2–8. */
  visualTopics?: ModuleVisualTopic[];
};

/**
 * Structured content for all eight detailed module pages.
 * All modules share the same ModuleDetailTemplate layout.
 */
export const MODULE_DETAILS: Record<string, ModuleDetail> = {
  "mathematical-foundations": {
    slug: "mathematical-foundations",
    id: "01",
    number: 1,
    eyebrow: "MODULE 01",
    title: "Mathematical and Physical Foundations",
    introParagraphs: [
      "Before entering the quantum world, we need to understand the mathematical and physical language used to describe it.",
      "In this module, you will build the foundations needed to understand wavefunctions, quantum operators, probability distributions, and molecular energy. You will explore mathematical functions, calculus, vectors, matrices, eigenvalues, and the basic ideas of classical mechanics and waves.",
      "These concepts will appear repeatedly throughout your study of quantum chemistry.",
    ],
    lessonCount: 10,
    duration: "2–3 weeks",
    level: "Beginner",
    prerequisite: "Basic high-school mathematics",
    objectives: [
      "Understand mathematical functions and how they describe relationships.",
      "Apply differentiation and integration to physical problems.",
      "Understand partial derivatives and their role in multivariable systems.",
      "Work with vectors, scalars, and matrices.",
      "Understand eigenvalues and eigenvectors.",
      "Interpret basic probability distributions.",
      "Recognize and work with simple differential equations.",
      "Understand energy, motion, and wave properties.",
    ],
    lessons: [
      {
        number: "01",
        title: "What Is a Function? Understanding Mathematical Relationships",
        description:
          "Learn how functions connect input and output values and how mathematical relationships can be represented using equations and graphs.",
        topic: "Mathematical Foundations",
        plannedRoute: "/modules/mathematical-foundations/functions",
        href: "/modules/mathematical-foundations/functions",
      },
      {
        number: "02",
        title: "Differentiation and Integration",
        description:
          "Understand how differentiation describes change and how integration describes accumulation.",
        topic: "Calculus",
        plannedRoute: "/modules/mathematical-foundations/differentiation-integration",
        href: "/modules/mathematical-foundations/differentiation-integration",
      },
      {
        number: "03",
        title: "Partial Derivatives",
        description:
          "Learn how to study changes in functions that depend on more than one variable.",
        topic: "Multivariable Calculus",
        plannedRoute: "/modules/mathematical-foundations/partial-derivatives",
        href: "/modules/mathematical-foundations/partial-derivatives",
      },
      {
        number: "04",
        title: "Vectors and Scalars",
        description:
          "Explore quantities with magnitude and direction and understand their importance in describing physical systems.",
        topic: "Linear Algebra",
        plannedRoute: "/modules/mathematical-foundations/vectors-scalars",
        href: "/modules/mathematical-foundations/vectors-scalars",
      },
      {
        number: "05",
        title: "Matrices and Matrix Operations",
        description:
          "Learn how matrices organize mathematical information and how basic matrix operations work.",
        topic: "Linear Algebra",
        plannedRoute: "/modules/mathematical-foundations/matrices",
        href: "/modules/mathematical-foundations/matrices",
      },
      {
        number: "06",
        title: "Eigenvalues and Eigenvectors",
        description:
          "Understand the mathematical relationship between matrices, eigenvalues, and eigenvectors.",
        topic: "Linear Algebra",
        plannedRoute: "/modules/mathematical-foundations/eigenvalues-eigenvectors",
        href: "/modules/mathematical-foundations/eigenvalues-eigenvectors",
      },
      {
        number: "07",
        title: "Probability and Probability Distributions",
        description:
          "Explore probability, probability density, and how distributions describe uncertain outcomes.",
        topic: "Probability",
        plannedRoute: "/modules/mathematical-foundations/probability",
        href: "/modules/mathematical-foundations/probability",
      },
      {
        number: "08",
        title: "Basic Differential Equations",
        description:
          "Understand equations involving derivatives and how they describe changing physical systems.",
        topic: "Differential Equations",
        plannedRoute: "/modules/mathematical-foundations/differential-equations",
        href: "/modules/mathematical-foundations/differential-equations",
      },
      {
        number: "09",
        title: "Classical Mechanics and Energy",
        description:
          "Learn the basic ideas of motion, forces, kinetic energy, and potential energy.",
        topic: "Classical Physics",
        plannedRoute: "/modules/mathematical-foundations/classical-mechanics-energy",
        href: "/modules/mathematical-foundations/classical-mechanics-energy",
      },
      {
        number: "10",
        title: "Waves, Frequency, Wavelength and Amplitude",
        description:
          "Understand wave behaviour and the properties that describe oscillations and wave motion.",
        topic: "Wave Physics",
        plannedRoute: "/modules/mathematical-foundations/waves-frequency-wavelength-amplitude",
        href: "/modules/mathematical-foundations/waves-frequency-wavelength-amplitude",
      },
    ],
    learningNoteTitle: "A Note Before You Begin",
    learningNoteBody:
      "You do not need to master every mathematical topic before moving forward. The goal is to understand the basic ideas and become comfortable using them. Some concepts will become clearer when you encounter them again in quantum mechanics.",
    nextModuleCallout: {
      title: "What Comes Next?",
      body: "You have now developed the mathematical and physical foundations needed to explore quantum mechanics. In the next module, you will discover how matter and energy behave at the atomic scale and begin studying the Schrödinger equation.",
    },
    visualLab: "foundations",
  },

  "quantum-mechanics": {
    slug: "quantum-mechanics",
    id: "02",
    number: 2,
    eyebrow: "MODULE 02",
    title: "Introduction to Quantum Mechanics",
    introParagraphs: [
      "Classical physics provides a powerful description of the world around us, but it cannot explain many phenomena observed at the atomic and subatomic scales.",
      "Quantum mechanics introduces a different way of understanding nature. Energy can be quantized, particles can show wave-like behaviour, and physical systems are described using mathematical wavefunctions and probabilities.",
      "In this module, you will explore the fundamental ideas of quantum mechanics and develop the mathematical understanding needed to study atoms, electrons, and molecules.",
    ],
    lessonCount: 14,
    duration: "3–4 weeks",
    level: "Beginner to Intermediate",
    prerequisite: "Module 1 — Mathematical and Physical Foundations",
    objectives: [
      "Explain why quantum mechanics is needed.",
      "Compare classical and quantum physics.",
      "Understand wave-particle duality.",
      "Explain the photoelectric effect.",
      "Calculate de Broglie wavelengths.",
      "Understand the uncertainty principle.",
      "Explain quantized energy.",
      "Understand wavefunctions.",
      "Interpret probability density.",
      "Recognize the Schrödinger equation.",
      "Distinguish time-dependent and time-independent equations.",
      "Understand quantum mechanical operators.",
      "Understand eigenvalues and eigenfunctions.",
      "Explain normalization and expectation values.",
    ],
    lessons: [
      {
        number: "01",
        title: "What Is Quantum Mechanics and Why Do We Need It?",
        description:
          "See why macroscopic classical laws fail to predict atomic spectra, stability of atoms, and microscopic energy exchange.",
        topic: "Foundations",
        plannedRoute: "/modules/quantum-mechanics/what-is-quantum-mechanics",
        href: "/modules/quantum-mechanics/what-is-quantum-mechanics",
      },
      {
        number: "02",
        title: "Classical Physics Versus Quantum Physics",
        description:
          "Contrast deterministic particle trajectories with quantized energy levels and probabilistic quantum states.",
        topic: "Foundations",
        plannedRoute: "/modules/quantum-mechanics/classical-vs-quantum-physics",
        href: "/modules/quantum-mechanics/classical-vs-quantum-physics",
      },
      {
        number: "03",
        title: "Wave-Particle Duality",
        description:
          "Understand how light and matter exhibit both wave-like interference and particle-like discrete detection.",
        topic: "Wave-Particle Duality",
        plannedRoute: "/modules/quantum-mechanics/wave-particle-duality",
        href: "/modules/quantum-mechanics/wave-particle-duality",
      },
      {
        number: "04",
        title: "Photoelectric Effect",
        description:
          "Explore how Einstein's photon model explained threshold frequencies and electron ejection from metal surfaces.",
        topic: "Quantization",
        plannedRoute: "/modules/quantum-mechanics/photoelectric-effect",
        href: "/modules/quantum-mechanics/photoelectric-effect",
      },
      {
        number: "05",
        title: "de Broglie Wavelength",
        description:
          "Connect a particle's momentum to its wavelength and see why wave behaviour dominates at the electron scale.",
        topic: "Wave-Particle Duality",
        plannedRoute: "/modules/quantum-mechanics/de-broglie-wavelength",
        href: "/modules/quantum-mechanics/de-broglie-wavelength",
      },
      {
        number: "06",
        title: "Heisenberg Uncertainty Principle",
        description:
          "Learn why position and momentum cannot simultaneously be known with arbitrary precision.",
        topic: "Quantum Limits",
        plannedRoute: "/modules/quantum-mechanics/uncertainty-principle",
        href: "/modules/quantum-mechanics/uncertainty-principle",
      },
      {
        number: "07",
        title: "Quantization of Energy",
        description:
          "Discover why bound systems like electrons in atoms or boxes can only occupy discrete energy levels.",
        topic: "Quantization",
        plannedRoute: "/modules/quantum-mechanics/quantization-of-energy",
        href: "/modules/quantum-mechanics/quantization-of-energy",
      },
      {
        number: "08",
        title: "Wavefunctions and Their Physical Meaning",
        description:
          "Meet the wavefunction ψ(x) and learn what its sign, nodes, and amplitude tell us about a quantum state.",
        topic: "Wavefunctions",
        plannedRoute: "/modules/quantum-mechanics/wavefunctions",
        href: "/modules/quantum-mechanics/wavefunctions",
      },
      {
        number: "09",
        title: "Probability Density",
        description:
          "Understand Born's interpretation linking |ψ(x)|² to the probability of locating a particle in space.",
        topic: "Probability",
        plannedRoute: "/modules/quantum-mechanics/probability-density",
        href: "/modules/quantum-mechanics/probability-density",
      },
      {
        number: "10",
        title: "Schrödinger Equation",
        description:
          "Introduce the central wave equation of quantum mechanics relating kinetic energy, potential energy, and total energy.",
        topic: "Schrödinger Equation",
        plannedRoute: "/modules/quantum-mechanics/schrodinger-equation",
        href: "/modules/quantum-mechanics/schrodinger-equation",
      },
      {
        number: "11",
        title: "Time-Dependent and Time-Independent Schrödinger Equations",
        description:
          "Distinguish stationary states with fixed energy from wavefunctions that evolve over time.",
        topic: "Schrödinger Equation",
        plannedRoute:
          "/modules/quantum-mechanics/time-dependent-time-independent-schrodinger-equations",
        href: "/modules/quantum-mechanics/time-dependent-time-independent-schrodinger-equations",
      },
      {
        number: "12",
        title: "Operators and Observables",
        description:
          "Learn how measurable physical quantities such as momentum and energy are represented by mathematical operators.",
        topic: "Operators",
        plannedRoute: "/modules/quantum-mechanics/operators-observables",
        href: "/modules/quantum-mechanics/operators-observables",
      },
      {
        number: "13",
        title: "Eigenvalues and Eigenfunctions",
        description:
          "Connect linear algebra from Module 1 to quantum measurements through the eigenvalue equation Ĥψ = Eψ.",
        topic: "Operators",
        plannedRoute: "/modules/quantum-mechanics/eigenvalues-eigenfunctions",
        href: "/modules/quantum-mechanics/eigenvalues-eigenfunctions",
      },
      {
        number: "14",
        title: "Normalization and Expectation Values",
        description:
          "Ensure total probability equals one and calculate average measurable values from a normalized wavefunction.",
        topic: "Wavefunctions",
        plannedRoute: "/modules/quantum-mechanics/normalization-expectation-values",
        href: "/modules/quantum-mechanics/normalization-expectation-values",
      },
    ],
    visualTopics: [
      {
        title: "Double-slit experiment",
        description:
          "Observe how individual electrons build up an interference pattern when both slits remain open.",
      },
      {
        title: "Wave-particle duality",
        description:
          "Compare localized particle detection events with delocalized wave propagation.",
      },
      {
        title: "de Broglie wavelength",
        description:
          "See how momentum controls wavelength λ = h / p across microscopic and macroscopic scales.",
      },
      {
        title: "Uncertainty principle",
        description:
          "Visualize the trade-off between spatial localization Δx and momentum spread Δp in a wavepacket.",
      },
      {
        title: "Wavefunction and probability density",
        description:
          "Compare ψ(x) with |ψ(x)|² side by side, highlighting nodes and high-probability regions.",
      },
      {
        title: "Schrödinger equation illustration",
        description: "Break down kinetic, potential, and total energy terms in Ĥψ = Eψ visually.",
      },
    ],
    learningNoteEyebrow: "Module Summary",
    learningNoteTitle: "What You Have Learned",
    learningNoteBody:
      "Throughout this module, you have explored the fundamental principles of quantum mechanics. You now understand why classical physics is insufficient at atomic scales, how matter and light show wave-particle behaviour, and how wavefunctions and probability describe quantum systems. You have also been introduced to the Schrödinger equation, operators, eigenvalues, normalization, and expectation values.",
    nextModuleCallout: {
      title: "What Comes Next?",
      body: "Now that you understand the foundations of quantum mechanics, it is time to apply these ideas to atoms. In Module 3, you will explore atomic structure, quantum numbers, atomic orbitals, electron configurations, and the probability distributions that describe electrons in atoms.",
      buttonLabel: "Explore Module 3: Atomic Structure and Atomic Orbitals",
    },
  },

  "atomic-structure": {
    slug: "atomic-structure",
    id: "03",
    number: 3,
    eyebrow: "MODULE 03",
    title: "Atomic Structure and Atomic Orbitals",
    introParagraphs: [
      "Atoms are the building blocks of matter, yet understanding them requires more than knowing they contain protons, neutrons, and electrons. Quantum mechanics explains how electrons are described by wavefunctions, why only certain energy states are allowed, and how atomic orbitals arise from mathematical solutions of the Schrödinger equation.",
      "In this module, we move from the basic structure of atoms to the quantum mechanical model of the hydrogen atom, study the four quantum numbers, explore s, p, d, and f orbital shapes and orientations, and learn how electrons occupy orbitals to build the periodic table and prepare for molecular orbital theory.",
    ],
    lessonCount: 13,
    duration: "3–4 weeks",
    level: "Intermediate",
    prerequisite: "Module 2: Introduction to Quantum Mechanics",
    objectives: [
      "Explain the structure of an atom using classical and quantum descriptions.",
      "Understand the quantum mechanical model of the hydrogen atom.",
      "Explain how the Schrödinger equation leads to atomic orbitals.",
      "Understand the physical meaning of the four quantum numbers.",
      "Distinguish between s, p, d, and f orbitals.",
      "Interpret radial and angular probability distributions.",
      "Understand electron configurations.",
      "Apply the Pauli exclusion principle, Hund's rule, and the Aufbau principle.",
      "Explain how atomic electronic structure influences chemical bonding.",
      "Connect atomic orbitals to molecular orbital theory.",
    ],
    lessons: [
      {
        number: "01",
        title: "Structure of Atoms",
        description:
          "Review the nucleus, electrons, isotopes, ions, and how quantum mechanics replaced classical planetary orbits.",
        topic: "Atomic Model",
        plannedRoute: "/modules/atomic-structure/structure-of-atoms",
        href: "/modules/atomic-structure/structure-of-atoms",
      },
      {
        number: "02",
        title: "Hydrogen Atom and Its Quantum Mechanical Model",
        description:
          "See how solving the Schrödinger equation in spherical coordinates yields quantized atomic states and spherical harmonics.",
        topic: "Atomic Model",
        plannedRoute: "/modules/atomic-structure/hydrogen-atom-quantum-model",
        href: "/modules/atomic-structure/hydrogen-atom-quantum-model",
      },
      {
        number: "03",
        title: "Quantum Numbers",
        description:
          "Introduce the complete set of four quantum numbers (n, l, mₗ, mₛ) that uniquely specify an electron's state.",
        topic: "Quantum Numbers",
        plannedRoute: "/modules/atomic-structure/quantum-numbers",
        href: "/modules/atomic-structure/quantum-numbers",
      },
      {
        number: "04",
        title: "Principal Quantum Number",
        description:
          "Understand how n governs electron shell energy, orbital size, n² orbitals, and 2n² electron capacity.",
        topic: "Quantum Numbers",
        plannedRoute: "/modules/atomic-structure/principal-quantum-number",
        href: "/modules/atomic-structure/principal-quantum-number",
      },
      {
        number: "05",
        title: "Azimuthal Quantum Number",
        description:
          "Explore how l defines subshells (s, p, d, f), orbital angular momentum √(l(l+1))ħ, and angular nodes.",
        topic: "Quantum Numbers",
        plannedRoute: "/modules/atomic-structure/azimuthal-quantum-number",
        href: "/modules/atomic-structure/azimuthal-quantum-number",
      },
      {
        number: "06",
        title: "Magnetic Quantum Number",
        description:
          "Learn how mₗ determines the 2l + 1 orbitals in a subshell, L_z = mₗħ, and Zeeman magnetic splitting.",
        topic: "Quantum Numbers",
        plannedRoute: "/modules/atomic-structure/magnetic-quantum-number",
        href: "/modules/atomic-structure/magnetic-quantum-number",
      },
      {
        number: "07",
        title: "Spin Quantum Number",
        description:
          "Discover intrinsic electron spin (mₛ = +½ or −½), the Stern–Gerlach experiment, and spin–orbit coupling.",
        topic: "Quantum Numbers",
        plannedRoute: "/modules/atomic-structure/spin-quantum-number",
        href: "/modules/atomic-structure/spin-quantum-number",
      },
      {
        number: "08",
        title: "s, p, d and f Orbitals",
        description:
          "Compare the 3D symmetries, radial/angular nodes, and phase signs of the four main atomic orbital families.",
        topic: "Atomic Orbitals",
        plannedRoute: "/modules/atomic-structure/s-p-d-f-orbitals",
        href: "/modules/atomic-structure/s-p-d-f-orbitals",
      },
      {
        number: "09",
        title: "Shapes and Orientations of Orbitals",
        description:
          "Examine pₓ, pᵧ, p_z and the five d orbitals along and between Cartesian axes, plus probability boundary contours.",
        topic: "Atomic Orbitals",
        plannedRoute: "/modules/atomic-structure/orbital-shapes-orientations",
        href: "/modules/atomic-structure/orbital-shapes-orientations",
      },
      {
        number: "10",
        title: "Electron Configuration",
        description:
          "Write ground-state electronic configurations across the periodic table using n + l ordering and understand Cr/Cu anomalies.",
        topic: "Electronic Structure",
        plannedRoute: "/modules/atomic-structure/electron-configuration",
        href: "/modules/atomic-structure/electron-configuration",
      },
      {
        number: "11",
        title: "Pauli Exclusion Principle",
        description:
          "Understand fermion wavefunction antisymmetry Ψ(1,2) = −Ψ(2,1) and why no two electrons share all four quantum numbers.",
        topic: "Electronic Structure",
        plannedRoute: "/modules/atomic-structure/pauli-exclusion-principle",
        href: "/modules/atomic-structure/pauli-exclusion-principle",
      },
      {
        number: "12",
        title: "Hund's Rule and Aufbau Principle",
        description:
          "Learn how exchange stabilization, pairing energy, and Aufbau ordering govern ground-state orbital box diagrams.",
        topic: "Electronic Structure",
        plannedRoute: "/modules/atomic-structure/hunds-rule-aufbau-principle",
        href: "/modules/atomic-structure/hunds-rule-aufbau-principle",
      },
      {
        number: "13",
        title: "Radial and Angular Probability Distributions",
        description:
          "Interpret radial distribution functions P(r) = r²|Rₙₗ(r)|², radial nodes, penetration, and spherical harmonics.",
        topic: "Probability",
        plannedRoute: "/modules/atomic-structure/radial-angular-probability-distributions",
        href: "/modules/atomic-structure/radial-angular-probability-distributions",
      },
    ],
    visualTopics: [
      {
        title: "Atomic structure",
        description:
          "Contrast Bohr's fixed circular paths with the quantum mechanical electron probability cloud.",
      },
      {
        title: "Quantum number explorer",
        description:
          "Step through allowed combinations of n, ℓ, mℓ, and ms to see which orbitals emerge.",
      },
      {
        title: "3D s and p orbitals",
        description:
          "Inspect spherical 1s/2s shells alongside dumbbell-shaped 2p lobes and their nodal planes.",
      },
      {
        title: "d orbital shapes",
        description:
          "Examine the cloverleaf dxy, dxz, dyz, dx²−y², and dz² orbital symmetries and phases.",
      },
      {
        title: "Radial probability distributions",
        description:
          "Plot radial probability density against distance from the nucleus to locate shells and radial nodes.",
      },
    ],
    learningNoteEyebrow: "Module Summary",
    learningNoteTitle: "What You Have Learned",
    learningNoteBody:
      "You have now mastered the quantum mechanical description of atoms: the hydrogen Hamiltonian and spherical harmonics, all four quantum numbers (n, l, mₗ, mₛ), the 3D shapes, nodal planes, and phases of s, p, d, and f orbitals, electron configurations via Pauli exclusion and Hund's rule, and radial vs. angular probability distributions.",
    nextModuleCallout: {
      title: "What Comes Next?",
      body: "With atomic orbitals in hand, you are ready to combine them to form chemical bonds! In Module 4: Molecular Orbital Theory, we explore constructive and destructive orbital overlap, σ and π bonds, MO energy diagrams, bond order, magnetism, and HOMO–LUMO interactions.",
      buttonLabel: "Explore Module 4: Molecular Orbital Theory",
    },
  },

  "molecular-orbital-theory": {
    slug: "molecular-orbital-theory",
    id: "04",
    number: 4,
    eyebrow: "MODULE 04 · CORE FOCUS",
    title: "Molecular Orbital Theory",
    introParagraphs: [
      "Chemical bonding is one of the most important ideas in chemistry. Molecular Orbital Theory provides a quantum mechanical way to understand how atoms combine to form molecules.",
      "When atoms approach one another, their atomic orbitals interact and combine to form molecular orbitals. These orbitals can be bonding or antibonding, depending on their wavefunction combinations. In Part 1 (Lessons 1–9, now available), you will build the physical and mathematical foundations of MO theory, master orbital overlap and wave interference, construct MO energy diagrams including s–p mixing, and apply the theory to H₂.",
    ],
    lessonCount: 18,
    duration: "3–4 weeks",
    level: "Intermediate",
    prerequisite: "Module 3: Atomic Structure and Atomic Orbitals",
    objectives: [
      "Understand atomic orbital overlap.",
      "Explain constructive and destructive interference.",
      "Distinguish bonding and antibonding orbitals.",
      "Understand sigma and pi molecular orbitals.",
      "Construct molecular orbital energy diagrams.",
      "Calculate bond order.",
      "Explain paramagnetism and diamagnetism.",
      "Understand HOMO, LUMO, and electronic transitions.",
    ],
    lessons: [
      {
        number: "01",
        title: "Why Do Atoms Form Chemical Bonds?",
        description:
          "Analyze total molecular energy T_e + V_en + V_ee + V_nn, the Born–Oppenheimer approximation, and potential energy curves.",
        topic: "Bonding Basics",
        plannedRoute: "/modules/molecular-orbital-theory/why-chemical-bonds-form",
        href: "/modules/molecular-orbital-theory/why-chemical-bonds-form",
      },
      {
        number: "02",
        title: "Valence Bond Theory Versus Molecular Orbital Theory",
        description:
          "Compare localized electron-pair bonding with delocalized molecular orbitals, and see why MO theory predicts O₂ paramagnetism.",
        topic: "Bonding Theories",
        plannedRoute: "/modules/molecular-orbital-theory/vb-vs-mo-theory",
        href: "/modules/molecular-orbital-theory/vb-vs-mo-theory",
      },
      {
        number: "03",
        title: "Atomic Orbital Overlap",
        description:
          "Explore the overlap integral S_AB, orbital symmetry, energy matching, and why certain pairs have zero overlap.",
        topic: "LCAO",
        plannedRoute: "/modules/molecular-orbital-theory/atomic-orbital-overlap",
        href: "/modules/molecular-orbital-theory/atomic-orbital-overlap",
      },
      {
        number: "04",
        title: "Constructive and Destructive Wave Interference",
        description:
          "Derive |φ_A ± φ_B|² and see how the interference cross-term builds bonding density or carves out a nodal plane.",
        topic: "Wave Interference",
        plannedRoute: "/modules/molecular-orbital-theory/constructive-and-destructive-interference",
        href: "/modules/molecular-orbital-theory/constructive-and-destructive-interference",
      },
      {
        number: "05",
        title: "Formation of Bonding Orbitals",
        description:
          "Analyze LCAO bonding combinations σ₁ₛ and σ₂ₚ and why both potential and kinetic energy lower E₊.",
        topic: "Molecular Orbitals",
        plannedRoute: "/modules/molecular-orbital-theory/bonding-orbitals",
        href: "/modules/molecular-orbital-theory/bonding-orbitals",
      },
      {
        number: "06",
        title: "Formation of Antibonding Orbitals",
        description:
          "Examine destructive ψ₋ combinations, internuclear nodal planes, asymmetric energy splitting, and σ*/π* notation.",
        topic: "Molecular Orbitals",
        plannedRoute: "/modules/molecular-orbital-theory/antibonding-orbitals",
        href: "/modules/molecular-orbital-theory/antibonding-orbitals",
      },
      {
        number: "07",
        title: "Sigma and Pi Molecular Orbitals",
        description:
          "Distinguish head-on σ cylindrical symmetry from side-by-side π orbitals with axial nodal planes in 3D.",
        topic: "Molecular Orbitals",
        plannedRoute: "/modules/molecular-orbital-theory/sigma-and-pi-orbitals",
        href: "/modules/molecular-orbital-theory/sigma-and-pi-orbitals",
      },
      {
        number: "08",
        title: "Molecular Orbital Energy Diagrams",
        description:
          "Construct diatomic MO diagrams for H₂ through F₂ and understand how s–p mixing flips σ₂ₚ and π₂ₚ.",
        topic: "MO Diagrams",
        plannedRoute: "/modules/molecular-orbital-theory/mo-energy-diagrams",
        href: "/modules/molecular-orbital-theory/mo-energy-diagrams",
      },
      {
        number: "09",
        title: "Electronic Configuration of H₂",
        description:
          "Apply MO theory to H₂, calculate bond order (N_b − N_a)/2 = 1, and connect E(R) to dissociation and VB theory.",
        topic: "Diatomic Molecules",
        plannedRoute: "/modules/molecular-orbital-theory/mo-theory-h2",
        href: "/modules/molecular-orbital-theory/mo-theory-h2",
      },
      {
        number: "10",
        title: "MO Theory of He₂",
        description:
          "Discover why equal occupation of σ1s and σ*1s orbitals gives a bond order of zero for He₂.",
        topic: "Diatomic Molecules",
        plannedRoute: "/modules/molecular-orbital-theory/mo-theory-he2",
      },
      {
        number: "11",
        title: "MO Theory of Li₂ and Be₂",
        description: "Extend MO diagrams to 2s valence orbitals in second-period diatomic species.",
        topic: "Diatomic Molecules",
        plannedRoute: "/modules/molecular-orbital-theory/mo-theory-li2-be2",
      },
      {
        number: "12",
        title: "MO Theory of B₂, C₂ and N₂",
        description:
          "Understand s–p orbital mixing and why it places σ2p above π2p in B₂, C₂, and N₂.",
        topic: "Diatomic Molecules",
        plannedRoute: "/modules/molecular-orbital-theory/mo-theory-b2-c2-n2",
      },
      {
        number: "13",
        title: "MO Theory of O₂ and F₂",
        description:
          "Construct the MO diagrams of O₂ and F₂ and see how MO theory naturally predicts O₂'s unpaired electrons.",
        topic: "Diatomic Molecules",
        plannedRoute: "/modules/molecular-orbital-theory/mo-theory-o2-f2",
      },
      {
        number: "14",
        title: "Bond Order",
        description:
          "Calculate bond order from bonding and antibonding electrons and relate it to bond strength and bond length.",
        topic: "Molecular Stability",
        plannedRoute: "/modules/molecular-orbital-theory/bond-order",
      },
      {
        number: "15",
        title: "Magnetic Properties and Paramagnetism",
        description:
          "Distinguish paramagnetic molecules with unpaired spins from diamagnetic molecules with all spins paired.",
        topic: "Magnetism",
        plannedRoute: "/modules/molecular-orbital-theory/magnetic-properties",
      },
      {
        number: "16",
        title: "HOMO and LUMO",
        description:
          "Identify the Highest Occupied and Lowest Unoccupied Molecular Orbitals and their chemical significance.",
        topic: "Frontier Orbitals",
        plannedRoute: "/modules/molecular-orbital-theory/homo-and-lumo",
      },
      {
        number: "17",
        title: "Frontier Molecular Orbital Theory",
        description:
          "See how HOMO–LUMO interactions govern chemical reactivity, donor–acceptor behaviour, and stability.",
        topic: "Frontier Orbitals",
        plannedRoute: "/modules/molecular-orbital-theory/frontier-molecular-orbital-theory",
      },
      {
        number: "18",
        title: "Electronic Transitions",
        description:
          "Connect light absorption to electron excitation from occupied orbitals (HOMO) to unoccupied orbitals (LUMO).",
        topic: "Spectroscopy",
        plannedRoute: "/modules/molecular-orbital-theory/electronic-transitions",
      },
    ],
    visualTopics: [
      {
        title: "Atomic orbital overlap",
        description:
          "See how distance, energy matching, and orbital orientation control overlap integral magnitude.",
      },
      {
        title: "Bonding and antibonding orbitals",
        description:
          "Compare constructive (σ) electron accumulation with destructive (σ*) nodal planes.",
      },
      {
        title: "Sigma and pi orbitals",
        description:
          "Contrast cylindrical σ symmetry along the internuclear axis with nodal-plane π orbitals.",
      },
      {
        title: "Molecular orbital energy diagrams",
        description: "Follow orbital splitting and spin filling from H₂ through O₂ and F₂.",
      },
      {
        title: "HOMO and LUMO visualization",
        description:
          "Highlight the frontier energy gap ΔE governing reactivity and electronic excitations.",
      },
    ],
    learningNoteEyebrow: "Curriculum Connection",
    learningNoteTitle: "Connecting Module 3 to Module 5",
    learningNoteBody:
      "Molecular orbital theory bridges individual atomic orbitals (Module 3) and real molecular structure (Module 5). The concepts of orbital overlap, bond order, and frontier orbitals introduced here are also the direct foundation for computational methods in Modules 6–8.",
  },

  "chemical-bonding": {
    slug: "chemical-bonding",
    id: "05",
    number: 5,
    eyebrow: "MODULE 05",
    title: "Chemical Bonding and Molecular Electronic Structure",
    introParagraphs: [
      "Chemical bonding determines how molecules are structured and how they behave. In this module, you will connect molecular geometry, electron distribution, polarity, conjugation, and aromaticity with molecular stability and electronic structure.",
    ],
    lessonCount: 13,
    duration: "2–3 weeks",
    level: "Intermediate",
    prerequisite: "Module 4: Molecular Orbital Theory",
    objectives: [
      "Understand major types of chemical bonding.",
      "Explain hybridization and molecular geometry.",
      "Understand VSEPR theory.",
      "Interpret bond lengths and bond angles.",
      "Understand electronegativity and molecular polarity.",
      "Interpret dipole moments and electron density.",
      "Understand resonance, conjugation, and aromaticity.",
      "Connect molecular structure with stability.",
    ],
    lessons: [
      {
        number: "01",
        title: "Ionic, Covalent and Coordinate Bonding",
        description:
          "Compare electron transfer, shared electron pairs, and donor–acceptor coordinate interactions.",
        topic: "Bonding Types",
        plannedRoute: "/modules/chemical-bonding/ionic-covalent-coordinate-bonding",
      },
      {
        number: "02",
        title: "Hybridization",
        description:
          "Understand sp, sp², and sp³ orbital mixing and how it explains directional bonding in organic molecules.",
        topic: "Hybridization",
        plannedRoute: "/modules/chemical-bonding/hybridization",
      },
      {
        number: "03",
        title: "Molecular Geometry",
        description:
          "Connect three-dimensional arrangements of atoms—linear, trigonal planar, tetrahedral—to electronic structure.",
        topic: "Geometry",
        plannedRoute: "/modules/chemical-bonding/molecular-geometry",
      },
      {
        number: "04",
        title: "VSEPR Theory",
        description:
          "Predict molecular shapes and lone-pair distortions by minimizing valence electron-pair repulsion.",
        topic: "Geometry",
        plannedRoute: "/modules/chemical-bonding/vsepr-theory",
      },
      {
        number: "05",
        title: "Bond Length and Bond Angle",
        description:
          "Analyze how bond multiplicity, atomic radii, and hybridization determine equilibrium distances and angles.",
        topic: "Structure",
        plannedRoute: "/modules/chemical-bonding/bond-length-and-angle",
      },
      {
        number: "06",
        title: "Bond Strength and Bond Dissociation Energy",
        description:
          "Relate orbital overlap and bond order to the energy needed to break a chemical bond.",
        topic: "Energetics",
        plannedRoute: "/modules/chemical-bonding/bond-strength-and-energy",
      },
      {
        number: "07",
        title: "Electronegativity and Polarity",
        description:
          "Explore uneven electron sharing in polar covalent bonds caused by electronegativity differences.",
        topic: "Polarity",
        plannedRoute: "/modules/chemical-bonding/electronegativity-and-polarity",
      },
      {
        number: "08",
        title: "Dipole Moments",
        description:
          "Combine bond dipoles as 3D vectors to determine whether an entire molecule is polar or nonpolar.",
        topic: "Polarity",
        plannedRoute: "/modules/chemical-bonding/dipole-moments",
      },
      {
        number: "09",
        title: "Electron Density",
        description:
          "Visualize ρ(r) as a continuous 3D cloud showing where electrons spend the most time around nuclei.",
        topic: "Electronic Structure",
        plannedRoute: "/modules/chemical-bonding/electron-density",
      },
      {
        number: "10",
        title: "Partial Charges and Electrostatic Potential",
        description:
          "Interpret partial atomic charges and MEP surfaces to identify nucleophilic and electrophilic regions.",
        topic: "Electronic Structure",
        plannedRoute: "/modules/chemical-bonding/partial-charges-and-mep",
      },
      {
        number: "11",
        title: "Conjugation and Resonance",
        description:
          "Understand π-electron delocalization across adjacent p orbitals and why resonance lowers molecular energy.",
        topic: "Delocalization",
        plannedRoute: "/modules/chemical-bonding/conjugation-and-resonance",
      },
      {
        number: "12",
        title: "Aromaticity",
        description:
          "Examine cyclic, planar conjugated systems like benzene and Hückel's 4n + 2 π-electron rule.",
        topic: "Delocalization",
        plannedRoute: "/modules/chemical-bonding/aromaticity",
      },
      {
        number: "13",
        title: "Relationship Between Molecular Structure and Stability",
        description:
          "Synthesize geometry, polarity, delocalization, and electronic structure to explain why molecules adopt stable forms.",
        topic: "Stability",
        plannedRoute: "/modules/chemical-bonding/structure-and-stability",
      },
    ],
    visualTopics: [
      {
        title: "Molecular geometry explorer",
        description: "Compare linear, trigonal planar, tetrahedral, and bent molecular geometries.",
      },
      {
        title: "Hybrid orbital illustrations",
        description:
          "See how s and p atomic orbitals combine into directional sp, sp², and sp³ hybrids.",
      },
      {
        title: "Dipole moment visualization",
        description:
          "Trace individual bond dipole vectors and their net molecular dipole cancellation or sum.",
      },
      {
        title: "Electron density maps",
        description:
          "Inspect contour plots of ρ(r) showing electron accumulation along covalent bonds.",
      },
      {
        title: "Electrostatic potential surfaces",
        description:
          "Read colour-coded MEP maps distinguishing electron-rich δ− and electron-poor δ+ regions.",
      },
      {
        title: "Aromaticity and conjugation",
        description: "Visualize delocalized π rings in benzene and conjugated carbon chains.",
      },
    ],
    learningNoteEyebrow: "Curriculum Connection",
    learningNoteTitle: "Connecting Module 4 to Module 6",
    learningNoteBody:
      "Building on the orbital picture from Module 4, this module links electronic structure to 3D geometry, polarity, and aromatic stability. In Module 6, you will learn how computational quantum chemistry calculates these exact geometries and electron densities numerically.",
  },

  "computational-chemistry": {
    slug: "computational-chemistry",
    id: "06",
    number: 6,
    eyebrow: "MODULE 06",
    title: "Computational Quantum Chemistry",
    introParagraphs: [
      "Exact solutions to the Schrödinger equation are not possible for most molecular systems. Computational quantum chemistry uses mathematical approximations and numerical methods to study molecular structures, energies, and electronic properties.",
    ],
    lessonCount: 17,
    duration: "3–4 weeks",
    level: "Intermediate",
    prerequisite: "Module 4: Molecular Orbital Theory & Module 5: Chemical Bonding",
    objectives: [
      "Understand the need for computational approximations.",
      "Explain the Born–Oppenheimer approximation.",
      "Understand potential energy surfaces.",
      "Learn basis sets and Gaussian-type orbitals.",
      "Understand Hartree–Fock theory and the SCF method.",
      "Understand electron correlation.",
      "Explore post-Hartree–Fock methods.",
      "Understand density functional theory and its limitations.",
    ],
    lessons: [
      {
        number: "01",
        title: "What Is Computational Chemistry?",
        description:
          "Introduce how computer simulations apply quantum mechanics to predict molecular structures, energies, and reactions.",
        topic: "Overview",
        plannedRoute: "/modules/computational-chemistry/what-is-computational-chemistry",
      },
      {
        number: "02",
        title: "Why Do We Need Approximations?",
        description:
          "Understand the many-body problem and why electron–electron repulsion prevents exact analytical solutions.",
        topic: "Approximations",
        plannedRoute: "/modules/computational-chemistry/why-approximations",
      },
      {
        number: "03",
        title: "Born–Oppenheimer Approximation",
        description:
          "Separate fast electronic motion from slow nuclear motion to define electronic energy at fixed geometries.",
        topic: "Approximations",
        plannedRoute: "/modules/computational-chemistry/born-oppenheimer-approximation",
      },
      {
        number: "04",
        title: "Potential Energy Surfaces",
        description:
          "Visualize molecular energy as a landscape over nuclear coordinates, identifying minima and transition states.",
        topic: "Energy Surfaces",
        plannedRoute: "/modules/computational-chemistry/potential-energy-surfaces",
      },
      {
        number: "05",
        title: "Molecular Geometry Optimization",
        description:
          "Follow how gradient algorithms step downhill on a potential energy surface to locate equilibrium structures.",
        topic: "Energy Surfaces",
        plannedRoute: "/modules/computational-chemistry/geometry-optimization",
      },
      {
        number: "06",
        title: "Basis Sets",
        description:
          "Learn how molecular orbitals are expanded using mathematical basis functions centered on atoms.",
        topic: "Basis Sets",
        plannedRoute: "/modules/computational-chemistry/basis-sets",
      },
      {
        number: "07",
        title: "Slater-Type and Gaussian-Type Orbitals",
        description:
          "Compare physically accurate STOs with computationally efficient Gaussian primitives (GTOs) used in modern software.",
        topic: "Basis Sets",
        plannedRoute: "/modules/computational-chemistry/sto-and-gto",
      },
      {
        number: "08",
        title: "Hartree–Fock Theory",
        description:
          "Understand the mean-field approximation where each electron moves in the average field of all other electrons.",
        topic: "Wavefunction Methods",
        plannedRoute: "/modules/computational-chemistry/hartree-fock-theory",
      },
      {
        number: "09",
        title: "Self-Consistent Field Method",
        description:
          "Trace the iterative SCF cycle that refines molecular orbital coefficients until energy and density converge.",
        topic: "Wavefunction Methods",
        plannedRoute: "/modules/computational-chemistry/scf-method",
      },
      {
        number: "10",
        title: "Electron Correlation",
        description:
          "Examine why Hartree–Fock misses instantaneous electron avoidance and how correlation energy affects accuracy.",
        topic: "Wavefunction Methods",
        plannedRoute: "/modules/computational-chemistry/electron-correlation",
      },
      {
        number: "11",
        title: "Post-Hartree–Fock Methods",
        description:
          "Survey MP2, configuration interaction (CI), and coupled-cluster (CCSD(T)) approaches to recovering correlation.",
        topic: "Wavefunction Methods",
        plannedRoute: "/modules/computational-chemistry/post-hartree-fock-methods",
      },
      {
        number: "12",
        title: "Introduction to Density Functional Theory",
        description:
          "Discover why DFT uses 3D electron density ρ(r) instead of a 3N-dimensional wavefunction.",
        topic: "DFT",
        plannedRoute: "/modules/computational-chemistry/introduction-to-dft",
      },
      {
        number: "13",
        title: "Electron Density and Density Functionals",
        description:
          "Understand the Hohenberg–Kohn theorems and Kohn–Sham orbitals in practical DFT calculations.",
        topic: "DFT",
        plannedRoute: "/modules/computational-chemistry/electron-density-and-functionals",
      },
      {
        number: "14",
        title: "Exchange-Correlation Energy",
        description:
          "Examine the exchange-correlation term Exc[ρ] that captures non-classical electron interactions.",
        topic: "DFT",
        plannedRoute: "/modules/computational-chemistry/exchange-correlation-energy",
      },
      {
        number: "15",
        title: "LDA, GGA and Hybrid Functionals",
        description:
          "Compare levels of DFT accuracy—from local density to gradient-corrected and hybrid functionals like B3LYP.",
        topic: "DFT",
        plannedRoute: "/modules/computational-chemistry/lda-gga-hybrid-functionals",
      },
      {
        number: "16",
        title: "Basis Set and Functional Selection",
        description:
          "Learn practical guidelines for balancing computational cost and accuracy when choosing a method.",
        topic: "Practical Choices",
        plannedRoute: "/modules/computational-chemistry/basis-set-and-functional-selection",
      },
      {
        number: "17",
        title: "Limitations of DFT",
        description:
          "Recognize known challenges such as dispersion interactions, charge transfer, and strongly correlated systems.",
        topic: "Practical Choices",
        plannedRoute: "/modules/computational-chemistry/limitations-of-dft",
      },
    ],
    visualTopics: [
      {
        title: "Born–Oppenheimer approximation",
        description:
          "Compare electron and nuclear timescales to see why electronic problems are solved at fixed nuclei.",
      },
      {
        title: "Potential energy surface",
        description:
          "Explore energy curves and surfaces with equilibrium minima Re and dissociation limits.",
      },
      {
        title: "Basis function illustrations",
        description: "Compare exponential Slater-type cusps with sums of Gaussian-type functions.",
      },
      {
        title: "Hartree–Fock workflow",
        description: "Follow how Fock matrices, trial orbitals, and mean-field potentials combine.",
      },
      {
        title: "SCF cycle",
        description:
          "Step through the self-consistent loop from initial guess to converged electron density.",
      },
      {
        title: "DFT computational workflow",
        description:
          "See how Kohn–Sham orbitals and exchange-correlation functionals yield molecular energies.",
      },
    ],
    learningNoteEyebrow: "Curriculum Connection",
    learningNoteTitle: "Connecting Module 5 to Module 7",
    learningNoteBody:
      "Here, the bonding and electron density ideas from Module 5 are turned into numerical algorithms (HF and DFT). In Module 7, you will learn how to read and chemically interpret the properties produced by these calculations.",
  },

  "molecular-properties": {
    slug: "molecular-properties",
    id: "07",
    number: 7,
    eyebrow: "MODULE 07",
    title: "Molecular Properties and Computational Interpretation",
    introParagraphs: [
      "Computational chemistry produces many different molecular properties. Learning how to interpret these results is essential for understanding molecular structure, stability, and electronic behaviour.",
    ],
    lessonCount: 12,
    duration: "2 weeks",
    level: "Intermediate",
    prerequisite: "Module 6: Computational Quantum Chemistry",
    objectives: [
      "Interpret total electronic energy.",
      "Understand HOMO and LUMO energies.",
      "Interpret the HOMO–LUMO energy gap.",
      "Understand dipole moment and polarizability.",
      "Interpret molecular electrostatic potential.",
      "Understand vibrational frequencies and IR spectra.",
      "Compare computational methods.",
      "Evaluate computational results critically.",
    ],
    lessons: [
      {
        number: "01",
        title: "Total Electronic Energy",
        description:
          "Understand Hartree units, relative energy differences, and why total energies only carry meaning in comparisons.",
        topic: "Energetics",
        plannedRoute: "/modules/molecular-properties/total-electronic-energy",
      },
      {
        number: "02",
        title: "HOMO and LUMO Energies",
        description:
          "Connect computed frontier orbital eigenvalues to ionization potential, electron affinity, and reactivity.",
        topic: "Frontier Orbitals",
        plannedRoute: "/modules/molecular-properties/homo-and-lumo-energies",
      },
      {
        number: "03",
        title: "HOMO–LUMO Energy Gap",
        description:
          "Interpret the energy separation ΔE between HOMO and LUMO as an indicator of kinetic stability and optical excitation.",
        topic: "Frontier Orbitals",
        plannedRoute: "/modules/molecular-properties/homo-lumo-gap",
      },
      {
        number: "04",
        title: "Dipole Moment",
        description:
          "Read calculated dipole magnitudes in Debye and directional vectors to evaluate molecular polarity.",
        topic: "Electrostatics",
        plannedRoute: "/modules/molecular-properties/dipole-moment",
      },
      {
        number: "05",
        title: "Polarizability",
        description:
          "Understand how easily a molecule's electron cloud distorts in an external electric field.",
        topic: "Electrostatics",
        plannedRoute: "/modules/molecular-properties/polarizability",
      },
      {
        number: "06",
        title: "Molecular Electrostatic Potential",
        description:
          "Interpret 3D MEP maps to pinpoint electron-rich and electron-deficient regions around a molecule.",
        topic: "Electrostatics",
        plannedRoute: "/modules/molecular-properties/molecular-electrostatic-potential",
      },
      {
        number: "07",
        title: "Vibrational Frequencies",
        description:
          "Use harmonic frequencies to verify true energy minima (all real frequencies) versus transition states.",
        topic: "Vibrations",
        plannedRoute: "/modules/molecular-properties/vibrational-frequencies",
      },
      {
        number: "08",
        title: "IR Spectra and Normal Modes",
        description:
          "Link calculated vibrational wavenumbers and intensities to stretching and bending normal modes.",
        topic: "Spectroscopy",
        plannedRoute: "/modules/molecular-properties/ir-spectra-and-normal-modes",
      },
      {
        number: "09",
        title: "Thermochemical Properties",
        description:
          "Extract zero-point energy, enthalpy, entropy, and Gibbs free energy corrections from frequency calculations.",
        topic: "Thermochemistry",
        plannedRoute: "/modules/molecular-properties/thermochemical-properties",
      },
      {
        number: "10",
        title: "Molecular Stability",
        description:
          "Combine thermodynamic, electronic, and frontier orbital indicators to assess chemical stability.",
        topic: "Stability",
        plannedRoute: "/modules/molecular-properties/molecular-stability",
      },
      {
        number: "11",
        title: "Comparing Computational Methods",
        description:
          "Benchmark how Hartree–Fock and different DFT functionals/basis sets affect predicted geometries and energies.",
        topic: "Validation",
        plannedRoute: "/modules/molecular-properties/comparing-methods",
      },
      {
        number: "12",
        title: "Interpreting Computational Results Critically",
        description:
          "Recognize basis set dependencies, gas-phase assumptions, and systematic errors before drawing chemical conclusions.",
        topic: "Validation",
        plannedRoute: "/modules/molecular-properties/critical-interpretation",
      },
    ],
    visualTopics: [
      {
        title: "HOMO and LUMO surfaces",
        description:
          "Examine positive and negative orbital lobes on optimized molecular structures.",
      },
      {
        title: "Energy gap diagrams",
        description: "Compare HOMO–LUMO gaps across conjugated and non-conjugated molecules.",
      },
      {
        title: "Dipole moment visualization",
        description: "Display net dipole vectors relative to molecular symmetry axes.",
      },
      {
        title: "Polarizability illustration",
        description:
          "See how an applied electric field shifts electron density in soft versus compact molecules.",
      },
      {
        title: "IR spectrum explorer",
        description:
          "Match characteristic O–H, C=O, and C–H transmittance peaks to vibrational wavenumbers.",
      },
      {
        title: "Normal mode animations",
        description: "Visualize symmetric stretch, asymmetric stretch, and bending vibrations.",
      },
    ],
    learningNoteEyebrow: "Curriculum Connection",
    learningNoteTitle: "Connecting Module 6 to Module 8",
    learningNoteBody:
      "After learning the computational methods in Module 6, this module equips you to read every output quantity—energies, orbitals, spectra, and thermochemistry—critically. Module 8 puts these interpretation skills into hands-on practice using Gaussian and GaussView.",
  },

  "practical-computational-chemistry": {
    slug: "practical-computational-chemistry",
    id: "08",
    number: 8,
    eyebrow: "MODULE 08",
    title: "Practical Computational Chemistry",
    introParagraphs: [
      "This module connects theoretical knowledge with practical computational chemistry. You will learn how to prepare molecular structures, run calculations using Gaussian, visualize molecular orbitals, and interpret computational results.",
    ],
    lessonCount: 12,
    duration: "2–3 weeks",
    level: "Intermediate to Applied",
    prerequisite: "Module 6 & Module 7: Computational Methods and Property Interpretation",
    objectives: [
      "Build and prepare molecular structures.",
      "Understand Gaussian input files.",
      "Perform geometry optimization.",
      "Understand frequency calculations.",
      "Check optimized molecular structures.",
      "Visualize molecular orbitals.",
      "Calculate and interpret molecular properties.",
      "Compare DFT functionals.",
      "Prepare a computational chemistry report.",
    ],
    lessons: [
      {
        number: "01",
        title: "Building Molecular Structures",
        description:
          "Construct clean 3D initial molecular geometries in GaussView with sensible bond lengths and symmetry.",
        topic: "Preparation",
        plannedRoute: "/modules/practical-computational-chemistry/building-structures",
      },
      {
        number: "02",
        title: "Preparing Gaussian Input Files",
        description:
          "Write structured .gjf input files specifying route keywords, title, charge, multiplicity, and Cartesian coordinates.",
        topic: "Gaussian Setup",
        plannedRoute: "/modules/practical-computational-chemistry/gaussian-input-files",
      },
      {
        number: "03",
        title: "Geometry Optimization",
        description:
          "Configure and run optimization jobs to relax molecules to their lowest-energy equilibrium conformation.",
        topic: "Calculations",
        plannedRoute: "/modules/practical-computational-chemistry/geometry-optimization",
      },
      {
        number: "04",
        title: "Frequency Calculations",
        description:
          "Run harmonic frequency jobs (opt freq) to confirm true minima and compute IR spectra and thermochemistry.",
        topic: "Calculations",
        plannedRoute: "/modules/practical-computational-chemistry/frequency-calculations",
      },
      {
        number: "05",
        title: "Checking Optimized Structures",
        description:
          "Inspect normal termination, convergence criteria, imaginary frequencies, and final bond parameters.",
        topic: "Verification",
        plannedRoute: "/modules/practical-computational-chemistry/checking-optimized-structures",
      },
      {
        number: "06",
        title: "Calculating Molecular Orbitals",
        description:
          "Generate checkpoint files (.chk / .fchk) containing molecular orbital coefficients and electron density.",
        topic: "Orbital Analysis",
        plannedRoute: "/modules/practical-computational-chemistry/calculating-molecular-orbitals",
      },
      {
        number: "07",
        title: "Visualizing HOMO and LUMO",
        description:
          "Render 3D molecular orbital surfaces and extract HOMO/LUMO energies and energy gaps.",
        topic: "Orbital Analysis",
        plannedRoute: "/modules/practical-computational-chemistry/visualizing-homo-lumo",
      },
      {
        number: "08",
        title: "Calculating Dipole Moments",
        description:
          "Extract and interpret computed dipole moment components and magnitudes from Gaussian output logs.",
        topic: "Properties",
        plannedRoute: "/modules/practical-computational-chemistry/calculating-dipole-moments",
      },
      {
        number: "09",
        title: "Calculating Polarizability",
        description:
          "Set up polarizability jobs and interpret isotropic and anisotropic molecular response tensors.",
        topic: "Properties",
        plannedRoute: "/modules/practical-computational-chemistry/calculating-polarizability",
      },
      {
        number: "10",
        title: "Comparing Different DFT Functionals",
        description:
          "Run systematic comparisons across functionals (such as B3LYP, PBE0, and M06-2X) on test molecules.",
        topic: "Benchmarking",
        plannedRoute: "/modules/practical-computational-chemistry/comparing-dft-functionals",
      },
      {
        number: "11",
        title: "Understanding Computational Errors",
        description:
          "Diagnose and resolve common SCF convergence failures, geometry oscillation, and memory or syntax errors.",
        topic: "Troubleshooting",
        plannedRoute: "/modules/practical-computational-chemistry/computational-errors",
      },
      {
        number: "12",
        title: "Writing a Computational Chemistry Report",
        description:
          "Present methods, optimized geometries, orbital figures, and chemical interpretations in clear scientific prose.",
        topic: "Reporting",
        plannedRoute: "/modules/practical-computational-chemistry/writing-a-report",
      },
    ],
    visualTopics: [
      {
        title: "Molecular structure building",
        description: "Build and symmetrize 3D molecules ready for quantum mechanical calculation.",
      },
      {
        title: "Gaussian input file example",
        description:
          "Inspect the anatomy of a .gjf file: %nproc, #p opt freq b3lyp/6-31g(d), charge/multiplicity, and XYZ block.",
      },
      {
        title: "Geometry optimization workflow",
        description:
          "Follow force minimization steps until maximum force and displacement converge.",
      },
      {
        title: "Frequency calculation workflow",
        description: "Verify zero imaginary frequencies and extract thermochemical corrections.",
      },
      {
        title: "HOMO and LUMO visualization",
        description: "Compare orbital surfaces rendered from formatted checkpoint files.",
      },
      {
        title: "Computational result interpretation",
        description:
          "Connect numerical output tables back to molecular orbital theory and bonding.",
      },
    ],
    learningNoteEyebrow: "Curriculum Connection",
    learningNoteTitle: "Preparing for Your Final Research Project",
    learningNoteBody:
      "This final module brings together everything from Modules 1 through 7. With these practical Gaussian and GaussView skills, you are ready to complete the Stage 1 capstone project—optimizing and comparing five real molecules and explaining their electronic properties using quantum chemistry.",
  },
};

export function getModuleDetail(slug: string): ModuleDetail | undefined {
  return MODULE_DETAILS[slug];
}

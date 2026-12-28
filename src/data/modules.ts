export type StudyModule = {
  /** Two-digit identifier, e.g. "01". */
  id: string;
  /** Canonical URL segment, e.g. "mathematical-foundations". */
  slug: string;
  /** Module number without leading zero for display, e.g. 1. */
  number: number;
  title: string;
  /** Concise label for the learning journey sequence. */
  journeyLabel: string;
  /** Short description used on the homepage roadmap. */
  description: string;
  /** Editorial description used on the Study Modules overview page. */
  overviewDescription: string;
  lessons: number;
  /** Estimated learning duration for this module. */
  duration: string;
  /** What the module illustration depicts (used as its accessible label). */
  visual: string;
  /** Concise caption explaining what to observe in the visual learning section. */
  visualCaption: string;
  /** Subtle identity accent class using the site's navy/blue/cyan palette. */
  accentTone: "primary" | "aqua" | "navy";
  /** Compact topic labels used on the homepage and search. */
  topics: string[];
  /** Complete, ordered list of lesson titles for this module. */
  lessonTitles: string[];
  /** Prerequisites shown on the module page. */
  prerequisites: string[];
  /** Learning objectives shown on the module page. */
  objectives: string[];
  /** Whether this module is the central highlight of the curriculum. */
  featured?: boolean;
};

export const MODULES: StudyModule[] = [
  {
    id: "01",
    number: 1,
    slug: "mathematical-foundations",
    title: "Mathematical and Physical Foundations",
    journeyLabel: "Mathematics",
    description:
      "Build the mathematical language required to understand quantum mechanics, including calculus, vectors, matrices, probability, differential equations and classical waves.",
    overviewDescription:
      "Build the mathematical and physical tools needed to understand quantum mechanics. Learn how functions, derivatives, vectors, matrices, probability, energy, and waves describe the physical world.",
    lessons: 10,
    duration: "2–3 weeks",
    visual: "Mathematical function graph with coordinate axes, a vector and a sine wave",
    visualCaption:
      "Functions, derivatives, vectors and periodic waves form the shared language behind wavefunctions, operators and the Schrödinger equation.",
    accentTone: "primary",
    topics: [
      "Functions & calculus",
      "Partial derivatives",
      "Vectors & matrices",
      "Eigenvalues & eigenvectors",
      "Probability distributions",
      "Differential equations & waves",
    ],
    lessonTitles: [
      "What Is a Function? Understanding Mathematical Relationships",
      "Differentiation and Integration",
      "Partial Derivatives",
      "Vectors and Scalars",
      "Matrices and Matrix Operations",
      "Eigenvalues and Eigenvectors",
      "Probability and Probability Distributions",
      "Basic Differential Equations",
      "Classical Mechanics and Energy",
      "Waves, Frequency, Wavelength and Amplitude",
    ],
    prerequisites: [
      "Basic algebra and trigonometry",
      "Familiarity with Cartesian coordinates and graphs",
    ],
    objectives: [
      "Represent physical relationships using functions, derivatives and integrals.",
      "Work comfortably with vectors, matrices, eigenvalues and eigenvectors.",
      "Interpret probability distributions and simple differential equations.",
      "Describe classical energy and wave properties such as frequency, wavelength and amplitude.",
    ],
  },
  {
    id: "02",
    number: 2,
    slug: "quantum-mechanics",
    title: "Introduction to Quantum Mechanics",
    journeyLabel: "Quantum Mechanics",
    description:
      "Explore wave-particle duality, uncertainty, quantisation, wavefunctions, probability density, operators and the Schrödinger equation.",
    overviewDescription:
      "Discover why classical physics cannot explain everything at the atomic scale. Explore wave-particle duality, uncertainty, wavefunctions, probability, and the Schrödinger equation.",
    lessons: 14,
    duration: "3 weeks",
    visual:
      "Double-slit interference pattern alongside a quantum wavefunction and probability density",
    visualCaption:
      "In the double-slit experiment, quantum particles produce an interference pattern governed by the wavefunction ψ(x), whose squared magnitude |ψ(x)|² gives probability density.",
    accentTone: "aqua",
    topics: [
      "Wave-particle duality",
      "Photoelectric effect & de Broglie",
      "Uncertainty & quantization",
      "Wavefunctions & probability density",
      "Schrödinger equation",
      "Operators & expectation values",
    ],
    lessonTitles: [
      "What Is Quantum Mechanics and Why Do We Need It?",
      "Classical Physics Versus Quantum Physics",
      "Wave-Particle Duality",
      "Photoelectric Effect",
      "de Broglie Wavelength",
      "Heisenberg Uncertainty Principle",
      "Quantization of Energy",
      "Wavefunctions and Their Physical Meaning",
      "Probability Density",
      "Schrödinger Equation",
      "Time-Dependent and Time-Independent Schrödinger Equations",
      "Operators and Observables",
      "Eigenvalues and Eigenfunctions",
      "Normalization and Expectation Values",
    ],
    prerequisites: [
      "Module 1: Mathematical and Physical Foundations",
      "Basic derivatives, integrals and wave equations",
    ],
    objectives: [
      "Explain why classical mechanics breaks down at the atomic scale.",
      "Relate wave-particle duality, the photoelectric effect and the uncertainty principle.",
      "Interpret wavefunctions, normalization, probability density and expectation values.",
      "Distinguish between operators, eigenvalues and the two forms of the Schrödinger equation.",
    ],
  },
  {
    id: "03",
    number: 3,
    slug: "atomic-structure",
    title: "Atomic Structure and Atomic Orbitals",
    journeyLabel: "Atomic Orbitals",
    description:
      "Understand the quantum mechanical description of atoms, quantum numbers, electron configurations and the shapes and properties of atomic orbitals.",
    overviewDescription:
      "Understand how quantum mechanics describes electrons in atoms. Learn about quantum numbers, atomic orbitals, electron configurations, and the probability distributions of electrons.",
    lessons: 13,
    duration: "3–4 weeks",
    visual: "1s, 2p and 3d atomic orbitals showing symmetry, phase sign and nodal planes",
    visualCaption:
      "The 1s orbital is spherical with no angular nodes, the 2p orbital has one nodal plane separating opposite phases, and the 3d orbital has two nodal planes producing four lobes.",
    accentTone: "navy",
    topics: [
      "Hydrogen atom model",
      "Four quantum numbers",
      "s, p, d and f orbitals",
      "Orbital shapes & orientations",
      "Electron configurations",
      "Radial & angular distributions",
    ],
    lessonTitles: [
      "Structure of Atoms",
      "Hydrogen Atom and Its Quantum Mechanical Model",
      "Quantum Numbers",
      "Principal Quantum Number",
      "Azimuthal Quantum Number",
      "Magnetic Quantum Number",
      "Spin Quantum Number",
      "s, p, d and f Orbitals",
      "Shapes and Orientations of Orbitals",
      "Electron Configuration",
      "Pauli Exclusion Principle",
      "Hund's Rule and Aufbau Principle",
      "Radial and Angular Probability Distributions",
    ],
    prerequisites: [
      "Module 2: Introduction to Quantum Mechanics",
      "Understanding of wavefunctions and probability density",
    ],
    objectives: [
      "Connect the four quantum numbers (n, ℓ, mℓ, ms) to atomic orbital states.",
      "Visualize the shapes, orientations and nodal structures of s, p, d and f orbitals.",
      "Construct ground-state electron configurations using Pauli, Hund and Aufbau rules.",
      "Interpret radial and angular probability distribution curves.",
    ],
  },
  {
    id: "04",
    number: 4,
    slug: "molecular-orbital-theory",
    title: "Molecular Orbital Theory",
    journeyLabel: "Molecular Orbitals",
    description:
      "Understand how atomic orbitals combine, how bonding and antibonding molecular orbitals form, and how molecular electronic configurations explain chemical bonding and magnetic properties.",
    overviewDescription:
      "Move from individual atoms to molecules. Understand how atomic orbitals combine to form molecular orbitals, why bonding and antibonding orbitals appear, and how molecular orbital theory explains chemical bonding.",
    lessons: 18,
    duration: "3–4 weeks",
    visual:
      "Comparison of bonding and antibonding molecular orbitals with phase colouring and an MO energy diagram",
    visualCaption:
      "Constructive interference concentrates electron density between nuclei in a bonding orbital (σ), while destructive interference creates a nodal plane in the higher-energy antibonding orbital (σ*).",
    accentTone: "primary",
    topics: [
      "Atomic orbital overlap",
      "Bonding & antibonding orbitals",
      "Sigma & pi molecular orbitals",
      "MO energy diagrams",
      "Bond order & magnetism",
      "HOMO, LUMO & FMO theory",
    ],
    lessonTitles: [
      "Why Do Atoms Form Chemical Bonds?",
      "Valence Bond Theory Versus Molecular Orbital Theory",
      "Atomic Orbital Overlap",
      "Constructive and Destructive Wave Interference",
      "Formation of Bonding Orbitals",
      "Formation of Antibonding Orbitals",
      "Sigma and Pi Molecular Orbitals",
      "Molecular Orbital Energy Diagrams",
      "Electronic Configuration of H₂",
      "MO Theory of He₂",
      "MO Theory of Li₂ and Be₂",
      "MO Theory of B₂, C₂ and N₂",
      "MO Theory of O₂ and F₂",
      "Bond Order",
      "Magnetic Properties and Paramagnetism",
      "HOMO and LUMO",
      "Frontier Molecular Orbital Theory",
      "Electronic Transitions",
    ],
    prerequisites: [
      "Module 3: Atomic Structure and Atomic Orbitals",
      "Orbital symmetry, wave interference and electron configurations",
    ],
    objectives: [
      "Predict bonding and antibonding molecular orbitals from atomic orbital overlap and phase.",
      "Construct MO energy diagrams for first- and second-row homonuclear diatomic molecules.",
      "Calculate bond order and explain paramagnetism and diamagnetism (such as in O₂).",
      "Identify HOMO, LUMO and their role in frontier molecular orbital theory and electronic transitions.",
    ],
    featured: true,
  },
  {
    id: "05",
    number: 5,
    slug: "chemical-bonding",
    title: "Chemical Bonding and Molecular Electronic Structure",
    journeyLabel: "Chemical Bonding",
    description:
      "Explore chemical bonding, hybridisation, molecular geometry, electronegativity, electron density, resonance and molecular stability.",
    overviewDescription:
      "Connect molecular structure with electronic behaviour. Explore molecular geometry, hybridization, polarity, electron density, conjugation, resonance, and aromaticity.",
    lessons: 13,
    duration: "3–4 weeks",
    visual: "Tetrahedral molecular geometry alongside covalent electron density contours",
    visualCaption:
      "Three-dimensional geometry (such as the 109.5° tetrahedral angle in CH₄) emerges directly from the spatial arrangement of electron density ρ(r) around bonded nuclei.",
    accentTone: "aqua",
    topics: [
      "Bonding types & hybridization",
      "Molecular geometry & VSEPR",
      "Polarity & dipole moments",
      "Electron density & MEP",
      "Conjugation & resonance",
      "Aromaticity & stability",
    ],
    lessonTitles: [
      "Ionic, Covalent and Coordinate Bonding",
      "Hybridization",
      "Molecular Geometry",
      "VSEPR Theory",
      "Bond Length and Bond Angle",
      "Bond Strength and Bond Dissociation Energy",
      "Electronegativity and Polarity",
      "Dipole Moments",
      "Electron Density",
      "Partial Charges and Electrostatic Potential",
      "Conjugation and Resonance",
      "Aromaticity",
      "Relationship Between Molecular Structure and Stability",
    ],
    prerequisites: [
      "Module 4: Molecular Orbital Theory",
      "Basic Lewis structures and atomic orbital shapes",
    ],
    objectives: [
      "Predict molecular geometry, bond angles and hybridization using VSEPR and bonding models.",
      "Connect electronegativity differences to bond polarity, partial charges and dipole moments.",
      "Explain how conjugation, resonance and aromaticity stabilize molecular electronic structure.",
      "Relate electron density distributions to overall chemical stability.",
    ],
  },
  {
    id: "06",
    number: 6,
    slug: "computational-chemistry",
    title: "Computational Quantum Chemistry",
    journeyLabel: "Computational Methods",
    description:
      "Discover how quantum mechanical calculations are performed using approximations, basis sets, Hartree–Fock theory and density functional theory.",
    overviewDescription:
      "Learn how quantum chemistry is applied to real molecular systems using computational methods. Explore approximations, basis sets, Hartree–Fock theory, electron correlation, and density functional theory.",
    lessons: 17,
    duration: "3–4 weeks",
    visual:
      "Potential energy surface with equilibrium minimum alongside a self-consistent field workflow",
    visualCaption:
      "A potential energy surface E(R) maps molecular energy against geometry; optimization locates the minimum Re by iteratively solving the electronic equations through an SCF loop.",
    accentTone: "navy",
    topics: [
      "Born–Oppenheimer approximation",
      "Potential energy surfaces",
      "Basis sets (STO & GTO)",
      "Hartree–Fock & SCF method",
      "Electron correlation",
      "Density functional theory",
    ],
    lessonTitles: [
      "What Is Computational Chemistry?",
      "Why Do We Need Approximations?",
      "Born–Oppenheimer Approximation",
      "Potential Energy Surfaces",
      "Molecular Geometry Optimization",
      "Basis Sets",
      "Slater-Type and Gaussian-Type Orbitals",
      "Hartree–Fock Theory",
      "Self-Consistent Field Method",
      "Electron Correlation",
      "Post-Hartree–Fock Methods",
      "Introduction to Density Functional Theory",
      "Electron Density and Density Functionals",
      "Exchange-Correlation Energy",
      "LDA, GGA and Hybrid Functionals",
      "Basis Set and Functional Selection",
      "Limitations of DFT",
    ],
    prerequisites: [
      "Module 4: Molecular Orbital Theory",
      "Module 5: Chemical Bonding and Molecular Electronic Structure",
    ],
    objectives: [
      "Explain why approximations such as Born–Oppenheimer are essential for many-electron systems.",
      "Interpret potential energy surfaces and understand how geometry optimization finds minima.",
      "Contrast Slater-type and Gaussian-type basis sets, Hartree–Fock and post-HF methods.",
      "Describe the foundations of DFT, exchange-correlation functionals and their practical limits.",
    ],
  },
  {
    id: "07",
    number: 7,
    slug: "molecular-properties",
    title: "Molecular Properties and Computational Interpretation",
    journeyLabel: "Molecular Properties",
    description:
      "Learn to interpret calculated molecular energies, frontier orbital energies, dipole moments, electrostatic potentials, vibrational frequencies and thermochemical properties.",
    overviewDescription:
      "Learn how to read and understand computational chemistry results. Explore molecular energies, frontier orbitals, dipole moments, vibrational frequencies, spectra, and molecular stability.",
    lessons: 12,
    duration: "2 weeks",
    visual:
      "Molecular electrostatic potential map of water alongside an infrared transmittance spectrum",
    visualCaption:
      "Electrostatic potential maps reveal electron-rich (δ−) and electron-poor (δ+) regions of a molecule, while calculated normal modes reproduce characteristic IR absorption bands.",
    accentTone: "primary",
    topics: [
      "Electronic & HOMO–LUMO energies",
      "Dipole moment & polarizability",
      "Electrostatic potential maps",
      "Vibrational frequencies & IR",
      "Thermochemical properties",
      "Critical result interpretation",
    ],
    lessonTitles: [
      "Total Electronic Energy",
      "HOMO and LUMO Energies",
      "HOMO–LUMO Energy Gap",
      "Dipole Moment",
      "Polarizability",
      "Molecular Electrostatic Potential",
      "Vibrational Frequencies",
      "IR Spectra and Normal Modes",
      "Thermochemical Properties",
      "Molecular Stability",
      "Comparing Computational Methods",
      "Interpreting Computational Results Critically",
    ],
    prerequisites: [
      "Module 6: Computational Quantum Chemistry",
      "Familiarity with frontier molecular orbitals and energy minima",
    ],
    objectives: [
      "Interpret total electronic energy, HOMO–LUMO gap, dipole moment and polarizability.",
      "Read molecular electrostatic potential surfaces to predict reactive sites.",
      "Connect vibrational frequencies and normal modes to IR spectra and thermochemistry.",
      "Evaluate and compare computational results critically across methods and basis sets.",
    ],
  },
  {
    id: "08",
    number: 8,
    slug: "practical-computational-chemistry",
    title: "Practical Computational Chemistry",
    journeyLabel: "Practical Applications",
    description:
      "Apply theoretical knowledge using Gaussian and GaussView to construct molecules, optimise molecular geometries, calculate properties and interpret computational results.",
    overviewDescription:
      "Apply what you have learned using molecular modelling and computational chemistry software. Learn how to prepare calculations, optimize molecular structures, visualize orbitals, and interpret results.",
    lessons: 12,
    duration: "2–3 weeks",
    visual:
      "Optimised aromatic ring structure beside a Gaussian input file and calculation workflow",
    visualCaption:
      "Practical modelling combines clean input preparation (#p opt freq b3lyp/6-31g(d)), geometry optimization, frequency verification, orbital visualization and structured reporting.",
    accentTone: "aqua",
    topics: [
      "Building molecular structures",
      "Gaussian input files",
      "Optimization & frequency runs",
      "Visualizing HOMO & LUMO",
      "DFT functional comparison",
      "Computational error analysis",
    ],
    lessonTitles: [
      "Building Molecular Structures",
      "Preparing Gaussian Input Files",
      "Geometry Optimization",
      "Frequency Calculations",
      "Checking Optimized Structures",
      "Calculating Molecular Orbitals",
      "Visualizing HOMO and LUMO",
      "Calculating Dipole Moments",
      "Calculating Polarizability",
      "Comparing Different DFT Functionals",
      "Understanding Computational Errors",
      "Writing a Computational Chemistry Report",
    ],
    prerequisites: [
      "Module 6: Computational Quantum Chemistry",
      "Module 7: Molecular Properties and Computational Interpretation",
    ],
    objectives: [
      "Build initial molecular geometries and write well-structured Gaussian input files.",
      "Run and verify geometry optimizations and harmonic frequency calculations.",
      "Visualize HOMO/LUMO orbitals and compute dipole moments and polarizabilities.",
      "Diagnose common computational errors, compare functionals and write a clear report.",
    ],
  },
];

export const TOTAL_LESSONS = MODULES.reduce((sum, module) => sum + module.lessons, 0);

/** Lookup by canonical slug (e.g. "quantum-mechanics"), two-digit id ("02"), or legacy numbered slug. */
export function getModule(idOrSlug: string): StudyModule | undefined {
  return MODULES.find(
    (module) =>
      module.slug === idOrSlug ||
      module.id === idOrSlug ||
      `${module.id}-${module.slug}` === idOrSlug,
  );
}

export const FEATURED_LESSON = {
  moduleId: "01",
  moduleSlug: "mathematical-foundations",
  number: "01",
  title: "What Is a Function?",
  intro:
    "Functions describe relationships between quantities. They are among the most important mathematical tools used to represent physical systems, analyse scientific relationships and understand how measurable quantities change.",
} as const;

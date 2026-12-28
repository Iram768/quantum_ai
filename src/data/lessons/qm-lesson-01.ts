import type { LessonData } from "./types";

export const QM_LESSON_01: LessonData = {
  id: "02-01",
  eyebrow: "MODULE 02 · LESSON 01",
  title: "What Is Quantum Mechanics and Why Do We Need It?",
  introParagraphs: [
    "Quantum mechanics is the branch of physics that describes matter and energy at very small scales. It explains the behaviour of electrons, atoms, photons, and molecules.",
    "But why do we need a new theory when classical physics already explains motion and energy? In this lesson, we will discover where classical physics reaches its limits and why quantum mechanics became necessary.",
  ],
  readingTime: "25–30 minutes",
  level: "Beginner to Intermediate",
  prerequisite: "Module 1 — Mathematical and Physical Foundations",
  moduleTitle: "Introduction to Quantum Mechanics",
  moduleSlug: "quantum-mechanics",
  lessonListHref: "/modules/quantum-mechanics#explore-lessons",
  lessonListLabel: "Return to Module 2 Lesson List",
  objectives: [
    "Define quantum mechanics.",
    "Understand the atomic and subatomic scale.",
    "Recognize the limitations of classical physics.",
    "Understand why quantum theory was developed.",
    "Identify important experimental observations that motivated quantum mechanics.",
    "Recognize the importance of quantum mechanics in chemistry.",
  ],
  sections: [
    {
      id: "what-is-qm",
      number: "01",
      title: "What Is Quantum Mechanics?",
      blocks: [
        {
          kind: "paragraph",
          text: "**Quantum mechanics** is the fundamental physical theory that governs matter, radiation, and energy at the atomic and subatomic scales. Whenever we study electrons in atoms, chemical bonds between nuclei, or how molecules absorb light, classical physics gives way to quantum rules.",
        },
      ],
    },
    {
      id: "microscopic-world",
      number: "02",
      title: "The Microscopic World",
      blocks: [
        {
          kind: "paragraph",
          text: "Atoms are roughly $10^{-10}\\ \\text{m}$ ($1\\ \\text{\\AA}$) across—about a million times smaller than the width of a human hair. At this scale, energy is no longer smoothly divisible without limit, and particles cannot be pictured as tiny billiard balls with exact paths.",
        },
        {
          kind: "interactive",
          widget: "scale-explorer",
        },
      ],
    },
    {
      id: "successes-of-classical",
      number: "03",
      title: "Successes of Classical Physics",
      blocks: [
        {
          kind: "paragraph",
          text: "Before 1900, **classical mechanics** (Newton's laws) and **classical electromagnetism** (Maxwell's equations) explained planetary orbits, bridges, heat engines, sound waves, and optics with extraordinary precision. For macroscopic objects, classical physics remains an accurate and indispensable approximation.",
        },
      ],
    },
    {
      id: "classical-failures",
      number: "04",
      title: "Problems Classical Physics Could Not Explain",
      blocks: [
        {
          kind: "paragraph",
          text: "At the turn of the twentieth century, careful experiments revealed phenomena that flatly contradicted classical predictions—especially around how atoms emit and absorb light and why matter is stable at all.",
        },
      ],
    },
    {
      id: "blackbody-radiation",
      number: "05",
      title: "Blackbody Radiation",
      blocks: [
        {
          kind: "paragraph",
          text: "A heated object glows—from dull red to white-hot. Classical physics predicted that a glowing cavity should emit infinite energy at short ultraviolet wavelengths (the **ultraviolet catastrophe**). In 1900, **Max Planck** resolved this by proposing that oscillators exchange energy in discrete packets: $E = n h f$.",
        },
      ],
    },
    {
      id: "photoelectric-effect-intro",
      number: "06",
      title: "The Photoelectric Effect",
      blocks: [
        {
          kind: "paragraph",
          text: "Shining light on a clean metal surface ejects electrons—but only above a sharp **threshold frequency**, regardless of how bright the light is. In 1905, **Albert Einstein** showed that light itself delivers energy in discrete quanta (later called **photons**) of energy $E = hf$.",
        },
      ],
    },
    {
      id: "atomic-line-spectra",
      number: "07",
      title: "Atomic Line Spectra",
      blocks: [
        {
          kind: "paragraph",
          text: "Excited hydrogen gas does not emit a continuous rainbow; it emits only sharp, discrete wavelengths of light. Moreover, classical electromagnetism predicted that an accelerating electron orbiting a nucleus should radiate energy continuously and spiral into the nucleus in a fraction of a second—meaning classical atoms could not even exist!",
        },
      ],
    },
    {
      id: "development-of-qm",
      number: "08",
      title: "The Development of Quantum Theory",
      blocks: [
        {
          kind: "paragraph",
          text: "Modern quantum mechanics was built collaboratively across decades by many pioneers—not by any single scientist alone:",
        },
        {
          kind: "interactive",
          widget: "quantum-timeline",
        },
      ],
    },
    {
      id: "why-qm-in-chemistry",
      number: "09",
      title: "Why Quantum Mechanics Matters in Chemistry",
      blocks: [
        {
          kind: "paragraph",
          text: "Every chemical property—why carbon forms four tetrahedral bonds, why oxygen is paramagnetic, why benzene is unusually stable, and why molecules absorb specific colours of light—is governed by how electrons behave quantum mechanically.",
        },
      ],
    },
    {
      id: "bridge-to-mo-theory",
      number: "10",
      title: "How Quantum Mechanics Leads to Molecular Orbital Theory",
      blocks: [
        {
          kind: "paragraph",
          text: "Once you master wavefunctions, the Schrödinger equation, and operators in this module, you will apply them to atoms (Module 3) and then combine atomic orbitals into **molecular orbitals** (Module 4) to explain chemical bonding from first principles.",
        },
      ],
    },
  ],
  workedExamples: [
    {
      number: "01",
      title: "Comparing Atomic and Molecular Scales",
      prompt:
        "Compare the diameter of a hydrogen atom ($\\sim 1.06\\ \\text{\\AA}$) with a water molecule ($\\sim 2.8\\ \\text{\\AA}$) and a $1\\ \\text{mm}$ grain of sand.",
      equation: "1\\ \\text{\\AA} = 10^{-10}\\ \\text{m}",
      steps: [
        {
          text: "Convert $1\\ \\text{mm} = 10^{-3}\\ \\text{m}$ and $1\\ \\text{\\AA} = 10^{-10}\\ \\text{m}$.",
        },
        {
          text: "Ratio: $10^{-3} / 10^{-10} = 10^{7}$ (ten million hydrogen atoms lined up span $1\\ \\text{mm}$).",
        },
      ],
      answer:
        "Molecules are only a few ångströms across—roughly $10^{7}$ times smaller than a $1\\ \\text{mm}$ grain of sand.",
    },
    {
      number: "02",
      title: "Why Classical Physics Fails for Atomic Energy Levels",
      prompt: "Explain why classical physics cannot account for hydrogen's sharp emission lines.",
      equation: "\\Delta E = hf",
      steps: [
        {
          text: "Classical physics allows an orbiting electron to have any continuous energy and radiate continuously while spiraling inward.",
        },
        {
          text: "Sharp spectral lines show that electrons transition only between **discrete quantized energy levels**.",
        },
      ],
      answer:
        "Discrete emission lines require quantized atomic energy levels, which classical mechanics lacks.",
    },
    {
      number: "03",
      title: "Matching Observations to Quantum Concepts",
      prompt:
        "Match (a) glowing blackbody spectrum, (b) threshold frequency for electron ejection, and (c) electron diffraction rings to their quantum explanations.",
      equation: "E = hf, \\quad \\lambda = \\dfrac{h}{p}",
      steps: [
        { text: "(a) Blackbody radiation → **Planck's energy quantization**." },
        { text: "(b) Threshold frequency → **Einstein's photon model** (photoelectric effect)." },
        { text: "(c) Electron diffraction → **de Broglie matter waves**." },
      ],
      answer: "(a) Energy quantization, (b) Photons, (c) Matter waves.",
    },
  ],
  misconceptions: [
    {
      title: "Classical physics is not 'wrong' everywhere—it is a macroscopic limit.",
      explanation:
        "For baseballs and planets, quantum effects are unimaginably tiny, so classical laws work superbly.",
    },
    {
      title: "Quantum mechanics was not invented by a single person.",
      explanation:
        "Planck, Einstein, Bohr, de Broglie, Heisenberg, Schrödinger, Born, and Dirac all contributed essential pieces.",
    },
  ],
  quiz: [
    {
      id: "q1",
      question: "At what physical scale do quantum mechanical effects become essential?",
      options: [
        { key: "A", text: "Planetary orbits (~10¹¹ m)" },
        { key: "B", text: "Atomic and molecular scales (~10⁻¹⁰ m and smaller)" },
        { key: "C", text: "Everyday macroscopic objects (~1 m)" },
        { key: "D", text: "Only inside black holes" },
      ],
      correctKey: "B",
      explanation: "Quantum mechanics is essential at the atomic, molecular, and subatomic scales.",
    },
    {
      id: "q2",
      question: "Which phenomenon did Max Planck explain in 1900 by introducing energy quanta?",
      options: [
        { key: "A", text: "Blackbody radiation" },
        { key: "B", text: "Planetary gravity" },
        { key: "C", text: "Sound waves in air" },
        { key: "D", text: "Ionic crystal melting" },
      ],
      correctKey: "A",
      explanation:
        "Planck resolved the ultraviolet catastrophe in blackbody radiation by quantizing oscillator energies.",
    },
    {
      id: "q3",
      question: "What did atomic line spectra reveal about electrons in atoms?",
      options: [
        { key: "A", text: "Electrons can have any continuous energy" },
        { key: "B", text: "Atoms only allow discrete, quantized energy levels" },
        { key: "C", text: "Atoms emit all wavelengths equally" },
        { key: "D", text: "Electrons are stationary" },
      ],
      correctKey: "B",
      explanation:
        "Sharp spectral lines occur because electrons jump between discrete energy levels.",
    },
    {
      id: "q4",
      question: "Who explained the photoelectric effect using light quanta (photons) in 1905?",
      options: [
        { key: "A", text: "Isaac Newton" },
        { key: "B", text: "Albert Einstein" },
        { key: "C", text: "Johannes Kepler" },
        { key: "D", text: "Robert Boyle" },
      ],
      correctKey: "B",
      explanation: "Einstein proposed light delivers energy in discrete packets E = hf.",
    },
    {
      id: "q5",
      question: "Why couldn't classical electromagnetism explain a stable hydrogen atom?",
      options: [
        {
          key: "A",
          text: "An accelerating orbiting electron would radiate energy continuously and collapse into the nucleus",
        },
        { key: "B", text: "Hydrogen has no protons" },
        { key: "C", text: "Electrons have no charge" },
        { key: "D", text: "Light moves slower than sound" },
      ],
      correctKey: "A",
      explanation:
        "Classical electrodynamics predicts continuous energy loss for an orbiting charge.",
    },
    {
      id: "q6",
      question: "Why is quantum mechanics essential to chemistry?",
      options: [
        {
          key: "A",
          text: "It governs electronic structure, chemical bonding, molecular orbitals, and spectra",
        },
        { key: "B", text: "It replaces the periodic table with classical springs" },
        { key: "C", text: "It only applies to noble gases" },
        { key: "D", text: "It eliminates the need for experiments" },
      ],
      correctKey: "A",
      explanation:
        "Understanding chemical bonds, reactivity, and molecular properties relies directly on quantum mechanics.",
    },
    {
      id: "q7",
      question:
        "What did atomic line spectra (such as hydrogen's Balmer lines) reveal about atoms?",
      options: [
        { key: "A", text: "Atoms emit every possible continuous colour equally" },
        {
          key: "B",
          text: "Electrons in atoms can only transition between discrete allowed energy levels",
        },
        { key: "C", text: "Protons orbit electrons" },
        { key: "D", text: "Light has zero energy" },
      ],
      correctKey: "B",
      explanation:
        "Sharp emission lines occur only at frequencies matching discrete energy differences ΔE = hf.",
    },
    {
      id: "q8",
      question:
        "Who introduced the wave equation that describes stationary and time-dependent quantum states?",
      options: [
        { key: "A", text: "Erwin Schrödinger" },
        { key: "B", text: "John Dalton" },
        { key: "C", text: "Michael Faraday" },
        { key: "D", text: "Robert Boyle" },
      ],
      correctKey: "A",
      explanation: "Erwin Schrödinger formulated the wave equation in 1926.",
    },
  ],
  practiceProblems: [
    {
      number: "01",
      title: "Ultraviolet Catastrophe Concept",
      prompt:
        "Explain in 2–3 sentences why classical physics predicted infinite high-frequency radiation from a hot cavity, and how Planck's hypothesis $E = nhf$ resolved it.",
      solution:
        "Classical equipartition assigned $k_B T$ of average energy to every electromagnetic mode, causing total energy to diverge as frequency $f \\to \\infty$. Planck restricted energy exchange to discrete quanta $hf$; when $hf \\gg k_B T$, high-frequency modes cannot be thermally excited, eliminating the divergence.",
      answer:
        "Quantizing oscillator energy ($E = nhf$) suppresses high-frequency modes when $hf \\gg k_B T$.",
    },
    {
      number: "02",
      title: "Connecting Length Scales to Quantum Effects",
      prompt:
        "Compare the size of a water molecule ($\\sim 0.28\\ \\text{nm}$) to a human hair ($\\sim 70\\ \\mu\\text{m}$). Why does quantum mechanics govern the former but not the latter?",
      solution:
        "Ratio $= 70 \\times 10^{-6} / (0.28 \\times 10^{-9}) = 2.5 \\times 10^5$. At the $0.28\\ \\text{nm}$ molecular scale, electron de Broglie wavelengths match bond lengths, making wave interference and energy quantization dominant.",
      answer:
        "Molecular scale is $2.5 \\times 10^5$ times smaller, matching electron matter wavelengths.",
    },
    {
      number: "03",
      title: "From Quantum Mechanics to Molecular Orbitals",
      prompt:
        "Explain why describing electrons as quantum probability distributions rather than fixed planetary tracks is essential for understanding covalent bonds.",
      solution:
        "Fixed tracks cannot overlap constructively between two nuclei. Quantum wavefunctions delocalize across multiple nuclei and interfere constructively (bonding) or destructively (antibonding).",
      answer: "Delocalized wavefunctions allow constructive orbital overlap between nuclei.",
    },
  ],
  takeaways: [
    "Quantum mechanics describes matter and energy at atomic and subatomic scales.",
    "Blackbody radiation, the photoelectric effect, and atomic line spectra exposed the limits of classical physics.",
    "Quantum theory emerged from contributions by Planck, Einstein, Bohr, de Broglie, Heisenberg, Schrödinger, and others.",
    "Chemistry depends on quantum mechanics to explain orbitals, bonding, and molecular stability.",
  ],
  furtherLearning: [
    {
      moduleLabel: "Module 2 · Lesson 2",
      title: "Classical Physics Versus Quantum Physics",
      description: "Compare deterministic classical trajectories with quantum states.",
      href: "/modules/quantum-mechanics/classical-vs-quantum-physics",
    },
    {
      moduleLabel: "Module 4 · Lesson 1",
      title: "Why Do Atoms Form Chemical Bonds?",
      description: "See how quantum mechanics explains molecular bonding.",
    },
  ],
  references: [
    {
      source: "OpenStax · University Physics Volume 3",
      title: "Chapter 6 — Photons and Matter Waves",
      description:
        "Introductory chapters on blackbody radiation, photons, and early quantum experiments.",
      url: "https://openstax.org/books/university-physics-volume-3/pages/6-introduction",
    },
    {
      source: "MIT OpenCourseWare · 8.04",
      title: "Quantum Physics I",
      description:
        "University-level introduction to quantum phenomena and experimental motivation.",
      url: "https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/",
    },
  ],
  next: {
    label: "Next",
    title: "Lesson 2 — Classical Physics Versus Quantum Physics",
    to: "/modules/quantum-mechanics/classical-vs-quantum-physics",
  },
};

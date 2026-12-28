import type { LessonData } from "./types";

export const QM_LESSON_03: LessonData = {
  id: "02-03",
  eyebrow: "MODULE 02 · LESSON 03",
  title: "Wave-Particle Duality",
  introParagraphs: [
    "Light can behave like a wave and can also show particle-like behaviour. Experiments have also revealed wave-like behaviour in matter.",
    "This surprising connection is called wave-particle duality and is one of the central ideas of quantum mechanics.",
  ],
  readingTime: "30–35 minutes",
  level: "Beginner to Intermediate",
  prerequisite: "Lesson 2 — Classical Physics Versus Quantum Physics",
  moduleTitle: "Introduction to Quantum Mechanics",
  moduleSlug: "quantum-mechanics",
  lessonListHref: "/modules/quantum-mechanics#explore-lessons",
  lessonListLabel: "Return to Module 2 Lesson List",
  objectives: [
    "Understand classical wave behaviour.",
    "Understand particle-like behaviour.",
    "Explain wave-particle duality.",
    "Understand the wave nature of light.",
    "Recognize matter-wave behaviour.",
    "Understand the double-slit experiment conceptually.",
  ],
  sections: [
    {
      id: "classical-waves-particles",
      number: "01",
      title: "Classical Waves vs. Classical Particles",
      blocks: [
        {
          kind: "paragraph",
          text: "In classical physics, **waves** spread across space and exhibit **interference** and **diffraction**, while **particles** are localized objects with definite positions that strike a detector at single points.",
        },
      ],
    },
    {
      id: "light-wave-and-particle",
      number: "02",
      title: "Wave and Particle Behaviour of Light",
      blocks: [
        {
          kind: "paragraph",
          text: "Young's double-slit experiment proved light interferes like a wave, yet the photoelectric effect proved light delivers energy in discrete packets called **photons** ($E = hf$).",
        },
      ],
    },
    {
      id: "wave-particle-duality",
      number: "03",
      title: "Wave-Particle Duality & Matter Waves",
      blocks: [
        {
          kind: "paragraph",
          text: "**Wave-particle duality** means quantum objects—photons, electrons, even whole molecules—are neither tiny classical balls nor ordinary water waves. They propagate according to wave-like quantum amplitudes yet register as localized particle-like impacts when detected.",
        },
      ],
    },
    {
      id: "double-slit",
      number: "04",
      title: "The Double-Slit Experiment",
      blocks: [
        {
          kind: "paragraph",
          text: "Even when electrons are fired **one at a time** through two slits, individual dots build up an interference pattern over thousands of detections! The conceptual visualization below illustrates how slit configuration changes experimental outcomes (as a conceptual model rather than a full apparatus simulation):",
        },
        {
          kind: "interactive",
          widget: "double-slit",
        },
      ],
    },
    {
      id: "importance-in-chemistry",
      number: "05",
      title: "Importance in Chemistry",
      blocks: [
        {
          kind: "paragraph",
          text: "Because electrons behave as waves around nuclei, only standing-wave-like states fit cleanly—explaining why atoms have discrete orbitals and why overlapping atomic orbitals interfere constructively (bonding) or destructively (antibonding).",
        },
        {
          kind: "interactive",
          widget: "wf-superposition",
        },
      ],
    },
  ],
  workedExamples: [
    {
      number: "01",
      title: "Identifying Wave-Like Behaviour",
      prompt: "Which experimental observation demonstrates wave-like behaviour of electrons?",
      equation: "\\text{Constructive & destructive interference}",
      steps: [
        {
          text: "When an electron beam passes through a crystal or double slit, alternating bright and dark diffraction fringes appear.",
        },
      ],
      answer: "Electron diffraction / double-slit interference fringes.",
    },
    {
      number: "02",
      title: "Identifying Particle-Like Behaviour",
      prompt: "Which observation demonstrates particle-like behaviour of light?",
      equation: "E = hf",
      steps: [
        {
          text: "In the photoelectric effect and single-photon detectors, light transfers energy in discrete localized packets.",
        },
      ],
      answer: "Discrete photon clicks and threshold-frequency electron ejection.",
    },
    {
      number: "03",
      title: "Interpreting an Interference Pattern",
      prompt: "Why do dark fringes appear on the screen when both slits are open?",
      equation: "\\psi_{\\text{total}} = \\psi_1 + \\psi_2",
      steps: [
        {
          text: "At dark fringes, the two path amplitudes arrive out of phase and cancel via **destructive interference**, making $|\\psi_1 + \\psi_2|^2 = 0$.",
        },
      ],
      answer: "Destructive interference of quantum probability amplitudes.",
    },
  ],
  misconceptions: [
    {
      title: "Quantum objects are not switching back and forth between a ball and a water wave.",
      explanation:
        "They are quantum entities described by wavefunctions that yield localized detection events.",
    },
    {
      title: "Interference does not require multiple electrons colliding with each other.",
      explanation: "Single electrons sent one by one still form an interference pattern over time.",
    },
  ],
  quiz: [
    {
      id: "q1",
      question: "What does wave-particle duality describe?",
      options: [
        {
          key: "A",
          text: "Quantum entities exhibit both wave-like interference and particle-like discrete detection",
        },
        { key: "B", text: "Waves only exist in water" },
        { key: "C", text: "Particles travel only in straight classical lines" },
        { key: "D", text: "Photons have large rest mass" },
      ],
      correctKey: "A",
      explanation:
        "Both light and matter display wave-like propagation and particle-like detection.",
    },
    {
      id: "q2",
      question:
        "In a double-slit experiment with electrons sent one by one, what appears after many detections?",
      options: [
        { key: "A", text: "An interference pattern of bright and dark fringes" },
        { key: "B", text: "Only one narrow dot in the center" },
        { key: "C", text: "Uniform darkness" },
        { key: "D", text: "Nothing reaches the screen" },
      ],
      correctKey: "A",
      explanation:
        "Each electron interferes with itself as a probability wave before being detected at a point.",
    },
    {
      id: "q3",
      question: "What happens if we measure which slit each electron passes through?",
      options: [
        { key: "A", text: "The interference fringes disappear" },
        { key: "B", text: "The fringes become twice as sharp" },
        { key: "C", text: "Electrons stop moving" },
        { key: "D", text: "Photon frequency doubles" },
      ],
      correctKey: "A",
      explanation:
        "Which-path measurement destroys two-path coherence, eliminating interference fringes.",
    },
    {
      id: "q4",
      question: "Which phenomenon shows light's particle-like nature?",
      options: [
        { key: "A", text: "The photoelectric effect" },
        { key: "B", text: "Refraction in a lens only" },
        { key: "C", text: "Shadow edges" },
        { key: "D", text: "Sound echoes" },
      ],
      correctKey: "A",
      explanation:
        "The photoelectric effect shows light transfers energy in discrete photon quanta.",
    },
    {
      id: "q5",
      question: "Are electrons literally tiny billiard balls or literal water waves?",
      options: [
        { key: "A", text: "Neither—they are quantum objects described by wavefunctions" },
        { key: "B", text: "Yes, tiny solid spheres" },
        { key: "C", text: "Yes, classical water ripples" },
        { key: "D", text: "They are purely magnetic fields" },
      ],
      correctKey: "A",
      explanation: "Classical analogies only capture aspects of quantum behaviour.",
    },
    {
      id: "q6",
      question: "How does wave-particle duality connect to chemical bonding?",
      options: [
        {
          key: "A",
          text: "Orbital wave interference determines bonding and antibonding molecular orbitals",
        },
        { key: "B", text: "It eliminates chemical bonds" },
        { key: "C", text: "It makes all molecules linear" },
        { key: "D", text: "It applies only to solids" },
      ],
      correctKey: "A",
      explanation:
        "Constructive and destructive interference of electron wavefunctions underlies MO theory.",
    },
    {
      id: "q7",
      question:
        "In the double-slit experiment with electrons sent ONE at a time, what appears after thousands of detections?",
      options: [
        { key: "A", text: "Only two solid bands behind the slits" },
        { key: "B", text: "An interference pattern built up from individual localized dots" },
        { key: "C", text: "A single dot at the center" },
        { key: "D", text: "Nothing reaches the screen" },
      ],
      correctKey: "B",
      explanation:
        "Each electron lands at a single spot (particle-like detection), yet the spatial distribution follows wave interference.",
    },
    {
      id: "q8",
      question:
        "What happens to the double-slit interference fringes if a physical detector determines which slit each electron passed through?",
      options: [
        { key: "A", text: "The fringes become brighter" },
        {
          key: "B",
          text: "The interference pattern disappears, leaving a sum of two single-slit patterns",
        },
        { key: "C", text: "The wavelength doubles" },
        { key: "D", text: "Electrons turn into photons" },
      ],
      correctKey: "B",
      explanation:
        "Acquiring which-path information destroys the coherent phase relationship needed for interference.",
    },
  ],
  practiceProblems: [
    {
      number: "01",
      title: "Photon Wavelength, Frequency, and Momentum",
      prompt:
        "A laser emits blue photons of wavelength $\\lambda = 450\\ \\text{nm}$. Calculate their frequency $f$, energy $E$ (in J), and momentum $p$.",
      solution:
        "$f = c/\\lambda = (2.998 \\times 10^8) / (450 \\times 10^{-9}) = 6.66 \\times 10^{14}\\ \\text{Hz}$. $E = hf = 4.41 \\times 10^{-19}\\ \\text{J}$. $p = h/\\lambda = 1.47 \\times 10^{-27}\\ \\text{kg}\\cdot\\text{m/s}$.",
      answer:
        "$f = 6.66 \\times 10^{14}\\ \\text{Hz}$, $E = 4.41 \\times 10^{-19}\\ \\text{J}$, $p = 1.47 \\times 10^{-27}\\ \\text{kg}\\cdot\\text{m/s}$.",
    },
    {
      number: "02",
      title: "Which-Path Measurement Without Consciousness",
      prompt:
        "Explain why placing a physical photon-scattering detector at one slit removes interference even if no human ever reads the detector.",
      solution:
        "Interaction with the detector entangles the electron's path with a physical record in the environment, destroying phase coherence between the two slit amplitudes regardless of human observation.",
      answer:
        "Physical entanglement/decoherence with the detector removes interference, not human consciousness.",
    },
    {
      number: "03",
      title: "Single-Electron Interference",
      prompt:
        "Why does firing electrons one by one disprove the idea that interference comes from electrons bumping into each other?",
      solution:
        "With only one electron in the apparatus at a time, there is no second electron to collide with—each electron's own probability amplitude passes through both slits and interferes with itself.",
      answer: "Each individual electron interferes with itself via both slit amplitudes.",
    },
  ],
  takeaways: [
    "Wave-particle duality applies to both light (photons) and matter (electrons).",
    "Quantum objects are neither classical balls nor classical water waves.",
    "The double-slit experiment reveals wave interference alongside localized particle detection.",
  ],
  furtherLearning: [
    {
      moduleLabel: "Module 2 · Lesson 2",
      title: "Classical Physics Versus Quantum Physics",
      description: "Revisit deterministic vs probabilistic physics.",
      href: "/modules/quantum-mechanics/classical-vs-quantum-physics",
    },
    {
      moduleLabel: "Module 2 · Lesson 4",
      title: "Photoelectric Effect",
      description: "Study photon energy E = hf quantitatively.",
      href: "/modules/quantum-mechanics/photoelectric-effect",
    },
  ],
  references: [
    {
      source: "OpenStax · University Physics Volume 3",
      title: "Chapter 6 — Photons and Matter Waves",
      description: "Wave-particle duality and double-slit diffraction of electrons.",
      url: "https://openstax.org/books/university-physics-volume-3/pages/6-introduction",
    },
    {
      source: "MIT OpenCourseWare · 8.04",
      title: "Quantum Physics I",
      description: "Conceptual foundations of two-slit interference and superposition.",
      url: "https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/",
    },
  ],
  previous: {
    label: "Previous",
    title: "Lesson 2 — Classical Physics Versus Quantum Physics",
    to: "/modules/quantum-mechanics/classical-vs-quantum-physics",
  },
  next: {
    label: "Next",
    title: "Lesson 4 — Photoelectric Effect",
    to: "/modules/quantum-mechanics/photoelectric-effect",
  },
};

import type { LessonData } from "./types";

export const WAVES_LESSON: LessonData = {
  id: "01-10",
  eyebrow: "MODULE 01 · LESSON 10",
  title: "Waves, Frequency, Wavelength and Amplitude",
  introParagraphs: [
    "Waves are central to understanding quantum mechanics. Light, sound, and many other physical phenomena can be described using wave properties. In quantum mechanics, wavefunctions are mathematical objects that carry information about quantum states.",
  ],
  readingTime: "30–35 minutes",
  level: "Beginner",
  prerequisite: "Lesson 9 — Classical Mechanics and Energy",
  moduleTitle: "Mathematical and Physical Foundations",
  moduleSlug: "mathematical-foundations",
  lessonListHref: "/modules/mathematical-foundations#explore-lessons",
  lessonListLabel: "Return to Module 1 Lesson List",
  objectives: [
    "Understand what a wave is.",
    "Distinguish transverse and longitudinal waves.",
    "Understand amplitude.",
    "Understand wavelength.",
    "Understand frequency and period.",
    "Understand wave speed.",
    "Interpret basic wave equations.",
    "Recognize the importance of waves in quantum mechanics.",
  ],
  sections: [
    {
      id: "what-is-wave",
      number: "01",
      title: "What Is a Wave?",
      blocks: [
        {
          kind: "paragraph",
          text: "A **wave** is a disturbance or oscillation that transfers **energy** through space or a medium without permanently transporting matter from one place to another.",
        },
      ],
    },
    {
      id: "transverse-longitudinal",
      number: "02",
      title: "Transverse and Longitudinal Waves",
      blocks: [
        {
          kind: "list",
          items: [
            "**Transverse waves:** oscillations are **perpendicular** to the direction the wave travels (such as electromagnetic light waves or ripples on a string).",
            "**Longitudinal waves:** oscillations are **parallel** to the direction of travel, creating alternating compressions and rarefactions (such as sound waves in air).",
          ],
        },
      ],
    },
    {
      id: "amplitude",
      number: "03",
      title: "Amplitude",
      blocks: [
        {
          kind: "paragraph",
          text: "For a simple oscillation, **amplitude** ($A$) is the maximum displacement from the equilibrium (center) position. Larger amplitude means a taller wave carrying more energy.",
        },
      ],
    },
    {
      id: "wavelength",
      number: "04",
      title: "Wavelength",
      blocks: [
        {
          kind: "paragraph",
          text: "**Wavelength** ($\\lambda$, Greek lambda) is the spatial distance between two consecutive identical points on a wave—for example, crest to crest or trough to trough.",
        },
      ],
    },
    {
      id: "frequency-and-period",
      number: "05",
      title: "Frequency and Period",
      blocks: [
        {
          kind: "paragraph",
          text: "The **period** ($T$) is the time for one complete cycle in seconds. The **frequency** ($f$) is the number of cycles per second in Hertz ($\text{Hz} = \text{s}^{-1}$):",
        },
        {
          kind: "equation",
          tex: "f = \\dfrac{1}{T}",
        },
      ],
    },
    {
      id: "wave-speed",
      number: "06",
      title: "Wave Speed",
      blocks: [
        {
          kind: "paragraph",
          text: "Because a wave travels one full wavelength $\\lambda$ during one period $T$, its wave speed $v$ equals:",
        },
        {
          kind: "equation",
          tex: "v = f\\lambda",
          caption:
            "When frequency $f$ and wavelength $\\lambda$ are adjusted independently, wave speed $v$ changes accordingly; when a medium fixes $v$ (like light in vacuum, $c$), increasing $f$ shortens $\\lambda$.",
        },
        {
          kind: "interactive",
          widget: "wave-properties",
        },
      ],
    },
    {
      id: "sinusoidal-waves",
      number: "07",
      title: "Sinusoidal Waves",
      blocks: [
        {
          kind: "paragraph",
          text: "A traveling sinusoidal wave is written cleanly as a function of position $x$ and time $t$:",
        },
        {
          kind: "equation",
          tex: "y(x, t) = A\\sin(kx - \\omega t + \\phi)",
        },
        {
          kind: "notation",
          items: [
            { symbol: "A", meaning: "Amplitude (maximum displacement)." },
            { symbol: "k = 2\\pi / \\lambda", meaning: "Wave number (spatial radians per meter)." },
            { symbol: "\\omega = 2\\pi f", meaning: "Angular frequency (radians per second)." },
            { symbol: "\\phi", meaning: "Phase constant setting the starting offset." },
          ],
        },
      ],
    },
    {
      id: "standing-waves",
      number: "08",
      title: "Standing Waves",
      blocks: [
        {
          kind: "paragraph",
          text: "When a wave is confined between fixed boundaries (like a guitar string), only discrete wavelengths fit cleanly, creating **standing waves** with stationary **nodes** (zero amplitude) and oscillating **antinodes** (maximum amplitude).",
        },
        {
          kind: "interactive",
          widget: "standing-wave",
        },
      ],
    },
    {
      id: "wave-interference",
      number: "09",
      title: "Wave Interference",
      blocks: [
        {
          kind: "paragraph",
          text: "When two waves overlap, their displacements add together (superposition). Aligned crests produce **constructive interference** (larger wave); opposite phases cancel out via **destructive interference**.",
        },
        {
          kind: "interactive",
          widget: "wave-interference",
        },
      ],
    },
    {
      id: "waves-and-quantum-chemistry",
      number: "10",
      title: "Waves and Quantum Chemistry",
      blocks: [
        {
          kind: "paragraph",
          text: "Wave concepts prepare you directly for Module 2 and Module 4:",
        },
        {
          kind: "list",
          items: [
            "**de Broglie matter waves & wave-particle duality:** Particles exhibit interference characterized by $\\lambda = h/p$.",
            "**Wavefunctions & atomic orbitals:** Confined electrons form standing-wave-like quantum states with nodes.",
            "**Molecular orbitals:** Constructive and destructive interference of atomic orbital signs creates bonding and antibonding molecular orbitals.",
          ],
        },
        {
          kind: "quote",
          text: "Important distinction: A quantum wavefunction ψ(x) is a mathematical probability-amplitude function—not simply a physical wave rippling through space like a water wave.",
        },
      ],
    },
  ],
  workedExamples: [
    {
      number: "01",
      title: "Frequency from Period",
      prompt: "Find the frequency of a wave with period $T = 0.02\\ \\text{s}$.",
      equation: "f = \\dfrac{1}{T}",
      steps: [{ text: "Divide $1$ by $0.02$:", tex: "f = \\dfrac{1}{0.02} = 50\\ \\text{Hz}" }],
      answer: "$50\\ \\text{Hz}$",
    },
    {
      number: "02",
      title: "Wavelength from Speed and Frequency",
      prompt: "Find $\\lambda$ if $v = 340\\ \\text{m/s}$ and $f = 170\\ \\text{Hz}$.",
      equation: "\\lambda = \\dfrac{v}{f}",
      steps: [
        { text: "Divide speed by frequency:", tex: "\\lambda = \\dfrac{340}{170} = 2\\ \\text{m}" },
      ],
      answer: "$2\\ \\text{m}$",
    },
    {
      number: "03",
      title: "Wave Speed",
      prompt: "Calculate $v$ when $f = 5\\ \\text{Hz}$ and $\\lambda = 3\\ \\text{m}$.",
      equation: "v = f\\lambda",
      steps: [{ text: "Multiply:", tex: "v = 5 \\times 3 = 15\\ \\text{m/s}" }],
      answer: "$15\\ \\text{m/s}$",
    },
    {
      number: "04",
      title: "Wave Number and Angular Frequency",
      prompt: "Find $k$ and $\\omega$ for $\\lambda = 2\\pi\\ \\text{m}$ and $f = 3\\ \\text{Hz}$.",
      equation: "k = \\dfrac{2\\pi}{\\lambda}, \\quad \\omega = 2\\pi f",
      steps: [
        {
          text: "Compute $k$ and $\\omega$:",
          tex: "k = \\dfrac{2\\pi}{2\\pi} = 1\\ \\text{rad/m}, \\qquad \\omega = 2\\pi(3) = 6\\pi\\ \\text{rad/s}",
        },
      ],
      answer: "$k = 1\\ \\text{rad/m}$, $\\omega = 6\\pi\\ \\text{rad/s}$",
    },
    {
      number: "05",
      title: "Interpreting a Sinusoidal Wave Equation",
      prompt: "For $y(x, t) = 0.5\\sin(4x - 8t)$, identify amplitude $A$, $k$, and $\\omega$.",
      equation: "y(x, t) = A\\sin(kx - \\omega t)",
      steps: [{ text: "Match coefficients directly: $A = 0.5$, $k = 4$, and $\\omega = 8$." }],
      answer: "$A = 0.5$, $k = 4$, $\\omega = 8$",
    },
  ],
  misconceptions: [
    {
      title: "Waves transfer energy, not net matter.",
      explanation:
        "Particles in a medium oscillate locally while the wave pattern travels forward.",
    },
    {
      title: "A quantum wavefunction is not a physical water wave.",
      explanation:
        "ψ(x) is a mathematical object whose squared magnitude |ψ(x)|² gives probability density.",
    },
  ],
  quiz: [
    {
      id: "q1",
      question: "What is the relationship between frequency f and period T?",
      options: [
        { key: "A", text: "f = 1 / T" },
        { key: "B", text: "f = T²" },
        { key: "C", text: "f = 2πT" },
        { key: "D", text: "f = T − 1" },
      ],
      correctKey: "A",
      explanation:
        "Frequency is the number of cycles per second, which is the reciprocal of the period T.",
    },
    {
      id: "q2",
      question: "If a wave has frequency 10 Hz and wavelength 2 m, what is its wave speed?",
      options: [
        { key: "A", text: "5 m/s" },
        { key: "B", text: "20 m/s" },
        { key: "C", text: "12 m/s" },
        { key: "D", text: "0.2 m/s" },
      ],
      correctKey: "B",
      explanation: "v = fλ = 10 × 2 = 20 m/s.",
    },
    {
      id: "q3",
      question: "In a standing wave, what is a node?",
      options: [
        { key: "A", text: "A point of zero amplitude that stays fixed" },
        { key: "B", text: "The highest crest of the wave" },
        { key: "C", text: "The wave speed" },
        { key: "D", text: "The total energy" },
      ],
      correctKey: "A",
      explanation:
        "Nodes are points where destructive interference keeps displacement permanently zero.",
    },
    {
      id: "q4",
      question: "What happens during constructive interference of two identical waves?",
      options: [
        { key: "A", text: "Their amplitudes add to produce a larger wave" },
        { key: "B", text: "They cancel completely to zero" },
        { key: "C", text: "Their frequency becomes zero" },
        { key: "D", text: "They stop moving" },
      ],
      correctKey: "A",
      explanation: "When waves align in phase, their displacements add constructively.",
    },
    {
      id: "q5",
      question: "In y(x, t) = A sin(kx − ωt + φ), what does k equal?",
      options: [
        { key: "A", text: "2π / λ" },
        { key: "B", text: "2πf" },
        { key: "C", text: "A / 2" },
        { key: "D", text: "1 / T" },
      ],
      correctKey: "A",
      explanation: "The wave number k is defined as 2π / λ.",
    },
    {
      id: "q6",
      question: "How do standing-wave ideas connect to atomic and molecular orbitals?",
      options: [
        {
          key: "A",
          text: "Confined quantum states have discrete energies and nodal surfaces, and orbitals interfere constructively/destructively",
        },
        { key: "B", text: "Electrons move like ocean tides" },
        { key: "C", text: "Orbitals have zero wavelength" },
        { key: "D", text: "Quantum mechanics removes all nodes" },
      ],
      correctKey: "A",
      explanation:
        "Quantization and bonding/antibonding orbital formation rely directly on wave interference and nodal structure.",
    },
  ],
  takeaways: [
    "Waves transfer energy via oscillations characterized by amplitude A, wavelength λ, period T, and frequency f = 1/T.",
    "Wave speed satisfies v = fλ.",
    "Sinusoidal waves follow y(x, t) = A sin(kx − ωt + φ) with k = 2π/λ and ω = 2πf.",
    "Standing waves exhibit fixed nodes and discrete harmonics.",
    "Constructive and destructive interference underpin bonding and antibonding orbitals.",
  ],
  furtherLearning: [
    {
      moduleLabel: "Module 1 · Lesson 9",
      title: "Classical Mechanics and Energy",
      description: "Revisit energy conservation and harmonic motion.",
      href: "/modules/mathematical-foundations/classical-mechanics-energy",
    },
    {
      moduleLabel: "Module 2 · Lesson 3",
      title: "Wave-Particle Duality",
      description: "Begin Module 2 by exploring de Broglie waves and quantum interference.",
    },
    {
      moduleLabel: "Module 4 · Lesson 4",
      title: "Constructive and Destructive Wave Interference",
      description: "See how wave interference builds bonding and antibonding molecular orbitals.",
    },
  ],
  references: [
    {
      source: "OpenStax · University Physics Volume 1",
      title: "Section 16.1 — Traveling Waves",
      description:
        "Comprehensive introduction to wave speed, frequency, wavelength, and sinusoidal wave equations.",
      url: "https://openstax.org/books/university-physics-volume-1/pages/16-1-traveling-waves",
    },
    {
      source: "Khan Academy · Physics",
      title: "Oscillations and Mechanical Waves",
      description:
        "Visual lessons on transverse/longitudinal waves, standing waves, and interference.",
      url: "https://www.khanacademy.org/science/physics",
    },
  ],
  previous: {
    label: "Previous",
    title: "Lesson 9 — Classical Mechanics and Energy",
    to: "/modules/mathematical-foundations/classical-mechanics-energy",
  },
  continueModule: {
    title: "Continue to Module 2: Introduction to Quantum Mechanics",
    to: "/modules/$moduleId",
    params: { moduleId: "quantum-mechanics" },
  },
};

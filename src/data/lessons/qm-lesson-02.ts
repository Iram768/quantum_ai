import type { LessonData } from "./types";

export const QM_LESSON_02: LessonData = {
  id: "02-02",
  eyebrow: "MODULE 02 · LESSON 02",
  title: "Classical Physics Versus Quantum Physics",
  introParagraphs: [
    "Classical physics and quantum physics describe nature in different ways. Classical mechanics is extremely successful for everyday objects, while quantum mechanics is required to understand atomic and molecular systems.",
  ],
  readingTime: "25–30 minutes",
  level: "Beginner to Intermediate",
  prerequisite: "Lesson 1 — What Is Quantum Mechanics and Why Do We Need It?",
  moduleTitle: "Introduction to Quantum Mechanics",
  moduleSlug: "quantum-mechanics",
  lessonListHref: "/modules/quantum-mechanics#explore-lessons",
  lessonListLabel: "Return to Module 2 Lesson List",
  objectives: [
    "Understand classical physical descriptions.",
    "Understand quantum physical descriptions.",
    "Compare deterministic and probabilistic predictions.",
    "Understand the role of measurement.",
    "Recognize the limits of classical physics.",
    "Understand why quantum mechanics is important in chemistry.",
  ],
  sections: [
    {
      id: "classical-mechanics",
      number: "01",
      title: "Classical Mechanics",
      blocks: [
        {
          kind: "paragraph",
          text: "In classical mechanics, an object's state at any instant is completely specified by its exact **position** $x(t)$ and **momentum** $p(t)$. Knowing the forces gives you its future path forever.",
        },
      ],
    },
    {
      id: "deterministic-vs-probabilistic",
      number: "02",
      title: "Deterministic vs. Probabilistic Predictions",
      blocks: [
        {
          kind: "paragraph",
          text: "Classical mechanics is **deterministic**: identical starting conditions always yield one identical trajectory. Quantum mechanics is **probabilistic**—not because it is vague or arbitrary, but because a quantum state $\\psi$ encodes exact **probabilities** for each possible measurement outcome.",
        },
        {
          kind: "interactive",
          widget: "classical-vs-quantum",
        },
      ],
    },
    {
      id: "quantum-states-and-quantization",
      number: "03",
      title: "Quantum States, Quantized Energy, and Measurement",
      blocks: [
        {
          kind: "paragraph",
          text: "Instead of a continuous range of energies, bound quantum systems—like electrons in atoms or molecules—occupy **discrete energy levels**. When a measurement is performed, we obtain one of the allowed eigenvalues with a probability governed by the quantum state.",
        },
        {
          kind: "interactive",
          widget: "energy-levels",
        },
      ],
    },
    {
      id: "correspondence-principle",
      number: "04",
      title: "The Correspondence Principle",
      blocks: [
        {
          kind: "paragraph",
          text: "Formulated by Niels Bohr, the **correspondence principle** states that quantum mechanics must reproduce classical physics in the limit of large masses, large quantum numbers, or everyday macroscopic scales.",
        },
      ],
    },
    {
      id: "applications-in-chemistry",
      number: "05",
      title: "Applications in Quantum Chemistry",
      blocks: [
        {
          kind: "paragraph",
          text: "In chemistry, we cannot treat electrons as tiny planets orbiting nuclei. Describing electrons as probabilistic quantum states explains atomic shell structure, covalent bonding, and spectroscopic transitions.",
        },
      ],
    },
  ],
  workedExamples: [
    {
      number: "01",
      title: "Comparing Classical and Quantum Particles",
      prompt:
        "Contrast how a classical ball in a box and an electron in a nanoscale box are described.",
      equation: "E_n = \\dfrac{n^{2} h^{2}}{8mL^{2}}",
      steps: [
        { text: "A classical ball can sit motionless ($E = 0$) or move at any continuous speed." },
        {
          text: "A quantum electron in a 1D box can only occupy discrete energies $E_1, E_2, \\dots$ and has a minimum zero-point energy $E_1 > 0$.",
        },
      ],
      answer:
        "Classical particles have continuous energy and exact paths; quantum particles have quantized energies and probability distributions.",
    },
    {
      number: "02",
      title: "Interpreting an Energy-Level Diagram",
      prompt:
        "If a system has discrete levels $E_1 = 1\\ \\text{eV}$ and $E_2 = 4\\ \\text{eV}$, can a measurement return $2.5\\ \\text{eV}$?",
      equation: "\\Delta E = E_2 - E_1 = 3\\ \\text{eV}",
      steps: [
        {
          text: "Energy measurements of stationary states only return allowed eigenvalues ($1\\ \\text{eV}$ or $4\\ \\text{eV}$).",
        },
      ],
      answer:
        "No—$2.5\\ \\text{eV}$ lies between allowed levels and is not an eigenvalue of the system.",
    },
    {
      number: "03",
      title: "Deterministic vs. Probabilistic",
      prompt: "Does 'probabilistic' in quantum mechanics mean 'completely random with no rules'?",
      equation: "P(x) = |\\psi(x)|^{2}",
      steps: [
        {
          text: "Quantum mechanics predicts exact probability distributions from $\\psi(x)$—for example, high probability near orbital lobes and zero probability at nodes.",
        },
      ],
      answer:
        "No—quantum mechanics gives precise, reproducible probabilities governed by the wavefunction.",
    },
  ],
  misconceptions: [
    {
      title: "Quantum randomness is not pure guesswork.",
      explanation:
        "The wavefunction evolves deterministically and predicts exact probability distributions.",
    },
    {
      title: "Classical and quantum physics are not disconnected worlds.",
      explanation:
        "Via the correspondence principle, quantum predictions smoothly match classical mechanics at macroscopic scales.",
    },
  ],
  quiz: [
    {
      id: "q1",
      question: "How does classical mechanics describe the state of a particle?",
      options: [
        { key: "A", text: "Using exact position x(t) and momentum p(t)" },
        { key: "B", text: "Using only a wavefunction" },
        { key: "C", text: "Using discrete quantum numbers only" },
        { key: "D", text: "Using probability density alone" },
      ],
      correctKey: "A",
      explanation: "Classical mechanics specifies exact trajectories via position and momentum.",
    },
    {
      id: "q2",
      question: "What does 'probabilistic prediction' mean in quantum mechanics?",
      options: [
        { key: "A", text: "Outcomes follow precise probabilities determined by the quantum state" },
        { key: "B", text: "Physics has no mathematical laws" },
        { key: "C", text: "Every outcome is always 50/50" },
        { key: "D", text: "Energy is never conserved" },
      ],
      correctKey: "A",
      explanation:
        "Quantum theory predicts exact probability distributions for measurement outcomes.",
    },
    {
      id: "q3",
      question: "What does the correspondence principle state?",
      options: [
        {
          key: "A",
          text: "Quantum predictions reproduce classical physics in the macroscopic limit",
        },
        { key: "B", text: "Electrons move in circular classical orbits" },
        { key: "C", text: "Planck's constant is infinite" },
        { key: "D", text: "All energies are continuous" },
      ],
      correctKey: "A",
      explanation:
        "In the limit of large masses or large quantum numbers, quantum behaviour approaches classical behaviour.",
    },
    {
      id: "q4",
      question: "In a bound quantum system, allowed energy values are typically:",
      options: [
        { key: "A", text: "Discrete (quantized)" },
        { key: "B", text: "Always zero" },
        { key: "C", text: "Strictly negative integers" },
        { key: "D", text: "Unmeasurable" },
      ],
      correctKey: "A",
      explanation: "Confinement leads to discrete quantized energy levels.",
    },
    {
      id: "q5",
      question:
        "Why can't an electron in an atom be modeled accurately as a tiny classical planet?",
      options: [
        {
          key: "A",
          text: "Electrons exhibit wave-like behaviour, quantized energies, and probability distributions",
        },
        { key: "B", text: "Electrons have no mass" },
        { key: "C", text: "Gravity is stronger than electricity inside atoms" },
        { key: "D", text: "Nuclei have no charge" },
      ],
      correctKey: "A",
      explanation:
        "Atomic electrons obey quantum wave mechanics rather than classical orbital mechanics.",
    },
    {
      id: "q6",
      question: "For a baseball thrown across a field, which description is most practical?",
      options: [
        { key: "A", text: "Classical mechanics" },
        { key: "B", text: "Solving the many-electron Schrödinger equation" },
        { key: "C", text: "Bohr's hydrogen formula" },
        { key: "D", text: "Neither works" },
      ],
      correctKey: "A",
      explanation:
        "At macroscopic scales, quantum effects are negligible and classical mechanics is extraordinarily accurate.",
    },
  ],
  takeaways: [
    "Classical mechanics uses deterministic trajectories (x, p) and continuous energies.",
    "Quantum mechanics uses wavefunctions, quantized energies, and precise probabilities.",
    "The correspondence principle bridges quantum and classical physics at macroscopic scales.",
  ],
  furtherLearning: [
    {
      moduleLabel: "Module 2 · Lesson 1",
      title: "What Is Quantum Mechanics and Why Do We Need It?",
      description: "Revisit the experimental motivations for quantum theory.",
      href: "/modules/quantum-mechanics/what-is-quantum-mechanics",
    },
    {
      moduleLabel: "Module 2 · Lesson 3",
      title: "Wave-Particle Duality",
      description: "Explore how light and matter exhibit both wave and particle properties.",
      href: "/modules/quantum-mechanics/wave-particle-duality",
    },
  ],
  references: [
    {
      source: "OpenStax · University Physics Volume 3",
      title: "Chapter 7 — Quantum Mechanics",
      description: "Introduction to quantum states, probabilities, and classical limits.",
      url: "https://openstax.org/books/university-physics-volume-3/pages/7-introduction",
    },
    {
      source: "MIT OpenCourseWare · 8.04",
      title: "Quantum Physics I",
      description: "Lectures contrasting classical and quantum descriptions of nature.",
      url: "https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/",
    },
  ],
  previous: {
    label: "Previous",
    title: "Lesson 1 — What Is Quantum Mechanics and Why Do We Need It?",
    to: "/modules/quantum-mechanics/what-is-quantum-mechanics",
  },
  next: {
    label: "Next",
    title: "Lesson 3 — Wave-Particle Duality",
    to: "/modules/quantum-mechanics/wave-particle-duality",
  },
};

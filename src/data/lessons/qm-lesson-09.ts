import type { LessonData } from "./types";

export const QM_LESSON_09: LessonData = {
  id: "02-09",
  eyebrow: "MODULE 02 · LESSON 09",
  title: "Probability Density",
  introParagraphs: [
    "In 1926, Max Born unlocked the physical link between Schrödinger's abstract wavefunction ψ and laboratory measurements: while ψ itself can be negative or complex, the squared magnitude |ψ|² gives the probability density of finding the particle.",
    "Distinguishing probability density from probability—and knowing how to integrate |ψ(x)|² over an interval—is the mathematical key to understanding electron clouds and atomic orbitals.",
  ],
  readingTime: "25–30 minutes",
  level: "Intermediate",
  prerequisite: "Lesson 8 — Wavefunctions and Their Physical Meaning",
  moduleTitle: "Introduction to Quantum Mechanics",
  moduleSlug: "quantum-mechanics",
  lessonListHref: "/modules/quantum-mechanics#explore-lessons",
  lessonListLabel: "Return to Module 2 Lesson List",
  objectives: [
    "State the Born interpretation linking |ψ(x)|² to probability density.",
    "Distinguish probability density (per unit length/volume) from actual probability.",
    "Calculate the probability of finding a particle in a finite interval [a, b] by integrating |ψ(x)|².",
    "Understand |ψ|² = ψ*ψ for complex wavefunctions.",
    "Identify regions of high electron density and zero-probability nodes.",
  ],
  sections: [
    {
      id: "born-rule",
      number: "01",
      title: "Max Born's Statistical Interpretation",
      blocks: [
        {
          kind: "paragraph",
          text: "For a 1D normalized wavefunction $\\psi(x)$, **Max Born** proposed that the probability $dP$ of detecting the particle inside a tiny interval $[x, x + dx]$ is:",
        },
        {
          kind: "equation",
          tex: "dP = |\\psi(x)|^2\\,dx = \\psi^*(x)\\psi(x)\\,dx",
          caption:
            "Here $\\psi^*(x)$ is the complex conjugate of $\\psi(x)$. For real wavefunctions, $|\\psi(x)|^2 = [\\psi(x)]^2$.",
        },
        {
          kind: "paragraph",
          text: "Notice the units: in 1D, probability $dP$ is dimensionless, so $|\\psi(x)|^2$ has units of **inverse length** ($\\text{m}^{-1}$). In 3D, probability is $|\\psi(x,y,z)|^2\\,dV$, so $|\\psi|^2$ has units of **inverse volume** ($\\text{m}^{-3}$)—literally a spatial **probability density**.",
        },
      ],
    },
    {
      id: "density-vs-probability",
      number: "02",
      title: "Probability Density vs. Actual Probability",
      blocks: [
        {
          kind: "paragraph",
          text: "A single geometric point $x = x_0$ has width $dx = 0$, so the probability of finding a particle at *exactly* $x_0$ is zero! Meaningful probabilities always refer to a **finite interval** $[a, b]$ (or finite volume $V$):",
        },
        {
          kind: "equation",
          tex: "P(a \\le x \\le b) = \\int_a^b |\\psi(x)|^2\\,dx",
        },
        {
          kind: "quote",
          text: "**Graphing $|\\psi(x)|^2$:** Graphing probability density $|\\psi(x)|^2$ shows where the particle is *most likely* to be found (peaks) and where it *never* appears (nodes, where $\\psi = 0$). The **area under the $|\\psi(x)|^2$ curve** between $a$ and $b$ is the actual probability.",
        },
        {
          kind: "interactive",
          widget: "wavefunction-prob",
        },
      ],
    },
    {
      id: "electron-clouds-chemistry",
      number: "03",
      title: "From |ψ|² to Electron Clouds in Chemistry",
      blocks: [
        {
          kind: "paragraph",
          text: "When chemistry textbooks show an 'electron cloud' for a $1s$ or $2p$ orbital, they are plotting $|\\psi(x,y,z)|^2$ (or a boundary surface enclosing 90% of $\\int |\\psi|^2\\,dV$). Where $|\\psi|^2$ is large, electron density is high; at nodal planes where $\\psi = 0$, electron density drops to zero.",
        },
        {
          kind: "interactive",
          widget: "expectation-lab",
        },
      ],
    },
  ],
  workedExamples: [
    {
      number: "01",
      title: "Probability in the Left Half of a Box",
      prompt:
        "For any 1D box eigenstate $\\psi_n(x) = \\sqrt{2/L}\\sin(n\\pi x/L)$ on $[0, L]$, what is the probability of finding the particle in $[0, L/2]$?",
      equation: "P(0 \\le x \\le L/2) = \\int_0^{L/2} |\\psi_n(x)|^2\\,dx",
      steps: [
        {
          text: "$|\\psi_n(x)|^2 = (2/L)\\sin^2(n\\pi x/L)$ is symmetric about the midpoint $x = L/2$.",
        },
        {
          text: "Since total probability on $[0, L]$ is $1$, each half holds exactly half of the area.",
        },
      ],
      answer: "$P(0 \\le x \\le L/2) = 0.50$ ($50\\%$)",
    },
    {
      number: "02",
      title: "Comparing Ground State Peaks vs. First Excited State",
      prompt:
        "For a 1D box of length $L$, where is the particle most likely to be found in $n = 1$ versus $n = 2$?",
      equation: "|\\psi_n(x)|^2 = \\dfrac{2}{L}\\sin^2\\left(\\dfrac{n\\pi x}{L}\\right)",
      steps: [
        { text: "For $n = 1$: $|\\psi_1(x)|^2 = (2/L)\\sin^2(\\pi x/L)$ peaks at $x = L/2$." },
        {
          text: "For $n = 2$: $|\\psi_2(x)|^2 = (2/L)\\sin^2(2\\pi x/L)$ is zero at $x = L/2$ and peaks at $x = L/4$ and $x = 3L/4$.",
        },
      ],
      answer: "$n=1$ peaks at $L/2$; $n=2$ has a node at $L/2$ and peaks at $L/4$ and $3L/4$.",
    },
    {
      number: "03",
      title: "Complex Conjugate Modulus Squared",
      prompt:
        "Compute $|\\psi(x)|^2$ for the complex wavefunction $\\psi(x) = A e^{ikx}$ where $A$ and $k$ are real.",
      equation: "|\\psi(x)|^2 = \\psi^*(x)\\psi(x)",
      steps: [
        { text: "Complex conjugate: $\\psi^*(x) = A e^{-ikx}$." },
        { text: "Multiply: $|\\psi(x)|^2 = A^2 e^{-ikx}e^{ikx} = A^2 e^0 = A^2$." },
      ],
      answer: "$|\\psi(x)|^2 = A^2$ (constant uniform probability density)",
    },
  ],
  misconceptions: [
    {
      title: "|ψ(x)|² itself is a probability between 0 and 1.",
      explanation:
        "|ψ(x)|² is a probability density (probability per unit length or volume) and can even exceed 1 in narrow regions! Only the integral ∫ |ψ(x)|² dx over [a, b] is a dimensionless probability in [0, 1].",
    },
    {
      title: "At a node where |ψ(x)|² = 0, the particle jumps across like a frog.",
      explanation:
        "The particle is a delocalized wave across the whole domain; a node simply means a detector placed at that exact point has zero probability of clicking.",
    },
    {
      title: "For complex ψ, probability density is ψ².",
      explanation:
        "Squaring a complex number without conjugating can remain complex or negative; you must use |ψ|² = ψ*ψ.",
    },
  ],
  quiz: [
    {
      id: "q1",
      question: "According to the Born rule, what does |ψ(x)|² dx represent in 1D?",
      options: [
        { key: "A", text: "The kinetic energy at point x" },
        {
          key: "B",
          text: "The probability of finding the particle in the infinitesimal interval [x, x+dx]",
        },
        { key: "C", text: "The wavelength of the particle" },
        { key: "D", text: "The force acting on the particle" },
      ],
      correctKey: "B",
      explanation:
        "|ψ(x)|² is the probability density, so |ψ(x)|² dx is the probability in interval [x, x+dx].",
    },
    {
      id: "q2",
      question:
        "How do you compute the probability of finding a 1D particle between x = a and x = b?",
      options: [
        { key: "A", text: "Evaluate ψ(b) − ψ(a)" },
        { key: "B", text: "Compute ∫ₐᵇ |ψ(x)|² dx" },
        { key: "C", text: "Differentiate |ψ(x)|² at b" },
        { key: "D", text: "Multiply a and b" },
      ],
      correctKey: "B",
      explanation:
        "Total probability over a finite region equals the definite integral of |ψ(x)|² over that region.",
    },
    {
      id: "q3",
      question: "What are the SI units of |ψ(x,y,z)|² for a 3D normalized wavefunction?",
      options: [
        { key: "A", text: "Dimensionless" },
        { key: "B", text: "m" },
        { key: "C", text: "m⁻³ (probability per unit volume)" },
        { key: "D", text: "J·s" },
      ],
      correctKey: "C",
      explanation: "Since ∫ |ψ|² dV = 1 (dimensionless) and dV has units m³, |ψ|² has units m⁻³.",
    },
    {
      id: "q4",
      question: "Can a normalized probability density |ψ(x)|² ever be negative?",
      options: [
        { key: "A", text: "Yes, wherever ψ(x) < 0" },
        { key: "B", text: "No, |ψ(x)|² = ψ*ψ ≥ 0 everywhere" },
        { key: "C", text: "Only inside the nucleus" },
        { key: "D", text: "Only for excited states" },
      ],
      correctKey: "B",
      explanation: "The squared modulus of any real or complex number is always non-negative.",
    },
    {
      id: "q5",
      question:
        "For a 1D box in the n = 2 state, what is the probability density right at the center x = L/2?",
      options: [
        { key: "A", text: "Maximum" },
        { key: "B", text: "Zero (a node)" },
        { key: "C", text: "0.5" },
        { key: "D", text: "Infinite" },
      ],
      correctKey: "B",
      explanation: "ψ₂(L/2) ∝ sin(π) = 0, so |ψ₂(L/2)|² = 0.",
    },
    {
      id: "q6",
      question: "How is |ψ|² written using the complex conjugate ψ*?",
      options: [
        { key: "A", text: "ψ + ψ*" },
        { key: "B", text: "ψ*ψ" },
        { key: "C", text: "ψ / ψ*" },
        { key: "D", text: "(ψ*)²" },
      ],
      correctKey: "B",
      explanation:
        "Multiplying a complex number by its conjugate ψ*ψ cancels the imaginary phase and yields |ψ|² ≥ 0.",
    },
    {
      id: "q7",
      question:
        "Why is the probability of finding a 1D particle at ONE exact geometric point x = x₀ equal to zero?",
      options: [
        { key: "A", text: "Because |ψ(x₀)|² is always zero" },
        {
          key: "B",
          text: "Because a single point has interval width dx = 0, so ∫ₓ₀ˣ⁰ |ψ(x)|² dx = 0",
        },
        { key: "C", text: "Because electrons never stay in 1D" },
        { key: "D", text: "Because ψ is imaginary" },
      ],
      correctKey: "B",
      explanation:
        "Finite probability requires integrating probability density over a finite interval [a, b] or volume V.",
    },
    {
      id: "q8",
      question: "For ψ₁(x) = √(2/L) sin(πx/L) on [0, L], where is |ψ₁(x)|² greatest?",
      options: [
        { key: "A", text: "At x = 0 and x = L" },
        { key: "B", text: "At the midpoint x = L/2" },
        { key: "C", text: "At x = L/4" },
        { key: "D", text: "Everywhere equally" },
      ],
      correctKey: "B",
      explanation: "sin²(πx/L) reaches its maximum value of 1 at x = L/2.",
    },
  ],
  practiceProblems: [
    {
      number: "01",
      title: "Probability in the Middle Half of a Box",
      prompt:
        "For the ground state $\\psi_1(x) = \\sqrt{2/L}\\sin(\\pi x/L)$ on $[0, L]$, calculate $P(L/4 \\le x \\le 3L/4)$ using $\\int \\sin^2(u)\\,du = \\frac{u}{2} - \\frac{\\sin(2u)}{4}$.",
      solution:
        "Substitute $u = \\pi x / L$ ($dx = (L/\\pi)\\,du$): $P = \\frac{2}{\\pi}\\left[\\frac{u}{2} - \\frac{\\sin(2u)}{4}\\right]_{\\pi/4}^{3\\pi/4} = \\frac{2}{\\pi}\\left(\\frac{\\pi}{4} + \\frac{1}{2}\\right) = \\frac{1}{2} + \\frac{1}{\\pi} \\approx 0.818$ ($81.8\\%$).",
      answer: "$\\frac{1}{2} + \\frac{1}{\\pi} \\approx 81.8\\%$.",
    },
    {
      number: "02",
      title: "Probability Density Units in 1D vs. 3D",
      prompt:
        "If a 1D wavefunction is normalized in nanometers, what are the units of $|\\psi(x)|^2$? Can $|\\psi(x)|^2$ exceed $1\\ \\text{nm}^{-1}$?",
      solution:
        "Units are $\\text{nm}^{-1}$. Yes—if a particle is localized in a narrow $0.2\\ \\text{nm}$ well, $|\\psi|^2$ can easily reach $5\\text{–}10\\ \\text{nm}^{-1}$ as long as $\\int |\\psi|^2\\,dx = 1$.",
      answer: "$\\text{nm}^{-1}$; yes, density can exceed $1$ in narrow regions.",
    },
    {
      number: "03",
      title: "Distinguishing Density from Orbital Contours",
      prompt:
        "Explain how a 3D electron cloud density $|\\psi(x,y,z)|^2$ differs from a solid orbital boundary surface.",
      solution:
        "$|\\psi|^2$ is a continuous scalar field defined at every point in 3D space; an orbital boundary surface is a chosen contour (e.g., enclosing 90% of total probability) drawn to visualize its shape.",
      answer:
        "$|\\psi|^2$ is a continuous 3D field; orbital surfaces are 90% probability contours.",
    },
  ],
  takeaways: [
    "By the Born rule, |ψ|² = ψ*ψ is the probability density, never negative.",
    "Probability in a region [a, b] is the integral ∫ₐᵇ |ψ(x)|² dx.",
    "Peaks in |ψ|² mark likely regions; nodes (ψ = 0) mark zero probability density.",
    "3D electron clouds in chemistry are visual representations of |ψ(x,y,z)|².",
  ],
  furtherLearning: [
    {
      moduleLabel: "Module 2 · Lesson 10",
      title: "Schrödinger Equation",
      description: "See the differential equation whose solutions produce ψ(x).",
      href: "/modules/quantum-mechanics/schrodinger-equation",
    },
    {
      moduleLabel: "Module 2 · Lesson 14",
      title: "Normalization and Expectation Values",
      description: "Use |ψ(x)|² to compute average positions and normalize wavefunctions.",
      href: "/modules/quantum-mechanics/normalization-expectation-values",
    },
  ],
  references: [
    {
      source: "OpenStax · University Physics Volume 3",
      title: "Chapter 7 — Quantum Mechanics",
      description: "Born probability interpretation and normalization.",
      url: "https://openstax.org/books/university-physics-volume-3/pages/7-introduction",
    },
    {
      source: "MIT OpenCourseWare · 5.61",
      title: "Physical Chemistry",
      description: "Probability densities and electron distributions.",
      url: "https://ocw.mit.edu/courses/5-61-physical-chemistry-fall-2017/",
    },
  ],
  previous: {
    label: "Previous",
    title: "Lesson 8 — Wavefunctions and Their Physical Meaning",
    to: "/modules/quantum-mechanics/wavefunctions",
  },
  next: {
    label: "Next",
    title: "Lesson 10 — Schrödinger Equation",
    to: "/modules/quantum-mechanics/schrodinger-equation",
  },
};

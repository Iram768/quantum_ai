import type { LessonData } from "./types";

export const PROBABILITY_LESSON: LessonData = {
  id: "01-07",
  eyebrow: "MODULE 01 · LESSON 07",
  title: "Probability and Probability Distributions",
  introParagraphs: [
    "Probability provides a mathematical way to describe uncertainty. In quantum mechanics, probability is especially important because the theory predicts the probabilities of measurement outcomes rather than ordinary classical trajectories.",
  ],
  readingTime: "30–35 minutes",
  level: "Beginner",
  prerequisite: "Lesson 6 — Eigenvalues and Eigenvectors",
  moduleTitle: "Mathematical and Physical Foundations",
  moduleSlug: "mathematical-foundations",
  lessonListHref: "/modules/mathematical-foundations#explore-lessons",
  lessonListLabel: "Return to Module 1 Lesson List",
  objectives: [
    "Understand probability.",
    "Distinguish discrete and continuous variables.",
    "Understand probability distributions.",
    "Understand probability density.",
    "Interpret mean and expected value.",
    "Understand normalization.",
    "Connect probability with quantum mechanics.",
  ],
  sections: [
    {
      id: "what-is-probability",
      number: "01",
      title: "What Is Probability?",
      blocks: [
        {
          kind: "paragraph",
          text: "**Probability** measures how likely an event is to occur on a scale from $0$ (impossible) to $1$ (certain). If all outcomes are equally likely, the probability of an event is the number of favorable outcomes divided by the total number of possible outcomes.",
        },
      ],
    },
    {
      id: "discrete-probability",
      number: "02",
      title: "Discrete Probability",
      blocks: [
        {
          kind: "paragraph",
          text: "A **discrete variable** can take only separate, countable values—such as the number of dots on a six-sided die ($1, 2, 3, 4, 5, 6$) or Heads/Tails on a coin. For a fair coin, $P(\\text{Heads}) = 0.5$ and $P(\\text{Tails}) = 0.5$, and the probabilities of all possible outcomes sum to $1$.",
        },
        {
          kind: "interactive",
          widget: "coin-flip",
        },
      ],
    },
    {
      id: "continuous-probability",
      number: "03",
      title: "Continuous Probability",
      blocks: [
        {
          kind: "paragraph",
          text: "A **continuous variable**—such as the exact position $x$ of an electron—can take any real value along an interval. Because there are infinitely many exact points, we describe continuous outcomes using a smooth **probability density function** $p(x)$ rather than assigning a nonzero probability to a single point.",
        },
      ],
    },
    {
      id: "probability-distributions",
      number: "04",
      title: "Probability Distributions",
      blocks: [
        {
          kind: "paragraph",
          text: "Two common continuous distributions are:",
        },
        {
          kind: "list",
          items: [
            "**Uniform distribution:** Every value across an interval $[a, b]$ is equally likely (flat curve).",
            "**Normal (Gaussian) distribution:** A symmetric bell-shaped curve centered at mean $\\mu$ with spread controlled by standard deviation $\\sigma$.",
          ],
        },
        {
          kind: "interactive",
          widget: "normal-dist",
        },
      ],
    },
    {
      id: "probability-density",
      number: "05",
      title: "Probability Density",
      blocks: [
        {
          kind: "paragraph",
          text: "**Probability density** $p(x)$ is probability *per unit length* (units of $1/\\text{m}$ in 1D), not a pure probability itself. To find the actual probability of measuring a value inside an interval $[a, b]$, we integrate the probability density over that interval:",
        },
        {
          kind: "equation",
          tex: "P(a \\le x \\le b) = \\int_{a}^{b} p(x)\\,dx",
        },
      ],
    },
    {
      id: "expected-value",
      number: "06",
      title: "Expected Value",
      blocks: [
        {
          kind: "paragraph",
          text: "The **expected value** (or mean) $E[X]$ is the probability-weighted average outcome you expect over many repeated trials. For a discrete variable:",
        },
        {
          kind: "equation",
          tex: "E[X] = \\sum_{i} x_i\\, p_i",
          caption:
            "For a continuous variable, the sum becomes an integral: $\\langle x \\rangle = \\int x\\,p(x)\\,dx$.",
        },
      ],
    },
    {
      id: "normalization",
      number: "07",
      title: "Normalization",
      blocks: [
        {
          kind: "paragraph",
          text: "Because a particle or measurement outcome must exist *somewhere*, the sum (or total integral) of all probabilities must equal $1$ (100%):",
        },
        {
          kind: "equation",
          tex: "\\int_{-\\infty}^{\\infty} p(x)\\,dx = 1",
          caption:
            "Scaling a distribution so its total integral equals $1$ is called **normalization**.",
        },
      ],
    },
    {
      id: "probability-in-quantum-mechanics",
      number: "08",
      title: "Probability in Quantum Mechanics",
      blocks: [
        {
          kind: "paragraph",
          text: "In quantum mechanics, Born's rule connects the wavefunction $\\psi(x)$ to probability density:",
        },
        {
          kind: "equation",
          tex: "P(x) = |\\psi(x)|^{2}",
          caption:
            "For a 1D wavefunction, $|\\psi(x)|^{2}$ has units of $\\text{length}^{-1}$; integrating $|\\psi(x)|^{2}\\,dx$ over an interval $[a, b]$ gives the probability of finding the particle in that interval.",
        },
        {
          kind: "paragraph",
          text: "Explore the normalized particle-in-a-box wavefunction $\\psi_n(x) = \\sqrt{2/L}\\sin(n\\pi x/L)$ (with $L = 1$) below. Notice how $|\\psi_n(x)|^2$ integrates to $1.000$ across the full box, while integrating over $[0, b]$ gives the exact probability in that sub-interval.",
        },
        {
          kind: "interactive",
          widget: "wavefunction-prob",
        },
      ],
    },
  ],
  workedExamples: [
    {
      number: "01",
      title: "Discrete Probability",
      prompt:
        "A fair 6-sided die is rolled once. What is the probability of rolling an even number?",
      equation: "P(\\text{even}) = \\dfrac{\\text{favorable}}{\\text{total}}",
      steps: [
        {
          text: "Favorable outcomes are $\\{2, 4, 6\\}$ (3 outcomes) out of $\\{1, 2, 3, 4, 5, 6\\}$ (6 total).",
        },
        { text: "Divide:", tex: "P(\\text{even}) = \\dfrac{3}{6} = 0.5" },
      ],
      answer: "$0.5$ (or 50%)",
    },
    {
      number: "02",
      title: "Expected Value",
      prompt:
        "Find $E[X]$ if outcome $x=1$ has probability $0.2$, $x=2$ has $0.5$, and $x=3$ has $0.3$.",
      equation: "E[X] = \\sum x_i p_i",
      steps: [
        {
          text: "Multiply each value by its probability and sum:",
          tex: "E[X] = 1(0.2) + 2(0.5) + 3(0.3) = 0.2 + 1.0 + 0.9 = 2.1",
        },
      ],
      answer: "$E[X] = 2.1$",
    },
    {
      number: "03",
      title: "Probability Density vs. Probability",
      prompt:
        "On a uniform distribution over $[0, 4]$ with constant density $p(x) = 0.25$, find the probability that $x$ lies between $1$ and $3$.",
      equation: "P(1 \\le x \\le 3) = \\int_{1}^{3} 0.25\\,dx",
      steps: [
        {
          text: "Integrate the constant density across the interval of width $3 - 1 = 2$:",
          tex: "0.25 \\times (3 - 1) = 0.5",
        },
      ],
      answer: "$0.5$",
    },
    {
      number: "04",
      title: "Basic Normalization",
      prompt: "Find the constant $N$ that normalizes $\\psi(x) = N$ on the interval $[0, 4]$.",
      equation: "\\int_{0}^{4} |\\psi(x)|^{2}\\,dx = 1",
      steps: [
        {
          text: "Set up the normalization integral:",
          tex: "\\int_{0}^{4} N^{2}\\,dx = 4N^{2} = 1",
        },
        {
          text: "Solve for $N > 0$:",
          tex: "N^{2} = \\dfrac{1}{4} \\quad \\Longrightarrow \\quad N = \\dfrac{1}{2}",
        },
      ],
      answer: "$N = \\tfrac{1}{2}$",
    },
  ],
  misconceptions: [
    {
      title: "Probability density |ψ(x)|² is not the probability at a single exact point.",
      explanation:
        "For continuous variables, probability at one exact point is zero; probability comes from integrating |ψ(x)|² over a small interval or volume.",
    },
    {
      title: "A probability density can exceed 1 at a peak.",
      explanation:
        "Because density has units of 1/length, a narrow peak can have p(x) > 1 as long as its total area integrates to 1.",
    },
    {
      title: "Expected value does not have to be one of the possible outcomes.",
      explanation:
        "The expected value of rolling a die is 3.5, even though you can never roll 3.5.",
    },
  ],
  quiz: [
    {
      id: "q1",
      question: "What is the range of valid probability values for any event?",
      options: [
        { key: "A", text: "Between −1 and 1" },
        { key: "B", text: "Between 0 and 1" },
        { key: "C", text: "Any positive number" },
        { key: "D", text: "Only 0 or 1" },
      ],
      correctKey: "B",
      explanation: "Probability ranges from 0 (impossible) to 1 (certain).",
    },
    {
      id: "q2",
      question:
        "How is probability obtained from a continuous probability density p(x) over [a, b]?",
      options: [
        { key: "A", text: "By differentiating p(x)" },
        { key: "B", text: "By integrating p(x) from a to b" },
        { key: "C", text: "By evaluating p(b) − p(a)" },
        { key: "D", text: "By squaring a and b" },
      ],
      correctKey: "B",
      explanation:
        "Integrating the probability density ∫ₐᵇ p(x) dx gives the probability in [a, b].",
    },
    {
      id: "q3",
      question: "What does normalization mean for a wavefunction ψ(x)?",
      options: [
        { key: "A", text: "The total integral ∫ |ψ(x)|² dx over all space equals 1" },
        { key: "B", text: "The wavefunction has zero slope everywhere" },
        { key: "C", text: "The maximum value of ψ(x) is 1" },
        { key: "D", text: "The wavefunction is always positive" },
      ],
      correctKey: "A",
      explanation:
        "Normalization guarantees a 100% total probability of finding the particle somewhere in space.",
    },
    {
      id: "q4",
      question:
        "For outcomes {1, 3} with equal probabilities {0.5, 0.5}, what is the expected value E[X]?",
      options: [
        { key: "A", text: "1" },
        { key: "B", text: "2" },
        { key: "C", text: "4" },
        { key: "D", text: "0.5" },
      ],
      correctKey: "B",
      explanation: "E[X] = 1(0.5) + 3(0.5) = 0.5 + 1.5 = 2.",
    },
    {
      id: "q5",
      question: "In quantum mechanics, what does |ψ(x)|² represent?",
      options: [
        { key: "A", text: "The probability density of position" },
        { key: "B", text: "The exact classical trajectory" },
        { key: "C", text: "The velocity squared" },
        { key: "D", text: "The atomic mass" },
      ],
      correctKey: "A",
      explanation: "Born's rule identifies |ψ(x)|² as the probability density.",
    },
    {
      id: "q6",
      question:
        "Why can't we say P(x) at a single exact point x₀ is the probability of finding an electron there?",
      options: [
        {
          key: "A",
          text: "Because continuous probability is defined over intervals via integration, not at a zero-width point",
        },
        { key: "B", text: "Because electrons have no position" },
        { key: "C", text: "Because |ψ(x)|² is always negative" },
        { key: "D", text: "Because probabilities must be integers" },
      ],
      correctKey: "A",
      explanation:
        "An exact point has width dx = 0, so probability must be computed over a non-zero interval [a, b].",
    },
  ],
  takeaways: [
    "Probabilities lie between 0 and 1 and sum/integrate to 1.",
    "Continuous variables use probability density p(x); integrating p(x) over an interval yields probability.",
    "Expected value E[X] is the probability-weighted mean outcome.",
    "Normalization ensures total probability across all space equals 1.",
    "In quantum mechanics, |ψ(x)|² is the probability density.",
  ],
  furtherLearning: [
    {
      moduleLabel: "Module 1 · Lesson 6",
      title: "Eigenvalues and Eigenvectors",
      description: "Revisit quantum states and measurable eigenvalues.",
      href: "/modules/mathematical-foundations/eigenvalues-eigenvectors",
    },
    {
      moduleLabel: "Module 1 · Lesson 8",
      title: "Basic Differential Equations",
      description: "See the differential equations that generate wavefunctions.",
      href: "/modules/mathematical-foundations/differential-equations",
    },
    {
      moduleLabel: "Module 2 · Lesson 9",
      title: "Probability Density",
      description: "Explore quantum probability density in detail.",
    },
  ],
  references: [
    {
      source: "OpenStax · Introductory Statistics",
      title: "Section 3.1 — Terminology",
      description: "Foundational probability definitions, outcomes, and expected values.",
      url: "https://openstax.org/books/statistics/pages/3-1-terminology",
    },
    {
      source: "Khan Academy · Statistics & Probability",
      title: "Probability Distributions & Density",
      description: "Interactive explanations of discrete, normal, and continuous distributions.",
      url: "https://www.khanacademy.org/math/statistics-probability",
    },
  ],
  previous: {
    label: "Previous",
    title: "Lesson 6 — Eigenvalues and Eigenvectors",
    to: "/modules/mathematical-foundations/eigenvalues-eigenvectors",
  },
  next: {
    label: "Next",
    title: "Lesson 8 — Basic Differential Equations",
    to: "/modules/mathematical-foundations/differential-equations",
  },
};

import type { LessonData } from "./types";

export const CLASSICAL_MECHANICS_LESSON: LessonData = {
  id: "01-09",
  eyebrow: "MODULE 01 · LESSON 09",
  title: "Classical Mechanics and Energy",
  introParagraphs: [
    "Before studying quantum mechanics, it is useful to understand how classical physics describes motion and energy. These ideas provide an important foundation for understanding the transition from classical mechanics to quantum mechanics.",
  ],
  readingTime: "30–35 minutes",
  level: "Beginner",
  prerequisite: "Lesson 8 — Basic Differential Equations",
  moduleTitle: "Mathematical and Physical Foundations",
  moduleSlug: "mathematical-foundations",
  lessonListHref: "/modules/mathematical-foundations#explore-lessons",
  lessonListLabel: "Return to Module 1 Lesson List",
  objectives: [
    "Understand position, displacement, velocity, and acceleration.",
    "Understand Newton's laws of motion.",
    "Distinguish kinetic and potential energy.",
    "Understand conservation of energy.",
    "Recognize force and potential energy relationships.",
    "Understand the limitations of classical mechanics at atomic scales.",
  ],
  sections: [
    {
      id: "what-is-classical-mechanics",
      number: "01",
      title: "What Is Classical Mechanics?",
      blocks: [
        {
          kind: "paragraph",
          text: "**Classical mechanics** is the branch of physics developed by Galileo, Newton, and others to describe how macroscopic objects move under forces—from falling apples to orbiting planets.",
        },
      ],
    },
    {
      id: "position-displacement",
      number: "02",
      title: "Position and Displacement",
      blocks: [
        {
          kind: "paragraph",
          text: "**Position** $x$ gives an object's location relative to an origin. **Distance** is the total path length traveled (scalar), while **displacement** $\\Delta x = x_{\\text{final}} - x_{\\text{initial}}$ is the net change in position with direction.",
        },
      ],
    },
    {
      id: "velocity-acceleration",
      number: "03",
      title: "Velocity and Acceleration",
      blocks: [
        {
          kind: "paragraph",
          text: "Using calculus from Lesson 2, instantaneous velocity and acceleration are time derivatives:",
        },
        {
          kind: "equation",
          tex: "v = \\dfrac{dx}{dt}, \\qquad a = \\dfrac{dv}{dt} = \\dfrac{d^{2}x}{dt^{2}}",
        },
      ],
    },
    {
      id: "newtons-laws",
      number: "04",
      title: "Newton's Laws of Motion",
      blocks: [
        {
          kind: "list",
          ordered: true,
          items: [
            "**First Law (Inertia):** An object stays at rest or moves at constant velocity unless a net external force acts on it.",
            "**Second Law:** Net force equals mass times acceleration: $F = ma$.",
            "**Third Law:** Every force has an equal and opposite reaction force ($\\mathbf{F}_{AB} = -\\mathbf{F}_{BA}$).",
          ],
        },
      ],
    },
    {
      id: "force-and-momentum",
      number: "05",
      title: "Force and Momentum",
      blocks: [
        {
          kind: "paragraph",
          text: "Linear **momentum** $p = mv$ combines mass and velocity. Newton's second law can be written directly as $F = ma$ or $F = dp/dt$:",
        },
        {
          kind: "equation",
          tex: "F = ma, \\qquad p = mv",
        },
      ],
    },
    {
      id: "kinetic-energy",
      number: "06",
      title: "Kinetic Energy",
      blocks: [
        {
          kind: "paragraph",
          text: "**Kinetic energy** $K$ is the energy of motion. It grows linearly with mass $m$ and with the **square** of speed $v$:",
        },
        {
          kind: "equation",
          tex: "K = \\tfrac{1}{2} m v^{2}",
        },
      ],
    },
    {
      id: "potential-energy",
      number: "07",
      title: "Potential Energy",
      blocks: [
        {
          kind: "paragraph",
          text: "**Potential energy** $U$ is stored energy depending on position or configuration:",
        },
        {
          kind: "equation",
          tex: "U_{\\text{gravity}} = mgh, \\qquad U_{\\text{spring}}(x) = \\tfrac{1}{2} k x^{2}",
          caption:
            "Spring potential energy $\\frac{1}{2}kx^{2}$ models bond stretching near equilibrium.",
        },
      ],
    },
    {
      id: "conservation-of-energy",
      number: "08",
      title: "Conservation of Energy",
      blocks: [
        {
          kind: "paragraph",
          text: "In an isolated conservative system, total mechanical energy $E$ stays constant while transforming smoothly between kinetic energy $K$ and potential energy $U$:",
        },
        {
          kind: "equation",
          tex: "E = K + U = \\text{constant}",
        },
        {
          kind: "interactive",
          widget: "spring-conservation",
        },
      ],
    },
    {
      id: "potential-energy-and-force",
      number: "09",
      title: "Potential Energy and Force",
      blocks: [
        {
          kind: "paragraph",
          text: "In one dimension, force is the negative derivative of potential energy with respect to position:",
        },
        {
          kind: "equation",
          tex: "F(x) = -\\dfrac{dU}{dx}",
          caption:
            "The negative sign means forces always push a system **downhill** toward lower potential energy.",
        },
        {
          kind: "interactive",
          widget: "energy-force-lab",
        },
      ],
    },
    {
      id: "why-classical-is-not-enough",
      number: "10",
      title: "Why Classical Mechanics Is Not Enough",
      blocks: [
        {
          kind: "paragraph",
          text: "Classical mechanics predicts continuous energies and exact particle trajectories $(x(t), p(t))$. At the atomic scale, however, electrons have **discrete quantized energy levels**, tunnel through barriers, and obey wave-particle duality. In Module 2, you will see how quantum mechanics replaces classical trajectories with wavefunctions and the Schrödinger equation—while still keeping the core ideas of kinetic energy, potential energy, and total energy $E = K + U$!",
        },
      ],
    },
  ],
  workedExamples: [
    {
      number: "01",
      title: "Calculating Velocity",
      prompt: "If $x(t) = 3t^{2}$, find velocity at $t = 2\\ \\text{s}$.",
      equation: "v(t) = \\dfrac{dx}{dt}",
      steps: [
        { text: "Differentiate $x(t)$:", tex: "v(t) = 6t" },
        { text: "Evaluate at $t = 2\\ \\text{s}$:", tex: "v(2) = 6(2) = 12\\ \\text{m/s}" },
      ],
      answer: "$12\\ \\text{m/s}$",
    },
    {
      number: "02",
      title: "Calculating Acceleration",
      prompt: "Find the acceleration for $v(t) = 6t$.",
      equation: "a(t) = \\dfrac{dv}{dt}",
      steps: [{ text: "Differentiate $v(t)$:", tex: "a(t) = 6\\ \\text{m/s}^{2}" }],
      answer: "$6\\ \\text{m/s}^{2}$",
    },
    {
      number: "03",
      title: "Calculating Kinetic Energy",
      prompt: "Find the kinetic energy of a $2\\ \\text{kg}$ mass moving at $4\\ \\text{m/s}$.",
      equation: "K = \\tfrac{1}{2}mv^{2}",
      steps: [
        {
          text: "Substitute $m = 2$ and $v = 4$:",
          tex: "K = \\tfrac{1}{2}(2)(4^{2}) = 16\\ \\text{J}",
        },
      ],
      answer: "$16\\ \\text{J}$",
    },
    {
      number: "04",
      title: "Calculating Spring Potential Energy",
      prompt:
        "Find $U(x)$ for a spring with $k = 10\\ \\text{N/m}$ stretched by $x = 0.4\\ \\text{m}$.",
      equation: "U(x) = \\tfrac{1}{2}kx^{2}",
      steps: [
        {
          text: "Substitute $k = 10$ and $x = 0.4$:",
          tex: "U = \\tfrac{1}{2}(10)(0.16) = 0.8\\ \\text{J}",
        },
      ],
      answer: "$0.8\\ \\text{J}$",
    },
    {
      number: "05",
      title: "Force from a Potential Energy Function",
      prompt: "If $U(x) = 3x^{2}$, find $F(x)$.",
      equation: "F(x) = -\\dfrac{dU}{dx}",
      steps: [
        {
          text: "Differentiate $U(x) = 3x^{2}$ to get $6x$, then apply the minus sign:",
          tex: "F(x) = -6x",
        },
      ],
      answer: "$F(x) = -6x$",
    },
  ],
  misconceptions: [
    {
      title: "Distance and displacement are not the same.",
      explanation: "Walking 5 m forward and 5 m back covers 10 m distance, but 0 m displacement.",
    },
    {
      title: "Zero net force does not mean zero velocity.",
      explanation:
        "By Newton's first law, an object with zero net force moves at constant velocity.",
    },
    {
      title: "The minus sign in F = −dU/dx is physically essential.",
      explanation: "It ensures forces push objects toward lower potential energy, not higher.",
    },
  ],
  quiz: [
    {
      id: "q1",
      question: "How is instantaneous velocity related to position x(t)?",
      options: [
        { key: "A", text: "v = dx/dt" },
        { key: "B", text: "v = x · t" },
        { key: "C", text: "v = d²x/dt²" },
        { key: "D", text: "v = ½mv²" },
      ],
      correctKey: "A",
      explanation: "Velocity is the first derivative of position with respect to time.",
    },
    {
      id: "q2",
      question:
        "If speed doubles while mass stays constant, how does kinetic energy K = ½mv² change?",
      options: [
        { key: "A", text: "It doubles" },
        { key: "B", text: "It quadruples (4×)" },
        { key: "C", text: "It halves" },
        { key: "D", text: "It stays the same" },
      ],
      correctKey: "B",
      explanation: "Because v is squared in ½mv², doubling v multiplies K by 2² = 4.",
    },
    {
      id: "q3",
      question: "In a conservative system, total mechanical energy E = K + U is:",
      options: [
        { key: "A", text: "Constant over time" },
        { key: "B", text: "Always zero" },
        { key: "C", text: "Equal to K − U" },
        { key: "D", text: "Equal to velocity" },
      ],
      correctKey: "A",
      explanation:
        "Energy converts between kinetic and potential forms while total energy K + U remains conserved.",
    },
    {
      id: "q4",
      question: "What does the minus sign in F(x) = −dU/dx indicate?",
      options: [
        { key: "A", text: "Force points in the direction of decreasing potential energy" },
        { key: "B", text: "Force is always negative in value" },
        { key: "C", text: "Energy is destroyed" },
        { key: "D", text: "Mass is negative" },
      ],
      correctKey: "A",
      explanation:
        "Objects naturally accelerate downhill on a potential energy curve toward lower U.",
    },
    {
      id: "q5",
      question: "If U(x) = ½kx², what is the restoring force F(x) = −dU/dx?",
      options: [
        { key: "A", text: "kx" },
        { key: "B", text: "−kx" },
        { key: "C", text: "−½kx²" },
        { key: "D", text: "k" },
      ],
      correctKey: "B",
      explanation:
        "Differentiating ½kx² gives kx, and the negative sign yields Hooke's law F(x) = −kx.",
    },
    {
      id: "q6",
      question: "Why does classical mechanics fail at the atomic scale?",
      options: [
        {
          key: "A",
          text: "It cannot explain quantized atomic energy levels or wave-particle duality",
        },
        { key: "B", text: "Atoms have no mass" },
        { key: "C", text: "Energy is not conserved in atoms" },
        { key: "D", text: "Derivatives do not exist for small objects" },
      ],
      correctKey: "A",
      explanation:
        "Microscopic systems exhibit discrete energy quantization and wave behaviour described by quantum mechanics.",
    },
  ],
  takeaways: [
    "Velocity is dx/dt and acceleration is dv/dt.",
    "Newton's laws link net force to mass and acceleration (F = ma) and momentum (p = mv).",
    "Kinetic energy is K = ½mv², and spring potential energy is U = ½kx².",
    "Total energy E = K + U is conserved in isolated conservative systems.",
    "Force relates to potential energy via F(x) = −dU/dx.",
  ],
  furtherLearning: [
    {
      moduleLabel: "Module 1 · Lesson 8",
      title: "Basic Differential Equations",
      description: "Revisit harmonic oscillator differential equations.",
      href: "/modules/mathematical-foundations/differential-equations",
    },
    {
      moduleLabel: "Module 1 · Lesson 10",
      title: "Waves, Frequency, Wavelength and Amplitude",
      description: "Explore wave motion and prepare for Module 2.",
      href: "/modules/mathematical-foundations/waves-frequency-wavelength-amplitude",
    },
    {
      moduleLabel: "Module 2 · Lesson 2",
      title: "Classical Physics Versus Quantum Physics",
      description: "See where classical physics ends and quantum mechanics begins.",
    },
  ],
  references: [
    {
      source: "OpenStax · University Physics Volume 1",
      title: "Section 7.1 — Work & Conservation of Energy",
      description:
        "Free physics textbook chapters on Newton's laws, kinetic/potential energy, and F = −dU/dx.",
      url: "https://openstax.org/books/university-physics-volume-1/pages/7-1-work",
    },
    {
      source: "Khan Academy · Physics",
      title: "Forces, Motion, and Energy",
      description: "Visual explanations of kinematics, Newton's laws, and energy conservation.",
      url: "https://www.khanacademy.org/science/physics",
    },
  ],
  previous: {
    label: "Previous",
    title: "Lesson 8 — Basic Differential Equations",
    to: "/modules/mathematical-foundations/differential-equations",
  },
  next: {
    label: "Next",
    title: "Lesson 10 — Waves, Frequency, Wavelength and Amplitude",
    to: "/modules/mathematical-foundations/waves-frequency-wavelength-amplitude",
  },
};

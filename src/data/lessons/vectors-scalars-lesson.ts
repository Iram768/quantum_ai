import type { LessonData } from "./types";

export const VECTORS_SCALARS_LESSON: LessonData = {
  id: "01-04",
  eyebrow: "MODULE 01 · LESSON 04",
  title: "Vectors and Scalars",
  introParagraphs: [
    "Physics uses different types of quantities to describe the world. Some quantities have magnitude only, while others have both magnitude and direction. Understanding scalars and vectors is essential for describing motion, forces, and physical systems.",
  ],
  readingTime: "25–30 minutes",
  level: "Beginner",
  prerequisite: "Lesson 3 — Partial Derivatives",
  moduleTitle: "Mathematical and Physical Foundations",
  moduleSlug: "mathematical-foundations",
  lessonListHref: "/modules/mathematical-foundations#explore-lessons",
  lessonListLabel: "Return to Module 1 Lesson List",
  objectives: [
    "Define scalars and vectors.",
    "Understand vector magnitude and direction.",
    "Represent vectors geometrically.",
    "Understand vector components.",
    "Perform vector addition and subtraction.",
    "Understand scalar multiplication.",
    "Calculate dot products.",
    "Recognize vector applications in physics.",
  ],
  sections: [
    {
      id: "what-is-scalar",
      number: "01",
      title: "What Is a Scalar?",
      blocks: [
        {
          kind: "paragraph",
          text: "A **scalar** is a physical quantity described completely by a single numerical value (with units). It has **magnitude only**—no direction is needed or meaningful.",
        },
        {
          kind: "list",
          items: [
            "**Mass:** $18\\ \\text{g/mol}$ or $2.0\\ \\text{kg}$",
            "**Temperature:** $298\\ \\text{K}$",
            "**Energy:** $-13.6\\ \\text{eV}$",
            "**Time:** $4.5\\ \\text{s}$",
            "**Distance:** $1.54\\ \\text{\\AA}$ (the length of a C–C bond, without specifying orientation)",
          ],
        },
      ],
    },
    {
      id: "what-is-vector",
      number: "02",
      title: "What Is a Vector?",
      blocks: [
        {
          kind: "paragraph",
          text: "A **vector** is a quantity that has both **magnitude** (size) and **direction**. Telling someone a car is moving at $60\\ \\text{km/h}$ gives a speed (scalar); telling them it is moving $60\\ \\text{km/h}$ north gives a velocity (vector).",
        },
        {
          kind: "list",
          items: [
            "**Displacement:** change in position from one point to another.",
            "**Velocity:** speed together with direction of motion.",
            "**Acceleration:** rate and direction of velocity change.",
            "**Force:** a push or pull acting in a specific direction.",
          ],
        },
      ],
    },
    {
      id: "representing-vectors",
      number: "03",
      title: "Representing Vectors",
      blocks: [
        {
          kind: "paragraph",
          text: "We denote vectors using bold letters like $\\mathbf{A}$ or arrows like $\\vec{A}$. Geometrically, a vector is drawn as an arrow: its **length** shows magnitude, and its **arrowhead** points in the direction.",
        },
      ],
    },
    {
      id: "vector-components",
      number: "04",
      title: "Vector Components",
      blocks: [
        {
          kind: "paragraph",
          text: "To calculate with vectors algebraically, we place them on coordinate axes and break them into **components** along each axis:",
        },
        {
          kind: "equation",
          tex: "\\mathbf{A} = (A_x, A_y) \\qquad \\text{and in 3D:} \\qquad \\mathbf{A} = (A_x, A_y, A_z)",
          caption:
            "$A_x$, $A_y$, and $A_z$ tell us how far the vector reaches along the $x$, $y$, and $z$ axes.",
        },
      ],
    },
    {
      id: "vector-magnitude",
      number: "05",
      title: "Vector Magnitude",
      blocks: [
        {
          kind: "paragraph",
          text: "By the Pythagorean theorem, the magnitude (length) of a 2D vector $\\mathbf{A} = (A_x, A_y)$ is:",
        },
        {
          kind: "equation",
          tex: "|\\mathbf{A}| = \\sqrt{A_x^{2} + A_y^{2}}",
        },
        {
          kind: "paragraph",
          text: "In three dimensions, we simply include the $z$-component under the square root: $|\\mathbf{A}| = \\sqrt{A_x^{2} + A_y^{2} + A_z^{2}}$.",
        },
      ],
    },
    {
      id: "vector-addition",
      number: "06",
      title: "Vector Addition and Subtraction",
      blocks: [
        {
          kind: "paragraph",
          text: "Geometrically, two vectors $\\mathbf{A} + \\mathbf{B}$ add **tip-to-tail**: place the tail of $\\mathbf{B}$ at the tip of $\\mathbf{A}$. Algebraically, simply add (or subtract) matching components:",
        },
        {
          kind: "equation",
          tex: "\\mathbf{A} \\pm \\mathbf{B} = (A_x \\pm B_x,\\; A_y \\pm B_y)",
        },
        {
          kind: "interactive",
          widget: "vector-addition",
        },
      ],
    },
    {
      id: "scalar-multiplication",
      number: "07",
      title: "Scalar Multiplication",
      blocks: [
        {
          kind: "paragraph",
          text: "Multiplying a vector $\\mathbf{A}$ by a scalar $c$ multiplies every component by $c$: $c\\mathbf{A} = (cA_x, cA_y)$. If $c > 1$, the vector stretches; if $0 < c < 1$, it shrinks; and if $c < 0$, its direction reverses by $180^{\\circ}$.",
        },
      ],
    },
    {
      id: "dot-product",
      number: "08",
      title: "Dot Product",
      blocks: [
        {
          kind: "paragraph",
          text: "The **dot product** (or scalar product) combines two vectors to produce a single **scalar** number:",
        },
        {
          kind: "equation",
          tex: "\\mathbf{A} \\cdot \\mathbf{B} = A_x B_x + A_y B_y + A_z B_z = |\\mathbf{A}||\\mathbf{B}|\\cos\\theta",
          caption:
            "Where $\\theta$ is the angle between $\\mathbf{A}$ and $\\mathbf{B}$. When $\\theta = 90^{\\circ}$, $\\mathbf{A} \\cdot \\mathbf{B} = 0$ (the vectors are **orthogonal**).",
        },
        {
          kind: "interactive",
          widget: "dot-product",
        },
      ],
    },
    {
      id: "vectors-in-quantum-chemistry",
      number: "09",
      title: "Vectors in Physics and Quantum Chemistry",
      blocks: [
        {
          kind: "paragraph",
          text: "Vectors appear constantly when describing physical systems and molecules:",
        },
        {
          kind: "list",
          items: [
            "**Position, velocity, force, and momentum:** $\\mathbf{r}$, $\\mathbf{v}$, $\\mathbf{F}$, and $\\mathbf{p} = m\\mathbf{v}$.",
            "**Molecular geometry:** Every atom in a computational input file has a 3D position vector $(x, y, z)$, and bond vectors let us compute bond lengths and angles via dot products.",
            "**Dipole moments:** Molecular polarity is a vector sum of individual bond dipoles.",
            "**Abstract vector spaces:** In quantum mechanics, states behave mathematically like vectors in an abstract space (called a Hilbert space)—though keep in mind that quantum wavefunctions are *not* simply ordinary arrows pointing in physical 3D space.",
          ],
        },
      ],
    },
  ],
  workedExamples: [
    {
      number: "01",
      title: "Calculating Vector Magnitude",
      prompt: "Find the magnitude of $\\mathbf{A} = (3, 4)$.",
      equation: "|\\mathbf{A}| = \\sqrt{A_x^{2} + A_y^{2}}",
      steps: [
        { text: "Square each component:", tex: "3^{2} + 4^{2} = 9 + 16 = 25" },
        { text: "Take the square root:", tex: "|\\mathbf{A}| = \\sqrt{25} = 5" },
      ],
      answer: "$|\\mathbf{A}| = 5$",
    },
    {
      number: "02",
      title: "Adding Two Vectors",
      prompt: "Add $\\mathbf{A} = (2, 5)$ and $\\mathbf{B} = (-1, 3)$.",
      equation: "\\mathbf{A} + \\mathbf{B}",
      steps: [
        {
          text: "Add $x$-components and $y$-components separately:",
          tex: "(2 + (-1),\\; 5 + 3) = (1, 8)",
        },
      ],
      answer: "$(1, 8)$",
    },
    {
      number: "03",
      title: "Subtracting Two Vectors",
      prompt: "Subtract $\\mathbf{B} = (1, 4)$ from $\\mathbf{A} = (6, 2)$.",
      equation: "\\mathbf{A} - \\mathbf{B}",
      steps: [{ text: "Subtract matching components:", tex: "(6 - 1,\\; 2 - 4) = (5, -2)" }],
      answer: "$(5, -2)$",
    },
    {
      number: "04",
      title: "Calculating a Dot Product",
      prompt:
        "Compute the dot product of $\\mathbf{A} = (2, 3, -1)$ and $\\mathbf{B} = (4, -2, 2)$.",
      equation: "\\mathbf{A} \\cdot \\mathbf{B} = A_x B_x + A_y B_y + A_z B_z",
      steps: [
        { text: "Multiply matching components:", tex: "(2)(4) + (3)(-2) + (-1)(2) = 8 - 6 - 2" },
        { text: "Sum the products:", tex: "8 - 6 - 2 = 0" },
      ],
      answer: "$0$ (the two vectors are orthogonal)",
    },
  ],
  misconceptions: [
    {
      title: "Speed and velocity are not the same.",
      explanation: "Speed is a scalar magnitude; velocity is a vector that includes direction.",
    },
    {
      title: "Adding two vectors does not always add their magnitudes.",
      explanation: "Two vectors of length 3 pointing in opposite directions add to 0, not 6.",
    },
    {
      title: "The dot product outputs a scalar, not a vector.",
      explanation: "$\\mathbf{A} \\cdot \\mathbf{B}$ produces a single number measuring alignment.",
    },
  ],
  quiz: [
    {
      id: "q1",
      question: "Which of the following is a vector quantity?",
      options: [
        { key: "A", text: "Temperature" },
        { key: "B", text: "Mass" },
        { key: "C", text: "Force" },
        { key: "D", text: "Time" },
      ],
      correctKey: "C",
      explanation: "Force has both magnitude and direction, making it a vector.",
    },
    {
      id: "q2",
      question: "What is the magnitude of the vector A = (6, 8)?",
      options: [
        { key: "A", text: "14" },
        { key: "B", text: "10" },
        { key: "C", text: "48" },
        { key: "D", text: "2" },
      ],
      correctKey: "B",
      explanation: "|A| = √(6² + 8²) = √(36 + 64) = √100 = 10.",
    },
    {
      id: "q3",
      question: "If A = (3, -2) and B = (1, 5), what is A + B?",
      options: [
        { key: "A", text: "(4, 3)" },
        { key: "B", text: "(2, -7)" },
        { key: "C", text: "(3, -10)" },
        { key: "D", text: "(4, 7)" },
      ],
      correctKey: "A",
      explanation: "Add matching components: (3 + 1, -2 + 5) = (4, 3).",
    },
    {
      id: "q4",
      question: "What happens to a vector when you multiply it by −2?",
      options: [
        { key: "A", text: "Its magnitude doubles and its direction reverses" },
        { key: "B", text: "It becomes a scalar" },
        { key: "C", text: "Its direction stays unchanged and length halves" },
        { key: "D", text: "It becomes the zero vector" },
      ],
      correctKey: "A",
      explanation: "A negative scalar scales the length by |−2| = 2 and flips direction by 180°.",
    },
    {
      id: "q5",
      question: "What is the dot product of two perpendicular (orthogonal) vectors?",
      options: [
        { key: "A", text: "1" },
        { key: "B", text: "0" },
        { key: "C", text: "|A| + |B|" },
        { key: "D", text: "−1" },
      ],
      correctKey: "B",
      explanation: "Since cos(90°) = 0, A · B = |A||B| cos(90°) = 0.",
    },
    {
      id: "q6",
      question: "What is A · B for A = (2, 1) and B = (3, 4)?",
      options: [
        { key: "A", text: "10" },
        { key: "B", text: "(6, 4)" },
        { key: "C", text: "9" },
        { key: "D", text: "5" },
      ],
      correctKey: "A",
      explanation: "A · B = (2)(3) + (1)(4) = 6 + 4 = 10.",
    },
  ],
  takeaways: [
    "Scalars have magnitude only; vectors have magnitude and direction.",
    "Vectors are represented by components such as (Aₓ, Aᵧ, A_z).",
    "Magnitude is computed via √(Aₓ² + Aᵧ² + A_z²).",
    "Vector addition and subtraction operate component by component.",
    "The dot product outputs a scalar and reveals the angle between vectors.",
    "Vectors describe forces, momentum, dipole moments, and 3D molecular coordinates.",
  ],
  furtherLearning: [
    {
      moduleLabel: "Module 1 · Lesson 3",
      title: "Partial Derivatives",
      description: "Revisit directional slopes on multivariable surfaces.",
      href: "/modules/mathematical-foundations/partial-derivatives",
    },
    {
      moduleLabel: "Module 1 · Lesson 5",
      title: "Matrices and Matrix Operations",
      description: "See how matrices act on vectors to transform them.",
      href: "/modules/mathematical-foundations/matrices",
    },
    {
      moduleLabel: "Module 5 · Lesson 8",
      title: "Dipole Moments",
      description: "Apply 3D vector addition to bond dipoles in molecules.",
    },
  ],
  references: [
    {
      source: "OpenStax · University Physics Volume 1",
      title: "Section 2.1 — Scalars and Vectors",
      description: "Clear physics introduction to vectors, components, addition, and dot products.",
      url: "https://openstax.org/books/university-physics-volume-1/pages/2-1-scalars-and-vectors",
    },
    {
      source: "Khan Academy · Algebra & Linear Algebra",
      title: "Vectors and Spaces",
      description: "Visual exercises on vector components, magnitude, and dot products.",
      url: "https://www.khanacademy.org/math/linear-algebra",
    },
  ],
  previous: {
    label: "Previous",
    title: "Lesson 3 — Partial Derivatives",
    to: "/modules/mathematical-foundations/partial-derivatives",
  },
  next: {
    label: "Next",
    title: "Lesson 5 — Matrices and Matrix Operations",
    to: "/modules/mathematical-foundations/matrices",
  },
};

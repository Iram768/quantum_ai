import type { LessonData } from "./types";

export const EIGENVALUES_LESSON: LessonData = {
  id: "01-06",
  eyebrow: "MODULE 01 · LESSON 06",
  title: "Eigenvalues and Eigenvectors",
  introParagraphs: [
    "Eigenvalues and eigenvectors are among the most important mathematical ideas in quantum mechanics. They help us understand how operators act on mathematical states and how measurable quantities are represented.",
  ],
  readingTime: "30–35 minutes",
  level: "Beginner",
  prerequisite: "Lesson 5 — Matrices and Matrix Operations",
  moduleTitle: "Mathematical and Physical Foundations",
  moduleSlug: "mathematical-foundations",
  lessonListHref: "/modules/mathematical-foundations#explore-lessons",
  lessonListLabel: "Return to Module 1 Lesson List",
  objectives: [
    "Understand eigenvalues and eigenvectors.",
    "Understand matrix transformations.",
    "Interpret the eigenvalue equation.",
    "Calculate eigenvalues of simple matrices.",
    "Calculate corresponding eigenvectors.",
    "Understand the characteristic equation.",
    "Recognize the importance of eigenvalues in quantum mechanics.",
  ],
  sections: [
    {
      id: "matrix-transformations",
      number: "01",
      title: "Understanding Matrix Transformations",
      blocks: [
        {
          kind: "paragraph",
          text: "When a $2 \\times 2$ matrix $A$ multiplies a 2D vector $\\mathbf{v}$, it transforms $\\mathbf{v}$ into a new vector $A\\mathbf{v}$. Usually, $A\\mathbf{v}$ points in a **different direction** and has a **different length** than $\\mathbf{v}$.",
        },
      ],
    },
    {
      id: "what-is-eigenvector",
      number: "02",
      title: "What Is an Eigenvector?",
      blocks: [
        {
          kind: "paragraph",
          text: "For almost every matrix, there are special nonzero vectors called **eigenvectors** whose direction does **not** rotate under the transformation. An eigenvector retains its line of direction—its magnitude may stretch, shrink, or reverse sign, but it stays on the same line.",
        },
        {
          kind: "interactive",
          widget: "eigen-transform",
        },
      ],
    },
    {
      id: "eigenvalue-equation",
      number: "03",
      title: "The Eigenvalue Equation",
      blocks: [
        {
          kind: "paragraph",
          text: "This geometric property is written as one of the cleanest equations in mathematics:",
        },
        {
          kind: "equation",
          tex: "A\\mathbf{v} = \\lambda\\mathbf{v}",
          caption:
            "Matrix $A$ acting on eigenvector $\\mathbf{v}$ produces the same vector scaled by the number $\\lambda$.",
        },
        {
          kind: "notation",
          items: [
            { symbol: "A", meaning: "A square matrix (or linear operator)." },
            { symbol: "\\mathbf{v}", meaning: "A nonzero **eigenvector** of $A$." },
            { symbol: "\\lambda", meaning: "The **eigenvalue** (a scalar scaling factor)." },
          ],
        },
      ],
    },
    {
      id: "finding-eigenvalues",
      number: "04",
      title: "Finding Eigenvalues",
      blocks: [
        {
          kind: "paragraph",
          text: "Rearranging $A\\mathbf{v} = \\lambda\\mathbf{v}$ gives $(A - \\lambda I)\\mathbf{v} = \\mathbf{0}$. For a nonzero vector $\\mathbf{v}$ to satisfy this, the determinant must equal zero:",
        },
        {
          kind: "equation",
          tex: "\\det(A - \\lambda I) = 0",
        },
        {
          kind: "paragraph",
          text: "Take the diagonal matrix $A = \\begin{pmatrix} 2 & 0 \\\\ 0 & 3 \\end{pmatrix}$. Subtracting $\\lambda I$ gives $\\begin{pmatrix} 2-\\lambda & 0 \\\\ 0 & 3-\\lambda \\end{pmatrix}$, whose determinant is $(2 - \\lambda)(3 - \\lambda) = 0$. Therefore, the eigenvalues are $\\lambda_1 = 2$ and $\\lambda_2 = 3$.",
        },
      ],
    },
    {
      id: "finding-eigenvectors",
      number: "05",
      title: "Finding Eigenvectors",
      blocks: [
        {
          kind: "paragraph",
          text: "To find each eigenvector, plug each eigenvalue back into $(A - \\lambda I)\\mathbf{v} = \\mathbf{0}$:",
        },
        {
          kind: "list",
          items: [
            "For $\\lambda_1 = 2$: $(A - 2I)\\mathbf{v} = \\begin{pmatrix} 0 & 0 \\\\ 0 & 1 \\end{pmatrix} \\begin{pmatrix} x \\\\ y \\end{pmatrix} = \\begin{pmatrix} 0 \\\\ y \\end{pmatrix} = \\mathbf{0}$, so $y = 0$ and $\\mathbf{v}_1 = \\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix}$ (or any nonzero multiple).",
            "For $\\lambda_2 = 3$: $(A - 3I)\\mathbf{v} = \\begin{pmatrix} -1 & 0 \\\\ 0 & 0 \\end{pmatrix} \\begin{pmatrix} x \\\\ y \\end{pmatrix} = \\begin{pmatrix} -x \\\\ 0 \\end{pmatrix} = \\mathbf{0}$, so $x = 0$ and $\\mathbf{v}_2 = \\begin{pmatrix} 0 \\\\ 1 \\end{pmatrix}$.",
          ],
        },
      ],
    },
    {
      id: "characteristic-polynomial",
      number: "06",
      title: "Characteristic Polynomial",
      blocks: [
        {
          kind: "paragraph",
          text: "Expanding $\\det(A - \\lambda I) = 0$ for any $2 \\times 2$ matrix creates a quadratic polynomial in $\\lambda$ called the **characteristic polynomial**. Its roots are the matrix's eigenvalues.",
        },
      ],
    },
    {
      id: "eigenvalues-in-quantum-mechanics",
      number: "07",
      title: "Eigenvalues in Quantum Mechanics",
      blocks: [
        {
          kind: "paragraph",
          text: "The eigenvalue equation is the mathematical heart of quantum mechanics. The time-independent Schrödinger equation is itself an eigenvalue equation:",
        },
        {
          kind: "equation",
          tex: "\\hat{H}\\psi = E\\psi",
          caption:
            "Here $\\hat{H}$ is the **Hamiltonian operator** (total energy), $\\psi$ is the **eigenfunction** (quantum state), and $E$ is the **energy eigenvalue**.",
        },
        {
          kind: "paragraph",
          text: "When we measure the energy of a molecule, the only values we can observe are the eigenvalues $E$ of $\\hat{H}$. In standard quantum mechanics, physical observables are represented by **Hermitian operators**, which guarantees that every measurable eigenvalue is a real number.",
        },
      ],
    },
  ],
  workedExamples: [
    {
      number: "01",
      title: "Eigenvalues of a Diagonal Matrix",
      prompt: "Find the eigenvalues of $A = \\begin{pmatrix} 5 & 0 \\\\ 0 & -1 \\end{pmatrix}$.",
      equation: "\\det(A - \\lambda I) = 0",
      steps: [
        {
          text: "Write the characteristic determinant:",
          tex: "(5 - \\lambda)(-1 - \\lambda) - 0 = 0",
        },
        { text: "Set each factor to zero:", tex: "\\lambda_1 = 5, \\qquad \\lambda_2 = -1" },
      ],
      answer: "$\\lambda_1 = 5$ and $\\lambda_2 = -1$",
    },
    {
      number: "02",
      title: "Eigenvectors of a Diagonal Matrix",
      prompt:
        "Find an eigenvector for $\\lambda_1 = 5$ in $A = \\begin{pmatrix} 5 & 0 \\\\ 0 & -1 \\end{pmatrix}$.",
      equation: "(A - 5I)\\mathbf{v} = \\mathbf{0}",
      steps: [
        {
          text: "Compute $A - 5I$:",
          tex: "\\begin{pmatrix} 0 & 0 \\\\ 0 & -6 \\end{pmatrix} \\begin{pmatrix} x \\\\ y \\end{pmatrix} = \\begin{pmatrix} 0 \\\\ 0 \\end{pmatrix}",
        },
        { text: "This requires $-6y = 0$, so $y = 0$ while $x$ is free (choose $x = 1$)." },
      ],
      answer: "$\\mathbf{v}_1 = \\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix}$",
    },
    {
      number: "03",
      title: "Eigenvalues of a Non-Diagonal 2 × 2 Matrix",
      prompt: "Find the eigenvalues of $B = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$.",
      equation: "\\det(B - \\lambda I) = 0",
      steps: [
        {
          text: "Compute the determinant $(2-\\lambda)^{2} - 1 = 0$:",
          tex: "\\lambda^{2} - 4\\lambda + 3 = 0",
        },
        { text: "Factor the characteristic polynomial:", tex: "(\\lambda - 1)(\\lambda - 3) = 0" },
      ],
      answer: "$\\lambda_1 = 1$ and $\\lambda_2 = 3$",
    },
    {
      number: "04",
      title: "Quantum Mechanical Eigenvalue Equation",
      prompt:
        "Suppose an operator $\\hat{O} = \\frac{d}{dx}$ acts on $\\psi(x) = e^{3x}$. Find its eigenvalue.",
      equation: "\\hat{O}\\psi = \\lambda\\psi",
      steps: [
        {
          text: "Apply $\\frac{d}{dx}$ to $\\psi(x) = e^{3x}$:",
          tex: "\\dfrac{d}{dx}(e^{3x}) = 3e^{3x} = 3\\psi(x)",
        },
        {
          text: "Compare with $\\hat{O}\\psi = \\lambda\\psi$: the function returns itself multiplied by $3$.",
        },
      ],
      answer: "$\\lambda = 3$",
    },
  ],
  misconceptions: [
    {
      title: "The zero vector is never counted as an eigenvector.",
      explanation: "A·0 = λ·0 is trivially true for any λ, so eigenvectors must be nonzero.",
    },
    {
      title: "Eigenvectors are not unique—any nonzero scalar multiple is also an eigenvector.",
      explanation:
        "If v is an eigenvector with eigenvalue λ, then 2v and −v have the exact same eigenvalue λ.",
    },
    {
      title: "Eigenvalues are not always positive.",
      explanation: "An eigenvalue can be negative (reversing the vector's direction) or zero.",
    },
  ],
  quiz: [
    {
      id: "q1",
      question: "What defines an eigenvector v of a matrix A?",
      options: [
        { key: "A", text: "Av points in the same (or opposite) direction as v, scaled by λ" },
        { key: "B", text: "Av is always perpendicular to v" },
        { key: "C", text: "v must be the zero vector" },
        { key: "D", text: "Av always equals the identity matrix" },
      ],
      correctKey: "A",
      explanation: "By definition, Av = λv means A only scales v without rotating it off its line.",
    },
    {
      id: "q2",
      question: "In Av = λv, what is λ called?",
      options: [
        { key: "A", text: "The determinant" },
        { key: "B", text: "The eigenvalue" },
        { key: "C", text: "The transpose" },
        { key: "D", text: "The domain" },
      ],
      correctKey: "B",
      explanation: "λ is the scalar eigenvalue associated with eigenvector v.",
    },
    {
      id: "q3",
      question: "What are the eigenvalues of the diagonal matrix [[2, 0], [0, 3]]?",
      options: [
        { key: "A", text: "0 and 1" },
        { key: "B", text: "2 and 3" },
        { key: "C", text: "5 and 6" },
        { key: "D", text: "−2 and −3" },
      ],
      correctKey: "B",
      explanation: "The eigenvalues of a diagonal matrix are simply its diagonal entries: 2 and 3.",
    },
    {
      id: "q4",
      question: "Which equation is used to find the eigenvalues of a matrix A?",
      options: [
        { key: "A", text: "det(A − λI) = 0" },
        { key: "B", text: "A + λI = 0" },
        { key: "C", text: "Aᵀ = λ" },
        { key: "D", text: "A · A = I" },
      ],
      correctKey: "A",
      explanation:
        "Setting det(A − λI) = 0 produces the characteristic polynomial whose roots are the eigenvalues.",
    },
    {
      id: "q5",
      question: "In the Schrödinger equation Ĥψ = Eψ, what does E represent?",
      options: [
        { key: "A", text: "An energy eigenvalue of the quantum state ψ" },
        { key: "B", text: "The electric charge of a proton" },
        { key: "C", text: "The mass of the electron" },
        { key: "D", text: "The number of rows in a matrix" },
      ],
      correctKey: "A",
      explanation:
        "The Schrödinger equation is an eigenvalue equation where E is the measurable energy eigenvalue.",
    },
    {
      id: "q6",
      question:
        "Why are physical observables represented by Hermitian operators in quantum mechanics?",
      options: [
        { key: "A", text: "Because Hermitian operators always have real eigenvalues" },
        { key: "B", text: "Because they only act on 1D lines" },
        { key: "C", text: "Because their eigenvalues are always zero" },
        { key: "D", text: "Because they ignore wavefunctions" },
      ],
      correctKey: "A",
      explanation:
        "Measurable physical quantities must be real numbers, and Hermitian operators guarantee real eigenvalues.",
    },
  ],
  takeaways: [
    "Matrices generally rotate and stretch vectors, but eigenvectors stay on their own line.",
    "The eigenvalue equation is Av = λv.",
    "Eigenvalues are roots of the characteristic equation det(A − λI) = 0.",
    "The time-independent Schrödinger equation Ĥψ = Eψ is an eigenvalue equation.",
    "Hermitian operators ensure that measurable quantum eigenvalues are real.",
  ],
  furtherLearning: [
    {
      moduleLabel: "Module 1 · Lesson 5",
      title: "Matrices and Matrix Operations",
      description: "Revisit matrix multiplication and determinants.",
      href: "/modules/mathematical-foundations/matrices",
    },
    {
      moduleLabel: "Module 1 · Lesson 7",
      title: "Probability and Probability Distributions",
      description: "Connect quantum states to measurement probabilities.",
      href: "/modules/mathematical-foundations/probability",
    },
    {
      moduleLabel: "Module 2 · Lesson 13",
      title: "Eigenvalues and Eigenfunctions",
      description: "Apply eigenvalue equations directly to quantum operators.",
    },
  ],
  references: [
    {
      source: "MIT OpenCourseWare · 18.06",
      title: "Lecture 21 — Eigenvalues and Eigenvectors",
      description:
        "Prof. Gilbert Strang's classic introduction to Av = λv and characteristic polynomials.",
      url: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/pages/video-lectures/lecture-21-eigenvalues-and-eigenvectors/",
    },
    {
      source: "MIT OpenCourseWare · 18.06SC",
      title: "Eigenvalues and Eigenvectors Unit",
      description: "Structured self-study notes, examples, and practice problems.",
      url: "https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/unit-ii-least-squares-determinants-and-eigenvalues/eigenvalues-and-eigenvectors/",
    },
  ],
  previous: {
    label: "Previous",
    title: "Lesson 5 — Matrices and Matrix Operations",
    to: "/modules/mathematical-foundations/matrices",
  },
  next: {
    label: "Next",
    title: "Lesson 7 — Probability and Probability Distributions",
    to: "/modules/mathematical-foundations/probability",
  },
};

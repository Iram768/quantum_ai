import type { LessonData } from "./types";

export const MATRICES_LESSON: LessonData = {
  id: "01-05",
  eyebrow: "MODULE 01 · LESSON 05",
  title: "Matrices and Matrix Operations",
  introParagraphs: [
    "Matrices are mathematical structures used to organize numbers and represent transformations. They appear throughout physics, engineering, and quantum mechanics. In quantum chemistry, matrices help represent operators, equations, and computational problems.",
  ],
  readingTime: "30–35 minutes",
  level: "Beginner",
  prerequisite: "Lesson 4 — Vectors and Scalars",
  moduleTitle: "Mathematical and Physical Foundations",
  moduleSlug: "mathematical-foundations",
  lessonListHref: "/modules/mathematical-foundations#explore-lessons",
  lessonListLabel: "Return to Module 1 Lesson List",
  objectives: [
    "Define a matrix.",
    "Understand rows and columns.",
    "Identify matrix dimensions.",
    "Perform matrix addition and subtraction.",
    "Perform scalar multiplication.",
    "Understand matrix multiplication.",
    "Understand identity and zero matrices.",
    "Recognize matrices in quantum mechanics.",
  ],
  sections: [
    {
      id: "what-is-matrix",
      number: "01",
      title: "What Is a Matrix?",
      blocks: [
        {
          kind: "paragraph",
          text: "A **matrix** is a rectangular grid of numbers arranged in horizontal **rows** and vertical **columns**. Each individual entry is called a **matrix element**, written $A_{ij}$ for row $i$ and column $j$:",
        },
        {
          kind: "equation",
          tex: "A = \\begin{pmatrix} 2 & 1 \\\\ 0 & 3 \\end{pmatrix}",
          caption: "Here $A_{11} = 2$, $A_{12} = 1$, $A_{21} = 0$, and $A_{22} = 3$.",
        },
      ],
    },
    {
      id: "matrix-dimensions",
      number: "02",
      title: "Matrix Dimensions",
      blocks: [
        {
          kind: "paragraph",
          text: "The size (or **order**) of a matrix is written $m \\times n$ (**rows first, columns second**). A matrix with $2$ rows and $3$ columns is a $2 \\times 3$ matrix; when $m = n$, it is called a **square matrix**.",
        },
      ],
    },
    {
      id: "matrix-addition",
      number: "03",
      title: "Matrix Addition and Subtraction",
      blocks: [
        {
          kind: "paragraph",
          text: "Two matrices can be added or subtracted **only if they have identical dimensions**. Add or subtract matching positions element by element:",
        },
        {
          kind: "equation",
          tex: "\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} + \\begin{pmatrix} e & f \\\\ g & h \\end{pmatrix} = \\begin{pmatrix} a+e & b+f \\\\ c+g & d+h \\end{pmatrix}",
        },
      ],
    },
    {
      id: "scalar-multiplication",
      number: "04",
      title: "Scalar Multiplication",
      blocks: [
        {
          kind: "paragraph",
          text: "To multiply a matrix by a scalar $k$, multiply **every element** inside the matrix by $k$:",
        },
        {
          kind: "equation",
          tex: "3 \\begin{pmatrix} 1 & -2 \\\\ 4 & 0 \\end{pmatrix} = \\begin{pmatrix} 3 & -6 \\\\ 12 & 0 \\end{pmatrix}",
        },
      ],
    },
    {
      id: "matrix-multiplication",
      number: "05",
      title: "Matrix Multiplication",
      blocks: [
        {
          kind: "paragraph",
          text: "Matrix multiplication is **row-by-column**, not element-by-element. To multiply $A \\cdot B$, the number of columns in $A$ must match the number of rows in $B$. Each entry $(AB)_{ij}$ is the dot product of row $i$ of $A$ with column $j$ of $B$:",
        },
        {
          kind: "equation",
          tex: "\\begin{pmatrix} 2 & 1 \\\\ 0 & 3 \\end{pmatrix} \\begin{pmatrix} 1 & 2 \\\\ 4 & 1 \\end{pmatrix} = \\begin{pmatrix} 2(1)+1(4) & 2(2)+1(1) \\\\ 0(1)+3(4) & 0(2)+3(1) \\end{pmatrix} = \\begin{pmatrix} 6 & 5 \\\\ 12 & 3 \\end{pmatrix}",
          caption: "Note that in general $AB \\neq BA$—order matters!",
        },
        {
          kind: "interactive",
          widget: "matrix-lab",
        },
      ],
    },
    {
      id: "identity-zero-matrices",
      number: "06",
      title: "Identity and Zero Matrices",
      blocks: [
        {
          kind: "paragraph",
          text: "Two special square matrices behave like $1$ and $0$ in ordinary arithmetic:",
        },
        {
          kind: "equation",
          tex: "I = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}, \\qquad O = \\begin{pmatrix} 0 & 0 \\\\ 0 & 0 \\end{pmatrix}",
          caption:
            "Multiplying any $2 \\times 2$ matrix by $I$ leaves it unchanged ($AI = IA = A$), and adding $O$ leaves it unchanged ($A + O = A$).",
        },
      ],
    },
    {
      id: "matrix-transpose",
      number: "07",
      title: "Matrix Transpose",
      blocks: [
        {
          kind: "paragraph",
          text: "The **transpose** $A^{T}$ swaps the rows and columns of $A$, so row $i$ becomes column $i$:",
        },
        {
          kind: "equation",
          tex: "A = \\begin{pmatrix} 1 & 4 \\\\ 2 & 5 \\end{pmatrix} \\quad \\Longrightarrow \\quad A^{T} = \\begin{pmatrix} 1 & 2 \\\\ 4 & 5 \\end{pmatrix}",
        },
      ],
    },
    {
      id: "matrices-in-quantum-mechanics",
      number: "08",
      title: "Matrices in Quantum Mechanics",
      blocks: [
        {
          kind: "paragraph",
          text: "Why do computational chemists spend so much time talking about matrices? Because computers cannot easily manipulate continuous integrals directly—instead, they express quantum problems in a finite basis set using matrices:",
        },
        {
          kind: "list",
          items: [
            "**Operators as matrices:** In a finite basis, quantum operators (like energy) become square matrices.",
            "**Quantum states as column vectors:** A molecular orbital is stored as a vector of basis-function coefficients.",
            "**Matrix elements:** Integrals between two basis functions $\\phi_i$ and $\\phi_j$ become entries $H_{ij}$ in a **Hamiltonian matrix** (or Fock matrix in Hartree–Fock theory).",
            "**Solving the Schrödinger equation:** Finding molecular orbital energies turns into solving a matrix equation on a computer.",
          ],
        },
      ],
    },
  ],
  workedExamples: [
    {
      number: "01",
      title: "Matrix Addition",
      prompt: "Add $A$ and $B$.",
      equation:
        "A = \\begin{pmatrix} 3 & 1 \\\\ -2 & 4 \\end{pmatrix}, \\quad B = \\begin{pmatrix} 1 & 5 \\\\ 2 & 0 \\end{pmatrix}",
      steps: [
        {
          text: "Add matching entries:",
          tex: "\\begin{pmatrix} 3+1 & 1+5 \\\\ -2+2 & 4+0 \\end{pmatrix} = \\begin{pmatrix} 4 & 6 \\\\ 0 & 4 \\end{pmatrix}",
        },
      ],
      answer: "$\\begin{pmatrix} 4 & 6 \\\\ 0 & 4 \\end{pmatrix}$",
    },
    {
      number: "02",
      title: "Scalar Multiplication",
      prompt: "Compute $4A$ for $A = \\begin{pmatrix} 2 & -1 \\\\ 0 & 3 \\end{pmatrix}$.",
      equation: "4A",
      steps: [
        {
          text: "Multiply every entry by $4$:",
          tex: "\\begin{pmatrix} 4(2) & 4(-1) \\\\ 4(0) & 4(3) \\end{pmatrix} = \\begin{pmatrix} 8 & -4 \\\\ 0 & 12 \\end{pmatrix}",
        },
      ],
      answer: "$\\begin{pmatrix} 8 & -4 \\\\ 0 & 12 \\end{pmatrix}$",
    },
    {
      number: "03",
      title: "Matrix Multiplication",
      prompt:
        "Multiply $A = \\begin{pmatrix} 1 & 2 \\\\ 3 & 0 \\end{pmatrix}$ and $B = \\begin{pmatrix} 2 & 1 \\\\ 0 & 4 \\end{pmatrix}$.",
      equation: "A \\cdot B",
      steps: [
        {
          text: "Row 1 of $A$ with columns of $B$:",
          tex: "(1)(2)+(2)(0) = 2, \\quad (1)(1)+(2)(4) = 9",
        },
        {
          text: "Row 2 of $A$ with columns of $B$:",
          tex: "(3)(2)+(0)(0) = 6, \\quad (3)(1)+(0)(4) = 3",
        },
      ],
      answer: "$\\begin{pmatrix} 2 & 9 \\\\ 6 & 3 \\end{pmatrix}$",
    },
    {
      number: "04",
      title: "Matrix Transpose",
      prompt: "Find $A^{T}$ for $A = \\begin{pmatrix} 7 & 2 \\\\ -3 & 9 \\end{pmatrix}$.",
      equation: "A^{T}",
      steps: [
        {
          text: "Swap rows and columns:",
          tex: "A^{T} = \\begin{pmatrix} 7 & -3 \\\\ 2 & 9 \\end{pmatrix}",
        },
      ],
      answer: "$\\begin{pmatrix} 7 & -3 \\\\ 2 & 9 \\end{pmatrix}$",
    },
  ],
  misconceptions: [
    {
      title: "Matrix multiplication is not element-by-element.",
      explanation:
        "Each entry of AB comes from a row-by-column dot product, not multiplying matching positions.",
    },
    {
      title: "AB is usually not equal to BA.",
      explanation: "Unlike ordinary numbers, matrix multiplication is not commutative in general.",
    },
    {
      title: "You cannot add matrices of different shapes.",
      explanation: "A 2 × 2 matrix and a 2 × 3 matrix cannot be added together.",
    },
  ],
  quiz: [
    {
      id: "q1",
      question: "What are the dimensions of a matrix with 3 rows and 2 columns?",
      options: [
        { key: "A", text: "2 × 3" },
        { key: "B", text: "3 × 2" },
        { key: "C", text: "5 × 1" },
        { key: "D", text: "6 × 6" },
      ],
      correctKey: "B",
      explanation:
        "Dimensions are always stated as rows × columns, so 3 rows by 2 columns is 3 × 2.",
    },
    {
      id: "q2",
      question: "When can two matrices A and B be added together?",
      options: [
        { key: "A", text: "Always" },
        { key: "B", text: "Only when they are both square" },
        { key: "C", text: "Only when they have the exact same dimensions" },
        { key: "D", text: "Only when A is the identity matrix" },
      ],
      correctKey: "C",
      explanation:
        "Matrix addition pairs matching row and column entries, so dimensions must match.",
    },
    {
      id: "q3",
      question:
        "What is the result of multiplying any 2 × 2 matrix A by the 2 × 2 identity matrix I?",
      options: [
        { key: "A", text: "The zero matrix" },
        { key: "B", text: "A itself" },
        { key: "C", text: "Aᵀ" },
        { key: "D", text: "2A" },
      ],
      correctKey: "B",
      explanation: "The identity matrix I acts like the number 1: AI = IA = A.",
    },
    {
      id: "q4",
      question: "What is the transpose of [[1, 4], [2, 5]]?",
      options: [
        { key: "A", text: "[[1, 2], [4, 5]]" },
        { key: "B", text: "[[5, 2], [4, 1]]" },
        { key: "C", text: "[[-1, -4], [-2, -5]]" },
        { key: "D", text: "[[4, 1], [5, 2]]" },
      ],
      correctKey: "A",
      explanation: "Transposing swaps rows and columns: row 1 [1, 4] becomes column 1.",
    },
    {
      id: "q5",
      question: "Is matrix multiplication commutative (does AB always equal BA)?",
      options: [
        { key: "A", text: "Yes, always" },
        { key: "B", text: "No, in general AB ≠ BA" },
        { key: "C", text: "Only for 3 × 3 matrices" },
        { key: "D", text: "Only for negative numbers" },
      ],
      correctKey: "B",
      explanation:
        "Order matters in matrix multiplication; reversing the order usually changes the product.",
    },
    {
      id: "q6",
      question: "How are quantum operators represented in finite-dimensional basis sets?",
      options: [
        { key: "A", text: "As square matrices (such as a Hamiltonian matrix)" },
        { key: "B", text: "As single temperature scalars" },
        { key: "C", text: "As straight lines with zero slope" },
        { key: "D", text: "They cannot be represented numerically" },
      ],
      correctKey: "A",
      explanation:
        "Computational quantum chemistry turns operators into matrices and orbitals into coefficient vectors.",
    },
  ],
  takeaways: [
    "A matrix organizes numbers in rows × columns.",
    "Addition and subtraction require matching dimensions.",
    "Scalar multiplication scales every entry in the matrix.",
    "Matrix multiplication uses row-by-column dot products and order matters (AB ≠ BA).",
    "The identity matrix I leaves matrices unchanged under multiplication.",
    "In quantum chemistry, operators like the Hamiltonian are represented as matrices.",
  ],
  furtherLearning: [
    {
      moduleLabel: "Module 1 · Lesson 4",
      title: "Vectors and Scalars",
      description: "Revisit vectors and dot products used in matrix multiplication.",
      href: "/modules/mathematical-foundations/vectors-scalars",
    },
    {
      moduleLabel: "Module 1 · Lesson 6",
      title: "Eigenvalues and Eigenvectors",
      description: "Solve Av = λv, the matrix version of the Schrödinger equation.",
      href: "/modules/mathematical-foundations/eigenvalues-eigenvectors",
    },
    {
      moduleLabel: "Module 6 · Lesson 9",
      title: "Self-Consistent Field Method",
      description: "See how computers solve Fock matrix equations iteratively.",
    },
  ],
  references: [
    {
      source: "MIT OpenCourseWare · 18.06",
      title: "Linear Algebra (Gilbert Strang)",
      description:
        "Foundational lectures on matrices, matrix multiplication, and linear transformations.",
      url: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/video-lectures/",
    },
    {
      source: "Khan Academy · Linear Algebra",
      title: "Matrices and Matrix Transformations",
      description:
        "Interactive practice on matrix addition, multiplication, and identity matrices.",
      url: "https://www.khanacademy.org/math/linear-algebra",
    },
  ],
  previous: {
    label: "Previous",
    title: "Lesson 4 — Vectors and Scalars",
    to: "/modules/mathematical-foundations/vectors-scalars",
  },
  next: {
    label: "Next",
    title: "Lesson 6 — Eigenvalues and Eigenvectors",
    to: "/modules/mathematical-foundations/eigenvalues-eigenvectors",
  },
};

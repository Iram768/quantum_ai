import type { LessonData } from "./types";

export const MO_LESSON_04: LessonData = {
  id: "04-04",
  eyebrow: "MODULE 04 · LESSON 04",
  title: "Constructive and Destructive Wave Interference",
  introParagraphs: [
    "Because electrons obey the linear Schrödinger equation, overlapping atomic wavefunctions $\\phi_A$ and $\\phi_B$ combine by **superposition**—just like water waves or light waves in a double-slit experiment. Depending on their **relative phase**, they can either reinforce each other or cancel out completely.",
    "In this lesson, we derive the exact probability density expansion $|\\phi_A \\pm \\phi_B|^2 = |\\phi_A|^2 + |\\phi_B|^2 \\pm 2\\operatorname{Re}(\\phi_A^*\\phi_B)$, isolate the **quantum interference term**, and show how in-phase addition builds bonding density while out-of-phase subtraction carves out a **nodal plane**.",
  ],
  readingTime: "30–35 minutes",
  level: "Intermediate",
  prerequisite: "Lesson 3 — Atomic Orbital Overlap",
  moduleTitle: "Molecular Orbital Theory",
  moduleSlug: "molecular-orbital-theory",
  lessonListHref: "/modules/molecular-orbital-theory#explore-lessons",
  lessonListLabel: "Return to Module 4 Lesson List",
  objectives: [
    "Write the symmetric (ψ₊) and antisymmetric (ψ₋) LCAO superpositions of two atomic orbitals.",
    "Expand |φ_A ± φ_B|² step by step to identify the quantum interference cross-term ±2 Re(φ_A* φ_B).",
    "Explain why constructive interference concentrates probability density between nuclei while destructive interference creates a node.",
    "Distinguish wavefunction phase (which can be positive or negative) from probability density ρ = |ψ|² (always ≥ 0).",
    "Connect wave interference directly to bonding vs. antibonding molecular orbital formation.",
  ],
  sections: [
    {
      id: "superposition-plus-minus",
      number: "01",
      title: "Wavefunction Superposition: ψ₊ and ψ₋",
      blocks: [
        {
          kind: "paragraph",
          text: "When two identical normalized atomic orbitals $\\phi_A(\\mathbf{r})$ and $\\phi_B(\\mathbf{r})$ interact in a homonuclear diatomic molecule, symmetry dictates that they contribute with equal weight—giving two normalized **linear combinations**:",
        },
        {
          kind: "equation",
          tex: "\\psi_+ = N_+(\\phi_A + \\phi_B), \\qquad \\psi_- = N_-(\\phi_A - \\phi_B)",
          caption:
            "Here $N_+ = 1/\\sqrt{2(1 + S_{AB})}$ and $N_- = 1/\\sqrt{2(1 - S_{AB})}$ ensure $\\int |\\psi_\\pm|^2\\,d\\tau = 1$.",
        },
      ],
    },
    {
      id: "interference-term-derivation",
      number: "02",
      title: "Expanding |ψ|²: The Quantum Interference Term",
      blocks: [
        {
          kind: "paragraph",
          text: "To see where the electron actually spends time, we compute the **probability density** $\\rho(\\mathbf{r}) = |\\psi(\\mathbf{r})|^2 = \\psi^*\\psi$. Expanding $|\\phi_A + \\phi_B|^2$ step by step:",
        },
        {
          kind: "equation",
          tex: "|\\phi_A + \\phi_B|^2 = (\\phi_A^* + \\phi_B^*)(\\phi_A + \\phi_B) = |\\phi_A|^2 + |\\phi_B|^2 + \\underbrace{2\\operatorname{Re}(\\phi_A^*\\phi_B)}_{\\text{constructive interference}}",
          caption:
            "Subtracting instead gives $|\\phi_A - \\phi_B|^2 = |\\phi_A|^2 + |\\phi_B|^2 - 2\\operatorname{Re}(\\phi_A^*\\phi_B)$ (**destructive interference**).",
        },
        {
          kind: "paragraph",
          text: "Look closely at the cross-term $2\\operatorname{Re}(\\phi_A^*\\phi_B)$: if electrons were merely classical dust clouds, their combined density would simply be $|\\phi_A|^2 + |\\phi_B|^2$. Because quantum mechanics adds *amplitudes* before squaring, **in-phase overlap** adds $+2\\operatorname{Re}(\\phi_A^*\\phi_B)$ between the nuclei (creating a charge buildup that attracts both nuclei), whereas **out-of-phase overlap** subtracts $-2\\operatorname{Re}(\\phi_A^*\\phi_B)$, carving a **nodal plane** ($\\psi_- = 0$, $\\rho = 0$) right between the nuclei!",
        },
        {
          kind: "interactive",
          widget: "wave-interference-mo",
        },
      ],
    },
    {
      id: "phase-vs-density-distinction",
      number: "03",
      title: "Phase Sign vs. Probability Density",
      blocks: [
        {
          kind: "paragraph",
          text: "Remember that $\\psi_-$ flips sign across the central nodal plane ($+$ on atom A, $-$ on atom B), yet $|\\psi_-|^2 \\ge 0$ on both sides. Relative phase is the algebraic sign that controls *interference*, whereas $\\rho(\\mathbf{r}) = |\\psi(\\mathbf{r})|^2$ is the observable electron density.",
        },
        {
          kind: "interactive",
          widget: "mo-3d-viewer",
        },
      ],
    },
  ],
  workedExamples: [
    {
      number: "01",
      title: "Midpoint Density Enhancement in H₂",
      prompt:
        "At the midpoint between two hydrogen nuclei, suppose $\\phi_A = \\phi_B = 0.30$ (in $a_0^{-3/2}$) and $S_{AB} = 0.75$. Compare the normalized midpoint probability density $|\\psi_+|^2$ with the simple classical average $\\frac{1}{2}(|\\phi_A|^2 + |\\phi_B|^2)$.",
      equation: "N_+^2 = \\dfrac{1}{2(1 + S_{AB})}",
      steps: [
        { text: "Classical non-interfering average: $\\frac{1}{2}(0.30^2 + 0.30^2) = 0.090$." },
        { text: "Normalized $\\psi_+$: $N_+^2 = 1 / [2(1 + 0.75)] = 1/3.5 = 0.2857$." },
        {
          text: "$|\\psi_+|^2 = N_+^2 (0.30 + 0.30)^2 = 0.2857 \\times 0.36 = 0.103$ ($14\\%$ higher than classical!).",
        },
      ],
      answer: "$|\\psi_+|^2 = 0.103$ vs. $0.090$ classical ($+14\\%$ enhancement at midpoint).",
    },
    {
      number: "02",
      title: "Midpoint Cancellation in ψ₋",
      prompt:
        "For the same point where $\\phi_A = \\phi_B = 0.30$, compute $\\psi_-$ and $|\\psi_-|^2$.",
      equation: "\\psi_- = N_-(\\phi_A - \\phi_B)",
      steps: [
        { text: "$\\phi_A - \\phi_B = 0.30 - 0.30 = 0$." },
        {
          text: "Therefore $\\psi_- = 0$ and $|\\psi_-|^2 = 0$ (a **nodal plane** bisecting the bond!).",
        },
      ],
      answer: "$|\\psi_-|^2 = 0$ at the midpoint.",
    },
    {
      number: "03",
      title: "Expanding Complex Wavefunction Interference",
      prompt:
        "Show that $(\\phi_A^* + \\phi_B^*)(\\phi_A + \\phi_B) = |\\phi_A|^2 + |\\phi_B|^2 + 2\\operatorname{Re}(\\phi_A^*\\phi_B)$.",
      equation: "z + z^* = 2\\operatorname{Re}(z)",
      steps: [
        {
          text: "Multiply out: $\\phi_A^*\\phi_A + \\phi_A^*\\phi_B + \\phi_B^*\\phi_A + \\phi_B^*\\phi_B$.",
        },
        {
          text: "Notice $\\phi_B^*\\phi_A = (\\phi_A^*\\phi_B)^*$, so the two cross-terms sum to $2\\operatorname{Re}(\\phi_A^*\\phi_B)$.",
        },
      ],
      answer: "$|\\phi_A|^2 + |\\phi_B|^2 + 2\\operatorname{Re}(\\phi_A^*\\phi_B)$.",
    },
    {
      number: "04",
      title: "Calculating Normalization Constants N₊ and N₋",
      prompt:
        "If $S_{AB} = 0.60$, calculate $N_+$ and $N_-$ for $\\psi_\\pm = N_\\pm(\\phi_A \\pm \\phi_B)$.",
      equation: "N_\\pm = \\dfrac{1}{\\sqrt{2(1 \\pm S_{AB})}}",
      steps: [
        { text: "$N_+ = 1/\\sqrt{2(1.60)} = 1/\\sqrt{3.20} \\approx 0.559$." },
        { text: "$N_- = 1/\\sqrt{2(0.40)} = 1/\\sqrt{0.80} \\approx 1.118$." },
      ],
      answer: "$N_+ \\approx 0.559$, $N_- \\approx 1.118$ (note $N_- > N_+$!).",
    },
  ],
  misconceptions: [
    {
      title: "Probability density adds linearly: |φ_A + φ_B|² = |φ_A|² + |φ_B|².",
      explanation:
        "Amplitudes add linearly before squaring, producing the crucial interference term ±2 Re(φ_A* φ_B).",
    },
    {
      title: "Destructive interference destroys the electron completely.",
      explanation:
        "Total probability ∫|ψ₋|² dτ still equals 1! Density is simply pushed OUT of the internuclear nodal plane onto the outer ends of the nuclei.",
    },
    {
      title: "N_+ and N_- are both always equal to 1/√2.",
      explanation:
        "1/√2 only holds when S_AB = 0; for nonzero overlap S_AB > 0, N₊ = 1/√(2(1+S)) < 1/√2 and N₋ = 1/√(2(1−S)) > 1/√2.",
    },
    {
      title: "Negative ψ₋ values mean negative electron probability.",
      explanation:
        "Probability density |ψ₋|² is always ≥ 0; negative ψ simply denotes opposite phase across a node.",
    },
    {
      title: "Constructive interference only happens for s orbitals.",
      explanation:
        "Any symmetry-matched pair (s+s, p_z+p_z, pₓ+pₓ, d+d) undergoes constructive and destructive interference.",
    },
  ],
  quiz: [
    {
      id: "q1",
      question:
        "In |φ_A + φ_B|² = |φ_A|² + |φ_B|² + 2 Re(φ_A* φ_B), what is the term 2 Re(φ_A* φ_B)?",
      options: [
        { key: "A", text: "Nuclear repulsion" },
        { key: "B", text: "The quantum interference cross-term" },
        { key: "C", text: "Spin–orbit coupling" },
        { key: "D", text: "Reduced mass" },
      ],
      correctKey: "B",
      explanation:
        "It is the wave interference term responsible for building density between nuclei in ψ₊.",
    },
    {
      id: "q2",
      question:
        "What happens at the midpoint between two identical atoms in the out-of-phase combination ψ₋ = N₋(φ_A − φ_B)?",
      options: [
        { key: "A", text: "Electron density doubles" },
        { key: "B", text: "A nodal plane forms where ψ₋ = 0 and |ψ₋|² = 0" },
        { key: "C", text: "Probability becomes negative" },
        { key: "D", text: "The nuclei fuse" },
      ],
      correctKey: "B",
      explanation:
        "Equal magnitudes with opposite signs cancel at the symmetry midpoint, forming a nodal plane.",
    },
    {
      id: "q3",
      question:
        "What is the exact normalization constant N₊ for ψ₊ = N₊(φ_A + φ_B) when overlap is S_AB?",
      options: [
        { key: "A", text: "1 / √(2(1 + S_AB))" },
        { key: "B", text: "1 / √(2(1 − S_AB))" },
        { key: "C", text: "1 / 2" },
        { key: "D", text: "√(1 + S_AB)" },
      ],
      correctKey: "A",
      explanation:
        "Integrating |φ_A + φ_B|² yields 1 + 1 + 2S_AB = 2(1 + S_AB), so N₊ = 1/√(2(1 + S_AB)).",
    },
    {
      id: "q4",
      question: "When normalized, where does the missing internuclear density of ψ₋ go?",
      options: [
        { key: "A", text: "It disappears from the universe" },
        {
          key: "B",
          text: "Because N₋ > 1/√2, electron density shifts outward behind the two nuclei",
        },
        { key: "C", text: "It turns into photons" },
        { key: "D", text: "It enters the protons" },
      ],
      correctKey: "B",
      explanation:
        "Total probability remains 1, concentrated on the outer sides of the nuclei away from the internuclear node.",
    },
    {
      id: "q5",
      question:
        "Which combination corresponds to constructive interference when φ_A and φ_B have the same sign in the overlap region?",
      options: [
        { key: "A", text: "φ_A + φ_B" },
        { key: "B", text: "φ_A − φ_B" },
        { key: "C", text: "φ_A × 0" },
        { key: "D", text: "−φ_A + φ_B" },
      ],
      correctKey: "A",
      explanation:
        "Same-sign addition reinforces the wavefunction amplitude in the overlap region.",
    },
    {
      id: "q6",
      question: "If S_AB = 0.50, which normalization constant is larger: N₊ or N₋?",
      options: [
        { key: "A", text: "N₊" },
        { key: "B", text: "N₋" },
        { key: "C", text: "They are equal" },
        { key: "D", text: "Both are zero" },
      ],
      correctKey: "B",
      explanation: "N₋ = 1/√(2(1−0.5)) = 1.0, whereas N₊ = 1/√(2(1.5)) ≈ 0.577.",
    },
    {
      id: "q7",
      question: "Why does the sign of ψ change across a nodal plane?",
      options: [
        {
          key: "A",
          text: "Wavefunction ψ passes continuously through zero from positive to negative phase",
        },
        { key: "B", text: "Electron charge becomes positive" },
        { key: "C", text: "Spin flips automatically" },
        { key: "D", text: "Mass becomes negative" },
      ],
      correctKey: "A",
      explanation: "A node is a zero crossing where ψ changes phase sign.",
    },
    {
      id: "q8",
      question:
        "Which equation correctly expresses probability density ρ(r) for any wavefunction ψ(r)?",
      options: [
        { key: "A", text: "ρ(r) = ψ(r)" },
        { key: "B", text: "ρ(r) = |ψ(r)|²" },
        { key: "C", text: "ρ(r) = 1 / ψ(r)" },
        { key: "D", text: "ρ(r) = ψ(r) − ψ*(r)" },
      ],
      correctKey: "B",
      explanation: "By the Born rule, probability density is |ψ(r)|² = ψ*(r)ψ(r).",
    },
  ],
  practiceProblems: [
    {
      number: "01",
      title: "Deriving N₊ and N₋",
      prompt:
        "Starting from $\\int |\\psi_\\pm|^2\\,d\\tau = 1$ with normalized real AOs ($\\int \\phi_A^2 = \\int \\phi_B^2 = 1$, $\\int \\phi_A\\phi_B = S_{AB}$), derive $N_\\pm = [2(1 \\pm S_{AB})]^{-1/2}$.",
      solution:
        "$1 = N_\\pm^2 \\int (\\phi_A^2 + \\phi_B^2 \\pm 2\\phi_A\\phi_B)\\,d\\tau = N_\\pm^2 (1 + 1 \\pm 2S_{AB}) = 2N_\\pm^2(1 \\pm S_{AB}) \\implies N_\\pm = 1/\\sqrt{2(1 \\pm S_{AB})}$.",
      answer: "$N_\\pm = 1/\\sqrt{2(1 \\pm S_{AB})}$.",
    },
    {
      number: "02",
      title: "Orthogonality of ψ₊ and ψ₋",
      prompt:
        "Verify that $\\psi_+$ and $\\psi_-$ are automatically orthogonal: $\\int \\psi_+ \\psi_-\\,d\\tau = 0$.",
      solution:
        "$\\int (\\phi_A + \\phi_B)(\\phi_A - \\phi_B)\\,d\\tau = \\int (\\phi_A^2 - \\phi_B^2)\\,d\\tau = 1 - 1 = 0$.",
      answer: "Overlap integral $= 0$ (orthogonal).",
    },
    {
      number: "03",
      title: "Visualizing Phase vs. Density",
      prompt:
        "Sketch or describe the difference between plotting $\\psi_-(z)$ and $|\\psi_-(z)|^2$ along the bond axis.",
      solution:
        "$\\psi_-(z)$ is positive near nucleus A, crosses zero at $z=0$, and is negative near nucleus B; $|\\psi_-(z)|^2$ is positive on both sides with a zero trough at $z=0$.",
      answer:
        "$\\psi_-$ changes sign across $z=0$; $|\\psi_-|^2 \\ge 0$ everywhere with zero at $z=0$.",
    },
  ],
  takeaways: [
    "Combining two AOs yields symmetric ψ₊ = N₊(φ_A + φ_B) and antisymmetric ψ₋ = N₋(φ_A − φ_B).",
    "|φ_A ± φ_B|² introduces the interference term ±2 Re(φ_A* φ_B).",
    "Constructive interference builds electron density between nuclei; destructive interference creates a nodal plane.",
    "N₊ = 1/√(2(1 + S_AB)) and N₋ = 1/√(2(1 − S_AB)) preserve total probability = 1.",
  ],
  furtherLearning: [
    {
      moduleLabel: "Module 4 · Lesson 5",
      title: "Formation of Bonding Orbitals",
      description: "Examine why constructive ψ₊ lowers energy to form bonding MOs.",
      href: "/modules/molecular-orbital-theory/bonding-orbitals",
    },
    {
      moduleLabel: "Module 4 · Lesson 6",
      title: "Formation of Antibonding Orbitals",
      description: "Examine why destructive ψ₋ raises energy to form antibonding MOs.",
      href: "/modules/molecular-orbital-theory/antibonding-orbitals",
    },
  ],
  references: [
    {
      source: "OpenStax · Chemistry 2e",
      title: "Section 8.4 — Wave Interference in Molecular Orbitals",
      description: "Constructive and destructive AO combinations.",
      url: "https://openstax.org/books/chemistry-2e/pages/8-4-molecular-orbital-theory",
    },
    {
      source: "MIT OpenCourseWare · 5.61",
      title: "Physical Chemistry",
      description: "LCAO-MO normalization, orthogonality, and interference density.",
      url: "https://ocw.mit.edu/courses/5-61-physical-chemistry-fall-2017/",
    },
  ],
  previous: {
    label: "Previous",
    title: "Lesson 3 — Atomic Orbital Overlap",
    to: "/modules/molecular-orbital-theory/atomic-orbital-overlap",
  },
  next: {
    label: "Next",
    title: "Lesson 5 — Formation of Bonding Orbitals",
    to: "/modules/molecular-orbital-theory/bonding-orbitals",
  },
};

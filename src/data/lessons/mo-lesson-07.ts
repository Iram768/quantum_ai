import type { LessonData } from "./types";

export const MO_LESSON_07: LessonData = {
  id: "04-07",
  eyebrow: "MODULE 04 · LESSON 07",
  title: "Sigma and Pi Molecular Orbitals",
  introParagraphs: [
    "Molecular orbitals are classified by their **rotational symmetry around the internuclear axis**—the straight line connecting the two bonded nuclei. Just as atomic orbitals are labelled $s, p, d$ by angular momentum around a single nucleus, diatomic molecular orbitals are labelled **$\\sigma$** (sigma) and **$\\pi$** (pi) by their angular momentum projection around the bond axis.",
    "In this lesson, you will inspect $\\sigma_{1s}, \\sigma^*_{1s}, \\sigma_{2p}, \\sigma^*_{2p}, \\pi_{2p},$ and $\\pi^*_{2p}$ in 3D, understand why every $\\pi$ orbital has a nodal plane containing the internuclear axis, and see how $\\sigma$ and $\\pi$ orbitals work together to build double and triple bonds.",
  ],
  readingTime: "30–35 minutes",
  level: "Intermediate",
  prerequisite: "Lessons 5 & 6 — Bonding and Antibonding Molecular Orbitals",
  moduleTitle: "Molecular Orbital Theory",
  moduleSlug: "molecular-orbital-theory",
  lessonListHref: "/modules/molecular-orbital-theory#explore-lessons",
  lessonListLabel: "Return to Module 4 Lesson List",
  objectives: [
    "Define the internuclear axis and classify molecular orbitals by rotational symmetry (σ vs. π).",
    "Explain why σ orbitals are cylindrically symmetric around the bond axis with nonzero density along it.",
    "Explain why π orbitals arise from side-by-side overlap and always possess a nodal plane containing the bond axis.",
    "Compare σ, σ*, π, and π* orbitals in terms of nodal planes, overlap magnitude, and energy splitting.",
    "Explain how single, double, and triple bonds combine σ and π molecular orbitals.",
  ],
  sections: [
    {
      id: "symmetry-around-axis",
      number: "01",
      title: "Symmetry Around the Internuclear Axis (σ vs. π)",
      blocks: [
        {
          kind: "paragraph",
          text: "Choose the line joining nuclei A and B as the **$z$-axis** (the **internuclear axis**). Imagine looking straight down the bond axis and rotating the molecular orbital around $z$:",
        },
        {
          kind: "list",
          ordered: false,
          items: [
            "**$\\sigma$ (sigma) orbitals:** Formed by **head-on** overlap ($s+s$, $s+p_z$, $p_z+p_z$). Rotating around the $z$-axis by any angle leaves $\\psi$ completely **unchanged** (cylindrical symmetry, angular momentum projection $\\lambda = 0$). Electron density is concentrated directly *along* the bond axis.",
            "**$\\pi$ (pi) orbitals:** Formed by **side-by-side** overlap ($p_x + p_x$ or $p_y + p_y$). Rotating around the $z$-axis by $180^\\circ$ **flips the sign** of $\\psi$ ($\\lambda = 1$). Every $\\pi$ orbital has **zero electron density on the internuclear axis** because a nodal plane passes right through both nuclei!",
          ],
        },
        {
          kind: "interactive",
          widget: "mo-3d-viewer",
        },
      ],
    },
    {
      id: "pi-nodal-plane-why",
      number: "02",
      title: "Why Every π Orbital Contains an Axial Nodal Plane",
      blocks: [
        {
          kind: "paragraph",
          text: "Look at the formula for a $\\pi_{2p_x}$ bonding orbital when the nuclei lie on $z$: $\\psi_{\\pi_x} \\propto x\\,(e^{-r_A/(2a_0)} + e^{-r_B/(2a_0)})$. Anywhere on the **$yz$-plane ($x = 0$)**—which contains the entire internuclear $z$-axis—the factor $x$ equals zero, forcing $\\psi_{\\pi_x} = 0$! Thus electron density sits in two crescent-shaped lobes *above* and *below* the bond axis (for $\\pi_x$) or *front* and *back* (for $\\pi_y$).",
        },
        {
          kind: "paragraph",
          text: "Notice that because $p_x$ and $p_y$ are perpendicular and equivalent in a linear molecule, **$\\pi_{2p}$ always comes as a degenerate pair** ($\\pi_{2p_x}$ and $\\pi_{2p_y}$, holding up to $4$ electrons), and **$\\pi^*_{2p}$** likewise forms a degenerate pair.",
        },
      ],
    },
    {
      id: "multiple-bonding-applications",
      number: "03",
      title: "Multiple Bonds and Molecular Rigidity",
      blocks: [
        {
          kind: "paragraph",
          text: "Because head-on $\\sigma$ overlap is stronger than side-by-side $\\pi$ overlap, a single bond is a $\\sigma$ bond (free rotation around $z$ preserves cylindrical overlap). A **double bond** (like ethylene $\\text{C}_2\\text{H}_4$) combines one $\\sigma$ bond plus one $\\pi$ bond—twisting by $90^\\circ$ breaks the side-by-side $p_x$–$p_x$ overlap, explaining **cis/trans** isomerism! A **triple bond** (like $\\text{N}_2$ or acetylene $\\text{C}_2\\text{H}_2$) combines one $\\sigma$ bond with **two** perpendicular $\\pi$ bonds.",
        },
        {
          kind: "interactive",
          widget: "orbital-overlap-lab",
        },
      ],
    },
  ],
  workedExamples: [
    {
      number: "01",
      title: "Identifying σ vs. π Orbitals from 2p Combinations",
      prompt:
        "Given two atoms on the $z$-axis, classify all six MOs formed from the $2p_x, 2p_y, 2p_z$ atomic orbitals.",
      equation:
        "6\\text{ AOs} \\to 2\\ (\\sigma_{2p}, \\sigma^*_{2p}) + 4\\ (\\pi_{2p_x}, \\pi_{2p_y}, \\pi^*_{2p_x}, \\pi^*_{2p_y})",
      steps: [
        {
          text: "$2p_z \\pm 2p_z$ (along bond axis) → $1\\ \\sigma_{2p}$ and $1\\ \\sigma^*_{2p}$.",
        },
        {
          text: "$2p_x \\pm 2p_x$ and $2p_y \\pm 2p_y$ (perpendicular) → $2$ degenerate $\\pi_{2p}$ and $2$ degenerate $\\pi^*_{2p}$ orbitals.",
        },
      ],
      answer: "One $\\sigma/\\sigma^*$ pair + two degenerate $\\pi/\\pi^*$ pairs ($6$ MOs total).",
    },
    {
      number: "02",
      title: "Degeneracy of π vs. σ Subshells",
      prompt:
        "How many electrons can fill a complete $\\pi_{2p}$ bonding level versus a $\\sigma_{2p}$ level?",
      equation: "\\text{Capacity} = 2 \\times (\\text{degeneracy})",
      steps: [
        { text: "$\\sigma_{2p}$ is $1$ spatial orbital → holds up to $2$ electrons." },
        {
          text: "$\\pi_{2p}$ consists of $2$ degenerate spatial orbitals ($\\pi_x, \\pi_y$) → holds up to $4$ electrons.",
        },
      ],
      answer: "$2$ electrons in $\\sigma_{2p}$; $4$ electrons in $\\pi_{2p}$.",
    },
    {
      number: "03",
      title: "Why Ethylene Cannot Rotate Freely Around C=C",
      prompt:
        "Explain using $\\pi$-orbital overlap why rotating one $\\text{CH}_2$ group of ethylene by $90^\\circ$ costs $\\sim 260\\ \\text{kJ/mol}$.",
      equation: "S_{2p_x, 2p_y} = 0\\ (\\text{at } 90^\\circ\\text{ twist})",
      steps: [
        {
          text: "At $0^\\circ$ twist, the two $2p_x$ orbitals are parallel and overlap cleanly ($S_{AB} > 0$, forming the $\\pi$ bond).",
        },
        {
          text: "At $90^\\circ$ twist, one $2p_x$ meets a perpendicular $2p_y$, giving $S_{AB} = 0$ and breaking the $\\pi$ bond.",
        },
      ],
      answer: "$90^\\circ$ rotation reduces $\\pi$ overlap to zero, breaking the $\\pi$ bond.",
    },
    {
      number: "04",
      title: "Nodal Planes in σ*₂ₚ vs. π*₂ₚ",
      prompt:
        "Compare the number of nodal planes in $\\sigma^*_{2p}$ and $\\pi^*_{2p}$ that pass *through* the internuclear $z$-axis.",
      equation:
        "\\sigma^*_{2p}\\ (0\\text{ axial}) \\quad \\text{vs.} \\quad \\pi^*_{2p}\\ (1\\text{ axial})",
      steps: [
        {
          text: "$\\sigma^*_{2p}$ is cylindrically symmetric around $z$ → **$0$** nodal planes containing the $z$-axis.",
        },
        {
          text: "$\\pi^*_{2p_x}$ has the $yz$-plane ($x=0$) containing the entire $z$-axis → **$1$** nodal plane containing the $z$-axis (plus $z=0$ perpendicular to it).",
        },
      ],
      answer: "$0$ axial nodal planes in $\\sigma^*_{2p}$; $1$ axial nodal plane in $\\pi^*_{2p}$.",
    },
  ],
  misconceptions: [
    {
      title: "A π bond consists of two separate single bonds—one above and one below the axis.",
      explanation:
        "The two crescent lobes above and below the internuclear axis are opposite-phase halves of ONE single π molecular orbital, holding at most 2 electrons total.",
    },
    {
      title:
        "σ bonds are always stronger than π bonds in every sense, so double bonds are just two σ bonds.",
      explanation:
        "A second bond between two atoms MUST be a π bond because only one pair of head-on σ orbitals exists along a given axis (unless hybridization or δ bonding is invoked).",
    },
    {
      title: "Rotating a σ bond breaks it.",
      explanation:
        "Because σ orbitals are cylindrically symmetric around the bond axis, rotation leaves σ overlap completely unchanged.",
    },
    {
      title:
        "π orbitals have maximum electron density right on the line connecting the two nuclei.",
      explanation:
        "The line connecting the nuclei lies inside the π nodal plane, so electron density of a π orbital is strictly ZERO on the internuclear axis.",
    },
    {
      title: "All 2p orbitals form π bonds.",
      explanation:
        "Only the two 2p orbitals perpendicular to the bond axis (2pₓ, 2pᵧ) form π MOs; the axial 2p_z orbital forms σ₂ₚ and σ*₂ₚ.",
    },
  ],
  quiz: [
    {
      id: "q1",
      question: "What defines a σ (sigma) molecular orbital?",
      options: [
        { key: "A", text: "It has a nodal plane containing the internuclear axis" },
        {
          key: "B",
          text: "It is cylindrically symmetric around the internuclear axis (zero nodal planes containing the axis)",
        },
        { key: "C", text: "It can only form from 1s orbitals" },
        { key: "D", text: "It is always antibonding" },
      ],
      correctKey: "B",
      explanation:
        "σ orbitals arise from head-on overlap and are invariant under rotation around the bond axis.",
    },
    {
      id: "q2",
      question: "Where is the electron density of a π₂ₚ orbital equal to ZERO?",
      options: [
        { key: "A", text: "Everywhere outside the molecule" },
        { key: "B", text: "Along the nodal plane containing the internuclear axis" },
        { key: "C", text: "Above the bond axis" },
        { key: "D", text: "Nowhere" },
      ],
      correctKey: "B",
      explanation:
        "Side-by-side p orbitals inherit a nodal plane passing directly through both nuclei along the bond axis.",
    },
    {
      id: "q3",
      question: "How many degenerate π₂ₚ bonding orbitals are formed from two sets of 2p orbitals?",
      options: [
        { key: "A", text: "1" },
        { key: "B", text: "2 (π₂ₚₓ and π₂ₚᵧ)" },
        { key: "C", text: "3" },
        { key: "D", text: "4" },
      ],
      correctKey: "B",
      explanation:
        "The two perpendicular axes (x and y) produce two degenerate π bonding MOs (and two π* antibonding MOs).",
    },
    {
      id: "q4",
      question: "Which orbital pair forms a σ₂ₚ orbital when the bond axis is z?",
      options: [
        { key: "A", text: "2pₓ + 2pₓ" },
        { key: "B", text: "2pᵧ + 2pᵧ" },
        { key: "C", text: "2p_z + 2p_z (head-on)" },
        { key: "D", text: "2pₓ + 2p_z" },
      ],
      correctKey: "C",
      explanation: "2p_z points along the z bond axis, overlapping head-on.",
    },
    {
      id: "q5",
      question:
        "Why does rotation around a C=C double bond require breaking the π bond, whereas rotation around a C–C single bond is easy?",
      options: [
        {
          key: "A",
          text: "σ overlap is cylindrically symmetric under rotation, whereas π overlap vanishes at 90° twist",
        },
        { key: "B", text: "σ bonds have zero energy" },
        { key: "C", text: "Carbon has no p orbitals in single bonds" },
        { key: "D", text: "π bonds have no nodes" },
      ],
      correctKey: "A",
      explanation: "Rotating parallel p orbitals by 90° makes them orthogonal (S_AB = 0).",
    },
    {
      id: "q6",
      question: "How many electrons can occupy the two degenerate π₂ₚ bonding orbitals in total?",
      options: [
        { key: "A", text: "2" },
        { key: "B", text: "4" },
        { key: "C", text: "6" },
        { key: "D", text: "8" },
      ],
      correctKey: "B",
      explanation: "Two spatial orbitals hold 2 × 2 = 4 electrons.",
    },
    {
      id: "q7",
      question: "In N₂ (bond order 3), what types of bonding MOs provide the net triple bond?",
      options: [
        { key: "A", text: "Three σ bonds" },
        { key: "B", text: "One net σ bond (σ₂ₚ²) plus two net π bonds (π₂ₚ⁴)" },
        { key: "C", text: "Three π bonds" },
        { key: "D", text: "Two σ* bonds" },
      ],
      correctKey: "B",
      explanation: "In N₂, σ₂ₛ² and σ*₂ₛ² cancel, leaving σ₂ₚ² (1 σ) and π₂ₚ⁴ (2 π).",
    },
    {
      id: "q8",
      question:
        "Which MO has BOTH an axial nodal plane (containing the bond axis) AND an internuclear nodal plane (between the nuclei)?",
      options: [
        { key: "A", text: "σ₁ₛ" },
        { key: "B", text: "σ*₂ₚ" },
        { key: "C", text: "π₂ₚ" },
        { key: "D", text: "π*₂ₚ" },
      ],
      correctKey: "D",
      explanation:
        "π*₂ₚ combines π's axial nodal plane with antibonding's perpendicular internuclear nodal plane.",
    },
  ],
  practiceProblems: [
    {
      number: "01",
      title: "Cylindrical Symmetry of σ Orbitals",
      prompt:
        "Explain why rotating $\\sigma_{1s}$ or $\\sigma_{2p_z}$ around the $z$-axis by $90^\\circ$ leaves the wavefunction identical.",
      solution:
        "Both $1s$ and $2p_z \\propto z$ depend only on $(x^2 + y^2)^{1/2}$ and $z$, which are invariant under rotations in the $xy$-plane.",
      answer:
        "Depends only on $r_\\perp = \\sqrt{x^2+y^2}$ and $z$, so invariant under $z$-rotation.",
    },
    {
      number: "02",
      title: "Two Perpendicular π Bonds in Acetylene (C₂H₂)",
      prompt:
        "In $\\text{H–C}\\equiv\\text{C–H}$, what is the angle between the two $\\pi$ nodal planes of $\\pi_{2p_x}$ and $\\pi_{2p_y}$?",
      solution:
        "The nodal plane of $\\pi_{2p_x}$ is $x=0$ ($yz$-plane), and that of $\\pi_{2p_y}$ is $y=0$ ($xz$-plane), which intersect at $90^\\circ$ along the $z$-axis.",
      answer: "$90^\\circ$ (perpendicular).",
    },
    {
      number: "03",
      title: "Total Electron Density of Filled π⁴",
      prompt:
        "Show that filling both $\\pi_{2p_x}^2$ and $\\pi_{2p_y}^2$ (4 electrons total) produces a cylindrically symmetric electron density around the bond axis.",
      solution:
        "Adding $|\\pi_x|^2 + |\\pi_y|^2 \\propto x^2 + y^2 = r_\\perp^2$, which depends only on distance $r_\\perp$ from the $z$-axis—creating a smooth cylindrical sheath of $\\pi$ density around $\\text{N}_2$ and $\\text{C}_2\\text{H}_2$!",
      answer:
        "$|\\pi_x|^2 + |\\pi_y|^2 \\propto x^2 + y^2 = r_\\perp^2$ (cylindrically symmetric).",
    },
  ],
  takeaways: [
    "σ orbitals are cylindrically symmetric around the internuclear axis (head-on overlap); π orbitals have an axial nodal plane (side-by-side overlap).",
    "π₂ₚ and π*₂ₚ each occur as degenerate pairs (x and y) holding up to 4 electrons.",
    "Head-on σ overlap is stronger than side-by-side π overlap, and σ bonds allow free rotation while π bonds lock geometry.",
    "Double bonds combine 1 σ + 1 π; triple bonds combine 1 σ + 2 perpendicular π orbitals.",
  ],
  furtherLearning: [
    {
      moduleLabel: "Module 4 · Lesson 8",
      title: "Molecular Orbital Energy Diagrams",
      description:
        "Assemble σ and π levels into complete diatomic MO diagrams and see why s–p mixing flips σ₂ₚ and π₂ₚ.",
      href: "/modules/molecular-orbital-theory/mo-energy-diagrams",
    },
    {
      moduleLabel: "Module 4 · Lesson 9",
      title: "Electronic Configuration of H₂",
      description: "Apply the full MO diagram machinery to H₂.",
      href: "/modules/molecular-orbital-theory/mo-theory-h2",
    },
  ],
  references: [
    {
      source: "OpenStax · Chemistry 2e",
      title: "Section 8.4 — Sigma and Pi Molecular Orbitals",
      description: "Head-on vs. side-by-side overlap and multiple bonding.",
      url: "https://openstax.org/books/chemistry-2e/pages/8-4-molecular-orbital-theory",
    },
    {
      source: "MIT OpenCourseWare · 5.111SC",
      title: "Principles of Chemical Science",
      description: "σ and π molecular orbital symmetry and nodal planes.",
      url: "https://ocw.mit.edu/courses/5-111sc-principles-of-chemical-science-fall-2014/",
    },
  ],
  previous: {
    label: "Previous",
    title: "Lesson 6 — Formation of Antibonding Orbitals",
    to: "/modules/molecular-orbital-theory/antibonding-orbitals",
  },
  next: {
    label: "Next",
    title: "Lesson 8 — Molecular Orbital Energy Diagrams",
    to: "/modules/molecular-orbital-theory/mo-energy-diagrams",
  },
};

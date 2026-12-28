import type { LessonData } from "./types";

export const QM_LESSON_05: LessonData = {
  id: "02-05",
  eyebrow: "MODULE 02 · LESSON 05",
  title: "de Broglie Wavelength",
  introParagraphs: [
    "If light—traditionally understood as a wave—can behave like particles called photons, Louis de Broglie asked a bold symmetry question in 1924: can matter particles like electrons also exhibit wave-like behaviour?",
    "His hypothesis of matter waves transformed physics and explained why electrons in atoms can only occupy discrete energy states, paving the way for Erwin Schrödinger's wave equation.",
  ],
  readingTime: "25–30 minutes",
  level: "Beginner to Intermediate",
  prerequisite: "Lesson 4 — Photoelectric Effect",
  moduleTitle: "Introduction to Quantum Mechanics",
  moduleSlug: "quantum-mechanics",
  lessonListHref: "/modules/quantum-mechanics#explore-lessons",
  lessonListLabel: "Return to Module 2 Lesson List",
  objectives: [
    "Explain Louis de Broglie's matter-wave hypothesis.",
    "Calculate de Broglie wavelengths for moving particles using λ = h/p.",
    "Understand the inverse relationship between momentum and wavelength.",
    "Explain why macroscopic objects do not display observable wave behaviour.",
    "Connect electron diffraction experiments to matter waves.",
    "Understand how de Broglie standing waves motivate quantized atomic states.",
  ],
  sections: [
    {
      id: "de-broglie-hypothesis",
      number: "01",
      title: "The Symmetry of Nature: Matter Waves",
      blocks: [
        {
          kind: "paragraph",
          text: "For a photon, Einstein and Planck showed that energy and momentum are linked to wave properties via $E = hf$ and $p = h/\\lambda$. In his 1924 doctoral thesis, **Louis de Broglie** proposed that this same relationship holds for **all matter**, not just light. Every moving particle with momentum $p$ has an associated wavelength $\\lambda$:",
        },
        {
          kind: "equation",
          tex: "\\lambda = \\frac{h}{p} = \\frac{h}{mv}",
          caption:
            "The de Broglie wavelength $\\lambda$ for a non-relativistic particle of mass $m$ and speed $v$, where $h = 6.626 \\times 10^{-34}\\ \\text{J}\\cdot\\text{s}$.",
        },
        {
          kind: "notation",
          items: [
            { symbol: "\\lambda", meaning: "de Broglie wavelength in metres (m)." },
            {
              symbol: "h",
              meaning: "Planck's constant, $6.626 \\times 10^{-34}\\ \\text{J}\\cdot\\text{s}$.",
            },
            { symbol: "p = mv", meaning: "Linear momentum in $\\text{kg}\\cdot\\text{m/s}$." },
          ],
        },
      ],
    },
    {
      id: "momentum-wavelength-relation",
      number: "02",
      title: "How Mass and Speed Affect Wavelength",
      blocks: [
        {
          kind: "paragraph",
          text: "Because $h$ is extraordinarily small ($10^{-34}\\ \\text{J}\\cdot\\text{s}$) and appears in the numerator, **$\\lambda$ is inversely proportional to momentum $p = mv$**:",
        },
        {
          kind: "list",
          ordered: false,
          items: [
            "**Lighter particles have longer wavelengths** at the same speed. An electron ($m_e = 9.109 \\times 10^{-31}\\ \\text{kg}$) moving at $10^6\\ \\text{m/s}$ has $\\lambda \\approx 0.73\\ \\text{nm}$—comparable to interatomic spacings in crystals!",
            "**Faster particles have shorter wavelengths** because increasing $v$ increases momentum $p$ in the denominator.",
            "**Macroscopic objects have unimaginably tiny wavelengths.** A $0.15\\ \\text{kg}$ baseball thrown at $40\\ \\text{m/s}$ has $\\lambda \\approx 1.1 \\times 10^{-34}\\ \\text{m}$, billions of billions of times smaller than a proton. No experiment can resolve interference fringes at that scale.",
          ],
        },
        {
          kind: "interactive",
          widget: "de-broglie-calc",
        },
      ],
    },
    {
      id: "experimental-confirmation",
      number: "03",
      title: "Experimental Proof: Electron Diffraction",
      blocks: [
        {
          kind: "paragraph",
          text: "In 1927, **Clinton Davisson and Lester Germer** (and independently **George Paget Thomson**) fired beams of electrons at crystalline nickel and thin metal foils. Instead of scattering randomly like tiny billiard balls, the electrons formed **concentric diffraction rings and interference maxima**—matching X-ray diffraction patterns of the exact same wavelength predicted by $\\lambda = h/p$.",
        },
        {
          kind: "quote",
          text: "**Modern Application — Electron Microscopy:** Because electrons accelerated through high voltages have wavelengths thousands of times shorter than visible light, Transmission Electron Microscopes (TEM) use electron matter waves to image individual atomic columns and viral structures.",
        },
        {
          kind: "interactive",
          widget: "scale-explorer",
        },
      ],
    },
    {
      id: "standing-waves-atoms",
      number: "04",
      title: "Standing Matter Waves and Quantized States",
      blocks: [
        {
          kind: "paragraph",
          text: "Why did electrons in atoms only exist at discrete energies? de Broglie offered an intuitive picture: a bound electron behaves like a **standing wave** confined around the atom. Just as a guitar string clamped at both ends only supports wavelengths that fit cleanly without destructive self-interference, only discrete wavelengths—and therefore discrete momenta and energies—can persist stably.",
        },
        {
          kind: "quote",
          text: "**Bridge to Wave Mechanics:** While de Broglie visualized circular standing waves, modern quantum mechanics describes bound electrons using three-dimensional **wavefunctions** $\\psi(x,y,z)$—the solutions to the Schrödinger equation you will meet later in this module.",
        },
      ],
    },
  ],
  workedExamples: [
    {
      number: "01",
      title: "de Broglie Wavelength of an Electron",
      prompt:
        "Calculate the de Broglie wavelength of an electron ($m_e = 9.109 \\times 10^{-31}\\ \\text{kg}$) moving at $2.0 \\times 10^6\\ \\text{m/s}$.",
      equation: "\\lambda = \\dfrac{h}{m_e v}",
      steps: [
        {
          text: "Compute momentum:",
          tex: "p = m_e v = (9.109 \\times 10^{-31}\\ \\text{kg})(2.0 \\times 10^6\\ \\text{m/s}) = 1.822 \\times 10^{-24}\\ \\text{kg}\\cdot\\text{m/s}",
        },
        {
          text: "Apply $\\lambda = h / p$:",
          tex: "\\lambda = \\dfrac{6.626 \\times 10^{-34}\\ \\text{J}\\cdot\\text{s}}{1.822 \\times 10^{-24}\\ \\text{kg}\\cdot\\text{m/s}} \\approx 3.64 \\times 10^{-10}\\ \\text{m} = 0.364\\ \\text{nm}",
        },
      ],
      answer: "$0.364\\ \\text{nm}$ (right on the scale of chemical bond lengths)",
    },
    {
      number: "02",
      title: "Macroscopic Baseball Wavelength",
      prompt:
        "Find the de Broglie wavelength of a $0.145\\ \\text{kg}$ baseball moving at $40\\ \\text{m/s}$.",
      equation: "\\lambda = \\dfrac{h}{mv}",
      steps: [
        {
          text: "Compute momentum: $p = mv = 0.145 \\times 40 = 5.80\\ \\text{kg}\\cdot\\text{m/s}$.",
        },
        {
          text: "Compute wavelength:",
          tex: "\\lambda = \\dfrac{6.626 \\times 10^{-34}}{5.80} \\approx 1.14 \\times 10^{-34}\\ \\text{m}",
        },
      ],
      answer: "$1.14 \\times 10^{-34}\\ \\text{m}$ (completely undetectable)",
    },
    {
      number: "03",
      title: "Proton vs. Electron at Equal Speed",
      prompt:
        "A proton ($m_p \\approx 1836\\,m_e$) and an electron travel at the same speed. Which has the longer de Broglie wavelength, and by what factor?",
      equation: "\\dfrac{\\lambda_e}{\\lambda_p} = \\dfrac{m_p}{m_e}",
      steps: [
        {
          text: "From $\\lambda = h / (mv)$, at constant $v$, $\\lambda$ is inversely proportional to mass $m$.",
        },
        { text: "Ratio: $\\lambda_e / \\lambda_p = m_p / m_e \\approx 1836$." },
      ],
      answer: "The electron's wavelength is about $1836$ times longer.",
    },
  ],
  misconceptions: [
    {
      title: "Only electrons have a de Broglie wavelength.",
      explanation:
        "All matter—protons, neutrons, atoms, buckyballs (C₆₀), and even baseballs—has λ = h/p. It is simply too tiny to observe for heavy macroscopic objects.",
    },
    {
      title: "A particle literally wiggles up and down along a sinusoidal path.",
      explanation:
        "The de Broglie wavelength characterizes the spatial periodicity of the quantum wavefunction (probability amplitude), not a physical zigzag trajectory.",
    },
    {
      title: "Faster particles have longer wavelengths.",
      explanation:
        "Higher speed means greater momentum p in the denominator of λ = h/p, which makes the wavelength shorter, not longer.",
    },
  ],
  quiz: [
    {
      id: "q1",
      question: "What is the de Broglie equation relating wavelength and momentum?",
      options: [
        { key: "A", text: "λ = hp" },
        { key: "B", text: "λ = h / p" },
        { key: "C", text: "λ = p / h" },
        { key: "D", text: "λ = hp²" },
      ],
      correctKey: "B",
      explanation:
        "de Broglie proposed λ = h / p, showing wavelength is inversely proportional to linear momentum.",
    },
    {
      id: "q2",
      question:
        "If a particle's speed is doubled (non-relativistically), what happens to its de Broglie wavelength?",
      options: [
        { key: "A", text: "It doubles" },
        { key: "B", text: "It stays the same" },
        { key: "C", text: "It is halved" },
        { key: "D", text: "It quadruples" },
      ],
      correctKey: "C",
      explanation: "Doubling v doubles momentum p = mv, which cuts λ = h/p in half.",
    },
    {
      id: "q3",
      question: "Why don't we observe diffraction when walking through a doorway?",
      options: [
        { key: "A", text: "Macroscopic objects do not obey quantum mechanics" },
        { key: "B", text: "Planck's constant is zero for large masses" },
        {
          key: "C",
          text: "The de Broglie wavelength of a person is astronomically smaller than the doorway",
        },
        { key: "D", text: "Doorways absorb matter waves" },
      ],
      correctKey: "C",
      explanation:
        "Because p = mv is huge compared to h = 6.626 × 10⁻³⁴ J·s, λ is around 10⁻³⁶ m—far smaller than any physical aperture.",
    },
    {
      id: "q4",
      question: "Which experiment first directly confirmed the wave nature of electrons?",
      options: [
        { key: "A", text: "Photoelectric effect experiment" },
        { key: "B", text: "Davisson–Germer electron diffraction experiment" },
        { key: "C", text: "Millikan oil-drop experiment" },
        { key: "D", text: "Rutherford gold foil experiment" },
      ],
      correctKey: "B",
      explanation:
        "Davisson and Germer (1927) observed clear diffraction patterns when electrons scattered from a nickel crystal.",
    },
    {
      id: "q5",
      question:
        "An electron and a neutron move with the same speed. Which has the shorter de Broglie wavelength?",
      options: [
        { key: "A", text: "The electron, because it is negatively charged" },
        { key: "B", text: "The neutron, because it has much greater mass" },
        { key: "C", text: "Both have the same wavelength" },
        { key: "D", text: "Neither has a wavelength" },
      ],
      correctKey: "B",
      explanation:
        "At the same speed, the heavier neutron has much larger momentum p = mv, and therefore a shorter λ = h/p.",
    },
    {
      id: "q6",
      question: "Why are electron de Broglie wavelengths (~0.1–1 nm) important in chemistry?",
      options: [
        { key: "A", text: "They match the scale of atomic radii and chemical bond lengths" },
        { key: "B", text: "They prove electrons are classical spheres" },
        { key: "C", text: "They eliminate the need for wavefunctions" },
        { key: "D", text: "They only apply to noble gases" },
      ],
      correctKey: "A",
      explanation:
        "Because electron wavelengths match atomic dimensions (~0.1 nm), wave interference governs atomic structure and chemical bonding.",
    },
  ],
  takeaways: [
    "Every moving particle has an associated de Broglie wavelength λ = h/p = h/(mv).",
    "Wavelength decreases as mass or speed increases.",
    "Electron diffraction experiments proved that matter genuinely exhibits wave interference.",
    "Macroscopic objects have undetectable wavelengths because h is tiny (10⁻³⁴ J·s).",
    "Electron wavelengths match atomic sizes, making wave mechanics essential for chemistry.",
  ],
  furtherLearning: [
    {
      moduleLabel: "Module 2 · Lesson 6",
      title: "Heisenberg Uncertainty Principle",
      description: "See how superposing many wavelengths creates a localized wave packet.",
      href: "/modules/quantum-mechanics/uncertainty-principle",
    },
    {
      moduleLabel: "Module 2 · Lesson 7",
      title: "Quantization of Energy",
      description: "Discover how standing matter waves produce discrete energy levels.",
      href: "/modules/quantum-mechanics/quantization-of-energy",
    },
  ],
  references: [
    {
      source: "OpenStax · University Physics Volume 3",
      title: "Chapter 6 — Photons and Matter Waves",
      description: "Detailed introduction to de Broglie matter waves and electron diffraction.",
      url: "https://openstax.org/books/university-physics-volume-3/pages/6-introduction",
    },
    {
      source: "MIT OpenCourseWare · 8.04",
      title: "Quantum Physics I",
      description: "Lecture notes on wave-particle duality and matter-wave interference.",
      url: "https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/",
    },
    {
      source: "NIST · Physical Constants",
      title: "CODATA Recommended Values (Planck Constant & Electron Mass)",
      description: "Official SI values for h and mₑ.",
      url: "https://pml.nist.gov/cuu/Constants/index.html",
    },
  ],
  previous: {
    label: "Previous",
    title: "Lesson 4 — Photoelectric Effect",
    to: "/modules/quantum-mechanics/photoelectric-effect",
  },
  next: {
    label: "Next",
    title: "Lesson 6 — Heisenberg Uncertainty Principle",
    to: "/modules/quantum-mechanics/uncertainty-principle",
  },
};

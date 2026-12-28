import type { LessonData } from "./types";

export const QM_LESSON_04: LessonData = {
  id: "02-04",
  eyebrow: "MODULE 02 · LESSON 04",
  title: "Photoelectric Effect",
  introParagraphs: [
    "The photoelectric effect demonstrated that light transfers energy in discrete packets called photons. It provided important evidence for the quantum nature of light.",
  ],
  readingTime: "25–30 minutes",
  level: "Beginner to Intermediate",
  prerequisite: "Lesson 3 — Wave-Particle Duality",
  moduleTitle: "Introduction to Quantum Mechanics",
  moduleSlug: "quantum-mechanics",
  lessonListHref: "/modules/quantum-mechanics#explore-lessons",
  lessonListLabel: "Return to Module 2 Lesson List",
  objectives: [
    "Understand the photoelectric effect.",
    "Understand the photon concept.",
    "Explain the relationship between light frequency and photon energy.",
    "Understand threshold frequency.",
    "Understand work function.",
    "Calculate maximum photoelectron kinetic energy.",
  ],
  sections: [
    {
      id: "what-is-photoelectric",
      number: "01",
      title: "What Is the Photoelectric Effect?",
      blocks: [
        {
          kind: "paragraph",
          text: "When light of sufficiently high frequency strikes a clean metal surface, electrons (called **photoelectrons**) are ejected almost instantaneously from the metal.",
        },
      ],
    },
    {
      id: "classical-expectations-vs-reality",
      number: "02",
      title: "Experimental Observations vs. Classical Expectations",
      blocks: [
        {
          kind: "paragraph",
          text: "Classical wave theory predicted that any colour of light should eventually eject electrons if made bright (intense) enough. Experiments showed the opposite: **below a threshold frequency $f_0$, zero electrons are emitted**, no matter how intense the light!",
        },
        {
          kind: "interactive",
          widget: "energy-levels",
        },
      ],
    },
    {
      id: "einstein-photon-explanation",
      number: "03",
      title: "Einstein's Photon Explanation & Equations",
      blocks: [
        {
          kind: "paragraph",
          text: "In 1905, Albert Einstein proposed that light consists of discrete energy quanta (**photons**), each carrying energy proportional to frequency $f$:",
        },
        {
          kind: "equation",
          tex: "E = hf",
          caption:
            "Where $E$ is photon energy (J or eV), $h = 6.626 \\times 10^{-34}\\ \\text{J}\\cdot\\text{s}$ is Planck's constant, and $f$ is frequency (Hz).",
        },
        {
          kind: "paragraph",
          text: "To escape the metal, an electron must overcome the metal's **work function** $\\phi$ (minimum binding energy). Any leftover photon energy becomes the photoelectron's maximum kinetic energy $K_{\\max}$ (which can be measured via the **stopping potential** $V_s$ using $K_{\\max} = e V_s$):",
        },
        {
          kind: "equation",
          tex: "K_{\\max} = hf - \\phi",
        },
        {
          kind: "notation",
          items: [
            { symbol: "E = hf", meaning: "Energy of a single photon." },
            {
              symbol: "\\phi = h f_0",
              meaning: "Work function of the metal; $f_0$ is the threshold frequency.",
            },
            { symbol: "K_{\\max}", meaning: "Maximum kinetic energy of emitted photoelectrons." },
          ],
        },
      ],
    },
    {
      id: "frequency-vs-intensity",
      number: "04",
      title: "Frequency vs. Intensity",
      blocks: [
        {
          kind: "paragraph",
          text: "Increasing **frequency** $f$ increases the energy of *each individual photon*, raising $K_{\\max}$. Increasing **intensity** (brightness) at fixed frequency increases the *number of photons* arriving per second—emitting more electrons, but without increasing $K_{\\max}$!",
        },
        {
          kind: "interactive",
          widget: "photoelectric-sim",
        },
      ],
    },
  ],
  workedExamples: [
    {
      number: "01",
      title: "Calculate Photon Energy",
      prompt:
        "Find the energy in Joules of a photon with frequency $f = 6.0 \\times 10^{14}\\ \\text{Hz}$.",
      equation: "E = hf",
      steps: [
        {
          text: "Multiply $h = 6.626 \\times 10^{-34}\\ \\text{J}\\cdot\\text{s}$ by $f$:",
          tex: "E = (6.626 \\times 10^{-34})(6.0 \\times 10^{14}) \\approx 3.98 \\times 10^{-19}\\ \\text{J}",
        },
      ],
      answer: "$3.98 \\times 10^{-19}\\ \\text{J}$ ($\u2248 2.48\\ \\text{eV}$)",
    },
    {
      number: "02",
      title: "Calculate Threshold Frequency",
      prompt:
        "A metal has work function $\\phi = 3.68 \\times 10^{-19}\\ \\text{J}$ ($2.30\\ \\text{eV}$). Find its threshold frequency $f_0$.",
      equation: "f_0 = \\dfrac{\\phi}{h}",
      steps: [
        {
          text: "Divide $\\phi$ by $h$:",
          tex: "f_0 = \\dfrac{3.68 \\times 10^{-19}}{6.626 \\times 10^{-34}} \\approx 5.55 \\times 10^{14}\\ \\text{Hz}",
        },
      ],
      answer: "$5.55 \\times 10^{14}\\ \\text{Hz}$",
    },
    {
      number: "03",
      title: "Calculate Maximum Kinetic Energy",
      prompt:
        "Light with photon energy $E = 3.30\\ \\text{eV}$ strikes a metal with $\\phi = 2.30\\ \\text{eV}$. Find $K_{\\max}$.",
      equation: "K_{\\max} = hf - \\phi",
      steps: [
        {
          text: "Subtract the work function from the photon energy:",
          tex: "K_{\\max} = 3.30\\ \\text{eV} - 2.30\\ \\text{eV} = 1.00\\ \\text{eV}",
        },
      ],
      answer: "$1.00\\ \\text{eV}$ ($1.60 \\times 10^{-19}\\ \\text{J}$)",
    },
  ],
  misconceptions: [
    {
      title: "Higher intensity does not increase individual photon energy.",
      explanation:
        "Intensity controls how many photons arrive per second; frequency controls energy per photon.",
    },
    {
      title: "Bright low-frequency light cannot eject electrons below f₀.",
      explanation: "If hf < φ, no single photon has enough energy to overcome the work function.",
    },
  ],
  quiz: [
    {
      id: "q1",
      question: "What does Planck's equation E = hf tell us about a photon?",
      options: [
        { key: "A", text: "Photon energy is directly proportional to light frequency" },
        { key: "B", text: "Photon energy depends only on brightness" },
        { key: "C", text: "Photon energy is inversely proportional to frequency" },
        { key: "D", text: "Photons have zero energy" },
      ],
      correctKey: "A",
      explanation: "E = hf shows higher-frequency light carries more energy per photon.",
    },
    {
      id: "q2",
      question: "What happens if incident light has frequency f < f₀ (below threshold)?",
      options: [
        { key: "A", text: "No photoelectrons are emitted, regardless of intensity" },
        { key: "B", text: "High-speed electrons are emitted slowly" },
        { key: "C", text: "Protons are emitted instead" },
        { key: "D", text: "The work function drops to zero" },
      ],
      correctKey: "A",
      explanation:
        "Below the threshold frequency f₀, individual photons lack the work function energy φ.",
    },
    {
      id: "q3",
      question: "What is the work function φ?",
      options: [
        {
          key: "A",
          text: "The minimum energy needed to remove an electron from the metal surface",
        },
        { key: "B", text: "The speed of light" },
        { key: "C", text: "The kinetic energy of a photon" },
        { key: "D", text: "The intensity of the beam" },
      ],
      correctKey: "A",
      explanation: "φ is the binding energy holding an electron in the metal.",
    },
    {
      id: "q4",
      question:
        "If f > f₀ and we double the light intensity while keeping frequency constant, what happens?",
      options: [
        { key: "A", text: "More electrons are emitted, while K_max stays the same" },
        { key: "B", text: "K_max doubles" },
        { key: "C", text: "Threshold frequency doubles" },
        { key: "D", text: "Fewer electrons are emitted" },
      ],
      correctKey: "A",
      explanation:
        "Higher intensity means more photons (more emitted electrons), with unchanged energy per photon.",
    },
    {
      id: "q5",
      question: "If a photon has E = 4.0 eV and φ = 2.5 eV, what is K_max?",
      options: [
        { key: "A", text: "6.5 eV" },
        { key: "B", text: "1.5 eV" },
        { key: "C", text: "1.6 eV" },
        { key: "D", text: "10.0 eV" },
      ],
      correctKey: "B",
      explanation: "K_max = hf − φ = 4.0 − 2.5 = 1.5 eV.",
    },
    {
      id: "q6",
      question:
        "Which scientist won the Nobel Prize in part for explaining the photoelectric effect?",
      options: [
        { key: "A", text: "Albert Einstein" },
        { key: "B", text: "Isaac Newton" },
        { key: "C", text: "Michael Faraday" },
        { key: "D", text: "Dmitri Mendeleev" },
      ],
      correctKey: "A",
      explanation: "Einstein explained the photoelectric effect in 1905 using light quanta.",
    },
    {
      id: "q7",
      question:
        "A metal has threshold frequency f₀ = 5.0 × 10¹⁴ Hz. What is its work function φ in Joules?",
      options: [
        { key: "A", text: "3.31 × 10⁻¹⁹ J" },
        { key: "B", text: "1.33 × 10⁻⁴⁸ J" },
        { key: "C", text: "7.55 × 10⁴⁷ J" },
        { key: "D", text: "5.00 × 10⁻¹⁴ J" },
      ],
      correctKey: "A",
      explanation: "φ = hf₀ = (6.626 × 10⁻³⁴)(5.0 × 10¹⁴) = 3.31 × 10⁻¹⁹ J.",
    },
    {
      id: "q8",
      question: "What does the slope of a graph of K_max versus incident frequency f equal?",
      options: [
        { key: "A", text: "Work function φ" },
        { key: "B", text: "Planck's constant h" },
        { key: "C", text: "Threshold frequency f₀" },
        { key: "D", text: "Speed of light c" },
      ],
      correctKey: "B",
      explanation:
        "Since K_max = hf − φ, plotting K_max vs. f gives a straight line with slope h and y-intercept −φ.",
    },
  ],
  practiceProblems: [
    {
      number: "01",
      title: "Stopping Potential Calculation",
      prompt:
        "UV light of wavelength $\\lambda = 250\\ \\text{nm}$ ($hc \\approx 1240\\ \\text{eV}\\cdot\\text{nm}$) strikes a sodium surface ($\\phi = 2.28\\ \\text{eV}$). Find $K_{\\max}$ in eV and the stopping potential $V_s$ in volts.",
      solution:
        "$E = 1240 / 250 = 4.96\\ \\text{eV}$. $K_{\\max} = 4.96 - 2.28 = 2.68\\ \\text{eV}$. Since $K_{\\max} = e V_s$, $V_s = 2.68\\ \\text{V}$.",
      answer: "$K_{\\max} = 2.68\\ \\text{eV}$, $V_s = 2.68\\ \\text{V}$.",
    },
    {
      number: "02",
      title: "Threshold Wavelength of Cesium",
      prompt:
        "Cesium has work function $\\phi = 2.14\\ \\text{eV}$. Find its threshold frequency $f_0$ and threshold wavelength $\\lambda_0$.",
      solution:
        "$\\lambda_0 = hc / \\phi = 1239.84 / 2.14 \\approx 579\\ \\text{nm}$ (yellow-green light). $f_0 = c / \\lambda_0 \\approx 5.18 \\times 10^{14}\\ \\text{Hz}$.",
      answer: "$f_0 = 5.18 \\times 10^{14}\\ \\text{Hz}$, $\\lambda_0 = 579\\ \\text{nm}$.",
    },
    {
      number: "03",
      title: "Intensity vs. Frequency Comparison",
      prompt:
        "A dim blue beam ($f > f_0$) ejects electrons, while a blindingly bright red beam ($f < f_0$) ejects none. Explain why.",
      solution:
        "Each red photon carries $hf < \\phi$, so no single photon can free an electron regardless of photon count; each blue photon carries $hf > \\phi$, ejecting electrons immediately even at low intensity.",
      answer:
        "Individual photon energy $hf$ must exceed $\\phi$; brightness only changes photon count.",
    },
  ],
  takeaways: [
    "Light transfers energy in discrete photons of energy E = hf.",
    "K_max = hf − φ links photon energy, work function, and photoelectron kinetic energy.",
    "Frequency controls energy per photon; intensity controls photon count.",
  ],
  furtherLearning: [
    {
      moduleLabel: "Module 2 · Lesson 3",
      title: "Wave-Particle Duality",
      description: "Revisit wave and particle behaviour of light and electrons.",
      href: "/modules/quantum-mechanics/wave-particle-duality",
    },
    {
      moduleLabel: "Module 2 · Lesson 5",
      title: "de Broglie Wavelength",
      description: "See how matter particles also have a wavelength λ = h / p.",
      href: "/modules/quantum-mechanics/de-broglie-wavelength",
    },
  ],
  references: [
    {
      source: "OpenStax · University Physics Volume 3",
      title: "Chapter 6 — Photons and Matter Waves",
      description: "Detailed treatment of the photoelectric effect and stopping potential.",
      url: "https://openstax.org/books/university-physics-volume-3/pages/6-introduction",
    },
    {
      source: "NIST · Physical Constants",
      title: "CODATA Recommended Values (Planck constant h)",
      description: "Official NIST reference for Planck's constant in SI units.",
      url: "https://pml.nist.gov/cuu/Constants/index.html",
    },
  ],
  previous: {
    label: "Previous",
    title: "Lesson 3 — Wave-Particle Duality",
    to: "/modules/quantum-mechanics/wave-particle-duality",
  },
  next: {
    label: "Next",
    title: "Lesson 5 — de Broglie Wavelength",
    to: "/modules/quantum-mechanics/de-broglie-wavelength",
  },
};

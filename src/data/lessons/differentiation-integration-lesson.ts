import type { LessonData } from "./types";

export const DIFFERENTIATION_INTEGRATION_LESSON: LessonData = {
  id: "01-02",
  eyebrow: "MODULE 01 · LESSON 02",
  title: "Differentiation and Integration",
  introParagraphs: [
    "Many physical quantities change with time, position, or other variables. Calculus gives us two powerful mathematical tools to understand these changes: differentiation and integration.",
    "Differentiation helps us understand how quickly something changes. Integration helps us understand how small contributions combine to produce a total.",
    "These ideas are essential in physics and become especially important when studying quantum mechanics.",
  ],
  readingTime: "25–35 minutes",
  level: "Beginner",
  prerequisite: "Lesson 1 — Understanding Mathematical Functions",
  moduleTitle: "Mathematical and Physical Foundations",
  moduleSlug: "mathematical-foundations",
  lessonListHref: "/modules/mathematical-foundations#explore-lessons",
  lessonListLabel: "Return to Module 1 Lesson List",
  objectives: [
    "Explain the basic meaning of differentiation.",
    "Understand derivatives as rates of change.",
    "Interpret derivatives as slopes of curves.",
    "Differentiate simple mathematical functions.",
    "Understand the basic meaning of integration.",
    "Interpret definite integrals as accumulated quantities.",
    "Understand the relationship between differentiation and integration.",
    "Recognize how calculus appears in physics and quantum chemistry.",
  ],
  sections: [
    {
      id: "why-calculus",
      number: "01",
      title: "Why Do We Need Calculus?",
      blocks: [
        {
          kind: "paragraph",
          text: "In Lesson 1, we saw how functions describe relationships between quantities. However, in the physical world, most interesting quantities are not constant—they are continually changing:",
        },
        {
          kind: "list",
          items: [
            "Position changes with time as an object or particle moves.",
            "Velocity changes during acceleration.",
            "Temperature changes with time as a chemical reaction warms or cools.",
            "Potential energy changes with position as two atoms approach or separate.",
            "Probability density can vary across space inside an atom or molecule.",
          ],
        },
        {
          kind: "paragraph",
          text: "Ordinary algebra works well when rates are constant, but it cannot describe smoothly varying curves on its own. **Calculus** gives us the exact language to measure instantaneous change (**differentiation**) and to add up continuously varying contributions (**integration**).",
        },
      ],
    },
    {
      id: "understanding-differentiation",
      number: "02",
      title: "Understanding Differentiation",
      blocks: [
        {
          kind: "paragraph",
          text: "**Differentiation** is the mathematical method for measuring how quickly a function changes at any specific input value. Rather than finding an average change over a large interval, it gives the **instantaneous rate of change**.",
        },
        {
          kind: "paragraph",
          text: "Consider the familiar quadratic function $f(x) = x^{2}$. Its derivative is written $f'(x)$ and follows a simple formula:",
        },
        {
          kind: "equation",
          tex: "f(x) = x^{2} \\quad \\Longrightarrow \\quad f'(x) = 2x",
          caption:
            "The derivative $f'(x) = 2x$ tells us the exact slope of $f(x) = x^{2}$ at every point $x$.",
        },
        {
          kind: "paragraph",
          text: "Because $f'(x) = 2x$ depends on $x$, the steepness of the curve grows as $x$ increases:",
        },
        {
          kind: "list",
          items: [
            "At $x = 1$, the slope is $f'(1) = 2(1) = 2$.",
            "At $x = 2$, the slope is $f'(2) = 2(2) = 4$.",
            "At $x = 3$, the slope is $f'(3) = 2(3) = 6$.",
          ],
        },
        {
          kind: "paragraph",
          text: "You will also often see **Leibniz notation** when $y = f(x)$:",
        },
        {
          kind: "equation",
          tex: "\\dfrac{dy}{dx}",
          caption:
            'Read as "the derivative of $y$ with respect to $x$": it reminds us we are measuring a tiny change in $y$ divided by a tiny change in $x$.',
        },
        {
          kind: "paragraph",
          text: "Even though $\\frac{dy}{dx}$ looks like a fraction, treat it as a single symbol representing the instantaneous rate of change of $y$ as $x$ varies. Move the slider below to watch the tangent slope $f'(x) = 2x$ follow $f(x) = x^{2}$.",
        },
        {
          kind: "interactive",
          widget: "calc-derivative",
        },
      ],
    },
    {
      id: "slope-of-a-curve",
      number: "03",
      title: "Understanding the Slope of a Curve",
      blocks: [
        {
          kind: "paragraph",
          text: "For a straight line, the slope is the same everywhere. For a curve like $f(x) = x^{2}$, the slope changes continuously from point to point. To see that slope visually, we draw a **tangent line**.",
        },
        {
          kind: "list",
          items: [
            "A **secant line** passes through two separate points on a curve and measures the **average** rate of change between them.",
            "A **tangent line** just touches the curve at a single point, matching the curve's direction at that exact instant.",
            "As the two points of a secant line move closer and closer together, the secant turns into the tangent line—and its slope becomes the derivative.",
          ],
        },
        {
          kind: "interactive",
          widget: "secant-tangent",
        },
        {
          kind: "paragraph",
          text: "Notice how different functions produce completely different derivative curves. Switch between $x^{2}$, $x^{3}$, and $2x + 1$ below to compare each original function with its derivative.",
        },
        {
          kind: "interactive",
          widget: "compare-derivatives",
        },
      ],
    },
    {
      id: "rules-of-differentiation",
      number: "04",
      title: "Basic Rules of Differentiation",
      blocks: [
        {
          kind: "paragraph",
          text: "You do not need to draw tangent lines every time you differentiate. Four straightforward algebraic rules handle all polynomial functions:",
        },
        {
          kind: "subheading",
          text: "1. Constant rule",
        },
        {
          kind: "paragraph",
          text: "A constant number never changes, so its rate of change is always zero.",
        },
        {
          kind: "equation",
          tex: "\\dfrac{d}{dx}(c) = 0 \\qquad \\text{Example: } \\dfrac{d}{dx}(5) = 0",
        },
        {
          kind: "subheading",
          text: "2. Power rule",
        },
        {
          kind: "paragraph",
          text: "Bring the exponent $n$ down in front as a multiplier, and reduce the exponent by $1$.",
        },
        {
          kind: "equation",
          tex: "\\dfrac{d}{dx}(x^{n}) = n x^{n - 1} \\qquad \\text{Example: } \\dfrac{d}{dx}(x^{3}) = 3x^{3 - 1} = 3x^{2}",
        },
        {
          kind: "subheading",
          text: "3. Constant multiple rule",
        },
        {
          kind: "paragraph",
          text: "A constant factor $c$ multiplying a function stays out in front while you differentiate the function.",
        },
        {
          kind: "equation",
          tex: "\\dfrac{d}{dx}[c\\,f(x)] = c\\,f'(x) \\qquad \\text{Example: } \\dfrac{d}{dx}(4x^{2}) = 4 \\cdot (2x) = 8x",
        },
        {
          kind: "subheading",
          text: "4. Sum and difference rule",
        },
        {
          kind: "paragraph",
          text: "To differentiate a sum or difference, differentiate each term one by one.",
        },
        {
          kind: "equation",
          tex: "\\dfrac{d}{dx}[f(x) \\pm g(x)] = f'(x) \\pm g'(x) \\qquad \\text{Example: } \\dfrac{d}{dx}(x^{2} + 3x) = 2x + 3",
        },
      ],
    },
    {
      id: "introduction-to-integration",
      number: "05",
      title: "Introduction to Integration",
      blocks: [
        {
          kind: "paragraph",
          text: "If differentiation breaks a function down into its instantaneous rates of change, **integration** does the opposite: it adds up infinitely many tiny contributions to recover a total quantity.",
        },
        {
          kind: "paragraph",
          text: "An **indefinite integral** is written with an elongated S symbol ($\\int$) and represents the family of functions whose derivative is $f(x)$:",
        },
        {
          kind: "equation",
          tex: "\\int f(x)\\,dx",
          caption: 'Read as "the integral of $f(x)$ with respect to $x$".',
        },
        {
          kind: "paragraph",
          text: "In this sense, integration is the reverse process of differentiation—up to a constant. For example, since the derivative of $x^{2}$ is $2x$:",
        },
        {
          kind: "equation",
          tex: "\\int 2x\\,dx = x^{2} + C",
        },
        {
          kind: "paragraph",
          text: "Why do we include $+ C$ (the **constant of integration**)? Because the derivative of any constant is $0$. Both $x^{2}$, $x^{2} + 5$, and $x^{2} - 12$ all differentiate to $2x$, so $C$ represents any constant that could have been present before differentiating.",
        },
      ],
    },
    {
      id: "definite-integration",
      number: "06",
      title: "Definite Integration and Area",
      blocks: [
        {
          kind: "paragraph",
          text: "When we specify a starting point $a$ and an ending point $b$, we write a **definite integral**:",
        },
        {
          kind: "equation",
          tex: "\\int_{a}^{b} f(x)\\,dx",
          caption:
            "Evaluates the accumulated **signed area** between the curve $y = f(x)$ and the $x$-axis from $x = a$ to $x = b$.",
        },
        {
          kind: "paragraph",
          text: "For example, integrating $f(x) = x$ from $x = 0$ to $x = 2$ forms a right triangle of base $2$ and height $2$, whose area is $\\tfrac{1}{2}(2)(2) = 2$:",
        },
        {
          kind: "equation",
          tex: "\\int_{0}^{2} x\\,dx = \\left[\\dfrac{x^{2}}{2}\\right]_{0}^{2} = \\dfrac{2^{2}}{2} - \\dfrac{0^{2}}{2} = 2",
        },
        {
          kind: "list",
          items: [
            "**Indefinite integral** $\\int f(x)\\,dx$: produces a **function** (plus $+ C$).",
            "**Definite integral** $\\int_{a}^{b} f(x)\\,dx$: produces a **number** measuring accumulated signed area over $[a, b]$ (regions below the $x$-axis count as negative).",
          ],
        },
        {
          kind: "paragraph",
          text: "Adjust the lower limit $a$ and upper limit $b$ below to watch the shaded region under $f(x) = x^{2}$ and its definite integral update live.",
        },
        {
          kind: "interactive",
          widget: "area-under-curve",
        },
      ],
    },
    {
      id: "fundamental-theorem",
      number: "07",
      title: "Fundamental Theorem of Calculus",
      blocks: [
        {
          kind: "paragraph",
          text: "At first glance, finding slopes (differentiation) and finding areas (integration) look like two unrelated problems. The **Fundamental Theorem of Calculus** reveals that they are inverse operations of one another:",
        },
        {
          kind: "equation",
          tex: "\\dfrac{d}{dx}\\left[\\int_{a}^{x} f(t)\\,dt\\right] = f(x)",
          caption:
            "The rate at which the accumulated area grows at $x$ is simply the height of the curve $f(x)$ itself.",
        },
        {
          kind: "paragraph",
          text: "In plain terms: if you accumulate a quantity by integrating $f$ up to $x$, and then ask how fast that accumulated total is changing by differentiating with respect to $x$, you get right back to $f(x)$. This deep link is why antiderivatives let us compute definite integrals cleanly without slicing areas into infinitely thin rectangles by hand.",
        },
      ],
    },
    {
      id: "calculus-in-physics",
      number: "08",
      title: "Calculus in Physics",
      blocks: [
        {
          kind: "paragraph",
          text: "Calculus appears wherever physical quantities evolve in time or space. Here are three classic connections:",
        },
        {
          kind: "subheading",
          text: "Velocity and position",
        },
        {
          kind: "paragraph",
          text: "Velocity is the time derivative of position. If an object's position follows $x(t) = t^{2}$, its velocity is:",
        },
        {
          kind: "equation",
          tex: "v(t) = \\dfrac{dx}{dt} = 2t",
        },
        {
          kind: "subheading",
          text: "Acceleration and velocity",
        },
        {
          kind: "paragraph",
          text: "Acceleration is the time derivative of velocity (the second derivative of position). Differentiating $v(t) = 2t$ gives constant acceleration:",
        },
        {
          kind: "equation",
          tex: "a(t) = \\dfrac{dv}{dt} = 2",
        },
        {
          kind: "interactive",
          widget: "kinematics",
        },
        {
          kind: "subheading",
          text: "Work and varying force",
        },
        {
          kind: "paragraph",
          text: "When a constant force $F$ pushes an object over distance $\\Delta x$, work is simply $W = F \\Delta x$. When the force $F(x)$ changes with position—like stretching a chemical bond—we add up the tiny force-times-distance pieces using an integral:",
        },
        {
          kind: "equation",
          tex: "W = \\int F(x)\\,dx",
        },
      ],
    },
    {
      id: "calculus-in-quantum-chemistry",
      number: "09",
      title: "Why Calculus Matters in Quantum Chemistry",
      blocks: [
        {
          kind: "paragraph",
          text: "Almost every major equation you will encounter from Module 2 onward is written in the language of differentiation and integration:",
        },
        {
          kind: "list",
          items: [
            "Wavefunctions $\\psi(x, t)$ depend smoothly on position and time.",
            "Derivatives appear directly inside the Schrödinger equation.",
            "Second derivatives ($d^{2}\\psi / dx^{2}$) measure curvature and form the quantum **kinetic energy operator**.",
            "Integrals normalize wavefunctions so total probability across all space equals $1$ ($\\int |\\psi|^{2}\\,dx = 1$).",
            "Integrals calculate **expectation values** (average measurable energy, position, or dipole moment).",
            "Integration over 3D space is used to compute total electron count and properties from electron density $\\rho(\\mathbf{r})$.",
          ],
        },
        {
          kind: "quote",
          text: "Calculus allows us to describe not only what a physical quantity is, but also how it changes and how its contributions accumulate. This is one of the mathematical foundations of quantum chemistry.",
        },
      ],
    },
  ],
  workedExamples: [
    {
      number: "01",
      title: "Power & Constant Multiple Rule",
      prompt: "Differentiate the function below.",
      equation: "f(x) = 5x^{3}",
      steps: [
        {
          text: "Use the **constant multiple rule** to keep the factor $5$ in front:",
          tex: "f'(x) = 5 \\cdot \\dfrac{d}{dx}(x^{3})",
        },
        {
          text: "Apply the **power rule** $\\frac{d}{dx}(x^{n}) = nx^{n-1}$ with $n = 3$:",
          tex: "f'(x) = 5 \\cdot (3x^{2})",
        },
        {
          text: "Multiply the constants together:",
          tex: "f'(x) = 15x^{2}",
        },
      ],
      answer: "$f'(x) = 15x^{2}$",
    },
    {
      number: "02",
      title: "Differentiating a Polynomial",
      prompt: "Differentiate the polynomial below.",
      equation: "f(x) = 3x^{2} + 4x - 7",
      steps: [
        {
          text: "Apply the **sum and difference rule** to differentiate term by term:",
          tex: "f'(x) = \\dfrac{d}{dx}(3x^{2}) + \\dfrac{d}{dx}(4x) - \\dfrac{d}{dx}(7)",
        },
        {
          text: "Use the **power rule** and **constant multiple rule** on the first two terms ($\\frac{d}{dx}(x^{2}) = 2x$ and $\\frac{d}{dx}(x^{1}) = 1$):",
          tex: "\\dfrac{d}{dx}(3x^{2}) = 6x, \\qquad \\dfrac{d}{dx}(4x) = 4",
        },
        {
          text: "Apply the **constant rule** to $-7$ ($\\frac{d}{dx}(7) = 0$) and combine:",
          tex: "f'(x) = 6x + 4 - 0 = 6x + 4",
        },
      ],
      answer: "$f'(x) = 6x + 4$",
    },
    {
      number: "03",
      title: "Finding an Indefinite Integral",
      prompt: "Evaluate the indefinite integral below.",
      equation: "\\int (4x^{3} + 2x)\\,dx",
      steps: [
        {
          text: "Integrate each term separately by reversing the power rule ($\\int x^{n}\\,dx = \\frac{x^{n+1}}{n+1}$):",
          tex: "\\int 4x^{3}\\,dx + \\int 2x\\,dx",
        },
        {
          text: "Raise each exponent by $1$ and divide by the new exponent:",
          tex: "\\dfrac{4x^{4}}{4} + \\dfrac{2x^{2}}{2} = x^{4} + x^{2}",
        },
        {
          text: "Add the **constant of integration** $C$ because any constant differentiates to $0$:",
          tex: "x^{4} + x^{2} + C",
        },
      ],
      answer: "$x^{4} + x^{2} + C$",
    },
    {
      number: "04",
      title: "Evaluating a Definite Integral",
      prompt: "Evaluate the definite integral below.",
      equation: "\\int_{0}^{2} 2x\\,dx",
      steps: [
        {
          text: "Find an antiderivative of $2x$: since $\\frac{d}{dx}(x^{2}) = 2x$, the antiderivative is $x^{2}$.",
        },
        {
          text: "Use the Fundamental Theorem of Calculus to evaluate at the upper limit $2$ and lower limit $0$:",
          tex: "\\left[x^{2}\\right]_{0}^{2} = 2^{2} - 0^{2}",
        },
        {
          text: "Simplify the arithmetic:",
          tex: "4 - 0 = 4",
        },
      ],
      answer: "$4$",
    },
  ],
  misconceptions: [
    {
      title: "A derivative is not simply a function value.",
      explanation:
        "$f(x)$ gives the height of the curve at $x$, whereas $f'(x)$ gives the **slope** (rate of change) of the curve at $x$.",
    },
    {
      title: "Differentiation and integration are related, but have different meanings.",
      explanation:
        "Differentiation measures instantaneous rate of change; integration measures total accumulation of small contributions.",
    },
    {
      title: "The constant of integration $+C$ matters for indefinite integrals.",
      explanation:
        "Forgetting $+C$ drops infinitely many valid antiderivatives that differ by a vertical shift—and in physics, initial conditions determine $C$.",
    },
    {
      title: "A definite integral represents signed area, not always positive geometric area.",
      explanation:
        "Where a curve dips below the $x$-axis ($f(x) < 0$), that region contributes negatively to $\\int_{a}^{b} f(x)\\,dx$.",
    },
    {
      title: "The derivative of a constant is zero.",
      explanation:
        "A constant does not change when $x$ changes, so its slope is $0$ (for example, $\\frac{d}{dx}(7) = 0$, not $7$).",
    },
    {
      title: "A second derivative describes the rate of change of the first derivative.",
      explanation:
        "If $x(t)$ is position and $x'(t)$ is velocity, then $x''(t)$ measures how quickly velocity is changing (acceleration, or curvature of a wavefunction).",
    },
  ],
  quiz: [
    {
      id: "q1",
      question: "What does the derivative f'(x) of a function represent at a point x?",
      options: [
        { key: "A", text: "The total area under the curve up to x" },
        { key: "B", text: "The instantaneous rate of change (slope of the tangent)" },
        { key: "C", text: "The y-intercept of the function" },
        { key: "D", text: "A constant added to the function" },
      ],
      correctKey: "B",
      explanation:
        "The derivative f'(x) gives the instantaneous rate of change of f with respect to x, which equals the slope of the tangent line at x.",
    },
    {
      id: "q2",
      question: "Using the power rule, what is the derivative of f(x) = x⁴?",
      options: [
        { key: "A", text: "x³" },
        { key: "B", text: "4x⁴" },
        { key: "C", text: "4x³" },
        { key: "D", text: "x⁵ / 5" },
      ],
      correctKey: "C",
      explanation: "By the power rule d/dx(xⁿ) = n xⁿ⁻¹, bringing down n = 4 gives 4x³.",
    },
    {
      id: "q3",
      question: "What is the derivative of f(x) = 3x² + 4x - 7?",
      options: [
        { key: "A", text: "6x + 4" },
        { key: "B", text: "3x + 4" },
        { key: "C", text: "6x - 7" },
        { key: "D", text: "6x² + 4" },
      ],
      correctKey: "A",
      explanation: "Differentiating term by term gives 3(2x) + 4(1) - 0 = 6x + 4.",
    },
    {
      id: "q4",
      question: "What does a definite integral ∫ₐᵇ f(x) dx represent?",
      options: [
        { key: "A", text: "The slope of f(x) at x = b" },
        { key: "B", text: "The accumulated signed area between f(x) and the x-axis from a to b" },
        { key: "C", text: "Only the height f(b) − f(a)" },
        { key: "D", text: "The second derivative of f(x)" },
      ],
      correctKey: "B",
      explanation:
        "A definite integral sums infinitesimal strips f(x) dx from a to b, giving the accumulated signed area.",
    },
    {
      id: "q5",
      question: "Why do we add + C to an indefinite integral such as ∫ 2x dx = x² + C?",
      options: [
        { key: "A", text: "Because integration always multiplies the answer by a constant" },
        {
          key: "B",
          text: "Because any constant has a derivative of 0, so infinitely many antiderivatives share the same derivative",
        },
        { key: "C", text: "Because C stands for the speed of light" },
        { key: "D", text: "To make the definite integral positive" },
      ],
      correctKey: "B",
      explanation:
        "Since d/dx(x² + C) = 2x + 0 = 2x for any constant C, the constant of integration accounts for all possible antiderivatives.",
    },
    {
      id: "q6",
      question: "If position is x(t) = t², what are velocity v(t) and acceleration a(t)?",
      options: [
        { key: "A", text: "v(t) = t and a(t) = 1" },
        { key: "B", text: "v(t) = 2t and a(t) = 2" },
        { key: "C", text: "v(t) = t³ / 3 and a(t) = 2t" },
        { key: "D", text: "v(t) = 2 and a(t) = 0" },
      ],
      correctKey: "B",
      explanation: "Velocity is dx/dt = 2t, and acceleration is dv/dt = 2.",
    },
  ],
  takeaways: [
    "Differentiation measures instantaneous rates of change.",
    "A derivative can be interpreted as the slope of a tangent.",
    "Integration combines small contributions.",
    "A definite integral measures accumulated signed area.",
    "Differentiation and integration are connected through the Fundamental Theorem of Calculus.",
    "Calculus is essential for understanding physical systems.",
    "Derivatives and integrals are important tools in quantum chemistry.",
  ],
  furtherLearning: [
    {
      moduleLabel: "Module 1 · Lesson 1",
      title: "What Is a Function?",
      description:
        "Revisit function notation, domain, range, and graphs—the foundation behind every derivative and integral.",
      href: "/modules/mathematical-foundations/functions",
    },
    {
      moduleLabel: "Module 1 · Lesson 3",
      title: "Partial Derivatives",
      description:
        "Extend differentiation to functions of multiple variables such as 3D wavefunctions ψ(x, y, z).",
      href: "/modules/mathematical-foundations/partial-derivatives",
    },
    {
      moduleLabel: "Module 2 · Lesson 10",
      title: "Schrödinger Equation",
      description:
        "See how second derivatives of the wavefunction describe quantum kinetic energy in atoms and molecules.",
    },
    {
      moduleLabel: "Module 2 · Lesson 8",
      title: "Wavefunctions and Their Physical Meaning",
      description:
        "Learn how integrals of |ψ(x)|² turn wavefunctions into measurable probabilities.",
    },
  ],
  references: [
    {
      source: "OpenStax · Calculus Volume 1",
      title: "Chapter 3 — Derivatives (Section 3.1 Defining the Derivative)",
      description:
        "Open-access textbook introducing tangent slopes, instantaneous rates of change, and differentiation rules.",
      url: "https://openstax.org/books/calculus-volume-1/pages/3-1-defining-the-derivative",
    },
    {
      source: "OpenStax · Calculus Volume 1",
      title: "Chapter 5 — Integration (Section 5.1 Approximating Areas)",
      description:
        "Open-access textbook covering Riemann sums, definite integrals, and the Fundamental Theorem of Calculus.",
      url: "https://openstax.org/books/calculus-volume-1/pages/5-1-approximating-areas",
    },
    {
      source: "Khan Academy · Calculus",
      title: "Differential Calculus & Integral Calculus",
      description:
        "Step-by-step video lessons and practice problems on power rule derivatives, antiderivatives, and definite integrals.",
      url: "https://www.khanacademy.org/math/differential-calculus",
    },
    {
      source: "MIT OpenCourseWare · 18.01SC",
      title: "Single Variable Calculus",
      description:
        "Complete MIT independent study course on differentiation, integration, and physical applications.",
      url: "https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/",
    },
  ],
  previous: {
    label: "Previous",
    title: "Lesson 1 — What Is a Function?",
    to: "/modules/mathematical-foundations/functions",
  },
  next: {
    label: "Next",
    title: "Lesson 3 — Partial Derivatives",
    to: "/modules/mathematical-foundations/partial-derivatives",
  },
};

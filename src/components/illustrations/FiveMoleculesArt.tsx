import { Figure, Note } from "./primitives";

/** Clean scientific showcase of five representative molecules for the Stage 1 capstone project. */
export function FiveMoleculesArt() {
  const bond = { stroke: "var(--foreground)", strokeWidth: 2, strokeLinecap: "round" as const };
  const hAtom = { fill: "var(--card)", stroke: "var(--foreground)", strokeWidth: 1.4 };

  const benzeneRing = [0, 1, 2, 3, 4, 5].map((i) => {
    const a = (Math.PI / 3) * i - Math.PI / 2;
    return [576 + 24 * Math.cos(a), 68 + 24 * Math.sin(a)] as const;
  });
  const benzenePath = `${benzeneRing.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("")}Z`;

  return (
    <Figure
      label="Five molecular structures: dihydrogen, water, carbon dioxide, methane and benzene"
      viewBox="0 0 640 150"
    >
      {/* Card dividers */}
      {[128, 256, 384, 512].map((x) => (
        <line
          key={x}
          x1={x}
          y1={18}
          x2={x}
          y2={132}
          stroke="currentColor"
          strokeOpacity={0.18}
          strokeDasharray="3 4"
        />
      ))}

      {/* 1. H₂ (Dihydrogen) */}
      <g>
        <ellipse cx={64} cy={68} rx={36} ry={22} fill="url(#qc-cloud)" />
        <line x1={46} y1={68} x2={82} y2={68} style={bond} />
        <circle cx={46} cy={68} r={9} style={hAtom} />
        <circle cx={82} cy={68} r={9} style={hAtom} />
        <Note x={64} y={118} size={11} strong>
          H₂
        </Note>
        <Note x={64} y={134} size={8}>
          Linear
        </Note>
      </g>

      {/* 2. H₂O (Water) */}
      <g>
        <circle cx={192} cy={64} r={30} fill="url(#qc-cloud-b)" />
        <line x1={192} y1={58} x2={166} y2={82} style={bond} />
        <line x1={192} y1={58} x2={218} y2={82} style={bond} />
        <circle
          cx={192}
          cy={58}
          r={12}
          fill="url(#qc-negative)"
          stroke="var(--negative)"
          strokeWidth={1.1}
        />
        <circle cx={166} cy={82} r={7.5} style={hAtom} />
        <circle cx={218} cy={82} r={7.5} style={hAtom} />
        <Note x={192} y={118} size={11} strong>
          H₂O
        </Note>
        <Note x={192} y={134} size={8}>
          Bent · 104.5°
        </Note>
      </g>

      {/* 3. CO₂ (Carbon dioxide) */}
      <g>
        <ellipse cx={320} cy={68} rx={48} ry={20} fill="url(#qc-cloud)" />
        <line x1={284} y1={65} x2={356} y2={65} style={bond} />
        <line x1={284} y1={71} x2={356} y2={71} style={bond} />
        <circle
          cx={284}
          cy={68}
          r={10}
          fill="url(#qc-negative)"
          stroke="var(--negative)"
          strokeWidth={1.1}
        />
        <circle cx={320} cy={68} r={10} fill="url(#qc-phase-a)" />
        <circle
          cx={356}
          cy={68}
          r={10}
          fill="url(#qc-negative)"
          stroke="var(--negative)"
          strokeWidth={1.1}
        />
        <Note x={320} y={118} size={11} strong>
          CO₂
        </Note>
        <Note x={320} y={134} size={8}>
          Linear · 180°
        </Note>
      </g>

      {/* 4. CH₄ (Methane) */}
      <g>
        <circle cx={448} cy={68} r={32} fill="url(#qc-cloud)" />
        <line x1={448} y1={68} x2={448} y2={38} style={bond} />
        <line x1={448} y1={68} x2={422} y2={84} style={bond} />
        <line x1={448} y1={68} x2={474} y2={86} style={bond} />
        <line x1={448} y1={68} x2={476} y2={58} style={bond} strokeDasharray="2 3" />
        <circle cx={448} cy={68} r={9.5} fill="url(#qc-phase-a)" />
        {[
          [448, 38],
          [422, 84],
          [474, 86],
          [476, 58],
        ].map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={6} style={hAtom} />
        ))}
        <Note x={448} y={118} size={11} strong>
          CH₄
        </Note>
        <Note x={448} y={134} size={8}>
          Tetrahedral
        </Note>
      </g>

      {/* 5. C₆H₆ (Benzene) */}
      <g>
        <circle cx={576} cy={68} r={36} fill="url(#qc-cloud-b)" />
        <path d={benzenePath} style={{ stroke: "var(--foreground)" }} strokeWidth={1.7} />
        <circle
          cx={576}
          cy={68}
          r={14}
          stroke="var(--primary)"
          strokeWidth={1.2}
          strokeDasharray="3 3"
        />
        {benzeneRing.map(([x, y]) => (
          <circle
            key={`${x.toFixed(1)}-${y.toFixed(1)}`}
            cx={x}
            cy={y}
            r={4.8}
            fill="url(#qc-phase-a)"
          />
        ))}
        <Note x={576} y={118} size={11} strong>
          C₆H₆
        </Note>
        <Note x={576} y={134} size={8}>
          Aromatic · 120°
        </Note>
      </g>
    </Figure>
  );
}

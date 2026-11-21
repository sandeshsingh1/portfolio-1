export default function PfdaDiagram() {
  return (
    <svg viewBox="0 0 640 220" role="img" aria-label="Architecture: LangGraph to DuckDB tools to WebSocket stream to HITL approval to eval harness">
      <title>Planning Floater Deep Agent architecture</title>
      {[
        { x: 16, y: 70, label: "LangGraph" },
        { x: 150, y: 70, label: "DuckDB tools" },
        { x: 300, y: 70, label: "WebSocket" },
        { x: 440, y: 40, label: "HITL gate", accent: true },
        { x: 440, y: 120, label: "Eval harness" },
      ].map((box) => (
        <g key={box.label}>
          <rect
            x={box.x}
            y={box.y}
            width={110}
            height={44}
            fill="none"
            stroke={box.accent ? "var(--accent)" : "currentColor"}
            strokeWidth="1"
          />
          <text
            x={box.x + 55}
            y={box.y + 27}
            textAnchor="middle"
            fontFamily="var(--font-mono), monospace"
            fontSize="11"
            fill={box.accent ? "var(--accent)" : "currentColor"}
          >
            {box.label}
          </text>
        </g>
      ))}
      {/* arrows */}
      <path d="M126 92 H150" stroke="currentColor" strokeWidth="1" fill="none" markerEnd="url(#arrow)" />
      <path d="M260 92 H300" stroke="currentColor" strokeWidth="1" fill="none" />
      <path d="M410 92 H440" stroke="currentColor" strokeWidth="1" fill="none" />
      <path d="M410 92 C425 92 425 62 440 62" stroke="currentColor" strokeWidth="1" fill="none" />
      <path d="M410 92 C425 92 425 142 440 142" stroke="currentColor" strokeWidth="1" fill="none" />
      <defs>
        <marker id="arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6" fill="none" stroke="currentColor" />
        </marker>
      </defs>
    </svg>
  );
}

export default function QueryDiagram() {
  return (
    <svg viewBox="0 0 640 220" role="img" aria-label="Architecture: plan mode versus run mode with model switching">
      <title>Global Report Query Agent architecture</title>
      <rect x="20" y="70" width="120" height="44" fill="none" stroke="currentColor" strokeWidth="1" />
      <text x="80" y="97" textAnchor="middle" fontFamily="var(--font-mono), monospace" fontSize="11" fill="currentColor">
        Query panel
      </text>

      <rect x="200" y="28" width="120" height="44" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="260" y="55" textAnchor="middle" fontFamily="var(--font-mono), monospace" fontSize="11" fill="currentColor">
        Plan mode
      </text>

      <rect x="200" y="120" width="120" height="44" fill="none" stroke="currentColor" strokeWidth="1" />
      <text x="260" y="147" textAnchor="middle" fontFamily="var(--font-mono), monospace" fontSize="11" fill="currentColor">
        Run mode
      </text>

      <rect x="380" y="70" width="120" height="44" fill="none" stroke="currentColor" strokeWidth="1" />
      <text x="440" y="97" textAnchor="middle" fontFamily="var(--font-mono), monospace" fontSize="11" fill="currentColor">
        Model switch
      </text>

      <rect x="540" y="70" width="80" height="44" fill="none" stroke="currentColor" strokeWidth="1" />
      <text x="580" y="97" textAnchor="middle" fontFamily="var(--font-mono), monospace" fontSize="11" fill="currentColor">
        Result
      </text>

      <path d="M140 92 H200" stroke="currentColor" strokeWidth="1" fill="none" />
      <path d="M170 92 C185 92 185 50 200 50" stroke="currentColor" strokeWidth="1" fill="none" />
      <path d="M170 92 C185 92 185 142 200 142" stroke="currentColor" strokeWidth="1" fill="none" />
      <path d="M320 50 H350 C365 50 365 92 380 92" stroke="currentColor" strokeWidth="1" fill="none" />
      <path d="M320 142 H350 C365 142 365 92 380 92" stroke="currentColor" strokeWidth="1" fill="none" />
      <path d="M500 92 H540" stroke="currentColor" strokeWidth="1" fill="none" />
    </svg>
  );
}

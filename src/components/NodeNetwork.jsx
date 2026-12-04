const nodes = [
  { id: "NODE-BD-01", x: 95, y: 85 },
  { id: "NODE-GJ-02", x: 385, y: 125 },
  { id: "NODE-HY-03", x: 240, y: 365 },
];

export default function NodeNetwork() {
  return (
    <div className="vis">
      <svg className="net" viewBox="0 0 480 430" role="img" aria-label="Three anonymous manufacturing nodes connected to JollyRx">
        <defs>
          <linearGradient id="lg" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="480" y2="0">
            <stop offset="0" stopColor="#27c4ff" /><stop offset="1" stopColor="#ff3fd0" />
          </linearGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#9b7bff" stopOpacity=".45" /><stop offset="1" stopColor="#9b7bff" stopOpacity="0" /></radialGradient>
        </defs>
        <circle cx="240" cy="215" r="170" fill="url(#gl)" />
        {nodes.map((n) => (
          <line key={n.id} className="flow" x1="240" y1="215" x2={n.x} y2={n.y} stroke="url(#lg)" strokeWidth="1.8" strokeDasharray="5 7" />
        ))}
        <circle cx="240" cy="215" r="50" fill="#0e1936" stroke="url(#lg)" strokeWidth="2.2" />
        <text x="240" y="220" textAnchor="middle" className="hub">JOLLYRX</text>
        {nodes.map((n) => (
          <g key={n.id} transform={`translate(${n.x} ${n.y})`}>
            <rect x="-66" y="-24" width="132" height="48" rx="13" fill="#0e1936" stroke="rgba(120,150,255,.4)" />
            <text y="5" textAnchor="middle" className="nid">{n.id}</text>
          </g>
        ))}
      </svg>
      <div className="glass"><b>Plant identity</b> stays encrypted in the vault</div>
    </div>
  );
}

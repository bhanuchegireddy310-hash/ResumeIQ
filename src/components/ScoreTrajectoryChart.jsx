import React from 'react';

export const ScoreTrajectoryChart = ({ versions = [] }) => {
  // versions: [{ id: 'v1', score: 64 }, { id: 'v2', score: 76 }, { id: 'v3', score: 82 }, { id: 'v4', score: 88 }]
  const points = versions.length > 0 ? versions : [
    { label: 'v1 (64)', score: 64 },
    { label: 'v2 (76)', score: 76 },
    { label: 'v3 (82)', score: 82 },
    { label: 'v4 (88)', score: 88 },
  ];

  const width = 340;
  const height = 70;
  const paddingX = 30;
  const paddingY = 15;

  const minScore = 50;
  const maxScore = 100;

  const getCoordinates = (index, score) => {
    const x = paddingX + (index / (points.length - 1)) * (width - 2 * paddingX);
    const y = height - paddingY - ((score - minScore) / (maxScore - minScore)) * (height - 2 * paddingY);
    return { x, y };
  };

  const coords = points.map((p, i) => getCoordinates(i, p.score));
  const pathD = coords.reduce((acc, curr, i) => {
    return i === 0 ? `M ${curr.x} ${curr.y}` : `${acc} L ${curr.x} ${curr.y}`;
  }, '');

  return (
    <div style={{ width: '100%', overflow: 'hidden', padding: '0.5rem 0' }}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        style={{ width: '100%', height: 'auto', display: 'block' }}
      >
        <defs>
          <linearGradient id="chartGradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#818CF8" />
            <stop offset="100%" stopColor="#4F46E5" />
          </linearGradient>
        </defs>

        {/* Connecting line */}
        <path
          d={pathD}
          fill="none"
          stroke="url(#chartGradient)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Data points */}
        {coords.map((c, i) => (
          <g key={i}>
            <circle
              cx={c.x}
              cy={c.y}
              r={i === coords.length - 1 ? 5 : 4}
              fill={i === coords.length - 1 ? '#4F46E5' : '#1E293B'}
              stroke="#FFFFFF"
              strokeWidth="2"
            />
            {i === coords.length - 1 && (
              <circle
                cx={c.x}
                cy={c.y}
                r="9"
                fill="none"
                stroke="#4F46E5"
                strokeWidth="1.5"
                strokeDasharray="2 2"
              />
            )}
            <text
              x={c.x}
              y={c.y - 8}
              textAnchor="middle"
              fill="#64748B"
              fontSize="9"
              fontFamily="var(--font-mono)"
              fontWeight="600"
            >
              {points[i].score}
            </text>
            <text
              x={c.x}
              y={height - 2}
              textAnchor="middle"
              fill="#94A3B8"
              fontSize="8.5"
              fontFamily="var(--font-body)"
              fontWeight="500"
            >
              v{i + 1}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
};

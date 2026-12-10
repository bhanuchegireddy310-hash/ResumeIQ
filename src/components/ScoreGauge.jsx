import React from 'react';

export const ScoreGauge = ({
  score = 82,
  size = 96,
  strokeWidth = 8,
  label = '',
  max = 100,
  variant = 'auto', // 'auto', 'success', 'warning', 'danger', 'primary'
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const normalizedScore = Math.min(Math.max(score, 0), max);
  const strokeDashoffset = circumference - (normalizedScore / max) * circumference;

  let strokeColor = '#4F46E5'; // primary default
  if (variant === 'auto') {
    if (normalizedScore >= 80) strokeColor = '#10B981'; // Green
    else if (normalizedScore >= 70) strokeColor = '#3B82F6'; // Blue/Indigo
    else if (normalizedScore >= 60) strokeColor = '#F59E0B'; // Amber
    else strokeColor = '#EF4444'; // Red
  } else if (variant === 'success') strokeColor = '#10B981';
  else if (variant === 'warning') strokeColor = '#F59E0B';
  else if (variant === 'danger') strokeColor = '#EF4444';
  else if (variant === 'primary') strokeColor = '#4F46E5';
  else if (variant === 'electric') strokeColor = '#6366F1';

  return (
    <div
      className="radial-gauge"
      style={{ width: `${size}px`, height: `${size}px` }}
    >
      <svg width={size} height={size}>
        <circle
          className="bg-circle"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
        />
        <circle
          className="progress-circle"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
        />
      </svg>
      <div className="radial-gauge-content">
        <span
          className="radial-gauge-score"
          style={{ fontSize: size > 110 ? '2.1rem' : size < 80 ? '1.25rem' : '1.65rem' }}
        >
          {score}
        </span>
        {label ? (
          <span className="radial-gauge-label">{label}</span>
        ) : (
          <span className="radial-gauge-label">/ {max}</span>
        )}
      </div>
    </div>
  );
};

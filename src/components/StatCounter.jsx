// src/components/StatCounter.jsx
// Animated stat number with count-up on scroll

import { useCountUp } from '../hooks/useCountUp';

const StatCounter = ({ value, suffix = '', label, delay = 0 }) => {
  const { ref, displayValue } = useCountUp(value, { delay });

  return (
    <div
      ref={ref}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        padding: '28px',
        background: 'var(--bg-tertiary)',
        border: '1px solid var(--border)',
        borderRadius: '12px',
        boxShadow: 'var(--shadow-card)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '2px' }}>
        <span className="stat-number">{displayValue}</span>
        {suffix && (
          <span
            style={{
              fontSize: 'clamp(1.5rem, 3vw, 2.25rem)',
              fontWeight: 700,
              color: 'var(--accent-primary)',
              letterSpacing: '-0.03em',
            }}
          >
            {suffix}
          </span>
        )}
      </div>
      <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', fontWeight: 500 }}>{label}</p>
    </div>
  );
};

export default StatCounter;

// src/components/StatCounter.jsx
// Animated stat number with count-up on scroll — Circuit Folk palette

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
        padding: '24px',
        background: '#180B2B',
        border: '2px solid #3D1B68',
        borderRadius: '16px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
        transition: 'border-color 0.2s ease',
      }}
      onMouseEnter={(e) => (e.currentTarget.style.borderColor = '#E0901C')}
      onMouseLeave={(e) => (e.currentTarget.style.borderColor = '#3D1B68')}
    >
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '2px' }}>
        <span className="stat-number">{displayValue}</span>
        {suffix && (
          <span
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.5rem, 3vw, 2.25rem)',
              fontWeight: 900,
              color: '#E0901C',
              letterSpacing: '-0.02em',
            }}
          >
            {suffix}
          </span>
        )}
      </div>
      <p
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.75rem',
          fontWeight: 700,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          color: 'var(--text-muted)',
        }}
      >
        {label}
      </p>
    </div>
  );
};

export default StatCounter;

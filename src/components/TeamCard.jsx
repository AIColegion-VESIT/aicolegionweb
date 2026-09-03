// src/components/TeamCard.jsx
// Team member card with avatar initials, role, and LinkedIn link

import { Link2 } from 'lucide-react';

// Deterministic color from name initials
const AVATAR_COLORS = [
  '#1A3A4A',
  '#1A2A3A',
  '#2A1A3A',
  '#3A1A2A',
  '#1A3A2A',
  '#3A2A1A',
];

const TeamCard = ({ member, index = 0 }) => {
  const { name, role, year, branch, linkedin, initials } = member;
  const avatarBg = AVATAR_COLORS[index % AVATAR_COLORS.length];

  return (
    <article
      className="card"
      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '16px', padding: '32px 24px' }}
      aria-label={`Team member: ${name}`}
    >
      {/* Avatar */}
      <div
        style={{
          width: '80px',
          height: '80px',
          borderRadius: '50%',
          background: avatarBg,
          border: '2px solid var(--border)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
        aria-hidden="true"
      >
        <span
          style={{
            fontSize: '1.375rem',
            fontWeight: 700,
            color: 'var(--accent-primary)',
            letterSpacing: '0.02em',
          }}
        >
          {initials}
        </span>
      </div>

      {/* Info */}
      <div>
        <h3
          style={{
            fontSize: '1rem',
            fontWeight: 700,
            letterSpacing: '-0.01em',
            color: 'var(--text-primary)',
            marginBottom: '4px',
          }}
        >
          {name}
        </h3>
        <p
          style={{
            fontSize: '0.8125rem',
            fontWeight: 600,
            color: 'var(--accent-primary)',
            letterSpacing: '0.01em',
            marginBottom: '6px',
          }}
        >
          {role}
        </p>
        <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
          {year} · {branch}
        </p>
      </div>

      {/* LinkedIn */}
      <a
        href={linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${name}'s LinkedIn profile`}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          fontSize: '0.8125rem',
          color: 'var(--text-muted)',
          border: '1px solid var(--border)',
          borderRadius: '6px',
          padding: '6px 14px',
          transition: 'color 0.2s ease, border-color 0.2s ease',
          minHeight: '44px',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.color = 'var(--accent-primary)';
          e.currentTarget.style.borderColor = 'var(--accent-primary)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.color = 'var(--text-muted)';
          e.currentTarget.style.borderColor = 'var(--border)';
        }}
      >
        <Link2 size={14} />
        LinkedIn
      </a>
    </article>
  );
};

export default TeamCard;

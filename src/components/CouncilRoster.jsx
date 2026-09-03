// src/components/CouncilRoster.jsx
// Council-as-roster view with structured CouncilMember data, domain tags, and interactive row focus

import { useState } from 'react';
import { team } from '../data/team';
import { Link2, ArrowUpRight } from 'lucide-react';

const CouncilRoster = () => {
  const [activeMemberId, setActiveMemberId] = useState(team[0]?.id);

  return (
    <div
      className="council-roster"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        width: '100%',
      }}
    >
      {team.map((member, index) => {
        const isActive = activeMemberId === member.id;
        return (
          <div
            key={member.id}
            onMouseEnter={() => setActiveMemberId(member.id)}
            data-cursor="VIEW"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '20px 28px',
              background: isActive ? 'var(--bg-tertiary)' : 'var(--bg-secondary)',
              border: '1px solid',
              borderColor: isActive ? 'var(--accent-primary)' : 'var(--border)',
              borderRadius: '12px',
              transition: 'all 0.25s cubic-bezier(0.2, 0.8, 0.2, 1)',
              flexWrap: 'wrap',
              gap: '16px',
            }}
          >
            {/* Number + Role */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', minWidth: '240px' }}>
              <span
                style={{
                  fontSize: '0.8125rem',
                  fontWeight: 600,
                  color: 'var(--text-muted)',
                  fontFamily: 'monospace',
                }}
              >
                0{index + 1}
              </span>
              <div>
                <p
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: 'var(--accent-primary)',
                    marginBottom: '2px',
                  }}
                >
                  {member.role}
                </p>
                <h3
                  style={{
                    fontSize: '1.25rem',
                    fontWeight: 700,
                    letterSpacing: '-0.02em',
                    color: 'var(--text-primary)',
                  }}
                >
                  {member.name}
                </h3>
              </div>
            </div>

            {/* Department & Year Tag */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span
                style={{
                  padding: '4px 12px',
                  borderRadius: '16px',
                  fontSize: '0.75rem',
                  fontWeight: 500,
                  background: 'var(--bg-primary)',
                  border: '1px solid var(--border)',
                  color: 'var(--text-secondary)',
                }}
              >
                {member.branch}
              </span>
              <span
                style={{
                  padding: '4px 10px',
                  borderRadius: '16px',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  background: 'var(--bg-primary)',
                  border: '1px solid var(--border)',
                  color: 'var(--text-muted)',
                }}
              >
                {member.year}
              </span>
            </div>

            {/* Bio Preview */}
            <div style={{ flex: '1 1 280px', maxWidth: '380px' }}>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                {member.bio}
              </p>
            </div>

            {/* LinkedIn Action Link */}
            <a
              href={member.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${member.name}'s LinkedIn profile`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 16px',
                borderRadius: '8px',
                fontSize: '0.8125rem',
                fontWeight: 600,
                color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                background: 'var(--bg-primary)',
                border: '1px solid',
                borderColor: isActive ? 'var(--accent-primary)' : 'var(--border)',
                transition: 'all 0.2s ease',
              }}
            >
              <Link2 size={13} color="var(--accent-primary)" />
              Connect
              <ArrowUpRight size={13} />
            </a>
          </div>
        );
      })}
    </div>
  );
};

export default CouncilRoster;

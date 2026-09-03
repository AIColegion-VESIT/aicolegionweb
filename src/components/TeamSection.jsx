// src/components/TeamSection.jsx
// Council section featuring the Council Roster format per the blueprint, with toggle to grid view

import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import CouncilRoster from './CouncilRoster';
import TeamCard from './TeamCard';
import { team } from '../data/team';
import { List, LayoutGrid } from 'lucide-react';

const TeamSection = () => {
  const [viewMode, setViewMode] = useState('roster'); // 'roster' | 'grid'

  const headingRef = useScrollAnimation({ y: 24, duration: 0.7 });
  const contentRef = useScrollAnimation({ y: 20, duration: 0.7, delay: 0.1 });

  return (
    <section
      id="team"
      className="section-pad"
      style={{ background: 'var(--bg-secondary)' }}
      aria-label="Meet the Council"
    >
      <div className="container-site">
        {/* Heading + View Switcher */}
        <div
          ref={headingRef}
          style={{
            marginBottom: '48px',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '20px',
          }}
        >
          <div>
            <span className="eyebrow">Council Roster</span>
            <h2 className="section-heading">Executive Committee</h2>
            <p className="section-subheading">
              Structured council members steering technical research, operations, design, and events at VESIT.
            </p>
          </div>

          {/* View Mode Toggle: Roster vs Cards */}
          <div
            style={{
              display: 'inline-flex',
              background: 'var(--bg-primary)',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              padding: '4px',
              gap: '4px',
            }}
          >
            <button
              onClick={() => setViewMode('roster')}
              aria-label="Roster view"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 14px',
                borderRadius: '6px',
                fontSize: '0.8125rem',
                fontWeight: 600,
                color: viewMode === 'roster' ? 'var(--text-primary)' : 'var(--text-secondary)',
                background: viewMode === 'roster' ? 'var(--bg-tertiary)' : 'transparent',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              <List size={14} color={viewMode === 'roster' ? 'var(--accent-primary)' : 'currentColor'} />
              Roster
            </button>

            <button
              onClick={() => setViewMode('grid')}
              aria-label="Grid view"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 14px',
                borderRadius: '6px',
                fontSize: '0.8125rem',
                fontWeight: 600,
                color: viewMode === 'grid' ? 'var(--text-primary)' : 'var(--text-secondary)',
                background: viewMode === 'grid' ? 'var(--bg-tertiary)' : 'transparent',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              <LayoutGrid size={14} color={viewMode === 'grid' ? 'var(--accent-primary)' : 'currentColor'} />
              Cards
            </button>
          </div>
        </div>

        {/* Council Display */}
        <div ref={contentRef}>
          {viewMode === 'roster' ? (
            <CouncilRoster />
          ) : (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
                gap: '24px',
              }}
            >
              {team.map((member, i) => (
                <TeamCard key={member.id} member={member} index={i} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;

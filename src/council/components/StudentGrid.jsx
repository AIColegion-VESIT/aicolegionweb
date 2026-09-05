// src/council/components/StudentGrid.jsx
// Renders the filtered member grid for the currently selected council/team.
// ─────────────────────────────────────────────────────────────────────────────

import { useMemo } from 'react';
import { Users } from 'lucide-react';
import StudentCard from './StudentCard';

// Stagger step between cards (ms)
const STAGGER = 50;
const TEAM_ORDER = ['TECH TEAM', 'GRAPHICS TEAM', 'PR TEAM', 'EDITOR', 'CORE TEAM'];

// ─────────────────────────────────────────────────────────────────────────────
const StudentGrid = ({ members, activeTeam }) => {
  // ── When a specific team filter is selected ──
  if (activeTeam !== 'ALL') {
    const filtered = members.filter((m) => m.team === activeTeam);

    return (
      <div className="cp-members-grid" aria-live="polite">
        {filtered.length === 0 ? (
          <div className="cp-empty-state" role="status">
            <div className="cp-empty-icon">
              <Users size={28} aria-hidden="true" />
            </div>
            <p className="cp-empty-text">No members listed for this team yet.</p>
          </div>
        ) : (
          filtered.map((member, idx) => (
            <StudentCard
              key={`${member.name}-${member.role}-${idx}`}
              member={member}
              animDelay={idx * STAGGER}
            />
          ))
        )}
      </div>
    );
  }

  // ── When ALL team filter is selected: group each category into its own row ──
  const grouped = TEAM_ORDER.reduce((acc, teamKey) => {
    const teamMembers = members.filter((m) => m.team === teamKey);
    if (teamMembers.length > 0) {
      acc.push({ teamKey, members: teamMembers });
    }
    return acc;
  }, []);

  const knownTeams = new Set(TEAM_ORDER);
  const otherMembers = members.filter((m) => !knownTeams.has(m.team));
  if (otherMembers.length > 0) {
    grouped.push({ teamKey: 'OTHER TEAM', members: otherMembers });
  }

  if (grouped.length === 0) {
    return (
      <div className="cp-members-grid" aria-live="polite">
        <div className="cp-empty-state" role="status">
          <div className="cp-empty-icon">
            <Users size={28} aria-hidden="true" />
          </div>
          <p className="cp-empty-text">No members listed yet.</p>
        </div>
      </div>
    );
  }

  let globalIdx = 0;

  return (
    <div className="cp-all-teams-container" aria-live="polite">
      {grouped.map(({ teamKey, members: teamMembers }) => (
        <div key={teamKey} className="cp-category-block">
          <div className="cp-category-header">
            <span className="cp-category-title">{teamKey}</span>
          </div>
          <div className="cp-members-grid">
            {teamMembers.map((member) => {
              const idx = globalIdx++;
              return (
                <StudentCard
                  key={`${member.name}-${member.role}-${idx}`}
                  member={member}
                  animDelay={idx * STAGGER}
                />
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};

export default StudentGrid;

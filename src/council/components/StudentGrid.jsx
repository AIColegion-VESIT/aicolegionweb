// src/council/components/StudentGrid.jsx
// Renders the filtered member grid for the currently selected council/team.
// ─────────────────────────────────────────────────────────────────────────────

import { useMemo } from 'react';
import { Users } from 'lucide-react';
import StudentCard from './StudentCard';

// Stagger step between cards (ms)
const STAGGER = 50;

// ─────────────────────────────────────────────────────────────────────────────
const StudentGrid = ({ members, activeTeam }) => {
  const filtered = useMemo(() => {
    if (activeTeam === 'ALL') return members;
    return members.filter((m) => m.team === activeTeam);
  }, [members, activeTeam]);

  return (
    <div className="cp-members-grid" aria-live="polite" aria-atomic="false">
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
};

export default StudentGrid;

// src/council/components/StudentGrid.jsx
// Renders the filtered member grid for the currently selected council/team.
// ─────────────────────────────────────────────────────────────────────────────

import { useMemo } from 'react';
import { Users } from 'lucide-react';
import StudentCard from './StudentCard';

// Stagger step between cards (ms)
const STAGGER = 50;
const TEAM_ORDER = ['CORE TEAM', 'TECH TEAM', 'GRAPHICS TEAM', 'PR TEAM', 'EDITOR'];

// ─────────────────────────────────────────────────────────────────────────────
const StudentGrid = ({ members, activeTeam, hideCategories = false, isTeCouncil = false, isFacultyCouncil = false }) => {
  // ── When a specific team filter is selected or hideCategories is requested ──
  if (hideCategories || activeTeam !== 'ALL') {
    const filtered = activeTeam !== 'ALL'
      ? members.filter((m) => m.team === activeTeam)
      : members;

    if (filtered.length === 0) {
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

    if (isFacultyCouncil) {
      return (
        <div className="cp-faculty-grid-wrap" aria-live="polite">
          <div className="cp-faculty-members-row">
            {filtered.map((member, idx) => (
              <StudentCard
                key={`${member.name}-${member.role}-${idx}`}
                member={member}
                animDelay={idx * STAGGER}
              />
            ))}
          </div>
        </div>
      );
    }

    if (hideCategories) {
      const leadMembers = filtered.filter((m) =>
        ['President', 'Vice President'].includes(m.role)
      );
      const headMembers = filtered.filter((m) =>
        ['Technical Head', 'Public Relations Head', 'Graphics Head', 'PR Head', 'Tech Head'].includes(m.role)
      );
      const leadAndHeadSet = new Set([...leadMembers, ...headMembers]);
      const otherMembers = filtered.filter((m) => !leadAndHeadSet.has(m));

      return (
        <div className="cp-be-grid-wrap" aria-live="polite">
          {/* Row 1: President & Vice President (2 cards) */}
          {leadMembers.length > 0 && (
            <div className="cp-lead-members-row">
              {leadMembers.map((member, idx) => (
                <StudentCard
                  key={`${member.name}-${member.role}-${idx}`}
                  member={member}
                  animDelay={idx * STAGGER}
                />
              ))}
            </div>
          )}

          {/* Row 2: Heads (3 cards) */}
          {headMembers.length > 0 && (
            <div className="cp-head-members-row">
              {headMembers.map((member, idx) => (
                <StudentCard
                  key={`${member.name}-${member.role}-${idx}`}
                  member={member}
                  animDelay={(leadMembers.length + idx) * STAGGER}
                />
              ))}
            </div>
          )}

          {/* Row 3 onwards: Remaining members */}
          {otherMembers.length > 0 && (
            <div className="cp-members-grid">
              {otherMembers.map((member, idx) => (
                <StudentCard
                  key={`${member.name}-${member.role}-${idx}`}
                  member={member}
                  animDelay={(leadMembers.length + headMembers.length + idx) * STAGGER}
                />
              ))}
            </div>
          )}
        </div>
      );
    }

    return (
      <div className="cp-members-grid" aria-live="polite">
        {filtered.map((member, idx) => (
          <StudentCard
            key={`${member.name}-${member.role}-${idx}`}
            member={member}
            animDelay={idx * STAGGER}
          />
        ))}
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

  const renderCategoryBlock = ({ teamKey, members: teamMembers }) => (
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
  );

  // Special 2-side layout ONLY for TE Council
  if (isTeCouncil) {
    const coreBlock = grouped.find((g) => g.teamKey === 'CORE TEAM');
    const techBlock = grouped.find((g) => g.teamKey === 'TECH TEAM');
    const prBlock = grouped.find((g) => g.teamKey === 'PR TEAM');
    const graphicsBlock = grouped.find((g) => g.teamKey === 'GRAPHICS TEAM');
    const editorBlock = grouped.find((g) => g.teamKey === 'EDITOR');

    const pairedKeys = new Set(['CORE TEAM', 'TECH TEAM', 'PR TEAM', 'GRAPHICS TEAM', 'EDITOR']);
    const remainingGrouped = grouped.filter((g) => !pairedKeys.has(g.teamKey));

    return (
      <div className="cp-all-teams-container" aria-live="polite">
        {/* Row 1: Core Team */}
        {coreBlock && renderCategoryBlock(coreBlock)}

        {/* Row 2: Tech Team (Left) & PR Team (Right) */}
        {(techBlock || prBlock) && (
          <div className="cp-category-row">
            <div className="cp-category-cell">{techBlock && renderCategoryBlock(techBlock)}</div>
            <div className="cp-category-cell">{prBlock && renderCategoryBlock(prBlock)}</div>
          </div>
        )}

        {/* Row 3: Graphics Team (Left) & Editor (Right) */}
        {(graphicsBlock || editorBlock) && (
          <div className="cp-category-row">
            <div className="cp-category-cell">{graphicsBlock && renderCategoryBlock(graphicsBlock)}</div>
            <div className="cp-category-cell">{editorBlock && renderCategoryBlock(editorBlock)}</div>
          </div>
        )}

        {/* Remaining teams */}
        {remainingGrouped.map((block) => renderCategoryBlock(block))}
      </div>
    );
  }

  // Standard stacked layout for SE Council and all other councils
  return (
    <div className="cp-all-teams-container" aria-live="polite">
      {grouped.map((block) => renderCategoryBlock(block))}
    </div>
  );
};

export default StudentGrid;

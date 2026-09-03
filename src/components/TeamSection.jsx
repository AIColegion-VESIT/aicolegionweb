// src/components/TeamSection.jsx
// Team section with grid of team member cards

import { useScrollAnimation } from '../hooks/useScrollAnimation';
import TeamCard from './TeamCard';
import { team } from '../data/team';

const TeamSection = () => {
  const headingRef = useScrollAnimation({ y: 24, duration: 0.7 });
  const gridRef = useScrollAnimation({ stagger: true, staggerAmount: 0.08, delay: 0.1 });

  return (
    <section
      id="team"
      className="section-pad"
      style={{ background: 'var(--bg-secondary)' }}
      aria-label="Meet the Team"
    >
      <div className="container-site">
        {/* Heading */}
        <div ref={headingRef} style={{ marginBottom: '56px', textAlign: 'center' }}>
          <span className="eyebrow">The People</span>
          <h2 className="section-heading">Meet the Team</h2>
          <p className="section-subheading" style={{ margin: '0 auto' }}>
            The minds behind AI CoLegion — passionate students driving AI forward at VESIT.
          </p>
        </div>

        {/* Team Grid */}
        <div
          ref={gridRef}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
            gap: '24px',
          }}
        >
          {team.map((member, i) => (
            <TeamCard key={member.id} member={member} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;

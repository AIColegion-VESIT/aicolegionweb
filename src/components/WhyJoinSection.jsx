// src/components/WhyJoinSection.jsx
// Why Join AI CoLegion — benefit cards with Lucide icons

import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { siteConfig } from '../data/siteConfig';
import { Zap, Users, Trophy, BookOpen, Code2, Network } from 'lucide-react';

// Icon map
const iconMap = { Zap, Users, Trophy, BookOpen, Code2, Network };

const WhyJoinSection = () => {
  const headingRef = useScrollAnimation({ y: 24, duration: 0.7 });
  const gridRef = useScrollAnimation({ stagger: true, staggerAmount: 0.08, delay: 0.1 });

  return (
    <section
      id="why-join"
      className="section-pad"
      style={{ background: 'var(--bg-primary)' }}
      aria-label="Why Join AI CoLegion"
    >
      <div className="container-site">
        {/* Heading */}
        <div ref={headingRef} style={{ marginBottom: '56px', textAlign: 'center' }}>
          <span className="eyebrow">Reasons to Join</span>
          <h2 className="section-heading">Why Join AI CoLegion?</h2>
          <p className="section-subheading" style={{ margin: '0 auto' }}>
            We&apos;re not just a club. We&apos;re a launchpad.
          </p>
        </div>

        {/* Benefits Grid */}
        <div
          ref={gridRef}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '24px',
          }}
        >
          {siteConfig.whyJoin.map((benefit) => {
            const Icon = iconMap[benefit.icon] || Zap;
            return (
              <div
                key={benefit.title}
                className="card"
                style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
              >
                {/* Icon */}
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '10px',
                    background: 'var(--bg-tertiary)',
                    border: '1px solid var(--border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Icon size={22} color="var(--accent-primary)" />
                </div>

                <div>
                  <h3
                    style={{
                      fontSize: '1rem',
                      fontWeight: 700,
                      letterSpacing: '-0.01em',
                      color: 'var(--text-primary)',
                      marginBottom: '8px',
                    }}
                  >
                    {benefit.title}
                  </h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.65 }}>
                    {benefit.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyJoinSection;

// src/components/WhyJoinSection.jsx
// Circuit Folk Why Join — benefit cards with folk-circuit icon boxes

import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { siteConfig } from '../data/siteConfig';
import { Zap, Users, Trophy, BookOpen, Code2, Network } from 'lucide-react';

const iconMap = { Zap, Users, Trophy, BookOpen, Code2, Network };

const WhyJoinSection = () => {
  const headingRef = useScrollAnimation({ y: 24, duration: 0.7 });
  const gridRef = useScrollAnimation({ stagger: true, staggerAmount: 0.08, delay: 0.1 });

  return (
    <>
      {/* Folk Divider */}
      <div className="folk-divider">
        <div className="folk-divider-pill">
          <span style={{ color: '#B23A18', fontSize: '1.1rem' }}>❁</span>
          WHY JOIN US
          <span style={{ color: '#B23A18', fontSize: '1.1rem' }}>❁</span>
        </div>
      </div>

      <section
        id="why-join"
        className="section-pad"
        style={{ background: 'var(--bg-primary)' }}
        aria-label="Why Join AI CoLegion"
      >
        <div className="container-site">
          {/* Heading */}
          <div ref={headingRef} style={{ marginBottom: '48px', textAlign: 'center' }}>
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
                  style={{
                    background: '#180B2B',
                    border: '2px solid #3D1B68',
                    borderRadius: '16px',
                    padding: '28px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '16px',
                    transition: 'transform 0.2s ease, border-color 0.2s ease',
                    cursor: 'default',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.borderColor = '#E0901C';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.borderColor = '#3D1B68';
                  }}
                >
                  {/* Icon Box */}
                  <div
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '10px',
                      background: '#0E071A',
                      border: '2px solid #E0901C',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={22} color="#E0901C" />
                  </div>

                  <div>
                    <h3
                      style={{
                        fontFamily: 'var(--font-heading)',
                        fontWeight: 800,
                        fontSize: '1rem',
                        letterSpacing: '0.02em',
                        textTransform: 'none',
                        color: 'var(--text-primary)',
                        marginBottom: '8px',
                      }}
                    >
                      {benefit.title}
                    </h3>
                    <p
                      style={{
                        fontFamily: 'var(--font-primary)',
                        fontSize: '0.875rem',
                        color: 'var(--text-muted)',
                        lineHeight: 1.65,
                        textTransform: 'none',
                      }}
                    >
                      {benefit.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};

export default WhyJoinSection;

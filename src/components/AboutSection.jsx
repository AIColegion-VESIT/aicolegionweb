// src/components/AboutSection.jsx
// Circuit Folk About — Council Mission statement in marigold-bordered surface panel

import { useScrollAnimation } from '../hooks/useScrollAnimation';
import StatCounter from './StatCounter';
import { siteConfig } from '../data/siteConfig';

const AboutSection = () => {
  const headingRef = useScrollAnimation({ y: 24, duration: 0.7 });
  const statsRef = useScrollAnimation({ stagger: true, staggerAmount: 0.1, delay: 0.2 });

  return (
    <>
      {/* Folk Divider */}
      <div className="folk-divider" style={{ padding: '8px 24px' }}>
        <div className="folk-divider-pill">
          <span style={{ color: '#B23A18', fontSize: '1.1rem', fontWeight: 700 }}>❁</span>
          FOLK • TECH
          <span style={{ color: '#B23A18', fontSize: '1.1rem', fontWeight: 700 }}>❁</span>
        </div>
      </div>

      <section
        id="about"
        className="section-pad"
        style={{ background: 'var(--bg-primary)' }}
        aria-label="About AI CoLegion"
      >
        <div className="container-site">
          <div style={{ maxWidth: '768px', margin: '0 auto', textAlign: 'center' }}>
            {/* Badge */}
            <div ref={headingRef}>
              <span className="eyebrow">Council Mission</span>

              <h2
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 800,
                  fontSize: 'clamp(1.75rem, 4vw, 2.75rem)',
                  letterSpacing: '0.03em',
                  textTransform: 'uppercase',
                  color: 'var(--text-primary)',
                  marginBottom: '32px',
                }}
              >
                Who We Are
              </h2>

              {/* Core Statement Box */}
              <div
                style={{
                  background: '#180B2B',
                  border: '2px solid rgba(224,144,28,0.7)',
                  borderRadius: '20px',
                  padding: 'clamp(24px, 5vw, 40px)',
                  position: 'relative',
                  marginBottom: '48px',
                  textAlign: 'left',
                }}
              >
                {/* Label tab */}
                <div
                  style={{
                    position: 'absolute',
                    top: '-13px',
                    left: '24px',
                    background: '#180B2B',
                    border: '1px solid rgba(176,58,24,0.5)',
                    borderRadius: '4px',
                    padding: '2px 10px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.625rem',
                    fontWeight: 700,
                    color: '#B23A18',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                  }}
                >
                  ✦ CORE STATEMENT
                </div>

                <p
                  style={{
                    fontFamily: 'var(--font-primary)',
                    fontSize: 'clamp(1rem, 2vw, 1.375rem)',
                    color: 'var(--text-primary)',
                    lineHeight: 1.75,
                    fontWeight: 600,
                    textTransform: 'none',
                  }}
                >
                  {siteConfig.aboutText[0]}
                </p>

                {/* Bottom strip */}
                <div
                  style={{
                    marginTop: '24px',
                    paddingTop: '16px',
                    borderTop: '1px solid rgba(224,144,28,0.3)',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '24px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.6875rem',
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: 'var(--text-muted)',
                  }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{ color: '#B23A18' }}>◆</span> Hands-on First
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{ color: '#E0901C' }}>◈</span> Student Led
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{ color: '#F7EAD2' }}>◆</span> Open Source
                  </span>
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div
              ref={statsRef}
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
                gap: '16px',
              }}
            >
              {siteConfig.stats.map((stat, i) => (
                <StatCounter
                  key={stat.label}
                  value={stat.value}
                  suffix={stat.suffix}
                  label={stat.label}
                  delay={i * 0.15}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutSection;

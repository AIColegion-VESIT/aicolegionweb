// src/components/AboutSection.jsx
// Circuit Folk About — full-bleed, two-column layout with premium stat panel

import { useScrollAnimation } from '../hooks/useScrollAnimation';
import StatCounter from './StatCounter';
import { siteConfig } from '../data/siteConfig';

/* ── Decorative SVG orbit rings (matches screenshot aesthetic) ── */
const OrbitRings = () => (
  <svg
    viewBox="0 0 360 280"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ width: '100%', maxWidth: '360px', opacity: 0.65 }}
    aria-hidden="true"
  >
    {/* Outer ellipse */}
    <ellipse
      cx="180" cy="140"
      rx="168" ry="120"
      stroke="#E0901C"
      strokeWidth="1"
      strokeDasharray="4 6"
      transform="rotate(-20 180 140)"
    />
    {/* Inner ellipse */}
    <ellipse
      cx="180" cy="140"
      rx="108" ry="76"
      stroke="#B23A18"
      strokeWidth="0.8"
      strokeDasharray="3 8"
      transform="rotate(15 180 140)"
    />
    {/* Orbit dots */}
    <circle cx="318" cy="108" r="4" fill="#E0901C" />
    <circle cx="68"  cy="192" r="3" fill="#B23A18" />
    <circle cx="255" cy="226" r="2.5" fill="#F7EAD2" opacity="0.6" />
    {/* Cross-hair centre */}
    <line x1="176" y1="140" x2="184" y2="140" stroke="#E0901C" strokeWidth="1.2" />
    <line x1="180" y1="136" x2="180" y2="144" stroke="#E0901C" strokeWidth="1.2" />
  </svg>
);

/* ── Pillar tag ── */
const Pillar = ({ symbol, label, color }) => (
  <span
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px',
      fontFamily: 'var(--font-mono)',
      fontSize: '0.65rem',
      fontWeight: 700,
      letterSpacing: '0.12em',
      textTransform: 'uppercase',
      color: 'var(--text-muted)',
    }}
  >
    <span style={{ color }}>{symbol}</span>
    {label}
  </span>
);

const AboutSection = () => {
  const leftRef  = useScrollAnimation({ y: 32, duration: 0.85 });
  const rightRef = useScrollAnimation({ y: 32, duration: 0.85, delay: 0.15 });
  const statsRef = useScrollAnimation({ stagger: true, staggerAmount: 0.12, delay: 0.3 });

  return (
    <>
      {/* ── Folk divider ── */}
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

          {/* ── Section label ── */}
          <div style={{ marginBottom: '56px', textAlign: 'center' }}>
            <span className="eyebrow">Council Mission</span>
            <h2
              style={{
                fontFamily: 'var(--font-heading)',
                fontWeight: 800,
                fontSize: 'clamp(1.9rem, 4vw, 3rem)',
                letterSpacing: '0.03em',
                textTransform: 'uppercase',
                color: 'var(--text-primary)',
                marginTop: '12px',
                marginBottom: 0,
              }}
            >
              Who We Are
            </h2>
          </div>

          {/* ── Two-column layout ── */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1.05fr) minmax(0, 0.95fr)',
              gap: 'clamp(40px, 6vw, 80px)',
              alignItems: 'start',
            }}
            className="about-two-col"
          >
            {/* ════ LEFT — Mission text ════ */}
            <div ref={leftRef}>
              {/* Core statement card */}
              <div
                style={{
                  background: '#180B2B',
                  border: '2px solid rgba(224,144,28,0.55)',
                  borderRadius: '20px',
                  padding: 'clamp(24px, 4vw, 40px)',
                  position: 'relative',
                  marginBottom: '32px',
                }}
              >
                {/* Label tab */}
                <div
                  style={{
                    position: 'absolute',
                    top: '-12px',
                    left: '24px',
                    background: '#180B2B',
                    border: '1px solid rgba(178,58,24,0.5)',
                    borderRadius: '4px',
                    padding: '2px 10px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.6rem',
                    fontWeight: 700,
                    color: '#B23A18',
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                  }}
                >
                  ✦ CORE STATEMENT
                </div>

                <p
                  style={{
                    fontFamily: 'var(--font-primary)',
                    fontSize: 'clamp(1rem, 1.85vw, 1.2rem)',
                    color: 'var(--text-primary)',
                    lineHeight: 1.8,
                    fontWeight: 500,
                  }}
                >
                  {siteConfig.aboutText[0]}
                </p>

                {/* Bottom strip */}
                <div
                  style={{
                    marginTop: '24px',
                    paddingTop: '16px',
                    borderTop: '1px solid rgba(224,144,28,0.25)',
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '20px',
                  }}
                >
                  <Pillar symbol="◆" color="#B23A18" label="Hands-on First" />
                  <Pillar symbol="◈" color="#E0901C" label="Student Led" />
                  <Pillar symbol="◆" color="#F7EAD2" label="Open Source" />
                </div>
              </div>

              {/* Secondary paragraphs */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {siteConfig.aboutText.slice(1).map((para, i) => (
                  <div
                    key={i}
                    style={{
                      display: 'flex',
                      gap: '16px',
                      alignItems: 'flex-start',
                    }}
                  >
                    {/* Vertical accent line */}
                    <div
                      style={{
                        flexShrink: 0,
                        width: '3px',
                        alignSelf: 'stretch',
                        background: i === 0
                          ? 'linear-gradient(180deg, #E0901C 0%, rgba(224,144,28,0.15) 100%)'
                          : 'linear-gradient(180deg, #B23A18 0%, rgba(178,58,24,0.1) 100%)',
                        borderRadius: '2px',
                        minHeight: '48px',
                      }}
                    />
                    <p
                      style={{
                        fontFamily: 'var(--font-primary)',
                        fontSize: 'clamp(0.9rem, 1.5vw, 1rem)',
                        color: 'var(--text-secondary)',
                        lineHeight: 1.75,
                        margin: 0,
                      }}
                    >
                      {para}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* ════ RIGHT — Visual + Stats ════ */}
            <div ref={rightRef}>
              {/* Orbit art */}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '8px',
                  marginBottom: '32px',
                }}
              >
                {/* Word list overlay */}
                <div style={{ position: 'relative', width: '100%', display: 'flex', justifyContent: 'center' }}>
                  <OrbitRings />
                  {/* Centre labels */}
                  <div
                    style={{
                      position: 'absolute',
                      top: '50%',
                      right: '12%',
                      transform: 'translateY(-50%)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '10px',
                      textAlign: 'right',
                    }}
                  >
                    {['LEARN', 'COLLABORATE', 'CREATE', 'IMPACT'].map((word) => (
                      <span
                        key={word}
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.62rem',
                          fontWeight: 700,
                          letterSpacing: '0.22em',
                          color: 'rgba(247,234,210,0.55)',
                        }}
                      >
                        {word}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Horizontal tag strip */}
                <div
                  style={{
                    display: 'flex',
                    gap: '8px',
                    flexWrap: 'wrap',
                    justifyContent: 'center',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.6rem',
                    fontWeight: 700,
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: 'var(--text-muted)',
                  }}
                >
                  {['PEOPLE', 'IDEAS', 'TECHNOLOGY', 'IMPACT'].map((tag, i, arr) => (
                    <span key={tag} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      {tag}
                      {i < arr.length - 1 && (
                        <span style={{ color: '#E0901C', fontSize: '0.55rem' }}>×</span>
                      )}
                    </span>
                  ))}
                </div>
              </div>

              {/* Stats grid */}
              <div
                ref={statsRef}
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                  gap: '14px',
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
        </div>
      </section>

      {/* ── Responsive two-col collapse ── */}
      <style>{`
        @media (max-width: 768px) {
          .about-two-col {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </>
  );
};

export default AboutSection;


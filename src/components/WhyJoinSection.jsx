// src/components/WhyJoinSection.jsx
// Luxury Editorial Why Join — benefit cards with champagne gold & obsidian dark theme

import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { siteConfig } from '../data/siteConfig';
import { Zap, Users, Trophy, BookOpen, Code2, Network } from 'lucide-react';

const iconMap = { Zap, Users, Trophy, BookOpen, Code2, Network };

/* ── Palette (matches AboutSection & AboutPage exactly) ── */
const T = {
  bg:          '#0A0807',
  gold:        '#C9A96E',
  goldDim:     'rgba(201,169,110,0.55)',
  cream:       '#EDE5D0',
  body:        '#AFA090',
  label:       '#6A6055',
  rule:        'rgba(201,169,110,0.35)',
  ruleDim:     'rgba(201,169,110,0.15)',
  bgCard:      '#100E0C',
  bgCardHover: '#14110E',
};

const WhyJoinSection = () => {
  const headingRef = useScrollAnimation({ y: 24, duration: 0.7 });
  const gridRef = useScrollAnimation({ stagger: true, staggerAmount: 0.08, delay: 0.1 });

  return (
    <section
      id="why-join"
      style={{
        background: 'transparent',
        borderTop: `1px solid ${T.ruleDim}`,
        padding: 'clamp(64px, 8vw, 100px) clamp(24px, 5vw, 80px)',
        position: 'relative',
        overflow: 'hidden',
      }}
      aria-label="Why Join AI CoLegion"
    >
      {/* Narrative Thread Connector Line (Hero → Why Join) */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '1px',
          height: '48px',
          background: 'linear-gradient(180deg, rgba(201, 169, 110, 0.35) 0%, rgba(201, 169, 110, 0.08) 100%)',
          pointerEvents: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 2,
        }}
      >
        <div
          style={{
            width: '4px',
            height: '4px',
            borderRadius: '50%',
            background: T.gold,
            boxShadow: '0 0 8px rgba(201, 169, 110, 0.6)',
            animation: 'whyjoin-node-pulse 3s ease-in-out infinite',
          }}
        />
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Editorial Heading */}
        <div ref={headingRef} style={{ marginBottom: 'clamp(52px, 7vw, 84px)', textAlign: 'center' }}>
          {/* Eyebrow / Tag */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '14px',
              marginBottom: '18px',
            }}
          >
            <span style={{ flex: '0 0 40px', height: '1px', background: T.rule }} />
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.6rem',
                letterSpacing: '0.3em',
                color: T.gold,
                textTransform: 'uppercase',
              }}
            >
              ✦ REASONS TO JOIN ✦
            </span>
            <span style={{ flex: '0 0 40px', height: '1px', background: T.rule }} />
          </div>

          <h2
            style={{
              fontFamily: "'Playfair Display', Georgia, 'Times New Roman', serif",
              fontWeight: 600,
              fontSize: 'clamp(2rem, 4vw, 3.2rem)',
              letterSpacing: '-0.01em',
              color: T.cream,
              marginBottom: '14px',
              lineHeight: 1.2,
            }}
          >
            Why Join <span style={{ color: T.gold, fontStyle: 'italic', fontWeight: 400 }}>AI CoLegion?</span>
          </h2>
          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: 'clamp(0.875rem, 1.3vw, 1rem)',
              color: T.body,
              maxWidth: '520px',
              margin: '0 auto',
              lineHeight: 1.7,
            }}
          >
            We&apos;re not just a club. We&apos;re a launchpad for your intelligence and creativity.
          </p>
        </div>

        {/* Benefits Grid */}
        <div
          ref={gridRef}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(280px, 100%), 1fr))',
            gap: '24px',
          }}
        >
          {siteConfig.whyJoin.map((benefit, index) => {
            const Icon = iconMap[benefit.icon] || Zap;
            const isCorePillar = index === 0 || index === 4; // 01 Hands-On Learning & 05 Open Source Projects

            return (
              <div
                key={benefit.title}
                style={{
                  background: T.bgCard,
                  border: `1px solid ${isCorePillar ? 'rgba(201, 169, 110, 0.28)' : T.ruleDim}`,
                  borderRadius: '16px',
                  padding: '32px 28px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '20px',
                  transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                  cursor: 'default',
                  position: 'relative',
                  overflow: 'hidden',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.borderColor = 'rgba(201, 169, 110, 0.55)';
                  e.currentTarget.style.background = 'linear-gradient(145deg, rgba(22, 18, 14, 0.95), rgba(12, 10, 8, 0.98))';
                  e.currentTarget.style.boxShadow = '0 16px 36px rgba(0, 0, 0, 0.5), 0 0 24px rgba(201, 169, 110, 0.08)';

                  const iconBox = e.currentTarget.querySelector('.card-icon-box');
                  if (iconBox) {
                    iconBox.style.background = 'rgba(201, 169, 110, 0.16)';
                    iconBox.style.boxShadow = '0 0 14px rgba(201, 169, 110, 0.22)';
                  }

                  const numSpan = e.currentTarget.querySelector('.card-index-num');
                  if (numSpan) {
                    numSpan.style.color = '#C9A96E';
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.borderColor = isCorePillar ? 'rgba(201, 169, 110, 0.28)' : T.ruleDim;
                  e.currentTarget.style.background = T.bgCard;
                  e.currentTarget.style.boxShadow = 'none';

                  const iconBox = e.currentTarget.querySelector('.card-icon-box');
                  if (iconBox) {
                    iconBox.style.background = 'rgba(201, 169, 110, 0.08)';
                    iconBox.style.boxShadow = 'none';
                  }

                  const numSpan = e.currentTarget.querySelector('.card-index-num');
                  if (numSpan) {
                    numSpan.style.color = T.label;
                  }
                }}
              >
                {/* Header row: Icon Box + (Core Pillar Tag) + Index Number */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div
                    className="card-icon-box"
                    style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: '12px',
                      background: 'rgba(201, 169, 110, 0.08)',
                      border: `1px solid ${T.rule}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      transition: 'all 0.3s ease',
                    }}
                  >
                    <Icon size={20} color={T.gold} />
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    {isCorePillar && (
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.58rem',
                          letterSpacing: '0.18em',
                          color: T.gold,
                          border: `1px solid ${T.rule}`,
                          background: 'rgba(201, 169, 110, 0.08)',
                          padding: '2px 8px',
                          borderRadius: '999px',
                          textTransform: 'uppercase',
                          fontWeight: 600,
                        }}
                      >
                        ✦ CORE PILLAR
                      </span>
                    )}

                    <span
                      className="card-index-num"
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.625rem',
                        letterSpacing: '0.15em',
                        color: T.label,
                        transition: 'color 0.3s ease',
                      }}
                    >
                      0{index + 1}
                    </span>
                  </div>
                </div>

                <div>
                  <h3
                    style={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                      fontWeight: 600,
                      fontSize: '1.2rem',
                      letterSpacing: '-0.01em',
                      color: T.cream,
                      marginBottom: '10px',
                    }}
                  >
                    {benefit.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '0.875rem',
                      color: T.body,
                      lineHeight: 1.7,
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

      <style>{`
        @keyframes whyjoin-node-pulse {
          0%, 100% { transform: scale(1); opacity: 0.6; }
          50% { transform: scale(1.4); opacity: 1; }
        }
        @media (max-width: 768px) {
          #why-join {
            padding: 48px max(16px, env(safe-area-inset-left)) !important;
            width: 100% !important;
            max-width: 100vw !important;
            box-sizing: border-box !important;
            overflow-x: hidden !important;
          }
        }
        @media (max-width: 480px) {
          #why-join {
            padding: 36px 16px !important;
          }
        }
      `}</style>
    </section>
  );
};

export default WhyJoinSection;

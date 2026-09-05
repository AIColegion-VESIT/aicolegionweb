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
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Editorial Heading */}
        <div ref={headingRef} style={{ marginBottom: 'clamp(40px, 6vw, 64px)', textAlign: 'center' }}>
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
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '24px',
          }}
        >
          {siteConfig.whyJoin.map((benefit, index) => {
            const Icon = iconMap[benefit.icon] || Zap;
            return (
              <div
                key={benefit.title}
                style={{
                  background: T.bgCard,
                  border: `1px solid ${T.ruleDim}`,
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
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.borderColor = T.goldDim;
                  e.currentTarget.style.background = T.bgCardHover;
                  e.currentTarget.style.boxShadow = '0 16px 36px rgba(0, 0, 0, 0.4), 0 0 20px rgba(201, 169, 110, 0.08)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.borderColor = T.ruleDim;
                  e.currentTarget.style.background = T.bgCard;
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                {/* Header row: Icon Box + Index Number */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div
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
                    }}
                  >
                    <Icon size={20} color={T.gold} />
                  </div>

                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.625rem',
                      letterSpacing: '0.15em',
                      color: T.label,
                    }}
                  >
                    0{index + 1}
                  </span>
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
    </section>
  );
};

export default WhyJoinSection;

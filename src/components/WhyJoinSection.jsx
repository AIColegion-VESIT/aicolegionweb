// src/components/WhyJoinSection.jsx
// Clean & Sophisticated 3-Box Stats Section matching Playfair Display serif typography, refined compact sizing

import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Calendar, Zap, Users } from 'lucide-react';

/* ── Palette matching luxury editorial dark theme ── */
const T = {
  bg:          '#0A0807',
  gold:        '#C9A96E',
  goldBright:  '#D5B26A',
  goldDim:     'rgba(201,169,110,0.55)',
  cream:       '#EDE5D0',
  body:        '#AFA090',
  label:       '#6A6055',
  rule:        'rgba(201,169,110,0.35)',
  ruleDim:     'rgba(201,169,110,0.15)',
  bgCard:      'rgba(16, 14, 12, 0.75)',
};

const statsData = [
  {
    id: 'established',
    title: 'Established',
    value: '2023',
    icon: Calendar,
    tagline: 'Pioneering AI culture, student research, and technical innovation at VESIT.',
  },
  {
    id: 'events',
    title: 'No. of Events',
    value: '15+',
    icon: Zap,
    tagline: 'Hands-on hackathons, intensive workshops, and expert speaker sessions.',
  },
  {
    id: 'community',
    title: 'Our Community',
    value: '100+',
    icon: Users,
    tagline: 'Passionate student builders, researchers, and future artificial intelligence leaders.',
  },
];

const WhyJoinSection = () => {
  const headingRef = useScrollAnimation({ y: 18, duration: 0.65 });
  const gridRef = useScrollAnimation({ stagger: true, staggerAmount: 0.08, delay: 0.1 });

  return (
    <section
      id="numbers-story"
      style={{
        background: 'transparent',
        borderTop: `1px solid ${T.ruleDim}`,
        padding: 'clamp(48px, 6vw, 75px) clamp(20px, 4vw, 48px)',
        position: 'relative',
        overflow: 'hidden',
      }}
      aria-label="Numbers are just proof of a larger story"
    >
      <div style={{ maxWidth: '1240px', margin: '0 auto' }}>
        {/* Section Heading — Compact Playfair Serif */}
        <div ref={headingRef} style={{ marginBottom: 'clamp(28px, 4vw, 44px)', textAlign: 'left' }}>
          {/* Eyebrow Tag */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              marginBottom: '10px',
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-mono), monospace',
                fontSize: '0.64rem',
                letterSpacing: '0.22em',
                color: T.gold,
                textTransform: 'uppercase',
                fontWeight: 600,
                opacity: 0.9,
              }}
            >
              ✦ BY THE NUMBERS
            </span>
          </div>

          <h2
            style={{
              fontFamily: "'Playfair Display', Georgia, 'Times New Roman', serif",
              fontWeight: 400,
              fontSize: 'clamp(1.4rem, 2.8vw, 2.1rem)',
              lineHeight: 1.25,
              letterSpacing: '-0.012em',
              color: T.cream,
              margin: 0,
            }}
          >
            Numbers are just proof of a{' '}
            <em style={{ color: T.gold, fontStyle: 'italic', fontWeight: 400 }}>
              larger story
            </em>
          </h2>
        </div>

        {/* 3 Impact Boxes Grid */}
        <div
          ref={gridRef}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: 'clamp(16px, 2vw, 24px)',
          }}
        >
          {statsData.map((item) => {
            const IconComponent = item.icon;

            return (
              <div
                key={item.id}
                style={{
                  background: 'rgba(16, 14, 12, 0.75)',
                  backdropFilter: 'blur(12px)',
                  WebkitBackdropFilter: 'blur(12px)',
                  border: '1px solid rgba(201, 169, 110, 0.18)',
                  borderRadius: '16px',
                  padding: 'clamp(20px, 3vw, 28px) clamp(18px, 2.5vw, 24px)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '16px',
                  transition: 'all 0.3s ease',
                  position: 'relative',
                  overflow: 'hidden',
                  cursor: 'default',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.borderColor = 'rgba(201, 169, 110, 0.45)';
                  e.currentTarget.style.background = 'rgba(22, 18, 14, 0.88)';
                  e.currentTarget.style.boxShadow = '0 12px 32px rgba(0, 0, 0, 0.5), 0 0 18px rgba(201, 169, 110, 0.08)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.borderColor = 'rgba(201, 169, 110, 0.18)';
                  e.currentTarget.style.background = 'rgba(16, 14, 12, 0.75)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                {/* Header Row: Icon + Title Label */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div
                    style={{
                      width: '34px',
                      height: '34px',
                      borderRadius: '8px',
                      background: 'rgba(201, 169, 110, 0.08)',
                      border: '1px solid rgba(201, 169, 110, 0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <IconComponent size={15} color={T.gold} />
                  </div>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono), monospace',
                      fontSize: '0.68rem',
                      letterSpacing: '0.15em',
                      color: T.cream,
                      textTransform: 'uppercase',
                      fontWeight: 600,
                      opacity: 0.9,
                    }}
                  >
                    {item.title}
                  </span>
                </div>

                {/* Big Stat Value */}
                <div>
                  <div
                    style={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                      fontSize: 'clamp(2rem, 3.2vw, 2.7rem)',
                      fontWeight: 500,
                      color: T.gold,
                      fontStyle: 'italic',
                      lineHeight: 1.05,
                      letterSpacing: '-0.02em',
                      marginBottom: '8px',
                    }}
                  >
                    {item.value}
                  </div>

                  {/* Small Tagline */}
                  <p
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '0.84rem',
                      color: T.body,
                      lineHeight: 1.55,
                      margin: 0,
                      fontWeight: 400,
                    }}
                  >
                    {item.tagline}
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

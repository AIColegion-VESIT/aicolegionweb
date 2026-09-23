// src/components/FeaturePillarsSection.jsx
// Full-width wide rectangular feature cards stacked vertically one below each other — "What We Offer"

import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Zap, Users, Trophy, BookOpen } from 'lucide-react';

/* ── Palette matching luxury editorial dark theme ── */
const T = {
  gold:        '#C9A96E',
  goldBright:  '#D5B26A',
  cream:       '#EDE5D0',
  body:        '#AFA090',
  label:       '#6A6055',
  rule:        'rgba(201,169,110,0.35)',
  ruleDim:     'rgba(201,169,110,0.15)',
  bgCard:      'rgba(16, 14, 12, 0.75)',
};

const pillarsData = [
  {
    num: '01',
    title: 'Hands-On Learning',
    description: 'Skip the theory overload. Our workshops and projects are built around building real things — models, apps, and neural pipelines.',
    icon: Zap,
    tag: 'CORE PILLAR',
  },
  {
    num: '02',
    title: 'Strong Community',
    description: 'Join passionate members from the Artificial Intelligence and Data Science branch. Find collaborators, mentors, and friends who share your curiosity.',
    icon: Users,
    tag: 'NETWORKING',
  },
  {
    num: '03',
    title: 'Competitions & Prizes',
    description: 'Participate in our flagship hackathons with exciting prize pools and opportunities to get noticed by industry professionals.',
    icon: Trophy,
    tag: 'HACKATHONS',
  },
  {
    num: '04',
    title: 'Expert-Led Sessions',
    description: 'Learn from industry veterans, researchers, and alumni working at top AI companies and premier research labs.',
    icon: BookOpen,
    tag: 'MASTERCLASSES',
  },
];

const FeaturePillarsSection = () => {
  const headingRef = useScrollAnimation({ y: 20, duration: 0.65 });
  const listRef = useScrollAnimation({ stagger: true, staggerAmount: 0.08, delay: 0.1 });

  return (
    <section
      id="pillars"
      style={{
        background: 'transparent',
        borderTop: `1px solid ${T.ruleDim}`,
        padding: 'clamp(56px, 7vw, 90px) clamp(20px, 4vw, 48px)',
        position: 'relative',
        overflow: 'hidden',
      }}
      aria-label="What We Offer"
    >
      <div style={{ maxWidth: '1240px', margin: '0 auto' }}>
        {/* Section Heading — What We Offer */}
        <div ref={headingRef} style={{ marginBottom: 'clamp(28px, 4vw, 44px)', textAlign: 'left' }}>
          <h2
            style={{
              fontFamily: "'Playfair Display', Georgia, 'Times New Roman', serif",
              fontWeight: 400,
              fontSize: 'clamp(1.6rem, 3.2vw, 2.3rem)',
              lineHeight: 1.25,
              letterSpacing: '-0.012em',
              color: T.cream,
              margin: 0,
            }}
          >
            What We{' '}
            <em style={{ color: T.gold, fontStyle: 'italic', fontWeight: 400 }}>
              Offer
            </em>
          </h2>
        </div>

        {/* 4 Rectangular Boxes Stacked Vertically */}
        <div
          ref={listRef}
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            width: '100%',
          }}
        >
          {pillarsData.map((item) => {
            const IconComponent = item.icon;

            return (
              <div
                key={item.num}
                style={{
                  background: 'rgba(16, 14, 12, 0.75)',
                  backdropFilter: 'blur(12px)',
                  WebkitBackdropFilter: 'blur(12px)',
                  border: '1px solid rgba(201, 169, 110, 0.18)',
                  borderRadius: '16px',
                  padding: 'clamp(20px, 3vw, 28px) clamp(20px, 3.5vw, 36px)',
                  display: 'grid',
                  gridTemplateColumns: 'minmax(0, 320px) 1fr',
                  gap: 'clamp(16px, 3vw, 32px)',
                  alignItems: 'center',
                  transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                  position: 'relative',
                  overflow: 'hidden',
                  cursor: 'default',
                  width: '100%',
                }}
                className="pillar-rectangular-box"
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-3px)';
                  e.currentTarget.style.borderColor = 'rgba(201, 169, 110, 0.45)';
                  e.currentTarget.style.background = 'rgba(22, 18, 14, 0.88)';
                  e.currentTarget.style.boxShadow = '0 12px 32px rgba(0, 0, 0, 0.5), 0 0 20px rgba(201, 169, 110, 0.08)';

                  const numSpan = e.currentTarget.querySelector('.pillar-num');
                  if (numSpan) numSpan.style.color = T.gold;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.borderColor = 'rgba(201, 169, 110, 0.18)';
                  e.currentTarget.style.background = 'rgba(16, 14, 12, 0.75)';
                  e.currentTarget.style.boxShadow = 'none';

                  const numSpan = e.currentTarget.querySelector('.pillar-num');
                  if (numSpan) numSpan.style.color = T.label;
                }}
              >
                {/* Left Column: Number + Icon + Title */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <span
                    className="pillar-num"
                    style={{
                      fontFamily: 'var(--font-mono), monospace',
                      fontSize: '0.8rem',
                      letterSpacing: '0.15em',
                      color: T.label,
                      transition: 'color 0.3s ease',
                      fontWeight: 600,
                      flexShrink: 0,
                    }}
                  >
                    {item.num}
                  </span>

                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '8px',
                      background: 'rgba(201, 169, 110, 0.08)',
                      border: '1px solid rgba(201, 169, 110, 0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <IconComponent size={16} color={T.gold} />
                  </div>

                  <h3
                    style={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                      fontSize: 'clamp(1.1rem, 2vw, 1.35rem)',
                      fontWeight: 500,
                      color: T.cream,
                      margin: 0,
                      letterSpacing: '-0.01em',
                    }}
                  >
                    {item.title}
                  </h3>
                </div>

                {/* Right Column: Description Text */}
                <div>
                  <p
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: 'clamp(0.85rem, 1.1vw, 0.95rem)',
                      color: T.body,
                      lineHeight: 1.6,
                      margin: 0,
                      fontWeight: 400,
                    }}
                  >
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .pillar-rectangular-box {
            grid-template-columns: 1fr !important;
            gap: 12px !important;
          }
        }
      `}</style>
    </section>
  );
};

export default FeaturePillarsSection;

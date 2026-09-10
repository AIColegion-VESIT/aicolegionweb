// src/components/AboutSection.jsx
// About Section — luxury editorial design: near-black bg, warm gold, cream serif typography

import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { siteConfig } from '../data/siteConfig';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';


/* ─── Design tokens matching luxury editorial theme ─── */
const T = {
  bg: '#0A0807',
  gold: '#C9A96E',
  goldDim: 'rgba(201,169,110,0.55)',
  cream: '#EDE5D0',
  body: '#AFA090',
  label: '#6A6055',
  rule: 'rgba(201,169,110,0.35)',
};

const AboutSection = () => {
  const leftRef = useScrollAnimation({ y: 28, duration: 0.9 });

  return (
    <section
      id="about"
      className="about-hero-section"
      style={{
        background: 'transparent',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 'clamp(60px, 8vw, 90px) 0 clamp(48px, 6vw, 80px)',
        position: 'relative',
        overflow: 'hidden',
      }}
      aria-label="About AI CoLegion"
    >
      {/* Main Content */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'center',
          maxWidth: '1200px',
          width: '100%',
          padding: '0 clamp(16px, 3.5vw, 40px)',
          margin: '0 auto',
        }}
        className="about-content-container"
      >
        {/* Content - Typography & CTA */}
        <div
          ref={leftRef}
          style={{
            display: 'flex',
            gap: 'clamp(18px, 3vw, 32px)',
            alignItems: 'flex-start',
            position: 'relative',
          }}
          style={{ display: 'flex', gap: 'clamp(18px, 3vw, 32px)', alignItems: 'flex-start', maxWidth: '780px' }}
        >
          {/* Subtle dark radial backdrop behind left text area for crisp contrast over animated lines */}
          <div
            style={{
              position: 'absolute',
              inset: '-20px -30px',
              background: 'radial-gradient(ellipse at 20% 50%, rgba(10, 8, 7, 0.72) 0%, rgba(10, 8, 7, 0.4) 55%, transparent 85%)',
              pointerEvents: 'none',
              zIndex: 0,
            }}
          />

          {/* Accent vertical gold bar */}
          <div
            style={{
              flexShrink: 0,
              width: '2px',
              height: 'clamp(195px, 24vw, 255px)',
              background: `linear-gradient(180deg, ${T.gold} 0%, transparent 100%)`,
              opacity: 0.85,
              marginTop: '10px',
              position: 'relative',
              zIndex: 1,
            }}
          />

          <div style={{ position: 'relative', zIndex: 1 }}>
            {/* ── Eyebrow label above headline ── */}
              marginTop: '4px',
            }}
          />

          <div>
            {/* ── Eyebrow Tag ── */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '14px',
                marginBottom: '16px',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 'clamp(0.6rem, 0.9vw, 0.7rem)',
                  letterSpacing: '0.28em',
                  color: T.gold,
                  textTransform: 'uppercase',
                  fontWeight: 600,
                  opacity: 0.9,
                }}
              >
                ✦ OFFICIAL AI COUNCIL OF VESIT ✦
              </span>
            </div>

            {/* ── Main Serif Heading (Larger & impactful) ── */}
                  fontSize: 'clamp(0.85rem, 1.1vw, 0.95rem)',
                  letterSpacing: '0.3em',
                  color: T.gold,
                  textTransform: 'uppercase',
                  fontWeight: 600,
                }}
              >
                ABOUT US
              </span>
            </div>

            {/* ── Main Serif Heading ── */}
            <h2
              style={{
                fontFamily: "'Playfair Display', Georgia, 'Times New Roman', serif",
                fontWeight: 400,
                fontSize: 'clamp(2.8rem, 5vw, 4.5rem)',
                lineHeight: 1.08,
                letterSpacing: '-0.015em',
                marginBottom: 'clamp(18px, 2.5vw, 28px)',
                textTransform: 'none',
              }}
            >
              <span style={{ color: T.cream, display: 'block' }}>
                Curiosity
              </span>
              <em
                style={{
                  color: T.gold,
                  fontStyle: 'italic',
                  display: 'block',
                  fontWeight: 400,
                }}
              >
                Builds What&apos;s Next.
              </em>
            </h2>

            {/* ── Body Text ── */}
            <p
              style={{
                fontFamily: 'var(--font-primary)',
                fontSize: 'clamp(0.94rem, 1.3vw, 1.06rem)',
                color: T.body,
                lineHeight: 1.8,
                maxWidth: '640px',
                marginBottom: 'clamp(24px, 3.5vw, 34px)',
                fontWeight: 400,
              }}
            >
              {siteConfig.aboutText[0]}
            </p>

            {/* ── CTA: circle arrow + "OUR JOURNEY" ── */}
            <Link
              to="/events"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '18px',
                textDecoration: 'none',
              }}
            >
              <span
                style={{
                  width: '46px',
                  height: '46px',
                  borderRadius: '50%',
                  border: `1px solid ${T.gold}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: T.gold,
                  flexShrink: 0,
                  transition: 'all 0.25s ease',
                  background: 'rgba(201,169,110,0.04)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(201,169,110,0.18)';
                  e.currentTarget.style.transform = 'scale(1.06)';
                  e.currentTarget.style.boxShadow = '0 0 20px rgba(201,169,110,0.25)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(201,169,110,0.04)';
                  e.currentTarget.style.transform = 'scale(1)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <ArrowRight size={17} />
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  letterSpacing: '0.24em',
                  color: T.cream,
                  opacity: 0.8,
                  textTransform: 'uppercase',
                  fontWeight: 600,
                  transition: 'opacity 0.2s ease, color 0.2s ease',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.color = T.gold; e.currentTarget.style.opacity = '1'; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = T.cream; e.currentTarget.style.opacity = '0.8'; }}
              >
                Our Journey
              </span>
            </Link>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .about-grid-container {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
          }
          .about-image-wrapper {
            transform: none !important;
            justify-content: center !important;
          }
        }
        @media (max-width: 768px) {
          .about-hero-section {
            padding-top: 110px !important;
            padding-bottom: 48px !important;
            min-height: auto !important;
          }
        }
      `}</style>
    </section>
  );
};

export default AboutSection;





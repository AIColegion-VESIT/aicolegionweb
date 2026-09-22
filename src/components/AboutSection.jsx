// src/components/AboutSection.jsx
// About Section — luxury editorial design with Generative Branching Tree Canvas on the right side

import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { siteConfig } from '../data/siteConfig';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import GenerativeTreeCanvas from './GenerativeTreeCanvas';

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
  const rightRef = useScrollAnimation({ y: 28, duration: 0.9, delay: 0.15 });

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
        padding: 'clamp(80px, 10vw, 120px) 0 clamp(48px, 6vw, 80px)',
        position: 'relative',
        overflow: 'hidden',
      }}
      aria-label="About AI CoLegion"
    >
      {/* Main Content Container */}
      <div
        style={{
          flex: 1,
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.1fr) minmax(0, 0.9fr)',
          gap: 'clamp(32px, 5vw, 64px)',
          alignItems: 'center',
          maxWidth: '1240px',
          width: '100%',
          padding: '0 clamp(20px, 4vw, 48px)',
          margin: '0 auto',
        }}
        className="about-grid-container"
      >
        {/* Left Content - Typography & CTA */}
        <div
          ref={leftRef}
          style={{
            display: 'flex',
            gap: 'clamp(16px, 2.5vw, 28px)',
            alignItems: 'flex-start',
            maxWidth: '780px',
            position: 'relative',
            width: '100%',
          }}
        >
          {/* Subtle dark radial backdrop */}
          <div
            style={{
              position: 'absolute',
              inset: '-20px -30px',
              background: 'radial-gradient(ellipse at 20% 50%, rgba(10, 8, 7, 0.85) 0%, rgba(10, 8, 7, 0.5) 55%, transparent 85%)',
              pointerEvents: 'none',
              zIndex: 0,
            }}
          />

          {/* Accent vertical gold bar */}
          <div
            style={{
              flexShrink: 0,
              width: '2px',
              height: 'clamp(200px, 24vw, 270px)',
              background: `linear-gradient(180deg, ${T.gold} 0%, transparent 100%)`,
              opacity: 0.85,
              marginTop: '10px',
              position: 'relative',
              zIndex: 1,
            }}
          />

          <div style={{ position: 'relative', zIndex: 1, flex: 1 }}>
            {/* ── Eyebrow Tag ── */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '16px',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 'clamp(0.65rem, 0.9vw, 0.75rem)',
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

            {/* ── Main Serif Heading ── */}
            <h2
              style={{
                fontFamily: "'Playfair Display', Georgia, 'Times New Roman', serif",
                fontWeight: 400,
                fontSize: 'clamp(2.5rem, 4.5vw, 4.2rem)',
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
                fontSize: 'clamp(0.92rem, 1.2vw, 1.05rem)',
                color: T.body,
                lineHeight: 1.8,
                maxWidth: '560px',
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

        {/* Right Side - Generative Branching Tree Canvas */}
        <div
          ref={rightRef}
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          className="about-tree-wrapper"
        >
          <GenerativeTreeCanvas
            style={{
              aspectRatio: '4 / 3',
              width: '100%',
              maxWidth: '520px',
              height: 'auto',
              minHeight: '400px',
            }}
          />
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .about-grid-container {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
          .about-tree-wrapper {
            justify-content: center !important;
          }
        }
        @media (max-width: 768px) {
          .about-hero-section {
            padding-top: 100px !important;
            padding-bottom: 48px !important;
            min-height: auto !important;
          }
          .about-content-container {
            padding: 0 16px !important;
          }
        }
        @media (max-width: 480px) {
          .about-hero-section {
            padding-top: 90px !important;
            padding-bottom: 36px !important;
          }
        }
      `}</style>
    </section>
  );
};

export default AboutSection;

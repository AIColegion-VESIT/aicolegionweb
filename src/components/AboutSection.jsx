// src/components/AboutSection.jsx
// About Section — 100% viewport height hero section with official logo image on the right side

import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import logoImg from '../landing/logo.png';

/* ─── Design tokens matching luxury editorial theme ─── */
const T = {
  gold: '#C9A96E',
  goldBright: '#D5B26A',
  cream: '#EDE5D0',
  body: '#AFA090',
  label: '#6A6055',
  rule: 'rgba(201,169,110,0.35)',
};

const AboutSection = () => {
  const leftRef = useScrollAnimation({ y: 24, duration: 0.8 });
  const rightRef = useScrollAnimation({ y: 24, duration: 0.8, delay: 0.15 });

  return (
    <section
      id="about"
      className="about-hero-section"
      style={{
        background: 'transparent',
        minHeight: '100vh',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 'clamp(80px, 10vh, 120px) 0 40px',
        position: 'relative',
        overflow: 'hidden',
      }}
      aria-label="What is AI CoLegion?"
    >
      {/* Background Ambient Radial Glow */}
      <div
        style={{
          position: 'absolute',
          top: '30%',
          right: '10%',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(201, 169, 110, 0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* Main Content Container — 2 Column Layout (Left Text, Right Logo) */}
      <div
        style={{
          width: '100%',
          maxWidth: '1240px',
          padding: '0 clamp(16px, 4vw, 48px)',
          margin: '0 auto',
          position: 'relative',
          zIndex: 1,
          background: 'transparent',
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.15fr) minmax(0, 0.85fr)',
          gap: 'clamp(32px, 5vw, 64px)',
          alignItems: 'center',
        }}
        className="about-grid-wrapper"
      >
        {/* Left Editorial Block with Accent Vertical Line */}
        <div
          ref={leftRef}
          style={{
            display: 'flex',
            gap: 'clamp(16px, 2.2vw, 28px)',
            alignItems: 'stretch',
            position: 'relative',
            width: '100%',
            background: 'transparent',
          }}
        >
          {/* Accent vertical gold glowing bar */}
          <div
            style={{
              flexShrink: 0,
              width: '2.5px',
              background: `linear-gradient(180deg, ${T.gold} 0%, ${T.goldBright} 60%, rgba(201,169,110,0.15) 100%)`,
              boxShadow: '0 0 14px rgba(201, 169, 110, 0.45)',
              borderRadius: '2px',
              marginTop: '5px',
              marginBottom: '5px',
              position: 'relative',
              zIndex: 1,
            }}
          />

          {/* Typography Content Group */}
          <div style={{ position: 'relative', zIndex: 1, flex: 1, background: 'transparent' }}>
            {/* ── Eyebrow Subtitle ── */}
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
                  fontFamily: 'var(--font-mono), monospace',
                  fontSize: 'clamp(0.7rem, 0.95vw, 0.8rem)',
                  letterSpacing: '0.26em',
                  color: T.gold,
                  textTransform: 'uppercase',
                  fontWeight: 600,
                  opacity: 0.95,
                }}
              >
                A COMMUNITY. A CULTURE. A LAUNCHPAD. +
              </span>
            </div>

            {/* ── Main Display Headline ── */}
            <h2
              style={{
                fontFamily: "'Playfair Display', Georgia, 'Times New Roman', serif",
                fontWeight: 400,
                fontSize: 'clamp(2.7rem, 5.2vw, 4.4rem)',
                lineHeight: 1.08,
                letterSpacing: '-0.015em',
                marginBottom: 'clamp(20px, 2.8vw, 28px)',
                textTransform: 'none',
              }}
            >
              <span style={{ color: T.cream, display: 'block' }}>
                What is
              </span>
              <em
                style={{
                  color: T.gold,
                  fontStyle: 'italic',
                  display: 'block',
                  fontWeight: 400,
                }}
              >
                AI CoLegion?
              </em>
            </h2>

            {/* ── Main Paragraph Text ── */}
            <p
              style={{
                fontFamily: 'var(--font-primary), Inter, sans-serif',
                fontSize: 'clamp(0.96rem, 1.2vw, 1.08rem)',
                color: T.body,
                lineHeight: 1.75,
                maxWidth: '680px',
                marginBottom: 'clamp(28px, 3.5vw, 36px)',
                fontWeight: 400,
                letterSpacing: '0.01em',
              }}
            >
              AI CoLegion is the official Artificial Intelligence council of VESIT. We bridge the gap between academic learning and real-world application by creating opportunities for students to explore AI, work on meaningful projects, learn from industry experts and be part of a like-minded community.
            </p>

            {/* ── CTA Buttons ── */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '18px',
              }}
            >
              <Link
                to="/events"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '11px',
                  padding: '12px 28px',
                  borderRadius: '999px',
                  background: 'linear-gradient(135deg, #C9A96E 0%, #A58447 100%)',
                  color: '#0A0807',
                  fontFamily: 'var(--font-mono), monospace',
                  fontSize: '0.76rem',
                  fontWeight: 700,
                  letterSpacing: '0.17em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                  boxShadow: '0 4px 20px rgba(201, 169, 110, 0.24)',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 8px 26px rgba(201, 169, 110, 0.38)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 20px rgba(201, 169, 110, 0.24)';
                }}
              >
                <span>EXPLORE EVENTS</span>
                <ArrowRight size={15} />
              </Link>

              <Link
                to="/council"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '9px',
                  padding: '12px 24px',
                  borderRadius: '999px',
                  background: 'rgba(201, 169, 110, 0.06)',
                  border: '1px solid rgba(201, 169, 110, 0.3)',
                  color: T.cream,
                  fontFamily: 'var(--font-mono), monospace',
                  fontSize: '0.76rem',
                  fontWeight: 600,
                  letterSpacing: '0.17em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(201, 169, 110, 0.15)';
                  e.currentTarget.style.borderColor = T.gold;
                  e.currentTarget.style.color = T.gold;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(201, 169, 110, 0.06)';
                  e.currentTarget.style.borderColor = 'rgba(201, 169, 110, 0.3)';
                  e.currentTarget.style.color = T.cream;
                }}
              >
                MEET THE COUNCIL
              </Link>
            </div>
          </div>
        </div>

        {/* Right Column — Official Brand Logo */}
        <div
          ref={rightRef}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            width: '100%',
          }}
          className="about-logo-wrapper"
        >
          <div
            style={{
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '24px',
            }}
          >
            {/* Soft ambient backglow behind logo */}
            <div
              style={{
                position: 'absolute',
                width: '70%',
                height: '70%',
                background: 'radial-gradient(circle, rgba(201, 169, 110, 0.2) 0%, transparent 70%)',
                filter: 'blur(30px)',
                pointerEvents: 'none',
              }}
            />

            <img
              src={logoImg}
              alt="AI CoLegion Logo"
              style={{
                maxWidth: 'clamp(180px, 20vw, 270px)',
                width: '100%',
                height: 'auto',
                objectFit: 'contain',
                position: 'relative',
                zIndex: 1,
                filter: 'drop-shadow(0 10px 30px rgba(0, 0, 0, 0.7)) drop-shadow(0 0 25px rgba(201, 169, 110, 0.2))',
                transition: 'transform 0.5s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.04) rotate(1deg)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1) rotate(0deg)';
              }}
            />
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .about-grid-wrapper {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
          .about-logo-wrapper {
            justify-content: center !important;
          }
        }
      `}</style>
    </section>
  );
};

export default AboutSection;

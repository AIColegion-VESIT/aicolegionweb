// src/components/AboutSection.jsx
// About Section — luxury editorial design: near-black bg, warm gold, cream serif typography

import React, { useState, useRef, useCallback } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { siteConfig } from '../data/siteConfig';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

/* ─── Design tokens matching luxury editorial theme ─── */
const T = {
  bg:      '#0A0807',
  gold:    '#C9A96E',
  goldDim: 'rgba(201,169,110,0.55)',
  cream:   '#EDE5D0',
  body:    '#AFA090',
  label:   '#6A6055',
  rule:    'rgba(201,169,110,0.35)',
};

/* ─── Interactive Dynamic Orbit Visual ─── */
const DynamicOrbit = () => {
  const containerRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [activeWord, setActiveWord] = useState(null);

  const handleMouseMove = useCallback((e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: x * 14, y: -y * 14 });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setTilt({ x: 0, y: 0 });
  }, []);

  const words = [
    { label: 'LEARN', desc: 'Deep AI & Machine Learning Foundations' },
    { label: 'COLLABORATE', desc: 'Interdisciplinary Student Research' },
    { label: 'CREATE', desc: 'Autonomous Agents & Neural Architectures' },
    { label: 'IMPACT', desc: 'Real-World Open-Source Solutions' },
  ];

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '560px',
        margin: '0 auto',
        perspective: '1000px',
        cursor: 'crosshair',
      }}
    >
      <div
        style={{
          position: 'relative',
          width: '100%',
          transform: `perspective(1000px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
          transition: 'transform 0.18s cubic-bezier(0.16, 1, 0.3, 1)',
          transformStyle: 'preserve-3d',
        }}
      >
        <svg
          viewBox="0 0 540 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ width: '100%', height: 'auto', display: 'block', overflow: 'visible' }}
          aria-hidden="true"
        >
          <defs>
            {/* Soft gold glow filter */}
            <filter id="gold-bloom" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur" />
              <feGaussianBlur in="SourceGraphic" stdDeviation="1.5" result="sharp" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="sharp" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Core radial gradient */}
            <radialGradient id="core-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFF2D6" stopOpacity="0.95" />
              <stop offset="25%" stopColor="#C9A96E" stopOpacity="0.75" />
              <stop offset="60%" stopColor="#B38A4B" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#C9A96E" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="corona-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#C9A96E" stopOpacity="0.25" />
              <stop offset="65%" stopColor="#C9A96E" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#0A0807" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* ── Ambient Corona Background Glow ── */}
          <circle cx="260" cy="200" r="150" fill="url(#corona-glow)" pointerEvents="none" />

          {/* ── Outer Dynamic Orbit (Rotating CW) ── */}
          <g style={{ transformOrigin: '260px 200px', animation: 'about-orbit-cw 42s linear infinite' }}>
            <ellipse
              cx="260"
              cy="200"
              rx="235"
              ry="142"
              stroke={T.gold}
              strokeWidth="0.9"
              strokeDasharray="8 5"
              opacity="0.65"
            />
            {/* Primary outer satellite */}
            <circle cx="495" cy="200" r="6" fill={T.gold} filter="url(#gold-bloom)" />
            <circle cx="495" cy="200" r="2.5" fill="#FFF8E8" />
            {/* Secondary trail node */}
            <circle cx="25" cy="200" r="3.5" fill={T.gold} opacity="0.65" />
          </g>

          {/* ── Middle Dynamic Orbit (Tilted -24deg, Rotating CCW) ── */}
          <g style={{ transformOrigin: '260px 200px', transform: 'rotate(-24deg)' }}>
            <g style={{ transformOrigin: '260px 200px', animation: 'about-orbit-ccw 28s linear infinite' }}>
              <ellipse
                cx="260"
                cy="200"
                rx="185"
                ry="118"
                stroke={T.gold}
                strokeWidth="1.1"
                opacity="0.78"
              />
              {/* Tilted orbit satellites */}
              <circle cx="75" cy="200" r="5" fill={T.gold} filter="url(#gold-bloom)" />
              <circle cx="75" cy="200" r="2" fill="#FFFFFF" />
              <circle cx="410" cy="235" r="3" fill={T.gold} opacity="0.85" />
            </g>
          </g>

          {/* ── Inner Dynamic Orbit (Tilted 32deg, Rotating CW) ── */}
          <g style={{ transformOrigin: '260px 200px', transform: 'rotate(32deg)' }}>
            <g style={{ transformOrigin: '260px 200px', animation: 'about-orbit-cw 18s linear infinite' }}>
              <ellipse
                cx="260"
                cy="200"
                rx="132"
                ry="78"
                stroke={T.gold}
                strokeWidth="0.85"
                strokeDasharray="4 4"
                opacity="0.55"
              />
              <circle cx="392" cy="200" r="4" fill={T.gold} filter="url(#gold-bloom)" />
            </g>
          </g>

          {/* ── Central Luminous Pulsing AI Core ── */}
          <g style={{ transformOrigin: '260px 200px' }}>
            <circle
              cx="260"
              cy="200"
              r="28"
              fill="url(#core-glow)"
              style={{ animation: 'about-core-pulse 3.6s ease-in-out infinite' }}
            />
            <circle
              cx="260"
              cy="200"
              r="10"
              stroke={T.gold}
              strokeWidth="0.8"
              opacity="0.6"
              style={{ animation: 'about-core-pulse 2.4s ease-in-out infinite reverse' }}
            />
            <circle cx="260" cy="200" r="5" fill={T.gold} filter="url(#gold-bloom)" />
            <circle cx="260" cy="200" r="2" fill="#FFFFFF" />
          </g>
        </svg>

        {/* ── Floating Interactive Word Badges (Right side) ── */}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            right: '4%',
            transform: 'translateY(-50%)',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            textAlign: 'right',
            zIndex: 10,
          }}
        >
          {words.map((item, idx) => {
            const isHovered = activeWord === item.label;
            return (
              <div
                key={item.label}
                onMouseEnter={() => setActiveWord(item.label)}
                onMouseLeave={() => setActiveWord(null)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'flex-end',
                  gap: '10px',
                  cursor: 'pointer',
                  transition: 'transform 0.25s ease',
                  transform: isHovered ? 'translateX(-6px)' : 'translateX(0)',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.66rem',
                    letterSpacing: '0.28em',
                    color: isHovered ? T.gold : T.cream,
                    opacity: isHovered ? 1 : 0.5,
                    textTransform: 'uppercase',
                    transition: 'all 0.25s ease',
                    textShadow: isHovered ? '0 0 12px rgba(201,169,110,0.6)' : 'none',
                    fontWeight: isHovered ? 700 : 500,
                  }}
                >
                  {item.label}
                </span>

                <span
                  style={{
                    width: isHovered ? '8px' : '4px',
                    height: isHovered ? '8px' : '4px',
                    borderRadius: '50%',
                    background: isHovered ? T.gold : T.rule,
                    boxShadow: isHovered ? '0 0 10px #C9A96E' : 'none',
                    transition: 'all 0.25s ease',
                    flexShrink: 0,
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const AboutSection = () => {
  const leftRef  = useScrollAnimation({ y: 28, duration: 0.9 });
  const rightRef = useScrollAnimation({ y: 28, duration: 0.9, delay: 0.18 });

  return (
    <section
      id="about"
      style={{
        background: 'transparent',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: 'clamp(60px, 8vw, 90px) 0 clamp(48px, 6vw, 80px)',
        position: 'relative',
        overflow: 'hidden',
      }}
      aria-label="About AI CoLegion"
    >
      {/* Main Content: two-column */}
      <div
        style={{
          flex: 1,
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.15fr) minmax(0, 0.85fr)',
          gap: 'clamp(40px, 6vw, 80px)',
          padding: '0 clamp(24px, 5vw, 80px)',
          alignItems: 'center',
        }}
        className="about-two-col"
      >
        {/* ════ LEFT — Enhanced Typography & Content ════ */}
        <div
          ref={leftRef}
          style={{
            display: 'flex',
            gap: 'clamp(18px, 3vw, 32px)',
            alignItems: 'flex-start',
            position: 'relative',
          }}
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
              height: 'clamp(190px, 24vw, 260px)',
              background: `linear-gradient(180deg, ${T.gold} 0%, transparent 100%)`,
              opacity: 0.85,
              marginTop: '10px',
              position: 'relative',
              zIndex: 1,
            }}
          />

          <div style={{ position: 'relative', zIndex: 1 }}>
            {/* ── Eyebrow label above headline ── */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '14px',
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
            <h2
              style={{
                fontFamily: "'Playfair Display', Georgia, 'Times New Roman', serif",
                fontWeight: 400,
                fontSize: 'clamp(3.4rem, 6.2vw, 5.6rem)',
                lineHeight: 1.08,
                letterSpacing: '-0.015em',
                marginBottom: 'clamp(20px, 3vw, 32px)',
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

            {/* ── Body Text (Increased readability & size) ── */}
            <p
              style={{
                fontFamily: 'var(--font-primary)',
                fontSize: 'clamp(1rem, 1.45vw, 1.15rem)',
                color: T.body,
                lineHeight: 1.85,
                maxWidth: '540px',
                marginBottom: 'clamp(28px, 4vw, 38px)',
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
                  width: '50px',
                  height: '50px',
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
                <ArrowRight size={18} />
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

        {/* ════ RIGHT — Dynamic Interactive Orbit System ════ */}
        <div ref={rightRef} style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
          <DynamicOrbit />
        </div>
      </div>

      {/* CSS Animations for Orbit and Core */}
      <style>{`
        @keyframes about-orbit-cw {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes about-orbit-ccw {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes about-core-pulse {
          0%, 100% { transform: scale(1); opacity: 0.75; }
          50% { transform: scale(1.22); opacity: 1; }
        }
        @media (max-width: 768px) {
          .about-two-col {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default AboutSection;

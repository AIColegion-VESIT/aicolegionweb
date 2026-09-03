// src/components/HeroSection.jsx
// Circuit Folk Hero — central dark-violet folk panel with circuit mandala mark,
// symmetrical folk-tile mosaics, and kinetic typography with GSAP.

import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { gsap, ScrollTrigger } from '../utils/gsapConfig';
import MagneticButton from './MagneticButton';
import { ArrowRight, ChevronDown } from 'lucide-react';

// ── Decorative corner glyph
const CornerGlyph = () => (
  <span
    aria-hidden="true"
    style={{
      fontFamily: 'sans-serif',
      fontSize: '1.25rem',
      color: '#E0901C',
      fontWeight: 700,
      userSelect: 'none',
      lineHeight: 1,
    }}
  >
    ✤
  </span>
);

// ── Terracotta section-style divider dot
const FolkDot = ({ color = '#B23A18' }) => (
  <span aria-hidden="true" style={{ color, fontSize: '0.625rem', lineHeight: 1 }}>●</span>
);

// ── Circuit Mandala SVG (left tile)
const CircuitMandala = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
    <circle cx="20" cy="20" r="16" stroke="#E0901C" strokeWidth="1.5" strokeDasharray="3 3" />
    <circle cx="20" cy="20" r="8" fill="#B23A18" />
    <path d="M20 4v8M20 28v8M4 20h8M28 20h8M8.5 8.5l6 6M25.5 25.5l6 6M8.5 31.5l6-6M25.5 14.5l6-6"
      stroke="#F7EAD2" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

// ── Data Lotus SVG (right tile)
const DataLotus = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
    <path
      d="M20 6 C20 16 12 22 8 26 C16 26 20 34 20 34 C20 34 24 26 32 26 C28 22 20 16 20 6 Z"
      fill="#E0901C" stroke="#F7EAD2" strokeWidth="1" />
    <circle cx="20" cy="20" r="2.5" fill="#1F0D38" />
    <circle cx="12" cy="18" r="1.5" fill="#F7EAD2" />
    <circle cx="28" cy="18" r="1.5" fill="#F7EAD2" />
  </svg>
);

// ── Self-tracing circuit mark (background decoration)
const CircuitMark = ({ pathRef }) => (
  <svg
    viewBox="0 0 500 500"
    fill="none"
    style={{
      position: 'absolute',
      right: '4%',
      top: '50%',
      transform: 'translateY(-50%)',
      width: 'min(420px, 55vw)',
      height: 'min(420px, 55vw)',
      pointerEvents: 'none',
      zIndex: 0,
      opacity: 0.15,
    }}
    aria-hidden="true"
  >
    <circle cx="250" cy="250" r="180" stroke="#E0901C" strokeWidth="1.5" strokeDasharray="8 8" />
    <circle cx="250" cy="250" r="120" stroke="#3D1B68" strokeWidth="1.5" />
    <circle cx="250" cy="250" r="60" stroke="#E0901C" strokeWidth="2" fill="#1F0D38" />
    <path
      ref={pathRef}
      d="M250 70 V190 M250 310 V430 M70 250 H190 M310 250 H430 M122 122 L207 207 M293 293 L378 378 M378 122 L293 207 M207 293 L122 378 M250 190 A60 60 0 0 1 310 250 M310 250 A60 60 0 0 1 250 310 M250 310 A60 60 0 0 1 190 250 M190 250 A60 60 0 0 1 250 190"
      stroke="#E0901C"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="250" cy="70" r="6" fill="#B23A18" />
    <circle cx="250" cy="430" r="6" fill="#B23A18" />
    <circle cx="70" cy="250" r="6" fill="#B23A18" />
    <circle cx="430" cy="250" r="6" fill="#B23A18" />
    <circle cx="122" cy="122" r="5" fill="#E0901C" />
    <circle cx="378" cy="378" r="5" fill="#E0901C" />
    <circle cx="378" cy="122" r="5" fill="#E0901C" />
    <circle cx="122" cy="378" r="5" fill="#E0901C" />
    <circle cx="250" cy="250" r="8" fill="#F3A83B" />
  </svg>
);

const HeroSection = () => {
  const heroRef = useRef(null);
  const circuitPathRef = useRef(null);
  const contentRef = useRef(null);

  // On-load reveal + circuit scroll-trace animation
  useEffect(() => {
    const el = heroRef.current;
    const path = circuitPathRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      // Reveal hero content
      gsap.fromTo('.hero-folk-content',
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.3, stagger: 0.1 }
      );

      // Circuit path self-tracing
      if (path) {
        const pathLength = path.getTotalLength ? path.getTotalLength() : 1200;
        gsap.set(path, { strokeDasharray: pathLength, strokeDashoffset: pathLength });
        ScrollTrigger.create({
          trigger: el,
          start: 'top top',
          end: 'bottom+=20% top',
          scrub: 1,
          onUpdate: (self) => {
            gsap.to(path, {
              strokeDashoffset: pathLength * (1 - self.progress),
              ease: 'none',
              overwrite: 'auto',
            });
          },
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const scrollToNext = () => {
    const el = document.getElementById('about') || document.getElementById('events');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={heroRef}
      id="hero"
      aria-label="Hero"
      style={{
        width: '100%',
        padding: '48px 0 64px',
        background: 'var(--bg-primary)',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      <CircuitMark pathRef={circuitPathRef} />

      <div className="container-site" ref={contentRef}>
        {/* ── Main Folk Panel ── */}
        <div
          className="folk-panel hero-folk-content"
          style={{ padding: 'clamp(24px, 5vw, 56px)', marginBottom: '32px', position: 'relative' }}
        >
          {/* Corner Glyphs */}
          <div style={{ position: 'absolute', top: '12px', left: '16px' }}><CornerGlyph /></div>
          <div style={{ position: 'absolute', top: '12px', right: '16px' }}><CornerGlyph /></div>
          <div style={{ position: 'absolute', bottom: '12px', left: '16px' }}><CornerGlyph /></div>
          <div style={{ position: 'absolute', bottom: '12px', right: '16px' }}><CornerGlyph /></div>

          {/* Council Badge */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: '#0E071A',
                color: 'var(--text-primary)',
                fontFamily: 'var(--font-heading)',
                fontWeight: 800,
                fontSize: '0.6875rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                padding: '6px 20px',
                borderRadius: '999px',
                border: '1px solid #E0901C',
              }}
            >
              <span style={{ color: '#E0901C', fontSize: '0.5rem' }}>●</span>
              AI COUNCIL • VESIT MUMBAI
              <span style={{ color: '#E0901C', fontSize: '0.5rem' }}>●</span>
            </span>
          </div>

          {/* 12-column Grid: Folk tiles + Headline + Folk tiles */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0,1fr)',
              gap: '32px',
              alignItems: 'center',
              marginBottom: '32px',
            }}
            className="hero-grid"
          >
            {/* Left Folk Tile — Desktop only */}
            <div
              className="folk-left-tile hero-folk-content"
              style={{
                display: 'none',
                flexDirection: 'column',
                gap: '16px',
              }}
            >
              {/* Circuit Mandala Tile */}
              <div
                style={{
                  background: '#1F0D38',
                  border: '2px solid #3D1B68',
                  borderRadius: '16px',
                  padding: '20px',
                  textAlign: 'center',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '10px',
                }}
              >
                <div
                  style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '50%',
                    border: '2px solid #E0901C',
                    background: '#0E071A',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <CircuitMandala />
                </div>
                <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '0.625rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#E0901C' }}>
                  Circuit Mandala
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                  Neural logic woven with Indian geometric art
                </div>
              </div>
              {/* System Model Tag */}
              <div
                style={{
                  background: '#0E071A',
                  border: '2px solid #E0901C',
                  borderRadius: '16px',
                  padding: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                }}
              >
                <span style={{ fontSize: '1.5rem', color: '#B23A18' }}>⚙</span>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', fontWeight: 700 }}>
                  <span style={{ color: '#E0901C', textTransform: 'uppercase', fontSize: '0.625rem', letterSpacing: '0.12em', display: 'block' }}>System Model</span>
                  <span style={{ color: 'var(--text-primary)' }}>Agentic RAG &amp; Vector DBs</span>
                </div>
              </div>
            </div>

            {/* Center — Headline & CTAs */}
            <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '0 8px' }} className="hero-folk-content">
              <div
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 800,
                  fontSize: 'clamp(0.6875rem, 1.2vw, 0.8125rem)',
                  color: '#E0901C',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  marginBottom: '12px',
                }}
              >
                Crafting Tomorrow's Intelligence
              </div>

              <h1
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 400,
                  fontSize: 'clamp(2.5rem, 7vw, 5rem)',
                  color: 'var(--text-primary)',
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                  lineHeight: 1.08,
                  marginBottom: '20px',
                }}
              >
                THE FUTURE<br />IS HERE
              </h1>

              <p
                style={{
                  fontFamily: 'var(--font-primary)',
                  fontSize: 'clamp(0.9375rem, 1.8vw, 1.125rem)',
                  color: 'var(--text-secondary)',
                  maxWidth: '560px',
                  lineHeight: 1.7,
                  fontWeight: 500,
                  marginBottom: '32px',
                  textTransform: 'none',
                }}
              >
                AI CoLegion — VESIT's community for builders, learners, and innovators in artificial intelligence.
              </p>

              {/* CTAs */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center', justifyContent: 'center' }}>
                <MagneticButton
                  as={Link}
                  to="/register"
                  className="btn btn-primary"
                  style={{ fontSize: '0.75rem', padding: '14px 36px' }}
                >
                  Register for Events
                  <ArrowRight size={16} />
                </MagneticButton>

                <MagneticButton
                  as={Link}
                  to="/events"
                  className="btn btn-secondary"
                  style={{ fontSize: '0.75rem', padding: '14px 36px' }}
                >
                  Explore Events
                  <ChevronDown size={16} />
                </MagneticButton>
              </div>
            </div>

            {/* Right Folk Tile — Desktop only */}
            <div
              className="folk-right-tile hero-folk-content"
              style={{
                display: 'none',
                flexDirection: 'column',
                gap: '16px',
              }}
            >
              {/* Data Lotus Tile */}
              <div
                style={{
                  background: '#B23A18',
                  border: '2px solid rgba(224,144,28,0.6)',
                  borderRadius: '16px',
                  padding: '20px',
                  textAlign: 'center',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '10px',
                }}
              >
                <div
                  style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '50%',
                    border: '2px solid #F7EAD2',
                    background: '#0E071A',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <DataLotus />
                </div>
                <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '0.625rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#F7EAD2' }}>
                  Data Lotus
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'rgba(229,216,192,0.85)', lineHeight: 1.5 }}>
                  Deep models blooming from algorithmic roots
                </div>
              </div>
              {/* Next Edition Tag */}
              <div
                style={{
                  background: '#0E071A',
                  border: '2px solid #E0901C',
                  borderRadius: '16px',
                  padding: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                }}
              >
                <span style={{ fontSize: '1.5rem', color: '#E0901C' }}>◈</span>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', fontWeight: 700 }}>
                  <span style={{ color: '#B23A18', textTransform: 'uppercase', fontSize: '0.625rem', letterSpacing: '0.12em', display: 'block' }}>Next Edition</span>
                  <span style={{ color: 'var(--text-primary)' }}>Winter Hackathon 2026</span>
                </div>
              </div>
            </div>
          </div>

          {/* Circuit Folk Artwork Banner */}
          <div
            className="hero-folk-content"
            style={{
              border: '2px solid rgba(224,144,28,0.6)',
              borderRadius: '12px',
              overflow: 'hidden',
              background: '#0E071A',
              marginBottom: '24px',
            }}
          >
            {/* Banner Header */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '8px 16px',
                background: '#140824',
                borderBottom: '1px solid #3D1B68',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.625rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.14em',
                color: '#E0901C',
              }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                ✦ CIRCUIT FOLK ICONOGRAPHY • ARCHITECTURE
              </span>
              <span style={{ color: 'rgba(229,216,192,0.7)', fontWeight: 600 }}>VESIT AI COUNCIL</span>
            </div>
            {/* Artwork Image */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0E071A', maxHeight: '400px', overflow: 'hidden' }}>
              <img
                src="/logo.png"
                alt="AI CoLegion Circuit Folk Art"
                onError={(e) => { e.target.style.display = 'none'; }}
                style={{
                  width: '100%',
                  maxWidth: '600px',
                  height: 'auto',
                  objectFit: 'contain',
                  padding: '24px',
                  filter: 'drop-shadow(0 0 40px rgba(224,144,28,0.3)) hue-rotate(0deg)',
                  userSelect: 'none',
                }}
              />
            </div>
          </div>

          {/* Bottom micro-strip */}
          <div
            className="hero-folk-content"
            style={{
              paddingTop: '16px',
              borderTop: '2px dotted rgba(224,144,28,0.4)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.6875rem',
              fontWeight: 700,
              color: 'var(--text-muted)',
            }}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <FolkDot color="#B23A18" /> WORKSHOPS &amp; BOOTCAMPS
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <FolkDot color="#E0901C" /> REAL-WORLD AI CHALLENGES
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <FolkDot color="#F7EAD2" /> HACKATHONS &amp; OPEN CODE
            </span>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <button
        onClick={scrollToNext}
        aria-label="Scroll to next section"
        style={{
          position: 'absolute',
          bottom: '24px',
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
          color: 'var(--text-muted)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '6px',
          zIndex: 10,
        }}
      >
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.625rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
          Scroll
        </span>
        <ChevronDown size={16} />
      </button>

      {/* Desktop layout injector */}
      <style>{`
        @media (min-width: 1024px) {
          .hero-grid {
            grid-template-columns: 3fr 6fr 3fr !important;
          }
          .folk-left-tile,
          .folk-right-tile {
            display: flex !important;
          }
        }
      `}</style>
    </section>
  );
};

export default HeroSection;

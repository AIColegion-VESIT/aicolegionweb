// src/components/HeroSection.jsx
// Hero with kinetic typography, self-tracing circuit mark (stroke-dashoffset scroll scrub), and word cycler

import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { gsap, ScrollTrigger } from '../utils/gsapConfig';
import MagneticButton from './MagneticButton';
import HeroWordCycler from './HeroWordCycler';
import { ArrowRight, ChevronDown, Sparkles } from 'lucide-react';

// Self-tracing SVG Circuit-Head Brand Mark
const TracingCircuitMark = ({ pathRef }) => (
  <svg
    className="hero-tracing-circuit"
    viewBox="0 0 500 500"
    fill="none"
    style={{
      position: 'absolute',
      right: '5%',
      top: '50%',
      transform: 'translateY(-50%)',
      width: 'min(480px, 60vw)',
      height: 'min(480px, 60vw)',
      pointerEvents: 'none',
      zIndex: 0,
      opacity: 0.85,
    }}
    aria-hidden="true"
  >
    {/* Concentric Circuit Rings */}
    <circle
      cx="250"
      cy="250"
      r="180"
      stroke="#232326"
      strokeWidth="1.5"
      strokeDasharray="8 8"
    />
    <circle
      cx="250"
      cy="250"
      r="120"
      stroke="#232326"
      strokeWidth="1.5"
    />
    <circle
      cx="250"
      cy="250"
      r="60"
      stroke="#7C3AED"
      strokeWidth="2"
      fill="#131315"
    />

    {/* Self-Tracing Main Circuit Neural Traces */}
    <path
      ref={pathRef}
      d="M250 70 V190 M250 310 V430 M70 250 H190 M310 250 H430 M122 122 L207 207 M293 293 L378 378 M378 122 L293 207 M207 293 L122 378 M250 190 A60 60 0 0 1 310 250 M310 250 A60 60 0 0 1 250 310 M250 310 A60 60 0 0 1 190 250 M190 250 A60 60 0 0 1 250 190"
      stroke="#7C3AED"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* Official AI CoLegion Logo Mark Watermark */}
    <image
      href="/logo.png"
      x="125"
      y="125"
      width="250"
      height="250"
      opacity="0.35"
      style={{ filter: 'brightness(1.2)' }}
    />

    {/* Circuit Nodes (Dots) */}
    <circle cx="250" cy="70" r="6" fill="#7C3AED" />
    <circle cx="250" cy="430" r="6" fill="#7C3AED" />
    <circle cx="70" cy="250" r="6" fill="#7C3AED" />
    <circle cx="430" cy="250" r="6" fill="#7C3AED" />
    <circle cx="122" cy="122" r="6" fill="#7C3AED" />
    <circle cx="378" cy="378" r="6" fill="#7C3AED" />
    <circle cx="378" cy="122" r="6" fill="#7C3AED" />
    <circle cx="122" cy="378" r="6" fill="#7C3AED" />
    <circle cx="250" cy="250" r="8" fill="#A78BFA" />
  </svg>
);

const HeroSection = () => {
  const [isSettled, setIsSettled] = useState(false);
  const heroWrapperRef = useRef(null);
  const settledContentRef = useRef(null);
  const circuitPathRef = useRef(null);

  // Self-tracing stroke-dashoffset scroll-trigger tied to scroll progress
  useEffect(() => {
    const el = heroWrapperRef.current;
    const path = circuitPathRef.current;
    if (!el || !path) return;

    const ctx = gsap.context(() => {
      // Calculate length of the circuit path
      const pathLength = path.getTotalLength ? path.getTotalLength() : 1200;

      // Set initial stroke-dash offset
      gsap.set(path, {
        strokeDasharray: pathLength,
        strokeDashoffset: pathLength,
      });

      // Scroll-scrub the stroke tracing capped to ~1.2x viewport
      ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: 'bottom+=20% top',
        scrub: 1,
        onUpdate: (self) => {
          const progress = self.progress;
          gsap.to(path, {
            strokeDashoffset: pathLength * (1 - progress),
            ease: 'none',
            overwrite: 'auto',
          });
        },
      });

      // Subtle typography compression shift on scroll
      gsap.to('.hero-kinetic-title', {
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
        y: -40,
        letterSpacing: '-0.04em',
        opacity: 0.85,
      });
    }, heroWrapperRef);

    return () => ctx.revert();
  }, [isSettled]);

  // When settled phase triggers, reveal text smoothly
  useEffect(() => {
    if (!isSettled) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.fromTo(
        '.hero-headline',
        { y: 35, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
      );

      tl.fromTo(
        '.hero-subheadline',
        { y: 25, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' },
        '-=0.4'
      );

      tl.fromTo(
        '.hero-cta',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', stagger: 0.1 },
        '-=0.3'
      );
    }, settledContentRef);

    return () => ctx.revert();
  }, [isSettled]);

  const scrollToNext = () => {
    const el = document.getElementById('events') || document.getElementById('about');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={heroWrapperRef}
      className="hero-section"
      id="hero"
      aria-label="Hero"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        background: 'var(--bg-primary)',
        overflow: 'hidden',
      }}
    >
      {/* Self-tracing circuit-head mark behind wordmark */}
      <TracingCircuitMark pathRef={circuitPathRef} />

      <div
        className="container-site hero-content"
        style={{
          position: 'relative',
          zIndex: 2,
          width: '100%',
          padding: '80px 0',
        }}
      >
        <div style={{ maxWidth: '840px' }}>
          {/* Phase 1: Word Cycler */}
          {!isSettled ? (
            <HeroWordCycler onComplete={() => setIsSettled(true)} />
          ) : (
            /* Phase 2: Settled State with Kinetic Typography */
            <div ref={settledContentRef}>
              <div style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span className="eyebrow" style={{ marginBottom: 0 }}>
                  AI CoLegion × VESIT
                </span>
                <div className="status-live-pulse">
                  <span className="pulse-dot-wrapper">
                    <span className="pulse-dot-ring" />
                    <span className="pulse-dot-core" />
                  </span>
                  <span style={{ fontSize: '0.6875rem', color: 'var(--text-secondary)' }}>2026 Council Active</span>
                </div>
              </div>

              {/* Expressive Kinetic Headline */}
              <h1
                className="hero-headline hero-kinetic-title"
                style={{
                  fontSize: 'clamp(3rem, 7.5vw, 5.75rem)',
                  fontWeight: 800,
                  letterSpacing: '-0.035em',
                  lineHeight: 1.04,
                  color: 'var(--text-primary)',
                  marginBottom: '24px',
                }}
              >
                The Future
                <br />
                <span style={{ color: 'var(--accent-primary)' }}>is Here</span>
              </h1>

              {/* Subheadline */}
              <p
                className="hero-subheadline"
                style={{
                  fontSize: 'clamp(1.0625rem, 1.8vw, 1.25rem)',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.65,
                  maxWidth: '620px',
                  marginBottom: '40px',
                }}
              >
                The AI Council of VESIT — building, learning, and experimenting with artificial intelligence together.
              </p>

              {/* CTAs */}
              <div
                style={{
                  display: 'flex',
                  gap: '16px',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                }}
              >
                <div className="hero-cta" data-cursor="REGISTER">
                  <MagneticButton
                    as={Link}
                    to="/register"
                    className="btn btn-primary"
                    style={{ fontSize: '1rem', padding: '15px 34px' }}
                  >
                    Register for Event
                    <ArrowRight size={18} />
                  </MagneticButton>
                </div>

                <div className="hero-cta" data-cursor="EXPLORE">
                  <MagneticButton
                    as={Link}
                    to="/events"
                    className="btn btn-secondary"
                    style={{ fontSize: '1rem', padding: '15px 34px' }}
                  >
                    Explore Events
                    <ChevronDown size={18} />
                  </MagneticButton>
                </div>

                {/* Replay animation button */}
                <button
                  onClick={() => setIsSettled(false)}
                  title="Replay word sequence"
                  aria-label="Replay intro animation"
                  style={{
                    background: 'transparent',
                    border: '1px solid var(--border)',
                    borderRadius: '8px',
                    width: '48px',
                    height: '48px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--text-muted)',
                    cursor: 'pointer',
                    transition: 'border-color 0.2s, color 0.2s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = 'var(--accent-primary)';
                    e.currentTarget.style.borderColor = 'var(--accent-primary)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'var(--text-muted)';
                    e.currentTarget.style.borderColor = 'var(--border)';
                  }}
                >
                  <Sparkles size={18} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Scroll indicator */}
      {isSettled && (
        <button
          onClick={scrollToNext}
          aria-label="Scroll to next section"
          style={{
            position: 'absolute',
            bottom: '36px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            color: 'var(--text-muted)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '8px',
            zIndex: 10,
          }}
        >
          <span style={{ fontSize: '0.75rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Scroll</span>
          <ChevronDown size={18} />
        </button>
      )}
    </section>
  );
};

export default HeroSection;

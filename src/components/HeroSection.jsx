// src/components/HeroSection.jsx
// Hero section using GSAP context for page load stagger sequence and integration with HeroWordCycler

import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from '../utils/gsapConfig';
import ParticleBackground from './ParticleBackground';
import MagneticButton from './MagneticButton';
import HeroWordCycler from './HeroWordCycler';
import { ArrowRight, ChevronDown, Sparkles } from 'lucide-react';

const HeroSection = () => {
  const [isSettled, setIsSettled] = useState(false);
  const heroRef = useRef(null);
  const settledRef = useRef(null);

  // When settled phase begins, trigger the settled state GSAP reveal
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
    }, settledRef);

    return () => ctx.revert();
  }, [isSettled]);

  const scrollToAbout = () => {
    const el = document.getElementById('about');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section ref={heroRef} className="hero-section" id="hero" aria-label="Hero">
      <ParticleBackground />

      <div
        className="container-site hero-content"
        style={{
          width: '100%',
          minHeight: '80vh',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <div style={{ maxWidth: '820px', width: '100%', padding: '40px 0' }}>
          {/* Phase 1: Word Cycler */}
          {!isSettled ? (
            <HeroWordCycler onComplete={() => setIsSettled(true)} />
          ) : (
            /* Phase 2: Settled State */
            <div ref={settledRef}>
              <div style={{ marginBottom: '20px' }}>
                <span className="eyebrow">AI CoLegion × VESIT</span>
              </div>

              <h1
                className="hero-headline"
                style={{
                  fontSize: 'clamp(2.75rem, 7vw, 5.25rem)',
                  fontWeight: 700,
                  letterSpacing: '-0.03em',
                  lineHeight: 1.06,
                  color: 'var(--text-primary)',
                  marginBottom: '24px',
                }}
              >
                The Future
                <br />
                <span style={{ color: 'var(--accent-primary)' }}>is Here</span>
              </h1>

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

              <div
                className="hero-cta-container"
                style={{
                  display: 'flex',
                  gap: '16px',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                }}
              >
                <div className="hero-cta">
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

                <div className="hero-cta">
                  <MagneticButton
                    as="button"
                    onClick={scrollToAbout}
                    className="btn btn-secondary"
                    style={{ fontSize: '1rem', padding: '15px 34px' }}
                  >
                    Learn More
                    <ChevronDown size={18} />
                  </MagneticButton>
                </div>

                {/* Replay intro animation button */}
                <button
                  onClick={() => setIsSettled(false)}
                  title="Replay word cycler"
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
          onClick={scrollToAbout}
          aria-label="Scroll down to About section"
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
            animation: 'heroBounce 2s ease-in-out infinite',
            zIndex: 10,
          }}
        >
          <span style={{ fontSize: '0.75rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Scroll</span>
          <ChevronDown size={18} />
        </button>
      )}

      <style>{`
        @keyframes heroBounce {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(6px); }
        }
      `}</style>
    </section>
  );
};

export default HeroSection;

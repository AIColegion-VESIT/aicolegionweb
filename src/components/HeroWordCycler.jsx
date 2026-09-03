// src/components/HeroWordCycler.jsx
// Circuit Folk word rotation — no longer used in HeroSection but kept for reference

import { useEffect, useRef, useState } from 'react';
import { gsap } from '../utils/gsapConfig';

const WORDS = ['Curious', 'Hands-on', 'Community-Driven', 'Future-Ready'];

const MascotGlyph = () => (
  <div
    className="mascot-glyph"
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: '18px',
      verticalAlign: 'middle',
      willChange: 'transform, opacity',
      width: '44px',
      height: '44px',
    }}
    aria-hidden="true"
  >
    <img
      src="/logo.png"
      alt="AI CoLegion Logo"
      width={44}
      height={44}
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'contain',
        filter: 'drop-shadow(0 0 8px rgba(224, 144, 28, 0.55))',
      }}
    />
  </div>
);

const HeroWordCycler = ({ onComplete }) => {
  const containerRef = useRef(null);
  const wordTextRef = useRef(null);
  const [currentWord, setCurrentWord] = useState(WORDS[0]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ onComplete: () => { if (onComplete) onComplete(); } });

      tl.fromTo('.eyebrow-caption',
        { opacity: 0, y: -12 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
      );

      WORDS.forEach((word) => {
        tl.call(() => { setCurrentWord(word); });
        tl.fromTo('.mascot-glyph', { x: -50, opacity: 0 }, { x: 0, opacity: 1, duration: 0.32, ease: 'power2.out' }, '+=0.05');
        tl.fromTo('.cycler-word', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.32, ease: 'power2.out' }, '<');
        tl.to({}, { duration: 0.32 });
        tl.to('.mascot-glyph', { x: 50, opacity: 0, duration: 0.24, ease: 'power2.in' });
        tl.to('.cycler-word', { y: -15, opacity: 0, duration: 0.22, ease: 'power2.in' }, '<');
      });
    }, containerRef);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div ref={containerRef} className="hero-word-cycler">
      <div style={{ marginBottom: '20px' }}>
        <span
          className="eyebrow eyebrow-caption"
          style={{ fontSize: 'clamp(0.875rem, 1.4vw, 1.0625rem)' }}
        >
          AI CoLegion is
        </span>
      </div>

      <div style={{ minHeight: '130px', display: 'flex', alignItems: 'center' }}>
        <MascotGlyph />
        <span
          ref={wordTextRef}
          className="cycler-word"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.75rem, 7vw, 5.25rem)',
            fontWeight: 400,
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
            color: 'var(--text-primary)',
            lineHeight: 1.1,
            whiteSpace: 'nowrap',
          }}
        >
          {currentWord}
        </span>
      </div>
    </div>
  );
};

export default HeroWordCycler;

// src/components/HeroWordCycler.jsx
// Word rotation with circuit-node mascot glyph walk-in / walk-off sequence using GSAP

import { useEffect, useRef, useState } from 'react';
import { gsap } from '../utils/gsapConfig';

const WORDS = ['Curious', 'Hands-on', 'Community-Driven', 'Future-Ready'];
const WORD_DURATION = 0.9; // 0.9s per word as specified

// Circuit-node mascot glyph derived from the AI CoLegion brain+circuit mark
const MascotGlyph = () => (
  <div
    className="mascot-glyph"
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: '16px',
      verticalAlign: 'middle',
      willChange: 'transform, opacity',
    }}
    aria-hidden="true"
  >
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
      <circle cx="20" cy="20" r="7" stroke="#7C3AED" strokeWidth="1.5" fill="#131315" />
      <circle cx="20" cy="20" r="2.5" fill="#7C3AED" />
      <circle cx="20" cy="7" r="2.5" fill="#7C3AED" />
      <circle cx="32" cy="13" r="2.5" fill="#7C3AED" />
      <circle cx="32" cy="27" r="2.5" fill="#7C3AED" />
      <circle cx="20" cy="33" r="2.5" fill="#7C3AED" />
      <circle cx="8" cy="27" r="2.5" fill="#7C3AED" />
      <circle cx="8" cy="13" r="2.5" fill="#7C3AED" />
      <line x1="20" y1="9.5" x2="20" y2="13" stroke="#7C3AED" strokeWidth="1.2" />
      <line x1="29.5" y1="14.5" x2="26" y2="16.5" stroke="#7C3AED" strokeWidth="1.2" />
      <line x1="29.5" y1="25.5" x2="26" y2="23.5" stroke="#7C3AED" strokeWidth="1.2" />
      <line x1="20" y1="30.5" x2="20" y2="27" stroke="#7C3AED" strokeWidth="1.2" />
      <line x1="10.5" y1="25.5" x2="14" y2="23.5" stroke="#7C3AED" strokeWidth="1.2" />
      <line x1="10.5" y1="14.5" x2="14" y2="16.5" stroke="#7C3AED" strokeWidth="1.2" />
    </svg>
  </div>
);

const HeroWordCycler = ({ onComplete }) => {
  const containerRef = useRef(null);
  const wordTextRef = useRef(null);
  const [currentWord, setCurrentWord] = useState(WORDS[0]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          if (onComplete) onComplete();
        },
      });

      // Reveal eyebrow first
      tl.fromTo(
        '.eyebrow-caption',
        { opacity: 0, y: -12 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
      );

      // Sequence for each word
      WORDS.forEach((word, index) => {
        // Set word text right before this step begins
        tl.call(() => {
          setCurrentWord(word);
        });

        // 1. Mascot walks in from left + word slides in
        tl.fromTo(
          '.mascot-glyph',
          { x: -50, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.32, ease: 'power2.out' },
          '+=0.05'
        );
        tl.fromTo(
          '.cycler-word',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.32, ease: 'power2.out' },
          '<' // synchronize with mascot walk-in
        );

        // 2. Hold for reading (~0.35s)
        tl.to({}, { duration: 0.32 });

        // 3. Mascot walks off to right + word slides up & fades
        tl.to('.mascot-glyph', {
          x: 50,
          opacity: 0,
          duration: 0.24,
          ease: 'power2.in',
        });
        tl.to(
          '.cycler-word',
          {
            y: -15,
            opacity: 0,
            duration: 0.22,
            ease: 'power2.in',
          },
          '<'
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div ref={containerRef} className="hero-word-cycler">
      {/* Eyebrow caption (fades in first) */}
      <div style={{ marginBottom: '20px' }}>
        <span
          className="eyebrow eyebrow-caption"
          style={{
            fontSize: 'clamp(0.875rem, 1.4vw, 1.0625rem)',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: 'var(--accent-primary)',
            fontWeight: 600,
          }}
        >
          AI CoLegion is
        </span>
      </div>

      {/* Word and Mascot Stage */}
      <div
        style={{
          minHeight: '130px',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <MascotGlyph />
        <span
          ref={wordTextRef}
          className="cycler-word"
          style={{
            fontFamily: 'var(--font-primary)',
            fontSize: 'clamp(2.75rem, 7vw, 5.25rem)',
            fontWeight: 700,
            letterSpacing: '-0.03em',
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

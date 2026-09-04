// src/loading/LoadingScreen.jsx
// Cinematic loading screen orchestrator.
//
// Timeline narrative (per spec):
//  0.00s  Blackness
//  0.15s  First cluster particles perceptible
//  0.30s  Neural structure emerging
//  0.50s  CSS particle #1 begins crossing + progress appears
//  0.70s  Cluster more visible
//  0.90s  AiCoLegion begins materialising
//  1.10s  Logo reaches primary visibility
//  1.25s  Overline appears
//  1.40s  Tagline appears
//  1.50s  CSS particle #2 begins crossing
//  1.70s  Progress completes
//  1.75s  Brief visual stillness
//  1.80s  Curtain begins — loading screen slides upward
//  2.45s  Hero fully revealed → onComplete fires

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import NeuralCluster   from './components/NeuralCluster';
import LoadingLogo     from './components/LoadingLogo';
import LoadingProgress from './components/LoadingProgress';
import './LoadingScreen.css';

// ─── Corner markers ───────────────────────────────────────────────────────── //
const CornerMarker = ({ pos }) => (
  <div className={`ls-corner ls-corner--${pos}`} aria-hidden="true">
    <span className="ls-corner-dot" />
  </div>
);

// ─── Main component ───────────────────────────────────────────────────────── //
const LoadingScreen = ({ onComplete }) => {
  const rootRef       = useRef(null);
  const tlRef         = useRef(null);
  const reducedMotion = useRef(
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    // Mobile gets slightly compressed timings (0.8× scale)
    const isMobile = window.innerWidth < 640;
    const ts = isMobile ? 0.78 : 1.0;  // time-scale multiplier

    // ── Reduced-motion shortcut ────────────────────────────────────────────
    if (reducedMotion.current) {
      gsap.set('.nc-image',             { opacity: 0.72 });
      gsap.set('.nc-halo',              { opacity: 0.40 });
      gsap.set('#ll-wordmark',          { opacity: 1, y: 0 });
      gsap.set('#ll-overline',          { opacity: 1, y: 0 });
      gsap.set('#loading-tagline',      { opacity: 1, y: 0 });
      gsap.set('#loading-progress-bar', { opacity: 1 });
      gsap.set('#lp-fill',              { width: '100%' });

      setTimeout(() => {
        gsap.to(root, {
          opacity: 0,
          duration: 0.4,
          onComplete: () => onComplete?.(),
        });
      }, 900);
      return;
    }

    // ── Build timeline ─────────────────────────────────────────────────────
    const tl = gsap.timeline();
    tlRef.current = tl;

    // ── Hard initial state — everything invisible from frame zero ──────────
    tl.set(root, { opacity: 1, y: 0 });
    tl.set('.nc-image',        { opacity: 0,   scale: 1.05, filter: 'blur(5px)' });
    tl.set('.nc-halo',         { opacity: 0 });
    tl.set('#ll-wordmark',     { opacity: 0,   y: 14 });
    tl.set('#ll-overline',     { opacity: 0,   y: 8,  filter: 'blur(3px)' });
    tl.set('#loading-tagline', { opacity: 0,   y: 6,  filter: 'blur(2px)' });
    tl.set('#loading-progress-bar', { opacity: 0 });
    tl.set('.ls-particle--1',  { opacity: 0 });
    tl.set('.ls-particle--2',  { opacity: 0 });

    // ══════════════════════════════════════════════════════════════════
    //  PHASE 1 — Background awakens (0.45s – 1.80s)
    //  Pure black until 0.45s, then the cluster very gradually emerges.
    // ══════════════════════════════════════════════════════════════════

    // 0.45s — First whisper of the cluster (almost invisible)
    tl.to('.nc-image', {
      opacity: 0.06,
      scale:   1.038,
      filter:  'blur(3.8px)',
      duration: 0.75,
      ease:    'sine.in',
    }, 0.45 * ts);

    // 0.80s — Particles begin to emerge, structure more readable
    tl.to('.nc-image', {
      opacity: 0.18,
      scale:   1.022,
      filter:  'blur(2.4px)',
      duration: 0.80,
      ease:    'sine.inOut',
    }, 0.80 * ts);

    tl.to('.nc-halo', {
      opacity: 0.18,
      duration: 1.0,
      ease: 'power1.in',
    }, 0.80 * ts);

    // 1.10s — Progress bar drifts in; particle 1 begins its journey
    tl.to('#loading-progress-bar', {
      opacity: 1,
      duration: 0.65,
      ease: 'power1.out',
    }, 1.10 * ts);

    // Particle 1: lower-left → slowly right and slightly upward (3s journey)
    tl.to('.ls-particle--1', {
      opacity: 1,
      duration: 0.60,
      ease: 'sine.in',
    }, 1.10 * ts);
    tl.to('.ls-particle--1', {
      x: '26vw',
      y: '-12vh',
      duration: 3.00,
      ease: 'power1.inOut',
    }, 1.10 * ts);
    tl.to('.ls-particle--1', {
      opacity: 0,
      duration: 0.85,
      ease: 'sine.out',
    }, 2.80 * ts);

    tl.to('#lp-fill', {
      width: '24%',
      duration: 0.90,
      ease: 'sine.inOut',
    }, 1.10 * ts);

    // 1.40s — Cluster settles into mid-opacity
    tl.to('.nc-image', {
      opacity: 0.38,
      scale:   1.010,
      filter:  'blur(1.2px)',
      duration: 0.80,
      ease:    'sine.inOut',
    }, 1.40 * ts);

    tl.to('#lp-fill', {
      width: '40%',
      duration: 0.65,
      ease: 'sine.inOut',
    }, 1.40 * ts);

    // ══════════════════════════════════════════════════════════════════
    //  PHASE 2 — Identity emerges (1.80s – 2.50s)
    //  AiCoLegion materialises gradually.
    // ══════════════════════════════════════════════════════════════════

    // 1.80s — Wordmark ghost-in: very faint, still displaced
    tl.to('#ll-wordmark', {
      opacity: 0.18,
      y:       7,
      duration: 0.65,
      ease:    'power1.out',
    }, 1.80 * ts);

    // 2.05s — Cluster sharpens fully; wordmark comes to life
    tl.to('.nc-image', {
      opacity: 0.56,
      scale:   1.0,
      filter:  'blur(0px)',
      duration: 0.80,
      ease:    'sine.out',
    }, 2.05 * ts);

    tl.to('#ll-wordmark', {
      opacity: 1,
      y:       0,
      duration: 0.80,
      ease:    'power2.out',
    }, 2.05 * ts);

    tl.to('#lp-fill', {
      width: '58%',
      duration: 0.60,
      ease: 'sine.inOut',
    }, 2.05 * ts);

    // 2.25s — Overline drifts in (blur → sharp)
    tl.to('#ll-overline', {
      opacity: 1,
      y:       0,
      filter:  'blur(0px)',
      duration: 0.65,
      ease:    'power1.out',
    }, 2.25 * ts);

    tl.to('#lp-fill', {
      width: '73%',
      duration: 0.48,
      ease: 'sine.inOut',
    }, 2.25 * ts);

    // ══════════════════════════════════════════════════════════════════
    //  PHASE 3 — Completion (2.45s – 2.70s)
    //  Tagline, particle 2, progress 100%, brief stillness.
    // ══════════════════════════════════════════════════════════════════

    // 2.45s — Tagline drifts in (blur → sharp)
    tl.to('#loading-tagline', {
      opacity: 1,
      y:       0,
      filter:  'blur(0px)',
      duration: 0.70,
      ease:    'power1.out',
    }, 2.45 * ts);

    tl.to('#lp-fill', {
      width: '86%',
      duration: 0.50,
      ease: 'sine.inOut',
    }, 2.45 * ts);

    // 2.50s — Particle 2 begins drift (upper-right → left and down)
    tl.to('.ls-particle--2', {
      opacity: 1,
      duration: 0.55,
      ease: 'sine.in',
    }, 2.50 * ts);
    tl.to('.ls-particle--2', {
      x: '-24vw',
      y:  '10vh',
      duration: 2.80,
      ease: 'power1.inOut',
    }, 2.50 * ts);
    tl.to('.ls-particle--2', {
      opacity: 0,
      duration: 1.0,
      ease: 'sine.out',
    }, 3.80 * ts);

    // 2.62s — Progress bar fills to 100%
    tl.to('#lp-fill', {
      width: '100%',
      duration: 0.35,
      ease: 'power1.out',
    }, 2.62 * ts);

    tl.call(() => {
      document.querySelector('.nc-halo')?.classList.add('nc-halo--pulse');
    }, [], 2.62 * ts);

    // ══════════════════════════════════════════════════════════════════
    //  PHASE 4 — Curtain rises (2.70s → 3.60s)
    //  Progress bar fades, atmospheric mask activates, panel slides up.
    // ══════════════════════════════════════════════════════════════════

    // 2.70s — Progress bar fades out
    tl.to('#loading-progress-bar', {
      opacity: 0,
      duration: 0.25,
      ease: 'power1.in',
    }, 2.70 * ts);

    // Atmospheric bottom-edge mask applied just before the slide
    tl.call(() => {
      root.classList.add('ls-curtain');
    }, [], 2.74 * ts);

    // 2.76s — Bottom corners round out as the panel starts to lift
    tl.to(root, {
      borderBottomLeftRadius:  '28px',
      borderBottomRightRadius: '28px',
      duration: 0.35,
      ease: 'power2.out',
    }, 2.76 * ts);

    // 2.76s — Curtain: loading panel slides upward over 0.90s
    tl.to(root, {
      y:        '-100%',
      duration: 0.90,
      ease:     'power2.inOut',
      onComplete: () => {
        onComplete?.();
      },
    }, 2.76 * ts);

    return () => { tl.kill(); };
  }, [onComplete]);

  return (
    <div
      ref={rootRef}
      className="ls-root"
      role="status"
      aria-label="Loading AiCoLegion"
      aria-live="polite"
    >
      {/* Full-screen cluster artwork — z-index 0 */}
      <NeuralCluster />

      {/* Independent drift particles — z-index 6 */}
      <div className="ls-particle ls-particle--1" aria-hidden="true" />
      <div className="ls-particle ls-particle--2" aria-hidden="true" />

      {/* CSS micro-clusters — autonomous drift animations, mix-blend-mode: screen */}
      <div className="ls-cluster ls-cluster--a" aria-hidden="true" />
      <div className="ls-cluster ls-cluster--b" aria-hidden="true" />
      <div className="ls-cluster ls-cluster--c" aria-hidden="true" />

      {/* Corner interface markers */}
      <CornerMarker pos="tl" />
      <CornerMarker pos="tr" />
      <CornerMarker pos="bl" />
      <CornerMarker pos="br" />

      {/* Centered wordmark — z-index 10 */}
      <div className="ls-layout">
        <LoadingLogo />
      </div>

      {/* Bottom progress indicator */}
      <LoadingProgress />
    </div>
  );
};

export default LoadingScreen;

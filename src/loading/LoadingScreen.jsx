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

    // ── Hard initial state (GSAP controls everything from here) ────────────
    tl.set(root, { opacity: 1, y: 0 });
    tl.set('.nc-image',        { opacity: 0,   scale: 1.045, filter: 'blur(4px)' });
    tl.set('.nc-halo',         { opacity: 0 });
    tl.set('#ll-wordmark',     { opacity: 0,   y: 12 });
    tl.set('#ll-overline',     { opacity: 0,   y: 7,  filter: 'blur(3px)' });
    tl.set('#loading-tagline', { opacity: 0,   y: 5,  filter: 'blur(2px)' });
    tl.set('#loading-progress-bar', { opacity: 0 });
    tl.set('.ls-particle--1',  { opacity: 0 });
    tl.set('.ls-particle--2',  { opacity: 0 });

    // ── 0.15s — First signals: cluster ghost-in ────────────────────────────
    tl.to('.nc-image', {
      opacity: 0.10,
      scale:   1.030,
      filter:  'blur(2.8px)',
      duration: 0.55,
      ease:    'sine.in',
    }, 0.15 * ts);

    // ── 0.30s — Neural structure emerges ──────────────────────────────────
    tl.to('.nc-image', {
      opacity: 0.28,
      scale:   1.018,
      filter:  'blur(1.8px)',
      duration: 0.62,
      ease:    'sine.inOut',
    }, 0.30 * ts);

    tl.to('.nc-halo', {
      opacity: 0.22,
      duration: 0.80,
      ease: 'power1.in',
    }, 0.30 * ts);

    // ── 0.50s — Progress appears; particle #1 begins its drift ────────────
    tl.to('#loading-progress-bar', {
      opacity: 1,
      duration: 0.55,
      ease: 'power1.out',
    }, 0.50 * ts);

    // Particle 1: lower-left → drifts right and slightly upward
    tl.to('.ls-particle--1', {
      opacity: 1,
      duration: 0.50,
      ease: 'sine.in',
    }, 0.50 * ts);
    tl.to('.ls-particle--1', {
      x: '24vw',
      y: '-11vh',
      duration: 2.10,
      ease: 'power1.inOut',
    }, 0.50 * ts);
    tl.to('.ls-particle--1', {
      opacity: 0,
      duration: 0.70,
      ease: 'sine.out',
    }, 1.60 * ts);

    tl.to('#lp-fill', {
      width: '28%',
      duration: 0.70,
      ease: 'sine.inOut',
    }, 0.50 * ts);

    // ── 0.70s — Cluster more visible ──────────────────────────────────────
    tl.to('.nc-image', {
      opacity: 0.54,
      scale:   1.008,
      filter:  'blur(0.9px)',
      duration: 0.65,
      ease:    'sine.inOut',
    }, 0.70 * ts);

    tl.to('#lp-fill', {
      width: '44%',
      duration: 0.55,
      ease: 'sine.inOut',
    }, 0.70 * ts);

    // ── 0.90s — AiCoLegion begins materialising ───────────────────────────
    // Stage A: ghost-in at low opacity, still displaced
    tl.to('#ll-wordmark', {
      opacity: 0.20,
      y:       6,
      duration: 0.55,
      ease:    'power1.out',
    }, 0.90 * ts);

    // ── 1.10s — Logo reaches primary visibility ───────────────────────────
    // Stage B: settle to full opacity and position; cluster sharpens
    tl.to('#ll-wordmark', {
      opacity: 1,
      y:       0,
      duration: 0.70,
      ease:    'power2.out',
    }, 1.10 * ts);

    tl.to('.nc-image', {
      opacity: 0.74,
      scale:   1.0,
      filter:  'blur(0px)',
      duration: 0.70,
      ease:    'sine.out',
    }, 1.10 * ts);

    tl.to('#lp-fill', {
      width: '60%',
      duration: 0.50,
      ease: 'sine.inOut',
    }, 1.10 * ts);

    // ── 1.25s — Overline appears with subtle blur→sharp ───────────────────
    tl.to('#ll-overline', {
      opacity: 1,
      y:       0,
      filter:  'blur(0px)',
      duration: 0.55,
      ease:    'power1.out',
    }, 1.25 * ts);

    tl.to('#lp-fill', {
      width: '74%',
      duration: 0.40,
      ease: 'sine.inOut',
    }, 1.25 * ts);

    // ── 1.40s — Tagline appears ───────────────────────────────────────────
    tl.to('#loading-tagline', {
      opacity: 1,
      y:       0,
      filter:  'blur(0px)',
      duration: 0.65,
      ease:    'power1.out',
    }, 1.40 * ts);

    tl.to('#lp-fill', {
      width: '86%',
      duration: 0.45,
      ease: 'sine.inOut',
    }, 1.40 * ts);

    // ── 1.50s — Particle #2 begins its drift ──────────────────────────────
    // upper-right → drifts slowly left and slightly downward
    tl.to('.ls-particle--2', {
      opacity: 1,
      duration: 0.48,
      ease: 'sine.in',
    }, 1.50 * ts);
    tl.to('.ls-particle--2', {
      x: '-22vw',
      y:  '9vh',
      duration: 2.30,
      ease: 'power1.inOut',
    }, 1.50 * ts);
    tl.to('.ls-particle--2', {
      opacity: 0,
      duration: 0.85,
      ease: 'sine.out',
    }, 2.30 * ts);

    // ── 1.70s — Progress completes; halo begins breathing ─────────────────
    tl.to('#lp-fill', {
      width: '100%',
      duration: 0.30,
      ease: 'power1.out',
    }, 1.70 * ts);

    tl.call(() => {
      document.querySelector('.nc-halo')?.classList.add('nc-halo--pulse');
    }, [], 1.70 * ts);

    // ── 1.80s — Pre-curtain: fade progress bar out, add atmospheric mask ──
    tl.to('#loading-progress-bar', {
      opacity: 0,
      duration: 0.22,
      ease: 'power1.in',
    }, 1.80 * ts);

    // Apply atmospheric bottom-edge mask just before curtain rises
    tl.call(() => {
      root.classList.add('ls-curtain');
    }, [], 1.83 * ts);

    // ── 1.85–2.45s — Curtain rises: loading screen slides upward ──────────
    // Bottom corners round out simultaneously as the slide begins,
    // giving the rising panel a cinematic curved bottom edge.
    tl.to(root, {
      borderBottomLeftRadius:  '28px',
      borderBottomRightRadius: '28px',
      duration: 0.30,
      ease: 'power2.out',
    }, 1.85 * ts);

    tl.to(root, {
      y:        '-100%',
      duration: 0.72,
      ease:     'power2.inOut',
      onComplete: () => {
        // Unmount the loading screen from React once it's fully off-screen
        onComplete?.();
      },
    }, 1.85 * ts);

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

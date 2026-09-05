// src/loading/LoadingScreen.jsx
// Interactive Flow Field Loading Screen orchestrator.

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import FlowField from './components/FlowField';
import LoadingLogo from './components/LoadingLogo';
import LoadingProgress from './components/LoadingProgress';
import './LoadingScreen.css';

// ─── Corner HUD Markers ─────────────────────────────────────────────────── //
const CornerMarker = ({ pos }) => (
  <div className={`ls-corner ls-corner--${pos}`} aria-hidden="true">
    <span className="ls-corner-dot" />
  </div>
);

// ─── Main Component ─────────────────────────────────────────────────────── //
const LoadingScreen = ({ onComplete }) => {
  const rootRef = useRef(null);
  const tlRef = useRef(null);
  const reducedMotion = useRef(
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const isMobile = window.innerWidth < 640;
    const ts = isMobile ? 0.85 : 1.0;

    // ── Reduced motion fallback ───────────────────────────────────────────
    if (reducedMotion.current) {
      gsap.set('#ll-wordmark', { opacity: 1, y: 0 });
      gsap.set('#ll-overline', { opacity: 1, y: 0 });
      gsap.set('#loading-tagline', { opacity: 1, y: 0 });
      gsap.set('#loading-progress-bar', { opacity: 1 });
      gsap.set('#lp-fill', { width: '100%' });

      const timer = setTimeout(() => {
        gsap.to(root, {
          opacity: 0,
          duration: 0.5,
          onComplete: () => onComplete?.(),
        });
      }, 900);
      return () => clearTimeout(timer);
    }

    // ── Build GSAP Timeline ───────────────────────────────────────────────
    const tl = gsap.timeline();
    tlRef.current = tl;

    // Hard initial state
    tl.set(root, { opacity: 1, y: 0 });
    tl.set('#ll-overline', { opacity: 0, y: 8, filter: 'blur(3px)' });
    tl.set('#ll-wordmark', { opacity: 0, y: 14, filter: 'blur(4px)' });
    tl.set('#loading-tagline', { opacity: 0, y: 6, filter: 'blur(2px)' });
    tl.set('#loading-progress-bar', { opacity: 0 });
    tl.set('#lp-fill', { width: '0%' });

    // 0.20s — Progress bar fades in & starts building
    tl.to('#loading-progress-bar', {
      opacity: 1,
      duration: 0.5,
      ease: 'power1.out',
    }, 0.20 * ts);

    tl.to('#lp-fill', {
      width: '28%',
      duration: 0.6,
      ease: 'sine.inOut',
    }, 0.20 * ts);

    // 0.45s — Overline emerges
    tl.to('#ll-overline', {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      duration: 0.6,
      ease: 'power2.out',
    }, 0.45 * ts);

    tl.to('#lp-fill', {
      width: '56%',
      duration: 0.55,
      ease: 'sine.inOut',
    }, 0.70 * ts);

    // 0.75s — Main wordmark reveals
    tl.to('#ll-wordmark', {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      duration: 0.75,
      ease: 'power2.out',
    }, 0.75 * ts);

    // 1.10s — Tagline emerges
    tl.to('#loading-tagline', {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      duration: 0.6,
      ease: 'power2.out',
    }, 1.10 * ts);

    tl.to('#lp-fill', {
      width: '82%',
      duration: 0.5,
      ease: 'sine.inOut',
    }, 1.20 * ts);

    // 1.65s — Progress reaches 100%
    tl.to('#lp-fill', {
      width: '100%',
      duration: 0.45,
      ease: 'power1.out',
    }, 1.65 * ts);

    // 2.05s — Progress bar fades out slightly before curtain lifts
    tl.to('#loading-progress-bar', {
      opacity: 0,
      duration: 0.3,
      ease: 'power1.in',
    }, 2.05 * ts);

    // Atmospheric curtain mask
    tl.call(() => {
      root.classList.add('ls-curtain');
    }, [], 2.15 * ts);

    // 2.18s — Curtain slides upward smoothly
    tl.to(root, {
      y: '-100%',
      duration: 0.85,
      ease: 'power2.inOut',
      onComplete: () => {
        onComplete?.();
      },
    }, 2.18 * ts);

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div
      ref={rootRef}
      className="ls-root"
      role="status"
      aria-label="Loading AiCoLegion"
      aria-live="polite"
    >
      {/* Interactive Simplex Flow Field Canvas */}
      <FlowField />

      {/* Corner HUD Interface Markers */}
      <CornerMarker pos="tl" />
      <CornerMarker pos="tr" />
      <CornerMarker pos="bl" />
      <CornerMarker pos="br" />

      {/* Centered Brand Typography */}
      <div className="ls-layout">
        <LoadingLogo />
      </div>

      {/* Bottom Progress Bar */}
      <LoadingProgress />
    </div>
  );
};

export default LoadingScreen;

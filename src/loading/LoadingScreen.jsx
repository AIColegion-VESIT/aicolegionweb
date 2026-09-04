// src/loading/LoadingScreen.jsx
// Main loading screen orchestrator.
// Drives a GSAP timeline that follows the 9-stage storyboard.
// Fully responsive — composition and timing adapt to viewport width.
// Respects prefers-reduced-motion.

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import NeuralCluster   from './components/NeuralCluster';
import LoadingLogo     from './components/LoadingLogo';
import LoadingProgress from './components/LoadingProgress';
import { getTimings }  from './animations/timings';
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

    const T = getTimings();
    const s = T.stages;

    // ── Reduced-motion shortcut ────────────────────────────────────────────
    if (reducedMotion.current) {
      gsap.set('.nc-image', { opacity: 0.75 });
      gsap.set('#loading-logo', { opacity: 1, y: 0 });
      gsap.set('#loading-tagline', { opacity: 1 });
      gsap.set('#loading-progress-bar', { opacity: 1 });
      gsap.set('#lp-fill', { width: '100%' });

      const timer = setTimeout(() => {
        gsap.to(root, {
          opacity: 0,
          duration: 0.4,
          onComplete: () => onComplete?.(),
        });
      }, 800);
      return () => clearTimeout(timer);
    }

    // ── Full GSAP timeline ─────────────────────────────────────────────────
    const tl = gsap.timeline({ paused: false });
    tlRef.current = tl;

    // ── Stage 01 → 0.00s  Root visible, everything starts hidden
    tl.set(root, { opacity: 1 });
    tl.set('#loading-logo', { opacity: 0, y: 24 });
    tl.set('#loading-tagline', { opacity: 0 });
    tl.set('.nc-halo', { opacity: 0 });

    // ── Stage 02 → 0.15s  Cluster ghost-in — very gently from nothing
    tl.to('.nc-image', {
      opacity: 0.12,
      duration: 0.55,
      ease: 'sine.in',
    }, s.firstSignals);

    // ── Stage 03 → 0.30s  Particles emerge — slow, dreamy rise
    tl.to('.nc-image', {
      opacity: 0.38,
      duration: 0.60,
      ease: 'sine.inOut',
    }, s.particlesEmerge);

    // ── Stage 04 → 0.50s  Connections form — halo & progress bar breathe in
    tl.to('.nc-image', {
      opacity: 0.62,
      duration: 0.65,
      ease: 'sine.inOut',
    }, s.connectionsForm);
    tl.to('.nc-halo', {
      opacity: 0.35,
      duration: 0.80,
      ease: 'power1.in',
    }, s.connectionsForm);
    tl.to('#loading-progress-bar', {
      opacity: 1,
      duration: 0.70,
      ease: 'power1.out',
    }, s.connectionsForm);

    // ── Stage 05 → 0.75s  Network takes shape — cluster reaches peak opacity
    tl.to('.nc-image', {
      opacity: 0.85,
      duration: 0.70,
      ease: 'sine.out',
    }, s.networkTakesShape);
    tl.to('.nc-halo', {
      opacity: 0.65,
      duration: 0.50,
      ease: 'sine.out',
    }, s.networkTakesShape);
    tl.to('#lp-fill', {
      width: '48%',
      duration: 0.65,
      ease: 'sine.inOut',
    }, s.networkTakesShape);

    // ── Stage 06 → 1.00s  Identity reveals — logo drifts up from 24px, fades in gently
    tl.to('#loading-logo', {
      opacity: 0.30,
      y: 10,
      duration: 0.75,                 // slow, deliberate
      ease: 'power1.out',
    }, s.identityReveals);
    tl.to('#lp-fill', {
      width: '62%',
      duration: 0.55,
      ease: 'sine.inOut',
    }, s.identityReveals);

    // ── Stage 07 → 1.25s  Purpose appears — logo continues drifting to full opacity
    tl.to('#loading-logo', {
      opacity: 1,
      y: 0,
      duration: 0.90,                 // longest reveal — feels premium
      ease: 'power2.out',
    }, s.purposeAppears);
    tl.to('#lp-fill', {
      width: '76%',
      duration: 0.55,
      ease: 'sine.inOut',
    }, s.purposeAppears);

    // ── Stage 08 → 1.50s  Complete form — tagline drifts up from 8px
    tl.to('#loading-tagline', {
      opacity: 1,
      duration: 0.80,
      ease: 'power1.out',
    }, s.completeForm);
    tl.to('#lp-fill', {
      width: '90%',
      duration: 0.55,
      ease: 'sine.inOut',
    }, s.completeForm);

    // ── Stage 09 → 1.80s  Peak state — progress finishes, halo breathes
    tl.to('#lp-fill', {
      width: '100%',
      duration: 0.35,
      ease: 'power1.out',
    }, s.peakState);
    tl.call(() => {
      document.querySelector('.nc-halo')?.classList.add('nc-halo--pulse');
    }, [], s.peakState);

    // ── Dismiss — smooth full-screen fade-out ──────────────────────────────
    const dismissDelay = T.totalDuration / 1000;
    tl.to(root, {
      opacity: 0,
      duration: T.dismissFade,
      ease: 'power2.inOut',
      onComplete: () => onComplete?.(),
    }, dismissDelay);

    return () => { tl.kill(); };
  }, [onComplete]);

  return (
    <div
      ref={rootRef}
      className="ls-root"
      role="status"
      aria-label="Loading AiCoLegion"
    >
      {/* Full-screen cluster artwork — background layer */}
      <NeuralCluster />

      {/* Corner markers */}
      <CornerMarker pos="tl" />
      <CornerMarker pos="tr" />
      <CornerMarker pos="bl" />
      <CornerMarker pos="br" />

      {/* Centered wordmark */}
      <div className="ls-layout">
        <LoadingLogo />
      </div>

      {/* Bottom progress bar */}
      <LoadingProgress />
    </div>
  );
};

export default LoadingScreen;

// src/loading/LoadingScreen.jsx
// Main loading screen orchestrator.
// Drives a GSAP timeline that follows the 9-stage storyboard.
// Fully responsive — composition and timing adapt to viewport width.
// Respects prefers-reduced-motion.

import { useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';
import NeuralCluster   from './components/NeuralCluster';
import LoadingLogo     from './components/LoadingLogo';
import LoadingProgress from './components/LoadingProgress';
import { getTimings }  from './animations/timings';
import './LoadingScreen.css';

// ─── Corner markers (matching the reference image) ───────────────────────── //
const CornerMarker = ({ pos }) => (
  <div className={`ls-corner ls-corner--${pos}`} aria-hidden="true">
    <span className="ls-corner-dot" />
  </div>
);

// ─── Stage label (top-left of reference) ─────────────────────────────────── //
const StageLabel = ({ label, description }) => (
  <div className="ls-stage-label" id="ls-stage-label" aria-live="polite">
    <span className="ls-stage-label-name">{label}</span>
    <span className="ls-stage-label-desc">{description}</span>
  </div>
);

const STAGE_COPY = [
  { label: 'INITIAL STATE',      desc: 'A BLANK CANVAS. POSSIBILITY EVERYWHERE.' },
  { label: 'FIRST SIGNALS',      desc: 'IDEAS BEGIN TO APPEAR.' },
  { label: 'PARTICLES EMERGE',   desc: 'DISCONNECTED THOUGHTS. SPARKS OF POTENTIAL.' },
  { label: 'CONNECTIONS FORM',   desc: 'IDEAS FIND RELATIONSHIPS.' },
  { label: 'NETWORK TAKES SHAPE',desc: 'A SYSTEM BEGINS TO EVOLVE.' },
  { label: 'IDENTITY REVEALS',   desc: 'INTELLIGENCE FINDS A NAME.' },
  { label: 'PURPOSE APPEARS',    desc: 'A STRONGER FOUNDATION.' },
  { label: 'COMPLETE FORM',      desc: 'ALL ELEMENTS ALIGN.' },
  { label: 'PEAK STATE',         desc: 'INTELLIGENCE IS ALIVE.' },
];

// ─── Main component ───────────────────────────────────────────────────────── //
const LoadingScreen = ({ onComplete }) => {
  const rootRef    = useRef(null);
  const stageRef   = useRef(0);
  const tlRef      = useRef(null);
  const reducedMotion = useRef(
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  // Update the small stage copy label in the corner
  const updateStageLabel = useCallback((stageIdx) => {
    stageRef.current = stageIdx;
    const el = document.getElementById('ls-stage-label');
    if (!el) return;
    const copy = STAGE_COPY[stageIdx] ?? STAGE_COPY[8];
    const name = el.querySelector('.ls-stage-label-name');
    const desc = el.querySelector('.ls-stage-label-desc');
    if (name) name.textContent = copy.label;
    if (desc) desc.textContent = copy.desc;
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const T = getTimings();
    const s = T.stages;

    // ── Reduced-motion shortcut ────────────────────────────────────────────
    if (reducedMotion.current) {
      gsap.set('.nc-image', { opacity: 0.8 });
      gsap.set('#loading-logo', { opacity: 1 });
      gsap.set('#loading-tagline', { opacity: 1 });
      gsap.set('#loading-progress-bar', { opacity: 1 });
      gsap.set('#lp-fill', { width: '100%' });
      updateStageLabel(8);

      const timer = setTimeout(() => {
        gsap.to(root, {
          opacity: 0,
          duration: 0.3,
          onComplete: () => onComplete?.(),
        });
      }, 800);
      return () => clearTimeout(timer);
    }

    // ── Full GSAP timeline ─────────────────────────────────────────────────
    const tl = gsap.timeline({ paused: false });
    tlRef.current = tl;

    // Stage 01 → 0.00s  Initial State: root is black
    tl.set(root, { opacity: 1 });
    tl.call(() => updateStageLabel(0));

    // Stage 02 → 0.15s  First Signals: cluster image ghost-in from 0 → 0.15
    tl.to('.nc-image', {
      opacity: 0.15,
      duration: s.particlesEmerge - s.firstSignals,
      ease: 'power1.in',
    }, s.firstSignals);
    tl.call(() => updateStageLabel(1), [], s.firstSignals);

    // Stage 03 → 0.30s  Particles Emerge: 0.15 → 0.45
    tl.to('.nc-image', {
      opacity: 0.45,
      duration: s.connectionsForm - s.particlesEmerge,
      ease: 'power1.inOut',
    }, s.particlesEmerge);
    tl.call(() => updateStageLabel(2), [], s.particlesEmerge);

    // Stage 04 → 0.50s  Connections Form: 0.45 → 0.70 + halo appears
    tl.to('.nc-image', {
      opacity: 0.70,
      duration: s.networkTakesShape - s.connectionsForm,
      ease: 'power2.inOut',
    }, s.connectionsForm);
    tl.to('.nc-halo', { opacity: 0.4, duration: 0.35, ease: 'power1.in' }, s.connectionsForm);
    tl.to('#loading-progress-bar', { opacity: 1, duration: 0.3 }, s.connectionsForm);
    tl.call(() => updateStageLabel(3), [], s.connectionsForm);

    // Stage 05 → 0.75s  Network Takes Shape: cluster to full + progress 0→50%
    tl.to('.nc-image', {
      opacity: 1,
      duration: s.identityReveals - s.networkTakesShape,
      ease: 'power2.out',
    }, s.networkTakesShape);
    tl.to('.nc-halo', { opacity: 0.8, duration: 0.3 }, s.networkTakesShape);
    tl.to('#lp-fill', { width: '50%', duration: s.identityReveals - s.networkTakesShape, ease: 'power1.inOut' }, s.networkTakesShape);
    tl.call(() => updateStageLabel(4), [], s.networkTakesShape);

    // Stage 06 → 1.00s  Identity Reveals: logo ghost-in (0 → 0.45)
    tl.to('#loading-logo', {
      opacity: 0.45,
      y: 10,
      duration: s.purposeAppears - s.identityReveals,
      ease: 'power2.out',
    }, s.identityReveals);
    tl.to('#lp-fill', { width: '65%', duration: 0.3, ease: 'none' }, s.identityReveals);
    tl.call(() => updateStageLabel(5), [], s.identityReveals);

    // Stage 07 → 1.25s  Purpose Appears: logo full (0.45 → 1) + subtle scale
    tl.to('#loading-logo', {
      opacity: 1,
      y: 0,
      duration: s.completeForm - s.purposeAppears,
      ease: 'power3.out',
    }, s.purposeAppears);
    tl.to('#lp-fill', { width: '78%', duration: 0.35, ease: 'none' }, s.purposeAppears);
    tl.call(() => updateStageLabel(6), [], s.purposeAppears);

    // Stage 08 → 1.50s  Complete Form: tagline fades in
    tl.to('#loading-tagline', {
      opacity: 1,
      duration: s.peakState - s.completeForm,
      ease: 'power2.out',
    }, s.completeForm);
    tl.to('#lp-fill', { width: '92%', duration: 0.4, ease: 'power1.in' }, s.completeForm);
    tl.call(() => updateStageLabel(7), [], s.completeForm);

    // Stage 09 → 1.80s  Peak State: progress to 100%, halo breathe starts
    tl.to('#lp-fill', { width: '100%', duration: 0.22, ease: 'power2.out' }, s.peakState);
    tl.call(() => {
      updateStageLabel(8);
      document.querySelector('.nc-halo')?.classList.add('nc-halo--pulse');
    }, [], s.peakState);

    // ── Dismiss: fade out entire screen ───────────────────────────────────
    const dismissDelay = T.totalDuration / 1000;
    tl.to(root, {
      opacity: 0,
      duration: T.dismissFade,
      ease: 'power2.inOut',
      onComplete: () => onComplete?.(),
    }, dismissDelay);

    return () => {
      tl.kill();
    };
  }, [onComplete, updateStageLabel]);

  return (
    <div
      ref={rootRef}
      className="ls-root"
      role="status"
      aria-label="Loading AiCoLegion"
    >
      {/* Full-screen cluster artwork */}
      <NeuralCluster stage={stageRef.current} />

      {/* Corner markers */}
      <CornerMarker pos="tl" />
      <CornerMarker pos="tr" />
      <CornerMarker pos="bl" />
      <CornerMarker pos="br" />

      {/* Stage label — top-left (subtle, reference-matching) */}
      <StageLabel label={STAGE_COPY[0].label} description={STAGE_COPY[0].desc} />

      {/* Main layout: horizontal on desktop, vertical on mobile */}
      <div className="ls-layout">
        <LoadingLogo />
      </div>

      {/* Bottom progress bar */}
      <LoadingProgress />
    </div>
  );
};

export default LoadingScreen;

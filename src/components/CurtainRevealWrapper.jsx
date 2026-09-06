// src/components/CurtainRevealWrapper.jsx
// Curved Curtain Reveal Transition between Hero (Foreground) & Upcoming Events (Background)
// Powered by GSAP ScrollTrigger for 60fps deterministic scroll tracking.
// ─────────────────────────────────────────────────────────────────────────────

import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../utils/gsapConfig';
import './CurtainRevealWrapper.css';

const CurtainRevealWrapper = ({ heroComponent, upcomingEventsComponent }) => {
  const triggerRef = useRef(null);
  const heroRef = useRef(null);
  const underneathRef = useRef(null);

  useEffect(() => {
    // Respect prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const triggerEl = triggerRef.current;
    const heroEl = heroRef.current;
    if (!triggerEl || !heroEl) return;

    const ctx = gsap.context(() => {
      // Pin container and scrub hero translation upward
      ScrollTrigger.create({
        trigger: triggerEl,
        start: 'top top',
        end: '+=90%', // 90% viewport scroll distance to reveal
        scrub: 0.5,
        pin: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          // Smooth 1-to-1 GPU transform translation
          gsap.set(heroEl, {
            yPercent: -100 * self.progress,
          });
        },
      });
    }, triggerRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <div ref={triggerRef} className="curtain-trigger-wrapper">

      {/* ── Foreground Layer: Hero with Curved Bottom Edge (z-index: 10) ── */}
      <div ref={heroRef} className="curtain-hero-layer">
        {heroComponent}

        {/* Shallow Curved Bottom Edge SVG attached to Hero */}
        <div className="curtain-curved-edge" aria-hidden="true">
          <svg
            viewBox="0 0 1440 60"
            preserveAspectRatio="none"
            className="curtain-curved-svg"
          >
            <path
              d="M 0 0 Q 720 55 1440 0 L 1440 60 L 0 60 Z"
              fill="#08080A"
            />
          </svg>
        </div>
      </div>

      {/* ── Background Underneath Layer: Upcoming Events (z-index: 1) ── */}
      <div ref={underneathRef} className="curtain-underneath-layer">
        {upcomingEventsComponent}
      </div>

    </div>
  );
};

export default CurtainRevealWrapper;

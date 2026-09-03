// src/hooks/useScrollAnimation.js
// GSAP ScrollTrigger hook for scroll-based reveal animations using centralized gsapConfig and gsap.context()

import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../utils/gsapConfig';

/**
 * Applies a GSAP fade + translateY reveal animation when element enters viewport.
 * Uses gsap.context() for React 18 StrictMode safe cleanup and no duplicate ScrollTriggers.
 *
 * @param {Object} options
 * @param {number} options.delay - Stagger base delay (default 0)
 * @param {number} options.duration - Animation duration in seconds (default 0.8)
 * @param {number} options.y - Starting Y offset (default 30)
 * @param {string} options.ease - GSAP ease string (default 'power3.out')
 * @param {string} options.trigger - ScrollTrigger start value (default 'top 85%')
 * @param {boolean} options.stagger - Animate children with stagger (default false)
 * @param {number} options.staggerAmount - Stagger delay between children (default 0.08)
 * @returns {React.RefObject} - Ref to attach to the element
 */
export const useScrollAnimation = (options = {}) => {
  const {
    delay = 0,
    duration = 0.8,
    y = 30,
    ease = 'power3.out',
    trigger = 'top 85%',
    stagger = false,
    staggerAmount = 0.08,
  } = options;

  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // React-safe animation context
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop: full animation
      mm.add('(min-width: 768px)', () => {
        const targets = stagger ? el.children : el;
        if (stagger && el.children.length === 0) return;

        gsap.fromTo(
          targets,
          { opacity: 0, y },
          {
            opacity: 1,
            y: 0,
            duration,
            delay,
            ease,
            stagger: stagger ? staggerAmount : 0,
            scrollTrigger: {
              trigger: el,
              start: trigger,
              toggleActions: 'play none none none',
            },
          }
        );
      });

      // Mobile: reduced Y offset for faster, lighter feel
      mm.add('(max-width: 767px)', () => {
        const targets = stagger ? el.children : el;
        if (stagger && el.children.length === 0) return;

        gsap.fromTo(
          targets,
          { opacity: 0, y: Math.min(y, 16) },
          {
            opacity: 1,
            y: 0,
            duration: Math.min(duration, 0.6),
            delay: delay * 0.5,
            ease,
            stagger: stagger ? staggerAmount * 0.6 : 0,
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              toggleActions: 'play none none none',
            },
          }
        );
      });
    }, el);

    return () => ctx.revert();
  }, [delay, duration, ease, stagger, staggerAmount, trigger, y]);

  return ref;
};

export default useScrollAnimation;

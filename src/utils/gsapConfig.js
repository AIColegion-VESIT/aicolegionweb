// src/utils/gsapConfig.js
// Centralized GSAP configuration & plugin registration

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// 1. Register ScrollTrigger plugin once
gsap.registerPlugin(ScrollTrigger);

// 2. Global GSAP defaults
gsap.defaults({
  ease: 'power3.out',
  duration: 0.8,
});

// 3. Accessibility: prefers-reduced-motion handling
if (typeof window !== 'undefined') {
  const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  const handleReducedMotion = (e) => {
    if (e.matches) {
      // Fast-forward timeline animations immediately and set zero durations
      gsap.globalTimeline.timeScale(1000);
      gsap.defaults({ duration: 0.001, ease: 'none' });
    } else {
      gsap.globalTimeline.timeScale(1);
      gsap.defaults({ duration: 0.8, ease: 'power3.out' });
    }
  };

  // Initial check
  handleReducedMotion(mediaQuery);

  // Dynamic preference change listener
  if (mediaQuery.addEventListener) {
    mediaQuery.addEventListener('change', handleReducedMotion);
  } else if (mediaQuery.addListener) {
    mediaQuery.addListener(handleReducedMotion);
  }
}

// 4. Export centralized instances
export { gsap, ScrollTrigger };
export default gsap;

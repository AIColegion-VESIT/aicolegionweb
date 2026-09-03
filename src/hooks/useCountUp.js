// src/hooks/useCountUp.js
// Animated counter hook using GSAP with React-safe gsap.context()

import { useEffect, useRef, useState } from 'react';
import { gsap } from '../utils/gsapConfig';

/**
 * Animates a number from 0 to `target` when the component scrolls into view.
 * Scoped inside gsap.context() to guarantee proper cleanup on unmount/re-render.
 *
 * @param {number} target - The final number to count up to
 * @param {Object} options
 * @param {number} options.duration - Animation duration in seconds (default 2)
 * @param {string} options.ease - GSAP ease (default 'power2.out')
 * @param {number} options.delay - Start delay (default 0)
 * @returns {{ ref: React.RefObject, displayValue: number }}
 */
export const useCountUp = (target, options = {}) => {
  const { duration = 2, ease = 'power2.out', delay = 0 } = options;
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef(null);
  const objRef = useRef({ val: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    objRef.current.val = 0;

    const ctx = gsap.context(() => {
      gsap.to(objRef.current, {
        val: target,
        duration,
        delay,
        ease,
        onUpdate: () => {
          setDisplayValue(Math.round(objRef.current.val));
        },
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });
    }, el);

    return () => ctx.revert();
  }, [target, duration, ease, delay]);

  return { ref, displayValue };
};

export default useCountUp;

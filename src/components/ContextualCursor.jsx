// src/components/ContextualCursor.jsx
// Contextual desktop-only cursor (dot -> "VIEW" / "EXPLORE" / "OPEN")
// Completely detached on touch devices to prevent ghost-cursor bugs

import { useEffect, useRef, useState } from 'react';
import { gsap } from '../utils/gsapConfig';

const ContextualCursor = () => {
  const cursorRef = useRef(null);
  const [cursorText, setCursorText] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if device supports true hover/pointer (desktop)
    const isDesktop = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!isDesktop || prefersReducedMotion) {
      // Per blueprint: Disable entirely on touch, remove listener completely
      return;
    }

    const cursor = cursorRef.current;
    if (!cursor) return;

    const xTo = gsap.quickTo(cursor, 'x', { duration: 0.15, ease: 'power3.out' });
    const yTo = gsap.quickTo(cursor, 'y', { duration: 0.15, ease: 'power3.out' });

    const handleMouseMove = (e) => {
      xTo(e.clientX);
      yTo(e.clientY);
      if (!isVisible) setIsVisible(true);

      // Check if target or parent has contextual data-cursor
      const target = e.target.closest('[data-cursor]');
      if (target) {
        const text = target.getAttribute('data-cursor');
        setCursorText(text || 'VIEW');
        setIsExpanded(true);
      } else {
        setIsExpanded(false);
        setCursorText('');
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
      setIsExpanded(false);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isVisible]);

  // Touch device check on render
  if (typeof window !== 'undefined' && !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    return null;
  }

  return (
    <div
      ref={cursorRef}
      className={`contextual-cursor ${isExpanded ? 'expanded' : 'default'}`}
      style={{
        opacity: isVisible ? 1 : 0,
      }}
      aria-hidden="true"
    >
      {isExpanded && <span>{cursorText}</span>}
    </div>
  );
};

export default ContextualCursor;

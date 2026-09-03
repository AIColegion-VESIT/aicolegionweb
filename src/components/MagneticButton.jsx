// src/components/MagneticButton.jsx
// Button with magnetic cursor effect using GSAP quickTo and scoped context

import { useRef, useEffect, useCallback } from 'react';
import { gsap } from '../utils/gsapConfig';

const MagneticButton = ({
  children,
  className = '',
  onClick,
  as: Tag = 'button',
  href,
  strength = 20,
  ...props
}) => {
  const btnRef = useRef(null);
  const xToRef = useRef(null);
  const yToRef = useRef(null);

  useEffect(() => {
    const btn = btnRef.current;
    if (!btn) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop only (> 1024px)
      mm.add('(min-width: 1024px)', () => {
        xToRef.current = gsap.quickTo(btn, 'x', { duration: 0.35, ease: 'power3.out' });
        yToRef.current = gsap.quickTo(btn, 'y', { duration: 0.35, ease: 'power3.out' });
      });

      mm.add('(max-width: 1023px)', () => {
        xToRef.current = null;
        yToRef.current = null;
      });
    }, btn);

    return () => ctx.revert();
  }, []);

  // Magnetic cursor follow
  const handleMouseMove = useCallback(
    (e) => {
      if (!xToRef.current || !yToRef.current) return;
      const btn = btnRef.current;
      if (!btn) return;

      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      const maxDist = Math.max(rect.width, rect.height) / 2;
      const dist = Math.sqrt(x * x + y * y);

      if (dist < maxDist + 24) {
        const factor = Math.max(0, 1 - dist / (maxDist + 24));
        xToRef.current(x * factor * (strength / maxDist));
        yToRef.current(y * factor * (strength / maxDist));
      }
    },
    [strength]
  );

  const handleMouseLeave = useCallback(() => {
    if (xToRef.current && yToRef.current) {
      xToRef.current(0);
      yToRef.current(0);
    }
  }, []);

  // Ripple effect on click
  const handleClick = useCallback(
    (e) => {
      const btn = btnRef.current;
      if (!btn) return;
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
      ripple.style.width = ripple.style.height = `${Math.max(rect.width, rect.height) * 2}px`;
      ripple.style.marginLeft = `-${Math.max(rect.width, rect.height)}px`;
      ripple.style.marginTop = `-${Math.max(rect.width, rect.height)}px`;
      btn.appendChild(ripple);
      setTimeout(() => ripple.remove(), 700);
      if (onClick) onClick(e);
    },
    [onClick]
  );

  const componentProps = {
    ref: btnRef,
    className,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    onClick: handleClick,
    style: { willChange: 'transform' },
    ...props,
  };

  if (Tag === 'a' && href) {
    componentProps.href = href;
  }

  return <Tag {...componentProps}>{children}</Tag>;
};

export default MagneticButton;

// src/components/AnimatedSection.jsx
// Wrapper that triggers GSAP fade + translateY reveal on scroll

import { useScrollAnimation } from '../hooks/useScrollAnimation';

/**
 * @param {React.ReactNode} children
 * @param {string} className - Additional class names
 * @param {boolean} stagger - Animate children with stagger
 * @param {number} delay - Base delay before animation starts
 * @param {number} staggerAmount - Delay between staggered children
 * @param {string} as - HTML element type (default 'div')
 */
const AnimatedSection = ({
  children,
  className = '',
  stagger = false,
  delay = 0,
  staggerAmount = 0.08,
  as: Tag = 'div',
  ...props
}) => {
  const ref = useScrollAnimation({ stagger, delay, staggerAmount });

  return (
    <Tag ref={ref} className={className} {...props}>
      {children}
    </Tag>
  );
};

export default AnimatedSection;

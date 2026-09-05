// src/components/PageTransition.jsx
// Wraps each page with a smooth fade+slide-up entrance animation

import { motion } from 'framer-motion';

const variants = {
  initial: { opacity: 0, y: 18 },
  enter:   { opacity: 1, y: 0 },
  exit:    { opacity: 0, y: -10 },
};

const transition = {
  type: 'spring',
  stiffness: 280,
  damping: 28,
  mass: 0.8,
};

export function PageTransition({ children }) {
  return (
    <motion.div
      variants={variants}
      initial="initial"
      animate="enter"
      exit="exit"
      transition={transition}
      style={{ width: '100%' }}
    >
      {children}
    </motion.div>
  );
}

export default PageTransition;
